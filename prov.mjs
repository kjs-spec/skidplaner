const UA={'User-Agent':'Skidplaner.se/1.0 (+https://skidplaner.se/)'};
const h=await(await fetch('https://www.skistar.com/sv/vara-skidorter/salen/vinter-i-salen/vader-och-backar/',{headers:UA})).text();
console.log('LEN',h.length);
const seen=new Set;for(const re of[/88970/g,/Högfjället|H&#xF6;gfj/g,/data-[a-z-]*(?:url|endpoint|api|src)[a-z-]*="[^"]{3,200}"/g,/["'(](\/[a-zA-Z_-]*api[^"' )]{3,160})/g,/lift|slope/gi]){let n=0;console.log('==',re.source);for(const m of h.matchAll(re)){const s=h.slice(Math.max(0,m.index-160),m.index+260).replace(/\s+/g,' ');if(seen.has(s.slice(100,220)))continue;seen.add(s.slice(100,220));console.log('  >',s);if(++n>=8)break}}
