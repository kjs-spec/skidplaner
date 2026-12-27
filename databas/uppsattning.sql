-- Skidplaner.se: omröstningen "Vart ska vi åka?"
-- Tabellerna är helt stängda utifrån. Allt går via funktionerna längre ner, som kräver länkens kod.

create table if not exists public.gang (
  id uuid primary key default gen_random_uuid(),
  kod text not null unique,
  agare bytea not null,
  typ text not null check (typ in ('familj','kompis')),
  titel text not null check (char_length(titel) between 1 and 60),
  nar text not null default '' check (char_length(nar) <= 40),
  vald text,
  skapad timestamptz not null default now()
);
create table if not exists public.gang_person (
  id uuid primary key default gen_random_uuid(),
  gang uuid not null references public.gang on delete cascade,
  nyckel bytea not null,
  namn text not null check (char_length(namn) between 1 and 30),
  fran text not null default '' check (char_length(fran) <= 40),
  skapad timestamptz not null default now()
);
create table if not exists public.gang_ort (
  gang uuid not null references public.gang on delete cascade,
  ort text not null check (ort ~ '^[a-z0-9-]{2,60}$'),
  av uuid references public.gang_person on delete set null,
  nr int generated always as identity,
  primary key (gang, ort)
);
create table if not exists public.gang_rost (
  person uuid not null references public.gang_person on delete cascade,
  ort text not null,
  svar smallint not null check (svar between 0 and 2),
  primary key (person, ort)
);
create index if not exists gang_person_gang on public.gang_person (gang);

alter table public.gang enable row level security;
alter table public.gang_person enable row level security;
alter table public.gang_ort enable row level security;
alter table public.gang_rost enable row level security;
revoke all on public.gang, public.gang_person, public.gang_ort, public.gang_rost from public, anon, authenticated;

create or replace function public.gang_hash(p uuid) returns bytea
language sql immutable set search_path = '' as $$
  select sha256(convert_to(p::text, 'UTF8'))
$$;

-- raderar omröstningar äldre än 90 dagar
create or replace function public.gang_stada() returns void
language sql security definer set search_path = '' as $$
  delete from public.gang where skapad < now() - interval '90 days'
$$;

create or replace function public.gang_skapa(p_typ text, p_titel text, p_nar text, p_orter text[], p_namn text, p_fran text)
returns json language plpgsql security definer set search_path = '' as $$
declare
  v_gang uuid; v_agare uuid := gen_random_uuid(); v_nyckel uuid := gen_random_uuid(); v_person uuid;
  v_kod text := left(replace(gen_random_uuid()::text, '-', ''), 12) || right(gen_random_uuid()::text, 6);
begin
  if coalesce(cardinality(p_orter), 0) not between 2 and 6 then raise exception 'Välj mellan två och sex orter'; end if;
  if (select count(*) from public.gang where skapad > now() - interval '1 hour') >= 300 then
    raise exception 'Det skapas för många omröstningar just nu. Försök igen om en stund'; end if;
  perform public.gang_stada();
  insert into public.gang (kod, agare, typ, titel, nar)
    values (v_kod, public.gang_hash(v_agare), p_typ, trim(p_titel), trim(coalesce(p_nar, ''))) returning id into v_gang;
  insert into public.gang_person (gang, nyckel, namn, fran)
    values (v_gang, public.gang_hash(v_nyckel), trim(p_namn), trim(coalesce(p_fran, ''))) returning id into v_person;
  insert into public.gang_ort (gang, ort) select v_gang, o from unnest(p_orter) with ordinality x(o, i) order by i on conflict do nothing;
  return json_build_object('kod', v_kod, 'agare', v_agare, 'nyckel', v_nyckel, 'person', v_person);
end $$;

create or replace function public.gang_hamta(p_kod text)
returns json language sql stable security definer set search_path = '' as $$
  select json_build_object('typ', g.typ, 'titel', g.titel, 'nar', g.nar, 'vald', g.vald, 'skapad', g.skapad,
    'orter', (select coalesce(json_agg(json_build_object('ort', o.ort, 'av', o.av) order by o.nr), '[]') from public.gang_ort o where o.gang = g.id),
    'personer', (select coalesce(json_agg(json_build_object('id', p.id, 'namn', p.namn, 'fran', p.fran,
        'svar', (select coalesce(json_object_agg(r.ort, r.svar), '{}') from public.gang_rost r where r.person = p.id)) order by p.skapad), '[]')
      from public.gang_person p where p.gang = g.id))
  from public.gang g where g.kod = p_kod
$$;

-- ny person när p_nyckel är null, annars ändras den egna rösten
create or replace function public.gang_rosta(p_kod text, p_nyckel uuid, p_namn text, p_fran text, p_svar jsonb)
returns json language plpgsql security definer set search_path = '' as $$
declare v_gang public.gang; v_person uuid; v_nyckel uuid := p_nyckel;
begin
  select * into v_gang from public.gang where kod = p_kod for update;
  if not found then raise exception 'Omröstningen finns inte längre'; end if;
  if v_gang.vald is not null then raise exception 'Omröstningen är avslutad'; end if;
  if p_nyckel is null then
    if (select count(*) from public.gang_person where gang = v_gang.id) >= 40 then raise exception 'Omröstningen är full'; end if;
    v_nyckel := gen_random_uuid();
    insert into public.gang_person (gang, nyckel, namn, fran)
      values (v_gang.id, public.gang_hash(v_nyckel), trim(p_namn), trim(coalesce(p_fran, ''))) returning id into v_person;
  else
    update public.gang_person set namn = trim(p_namn), fran = trim(coalesce(p_fran, ''))
      where gang = v_gang.id and nyckel = public.gang_hash(p_nyckel) returning id into v_person;
    if v_person is null then raise exception 'Din röst hittades inte'; end if;
  end if;
  insert into public.gang_rost (person, ort, svar)
    select v_person, o.ort, (p_svar ->> o.ort)::smallint from public.gang_ort o where o.gang = v_gang.id and p_svar ? o.ort
    on conflict (person, ort) do update set svar = excluded.svar;
  return json_build_object('nyckel', v_nyckel, 'person', v_person);
end $$;

-- varje person får föreslå en ort till
create or replace function public.gang_foresla(p_kod text, p_nyckel uuid, p_ort text)
returns void language plpgsql security definer set search_path = '' as $$
declare v_gang public.gang; v_person uuid;
begin
  select * into v_gang from public.gang where kod = p_kod for update;
  if not found then raise exception 'Omröstningen finns inte längre'; end if;
  if v_gang.vald is not null then raise exception 'Omröstningen är avslutad'; end if;
  select id into v_person from public.gang_person where gang = v_gang.id and nyckel = public.gang_hash(p_nyckel);
  if v_person is null then raise exception 'Rösta först, sedan kan du föreslå en ort'; end if;
  if exists (select 1 from public.gang_ort where gang = v_gang.id and ort = p_ort) then raise exception 'Orten finns redan med'; end if;
  if exists (select 1 from public.gang_ort where gang = v_gang.id and av = v_person) then raise exception 'Du har redan föreslagit en ort'; end if;
  if (select count(*) from public.gang_ort where gang = v_gang.id) >= 10 then raise exception 'Det går inte att lägga till fler orter'; end if;
  insert into public.gang_ort (gang, ort, av) values (v_gang.id, p_ort, v_person);
end $$;

-- bara den som startade: 'valj' (ort, eller tomt för att öppna igen), 'tabort' (person) och 'radera'
create or replace function public.gang_styr(p_kod text, p_agare uuid, p_vad text, p_varde text)
returns void language plpgsql security definer set search_path = '' as $$
declare v_gang uuid;
begin
  select id into v_gang from public.gang where kod = p_kod and agare = public.gang_hash(p_agare);
  if v_gang is null then raise exception 'Bara den som startade omröstningen kan göra det här'; end if;
  if p_vad = 'valj' then
    if p_varde is not null and not exists (select 1 from public.gang_ort where gang = v_gang and ort = p_varde) then raise exception 'Orten finns inte med'; end if;
    update public.gang set vald = p_varde where id = v_gang;
  elsif p_vad = 'tabort' then delete from public.gang_person where gang = v_gang and id::text = p_varde;
  elsif p_vad = 'radera' then delete from public.gang where id = v_gang;
  else raise exception 'Okänt val'; end if;
end $$;

revoke execute on function public.gang_hash(uuid), public.gang_stada(), public.gang_skapa(text,text,text,text[],text,text), public.gang_hamta(text),
  public.gang_rosta(text,uuid,text,text,jsonb), public.gang_foresla(text,uuid,text), public.gang_styr(text,uuid,text,text) from public, anon, authenticated;
grant execute on function public.gang_stada(), public.gang_skapa(text,text,text,text[],text,text), public.gang_hamta(text),
  public.gang_rosta(text,uuid,text,text,jsonb), public.gang_foresla(text,uuid,text), public.gang_styr(text,uuid,text,text) to anon;

select 'Klart! Databasen är redo.' as resultat;
