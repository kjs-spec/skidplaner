/* Skidplaner.se. Anläggningslista: bearbetad från "Lista över alpina skidanläggningar i Sverige", svenska Wikipedia, CC BY-SA 4.0, kompletterad 27 december 2026.
   namn|kommun|landskap|lat|lon|liftar|backar|fallhöjd|toppen möh|konstsnö|status (A=i drift, U=osäkert, kontrollera)|webb. Lägen är ungefärliga. */
const RAW=`Åre|Åre|Jämtland|63.405|13.075|48|92|890|1274|J|A|skistar.com
Duved och Tegefjäll|Åre|Jämtland|63.405|12.955|10|26|405|793|J|A|skistar.com
Lindvallen|Malung-Sälen|Dalarna|61.147|13.200|43|42|292|859|J|A|skistar.com
Högfjället|Malung-Sälen|Dalarna|61.168|13.125|14|9|186|883|J|A|skistar.com
Tandådalen|Malung-Sälen|Dalarna|61.173|13.000|26|26|228|855|J|A|skistar.com
Hundfjället|Malung-Sälen|Dalarna|61.163|12.965|21|20|252|831|J|A|skistar.com
Stöten|Malung-Sälen|Dalarna|61.267|12.880|23|51|398|853|J|A|stoten.se
Kläppen|Malung-Sälen|Dalarna|61.030|13.340|22|41|315|657|J|A|klappen.se
Idre Fjäll|Älvdalen|Dalarna|61.888|12.840|24|41|305|890|J|A|idrefjall.se
Idre Himmelfjäll|Älvdalen|Dalarna|61.915|12.900|12|31|323|870|J|A|idrehimmelfjall.se
Fjätervålen|Älvdalen|Dalarna|61.975|13.130|4|18|317|1002|J|A|fjatervalen.se
Grövelfjäll|Älvdalen|Dalarna|62.070|12.400|6|12|160|910|-|A|
Vemdalsskalet|Härjedalen|Härjedalen|62.480|13.960|13|21|354|944|J|A|skistar.com
Björnrike|Härjedalen|Härjedalen|62.408|13.960|15|16|468|948|J|A|skistar.com
Klövsjö och Storhogna|Berg|Jämtland|62.500|14.080|16|21|415|876|J|A|skistar.com
Lofsdalen|Härjedalen|Härjedalen|62.112|13.290|9|25|492|1125|J|A|lofsdalen.com
Ramundberget|Härjedalen|Härjedalen|62.705|12.385|10|47|300|1000|J|A|ramundberget.se
Tänndalen|Härjedalen|Härjedalen|62.548|12.320|15|52|264|1038|J|A|tanndalen.com
Funäsdalsberget|Härjedalen|Härjedalen|62.552|12.560|5|18|314|940|J|A|funasfjallen.se
Bydalsfjällen|Åre|Jämtland|63.105|13.770|17|40|420|1010|J|A|bydalsfjallen.se
Trillevallen|Åre|Jämtland|63.250|13.190|8|22|250|990|J|A|
Storlien|Åre|Jämtland|63.310|12.110|12|23|190|780|J|A|
Hemavan|Storuman|Lappland|65.815|15.095|9|29|665|1135|J|A|hemavantarnaby.com
Tärnaby|Storuman|Lappland|65.718|15.290|5|13|350|813|J|A|hemavantarnaby.com
Kittelfjäll|Vilhelmina|Lappland|65.257|15.500|4|34|420|917|N|A|kittelfjall.com
Borgafjäll|Dorotea|Lappland|64.835|15.030|3|15|289|803|N|A|
Riksgränsen|Kiruna|Lappland|68.427|18.125|6|17|409|909|N|A|riksgransen.se
Björkliden|Kiruna|Lappland|68.407|18.670|5|21|510|929|N|A|bjorkliden.com
Abisko, Nuolja|Kiruna|Lappland|68.360|18.720|1|2|501|902|N|U|
Dundret|Gällivare|Lappland|67.115|20.590|5|12|326|786|J|A|dundretgallivare.se
Kåbdalis|Jokkmokk|Lappland|66.150|19.990|4|14|210|570|J|A|
Branäs|Torsby|Värmland|60.655|12.930|33|35|415|567|J|A|branas.se
Hovfjället|Torsby|Värmland|60.290|12.980|6|13|152|542|J|A|hovfjallet.se
Järvsöbacken|Ljusdal|Hälsingland|61.705|16.150|9|20|200|370|J|A|jarvsobacken.se
Hassela Ski Resort|Nordanstig|Hälsingland|62.080|16.560|8|18|310|443|J|A|hasselaski.se
Romme Alpin|Borlänge|Dalarna|60.395|15.390|14|34|275|407|J|A|rommealpin.se
Bjursås|Falun|Dalarna|60.745|15.470|10|21|152|370|J|A|
Orsa Grönklitt|Orsa|Dalarna|61.215|14.530|13|24|145|555|J|A|orsagronklitt.se
Säfsen|Ludvika|Dalarna|60.145|14.430|7|19|150|470|J|A|safsen.se
Kungsberget|Sandviken|Gästrikland|60.765|16.470|15|18|200|309|J|A|kungsberget.se
Isaberg|Gislaved|Småland|57.434|13.612|9|12|150|308|J|A|isaberg.com
SkiBikeHike Ulricehamn|Ulricehamn|Västergötland|57.8208|13.4105|7|8|140|304|J|A|skibikehike.se
Vallåsen|Laholm|Halland|56.390|13.080|6|7|140|185|J|A|vallasen.se
Hammarbybacken|Stockholm|Södermanland|59.299|18.095|4|4|82|91|J|A|skistar.com
Gesundaberget|Mora|Dalarna|60.895|14.560|4|11|270|514|J|A|
Tännäskröket|Härjedalen|Härjedalen|62.440|12.690|4|17|245|825|-|A|funasfjallen.se
Kappruet|Härjedalen|Härjedalen|62.700|12.850|2|7|164|856|-|A|funasfjallen.se
Klimpfjäll|Vilhelmina|Lappland|65.055|14.800|3|20|200|812|N|A|
Stora Blåsjön|Strömsund|Jämtland|64.830|14.140|4|9|475|924|N|A|
Edsåsdalen|Åre|Jämtland|63.315|13.090|5|13|180|986|-|A|
Almåsa|Krokom|Jämtland|63.425|14.080|2|9|296|700|J|A|
Galtis|Arjeplog|Lappland|66.110|18.000|3|8|262|782|N|A|
Nalovardo|Sorsele|Lappland|65.560|17.440|3|14|322|744|J|A|
Ammarnäs|Sorsele|Lappland|65.960|16.210|2|10|260|707|N|U|
Jäckvik|Arjeplog|Lappland|66.390|16.970|1|2|355|828|N|U|
Storklinten|Boden|Norrbotten|66.030|21.270|5|18|190|269|J|A|
Ski Sunne|Sunne|Värmland|59.860|13.080|7|10|265|390|J|A|
Valfjället|Eda|Värmland|59.790|12.330|5|12|220|310|J|A|
Hallstaberget, Sollefteå|Sollefteå|Ångermanland|63.175|17.300|4|6|275|335|J|A|
Skuleberget|Kramfors|Ångermanland|63.080|18.365|3|4|255|294|J|A|
Flottsbro|Huddinge|Södermanland|59.228|17.880|3|4|100|103|J|A|flottsbro.se
Rödebybacken|Karlskrona|Blekinge|56.265|15.620|2|1|61|92|J|A|
Fjällberget, Grängesberg|Ludvika|Dalarna|60.085|14.960|1|2|130|469|J|A|
Fornby Klint|Avesta|Dalarna|60.290|16.400|2|3|60|206|J|A|
Gopshus|Mora|Dalarna|61.110|14.310|2|4|180|430|J|A|
Granberget|Leksand|Dalarna|60.780|15.060|3|5|175|440|J|A|
Källviksbacken|Falun|Dalarna|60.590|15.690|2|4|92|225|J|A|
Lindesnäs|Vansbro|Dalarna|60.360|14.480|1|4|50|290|-|A|
Lövåsliften, Grövelsjön|Älvdalen|Dalarna|62.095|12.330|1|2|80|882|N|A|
Nybrobacken|Borlänge|Dalarna|60.500|15.450|3|4|165|331|J|A|
Plättbacken|Borlänge|Dalarna|60.480|15.420|1|1|20|181|N|A|
Ryllshyttebacken|Hedemora|Dalarna|60.310|16.190|2|2|37|238|-|A|
Rättviksbacken|Rättvik|Dalarna|60.880|15.150|2|9|142|372|J|A|
Sirapsbacken, Furudal|Rättvik|Dalarna|61.170|15.140|1|1|32|234|N|A|
Svärdsjöliften|Falun|Dalarna|60.810|15.950|1|3|125|250|-|A|
Uvbergsbacken|Smedjebacken|Dalarna|60.150|15.420|1|2|||J|A|
Åsbobacken|Avesta|Dalarna|60.150|16.180|1|1|52|122|J|A|
Kobacken|Färgelanda|Dalsland|58.570|11.990|1|1|31|126|-|U|
Långevi|Bengtsfors|Dalsland|59.030|12.220|1|1|45|170|-|U|
Åmåls skicenter|Åmål|Dalsland|59.060|12.640|4|4|129|252|J|U|
Bomhusbacken|Gävle|Gästrikland|60.670|17.210|1|1|15|45|N|A|
Hemlingbybacken|Gävle|Gästrikland|60.650|17.160|2|2|36|50|J|A|
Hoforsbacken|Hofors|Gästrikland|60.540|16.290|2|5|85|250|J|A|
Rönnåsbacken|Ockelbo|Gästrikland|60.890|16.700|1|1|73|276|-|U|
Hultagärdsbacken|Hylte|Halland|56.960|13.090|1|2|40|126|J|U|
Trollhöjden, Ullared|Falkenberg|Halland|57.130|12.720|1|3|64|131|J|U|
Unnekullen|Hylte|Halland|56.940|13.520|1|1|27|178|N|U|
Vrenningebacken|Halmstad|Halland|56.810|12.970|1|1|36|63|N|U|
Bolleberget|Bollnäs|Hälsingland|61.340|16.360|3|5|121|229|J|A|
Edsbybacken|Ovanåker|Hälsingland|61.390|15.840|2|5|135|318|J|A|
Furubacken, Los|Ljusdal|Hälsingland|61.740|15.170|1|1|70|434|-|A|
Fågelhällan|Hudiksvall|Hälsingland|61.560|17.010|1|2|70|153|N|U|
Gussibacken|Söderhamn|Hälsingland|61.210|17.110|1|1|39|73|N|U|
Hedebacken, Hudiksvall|Hudiksvall|Hälsingland|61.740|17.110|1|3|50|86|J|A|
Koldemoåsen, Arbrå|Bollnäs|Hälsingland|61.480|16.360|2|2|135|335|J|A|
Björnberget, Sveg|Härjedalen|Härjedalen|62.040|14.300|2|5|200|635|-|A|
Hedebacken, Hede|Härjedalen|Härjedalen|62.420|13.510|1|1|86|527|-|A|
Tänndalsvallen|Härjedalen|Härjedalen|62.540|12.260|1|2|114|874|N|A|funasfjallen.se
Vargen|Härjedalen|Härjedalen|62.650|12.440|1||200|913|-|A|
Dunsjöliften, Ljungdalen|Berg|Jämtland|62.850|12.790|2|9|240|865|-|A|
Forsbacken, Bispfors|Ragunda|Jämtland|63.020|16.610|1|1|70|227|N|U|
Gräftåvallen|Berg|Jämtland|63.010|14.070|3|6|120|785|-|A|
Gustavsbergsbacken, Frösön|Östersund|Jämtland|63.170|14.620|2|2|110|468|J|A|
Ladängen, Frösön|Östersund|Jämtland|63.190|14.600|1|2|72|460|J|A|
Huså|Åre|Jämtland|63.500|13.110|2|6|230|680|-|A|
Jannebacken, Stugun|Ragunda|Jämtland|63.170|15.590|1|1|90|350|N|A|
Kullstaberget, Hammarstrand|Ragunda|Jämtland|63.120|16.370|2|4|220|415|-|A|
Landsomberget, Backe|Strömsund|Jämtland|63.810|16.400|1|2|211|424|-|A|
Litsbacken|Östersund|Jämtland|63.320|14.850|1|1|103|363|J|A|
Mickelbacken, Gällö|Bräcke|Jämtland|62.920|15.230|2|6|125|420|J|A|
Munkflohögen|Östersund|Jämtland|63.500|15.030|1|1|30|457|N|A|
Svedjebacken, Kälarne|Bräcke|Jämtland|62.980|16.080|1|3|94|393|-|U|
Torkilstöten|Berg|Jämtland|62.840|12.560|1|1|98|971|N|U|
Vallberget, Strömsund|Strömsund|Jämtland|63.840|15.560|1|1|67|364|-|A|
Vikberget, Hammerdal|Strömsund|Jämtland|63.580|15.350||||||A|
Vålådalens fjällstation|Åre|Jämtland|63.150|12.960|2|3|140|740|-|A|
Avasaxa|Dorotea|Lappland|64.250|16.420|1|1|100|433|-|U|
Bocksliden|Lycksele|Lappland|64.580|18.690|2|4|147|370|J|U|
Bomyrberget, Vuollerim|Jokkmokk|Lappland|66.430|20.620|1|2|148|210|J|U|
Granbergsbacken|Vilhelmina|Lappland|64.620|16.680|1|2|72|450|-|U|
Luossabacken|Kiruna|Lappland|67.870|20.220|2|4|156|724|-|A|
Porjus|Jokkmokk|Lappland|66.960|19.820|1|1|86|519|-|U|
Prästberget|Arvidsjaur|Lappland|65.600|19.200|1|5|166|554|J|A|
Rävlyan, Fredrika|Åsele|Lappland|64.080|18.410|1|1|27|390|N|U|
Tjamstan|Malå|Lappland|65.180|18.730|4|14|148|469|-|A|
Vittjåkk|Arvidsjaur|Lappland|65.690|18.830|3|12|206|724|N|U|
Åslialiften|Åsele|Lappland|64.170|17.350|2|1|90|429|N|U|
Getberget|Ånge|Medelpad|62.490|16.030|2|2|140|348|J|A|
Nolbybacken|Sundsvall|Medelpad|62.300|17.370|2|4|150|177|J|A|
Sidsjöbacken|Sundsvall|Medelpad|62.375|17.270|2|2|104|175|J|A|
Skönviksbacken|Sundsvall|Medelpad|62.440|17.350|2|1|150|186|N|A|
Södra berget|Sundsvall|Medelpad|62.365|17.310|2|3|154|246|J|A|
Vettenbacken|Sundsvall|Medelpad|62.700|16.800|2|5|134|204|-|A|
Gruvberget|Boden|Norrbotten|65.820|21.690|1|1|30|112|-|U|
Kanisbacken|Älvsbyn|Norrbotten|65.680|21.000|1|4|158|224|J|A|
Lappbergsbacken|Överkalix|Norrbotten|66.330|22.840|1|2|88|263|-|U|
Vallsberget, Lindbäcksstadion|Piteå|Norrbotten|65.310|21.390|2|3|104|115|J|A|
Måttsundsbacken|Luleå|Norrbotten|65.560|21.890|3|3|125|145|-|A|
Ormberget|Luleå|Norrbotten|65.610|22.130|1|1|40|70|-|A|
Pagla|Boden|Norrbotten|65.840|21.680|1|2|47|93|-|A|
Rudträskbacken|Kalix|Norrbotten|65.870|23.120|1|1|62|85|J|A|
Ruskolabacken|Övertorneå|Norrbotten|66.390|23.630|2|3|125|182|-|U|
Rånekölen|Luleå|Norrbotten|65.860|22.290|1|2|30|100|-|U|
Sattajärvi|Pajala|Norrbotten|67.090|23.060|1|4|85|274|N|U|
Svanstein|Övertorneå|Norrbotten|66.650|23.860|5|16|249|335|J|U|
Kvarntorpshögen|Kumla|Närke|59.130|15.280|2|2|100|156|J|A|
Storstenshöjden|Örebro|Närke|59.310|14.890|6|8|105|281|J|U|
Sörbybacken|Örebro|Närke|59.250|15.230|1|1|28|57|-|U|
Klinten|Osby|Skåne|56.380|13.990|1|1|35|112|-|U|
Ornahög, Brösarp|Tomelilla|Skåne|55.730|14.100|1|1|27|95|N|U|
Vångabacken|Kristianstad|Skåne|56.180|14.360|2|3|117|139|J|A|
Åkarpsbacken|Simrishamn|Skåne|55.640|14.130|1|1|28|144|N|U|
Aboda Klint|Högsby|Småland|57.080|16.090|2|3|45|156|J|U|
Alandsrydsbacken|Värnamo|Småland|57.180|14.040|1|1|33|195|J|A|
Dackestupet|Hultsfred|Småland|57.320|15.580|3|3|65|190|J|A|
Hanaslöv|Alvesta|Småland|56.900|14.480|2|4|70|260|J|A|
Hjortberget|Oskarshamn|Småland|57.270|16.430|1|3|41|43|J|A|
Högagärdebacken|Sävsjö|Småland|57.400|14.660|1|1|45|274|J|A|
Jularpsbacken|Aneby|Småland|57.840|14.810|1|1|27|216|-|U|
Järabacken|Jönköping|Småland|57.750|14.140|1|2|73|260|J|A|
Kettilsås|Vetlanda|Småland|57.430|15.080|3|3|78|284|J|A|
Kyllåsbacken|Vaggeryd|Småland|57.500|14.130|1|1|65|269|J|A|
Lövhult|Nässjö|Småland|57.640|14.640|2|3|36|306|J|A|
Myrebobacken|Ljungby|Småland|56.830|13.940|1|1|30|177|J|U|
Odensvi|Västervik|Småland|57.790|16.240|1|1|37|125|-|U|
Strutsabacken, Huskvarna|Jönköping|Småland|57.790|14.280|1|2|75|244|J|A|
Svartbäcksmåla|Nybro|Småland|56.750|15.900|3|3|32|108|J|A|
Valbacken, Ingatorp|Eksjö|Småland|57.650|15.410|2|4|70|268|J|A|
Brukets skidbacke|Järfälla|Uppland|59.420|17.780|1|5|55|60|J|A|
Ekebyhovsbacken|Ekerö|Uppland|59.290|17.790|2|4|79|82|J|A|
Ekholmsnäsbacken|Lidingö|Uppland|59.340|18.190|2|2|65|69|J|A|
Fregattbacken|Nacka|Södermanland|59.330|18.260|1|1|32|48|N|U|
Humbacken|Sigtuna|Uppland|59.620|17.740|1|1|29|38|J|A|
Lida|Botkyrka|Södermanland|59.170|17.880|2|1|45|80|-|A|
Ragnhildsborgsbacken|Södertälje|Södermanland|59.220|17.640|1|1|44|59|J|A|
Saltsjöbadens vinterstadion|Nacka|Södermanland|59.280|18.270|1|2|60|60|J|A|
Väsjöbacken|Sollentuna|Uppland|59.460|17.990|6|4|78|98|J|A|
Båsenbergabacken|Vingåker|Södermanland|58.990|15.900|1|4|36|82|J|A|
Malmabacken|Flen|Södermanland|59.140|16.730|2|3|38|80|J|A|
Ryssbergsbacken|Nyköping|Södermanland|58.750|17.080|1|1|51|53|J|A|
Spökbacken|Katrineholm|Södermanland|59.010|16.350|1|3|44|75|J|A|
Trosabacken|Trosa|Södermanland|58.900|17.540|1|1|38|54|J|A|
Vilstabacken|Eskilstuna|Södermanland|59.350|16.500|1||31||-|A|
Björklinge|Uppsala|Uppland|60.040|17.550|1|1|20|45|-|A|
Kvisthamrabacken|Norrtälje|Uppland|59.760|18.740|1|3|43|44|J|A|
Skattmansöbacken|Enköping|Uppland|59.840|17.060|2|1|48|63|-|U|
Sunnerstabacken|Uppsala|Uppland|59.790|17.650|2|3|27|41|J|A|
Söderforsbacken|Tierp|Uppland|60.380|17.240|1|1|20|70|J|U|
Bålsta Ski Center|Håbo|Uppland|59.570|17.530|2|2|55||J|A|
Bryngfjorden|Karlstad|Värmland|59.460|13.430|1|1|48|100|J|A|
Damshöjden|Filipstad|Värmland|59.720|14.160|1|2|84|270|J|A|
Dömlebacken|Forshaga|Värmland|59.610|13.460|1|1|61|133|J|A|
Ekesberget|Hagfors|Värmland|60.180|13.490|2|5|106|267|-|A|
Frykstabacken|Kil|Värmland|59.530|13.330|2|4|60|127|J|A|
Lesjöfors|Filipstad|Värmland|59.980|14.180|1|1|86|368|J|A|
Långberget|Torsby|Värmland|60.790|12.750|1|2|30|600|-|A|
Rackstadbacken|Arvika|Värmland|59.690|12.620|1|1|99|197|J|A|
Ålviksbacken|Grums|Värmland|59.360|13.090|2|4|62|112|J|A|
Årjängsbacken|Årjäng|Värmland|59.400|12.130|1|2|81|222|J|A|
Bräntberget|Umeå|Västerbotten|63.840|20.300|2|3|46|83|J|A|
Buberget|Vindeln|Västerbotten|64.200|19.700|4|5|108|298|-|A|
Bygdsiljum|Skellefteå|Västerbotten|64.340|20.510|5|12|113|240|J|A|
Kassjöbacken|Umeå|Västerbotten|63.900|20.060|2|2|95|184|-|U|
Klutmarksbacken|Skellefteå|Västerbotten|64.720|20.760|2|3|100|168|J|A|
Middagsberget|Vännäs|Västerbotten|63.890|19.770|2|2|112|195|J|A|
Omberget|Umeå|Västerbotten|63.710|20.380|1|1|35|38|-|U|
Solia|Norsjö|Västerbotten|64.910|19.460|1|1|103|428|-|U|
Storklinta|Skellefteå|Västerbotten|65.080|20.120|3|5|182|516|J|A|
Vitberget|Skellefteå|Västerbotten|64.770|20.970|2|1|90|139|J|A|
Alebacken|Ale|Västergötland|57.930|12.090|3|3|54|69|J|A|
Billingebacken|Skövde|Västergötland|58.400|13.820|2|1|90|284|J|A|
Bollekollen|Bollebygd|Västergötland|57.680|12.570|2|4|97|154|J|A|
Brudarebacken|Göteborg|Västergötland|57.690|12.040|2|2|42|116|J|A|
Falköping Alpin, Mösseberg|Falköping|Västergötland|58.180|13.530|3|4|67|308|J|A|
Mullsjö Alpin|Mullsjö|Västergötland|57.910|13.890|5|7|95|328|J|A|
Stenkällegården|Karlsborg|Västergötland|58.640|14.400|3|3|63|170|J|U|
Tidaholmsbacken|Tidaholm|Västergötland|58.190|13.970|1|1|50|197|J|U|
Västerlidsbacken|Svenljunga|Västergötland|57.480|13.120|1|1|75|243|-|U|
Björnöbacken|Västerås|Västmanland|59.550|16.530|2|1|30|33|J|U|
Klackbergsbacken|Norberg|Västmanland|60.080|15.900|1|2|54|199|J|A|
Källfallet|Skinnskatteberg|Västmanland|59.810|15.540|1|1|31|211|J|U|
Salbohed|Sala|Västmanland|59.920|16.350|1|1|22|92|N|U|
Teknikbacken, Arboga|Arboga|Västmanland|59.380|15.860|2|2|56|66|J|A|
Teknikbacken, Hallstahammar|Hallstahammar|Västmanland|59.620|16.230|1|1|28|70|-|U|
Vedbobacken|Västerås|Västmanland|59.640|16.580|3|5|44|70|J|A|
Agnäsbacken|Bjurholm|Ångermanland|63.810|19.180|3|10|160|275|-|A|
Bjästabacken|Örnsköldsvik|Ångermanland|63.200|18.500|3|5|150|173|J|A|
Junsele|Sollefteå|Ångermanland|63.690|16.900|2|3|92|323|-|A|
Latbergsbacken|Kramfors|Ångermanland|62.930|17.760|1|3|110|146|J|A|
Näsåker|Sollefteå|Ångermanland|63.440|16.900|1|1|48|208|-|U|
Rågåsen, Ramsele|Sollefteå|Ångermanland|63.540|16.470|1|2|74|281|-|U|
Solbergsbacken|Örnsköldsvik|Ångermanland|63.790|17.640|3|6|219|578|-|A|
Tåsjöbacken|Strömsund|Ångermanland|64.210|15.930|1|1|250|598|-|U|
Vårdkasbacken|Härnösand|Ångermanland|62.640|17.960|3|6|103|175|J|A|
Ålidberget|Nordmaling|Ångermanland|63.570|19.480|2|2|112|217|-|U|
Åsbacken|Örnsköldsvik|Ångermanland|63.290|18.740|3|4|110|145|J|A|
Asbybacken|Ydre|Östergötland|57.920|15.200|2|3|69|224|J|A|
Ombergsliden|Ödeshög|Östergötland|58.300|14.650|2|2|72|205|J|A|
Svedjebacken, Valdemarsvik|Valdemarsvik|Östergötland|58.200|16.590|1|1|||-|U|
Uttersbergsbacken|Norrköping|Östergötland|58.670|16.400|1|2|25|46|N|U|
Yxbacken|Norrköping|Östergötland|58.660|16.190|3|3|104|118|J|A|`;
/* Fördjupning. x beskrivning, o offpist, b boende, m mat, r resa, l längd, t taggar, d dagskort, v 6 dagar, p premiär, w viktigt, q prioritet */
const T={barn:'Barnfamilj',park:'Park och freestyle',off:'Offpist',natt:'Afterski',sno:'Snösäkert',langd:'Längdåkning',tag:'Tåg nära',dag:'Dagstur',lugn:'Lugnt',bill:'Lägre pris',sen:'Lång säsong'};
const G={
'Åre':{q:1,t:['off','natt','tag','langd','sen'],d:835,v:4078,p:'11 december 2026 till 2 maj 2027',x:'Landets största fallhöjd, mest variation och en riktig fjällby med tågstation. Åre by passar vana åkare, Björnen är byggt för barn. I vinter är 1000-metersliften tillbaka och ger åkning från 1 319 meter.',o:'Störst utbud i landet: ravinerna under toppen, Tväråvalvet och Baksidan mot Huså. Terrängen är lavinfarlig. Ta en lokal guide om du inte kan läsa den själv.',b:'Holiday Club och Hotell Åregården i byn, Fjällgården i backen, Copperhill Mountain Lodge på Förberget. Lägenheter och stugor i Björnen, Duved och Tegefjäll.',m:'Buustamons fjällgård i skogen, Hummelstugan på fjället, våfflor i Ullådalen och ett stort utbud av krogar kring torget. Afterski på Fjällgården.',r:'Dag- och nattåg till Åre station. Flyg till Östersund och buss drygt en timme.',l:'Spår i Björnen, Ullådalen och Duved.'},
'Duved och Tegefjäll':{q:3,t:['barn','tag','bill'],d:495,v:2595,p:'18 december 2026',x:'Lugnare del av Åresystemet med långa blå och röda pister. Ett eget områdespass är klart billigare än hela Åre.',b:'Stugor och lägenheter nära pisterna.',m:'Värmestugor i backen, större utbud i Åre by.',r:'Nattåget från Stockholm slutar i Duved.'},
'Lindvallen':{q:1,t:['barn','natt','langd','dag'],d:715,v:3473,p:'27 november 2026 till 18 april 2027',x:'Sälens största område, med breda pister, stora barnområden och mycket att göra vid sidan av åkningen. Nya Jullan är en 16 hektar stor pist.',b:'SkiStar Lodge och Experium vid torget, plus tusentals stugor.',m:'Restauranger och afterski vid Experiumtorget och Gustavtorget.',r:'Bil fem till sex timmar från Stockholm och Göteborg. Tåg till Mora och buss. Flyg till Scandinavian Mountains Airport.',l:'Stora system vid Lindvallen och Högfjället.'},
'Högfjället':{q:3,t:['barn','langd','bill'],d:295,v:1495,p:'11 december 2026 till 11 april 2027',x:'Litet, snällt område högt på fjället. Priset gäller områdespasset som bara omfattar Högfjället.',b:'Klassiska Sälens Högfjällshotell.',m:'Hotellets restauranger och spa.',r:'Bil fem till sex timmar från Stockholm och Göteborg, via Sälens by. Tåg till Mora och buss. Flyg till Scandinavian Mountains Airport.',l:'Direkt ut på kalfjället.'},
'Tandådalen':{q:2,t:['park','natt','langd'],d:715,v:3473,p:'11 december 2026 till 11 april 2027',x:'Varierat berg med bra park och livlig afterski. Hänger ihop med Hundfjället.',b:'Fjällhotell, lägenheter och stugor vid liften.',m:'Wärdshuset och flera afterskiställen.',r:'Bil fem till sex timmar från Stockholm och Göteborg, cirka två mil längre in än Lindvallen. Tåg till Mora och buss. Flyg till Scandinavian Mountains Airport.'},
'Hundfjället':{q:2,t:['barn'],d:715,v:3473,p:'11 december 2026 till 11 april 2027',x:'Här ligger både Trollskogen för de minsta och Väggen, en av landets brantaste pister.',b:'SkiStar Lodge Hundfjället vid torget och stugor omkring.',m:'Restauranger vid Hundfjällstorget.',r:'Bil fem till sex timmar från Stockholm och Göteborg, förbi Tandådalen. Tåg till Mora och buss. Flyg till Scandinavian Mountains Airport.'},
'Stöten':{q:2,t:['barn','natt'],d:636,v:2995,p:'10 december 2026 till 11 april 2027',x:'Familjeägt berg med Sälens största fallhöjd. En ny sexstolslift och ett ombyggt skidtorg är nyheter i vinter.',b:'Ski Lodge Stöten och stugor nära pisten.',m:'Restauranger på torget och i backen, Granfjällsstugan nås på längdskidor.',r:'Längst norrut i Sälen, nära norska gränsen och flygplatsen.'},
'Kläppen':{q:2,t:['park','barn'],d:690,v:3290,p:'11 december 2026 till 4 april 2027',x:'En av Europas mest kända snowparker och samtidigt ett omtyckt familjeberg.',b:'Lägenheter och stugor med korta avstånd.',m:'Restauranger och pizzeria vid torget.',r:'Söder om Sälens by, därför några mil kortare från söder.'},
'Idre Fjäll':{q:1,t:['barn','langd','sno'],d:671,v:2827,p:'19 december 2026 till 4 april 2027',x:'Fyra väderstreck runt samma berg, så det finns nästan alltid lä. Allt nås från hotell och stugor.',b:'Pernilla Wiberg Hotel och stugor, mycket ski-in ski-out.',m:'Restauranger på torget och värmestugor runt berget.',r:'Bil sex till sju timmar från Stockholm. Tåg till Mora och buss.',l:'Mycket välskött system med konstsnö tidigt på säsongen.'},
'Idre Himmelfjäll':{q:2,t:['barn'],d:560,v:2420,p:'19 december 2026 till 4 april 2027',x:'Sveriges nyaste större skidort med moderna liftar och breda pister. Inför i vinter har orten byggt ut med ett nytt område i söder: sju nya nedfarter och sexstolsliften Sydexpressen.',b:'Nybyggda stugor och lägenheter vid pisten.',m:'Restaurang vid torget.',r:'Någon mil från Idre Fjäll.'},
'Fjätervålen':{q:3,t:['lugn','bill','off'],d:441,v:2151,p:'19 december 2026, preliminärt',x:'Litet, brant och naturskönt med gott om skog.',b:'Stugor och ställplatser.',m:'Värmestuga och restaurang vid liften.',r:'Cirka två mil nordost om Idre.'},
'Vemdalsskalet':{q:1,t:['natt','langd','barn'],d:721,v:3512,p:'21 november 2026 till 18 april 2027',x:'Mitten i Vemdalens tre områden, med genuin afterski och bra skidskola.',b:'Vemdalsskalets Högfjällshotell och stugor.',m:'Högfjällshotellets afterski är en institution.',r:'Snälltågets nattåg till Röjan med transfer, eller tåg till Östersund och buss 164.',l:'Välskötta fjällspår mot Björnrike och Klövsjö.'},
'Björnrike':{q:2,t:['barn'],d:721,v:3512,p:'18 december 2026 till 11 april 2027',x:'Familjeområde med snälla pister och stort barnområde.',b:'Stugor och lägenheter med liften utanför dörren.',m:'Restauranger vid Björntorget.',r:'Samma liftkort som Vemdalsskalet, skidbuss mellan områdena.'},
'Klövsjö och Storhogna':{q:2,t:['bill','langd','lugn'],d:395,v:1995,p:'18 december 2026',x:'Två lugna områden med vida vyer och ett billigt eget områdespass.',b:'Storhogna Högfjällshotell med spa, stugor i Klövsjö.',m:'Hotellrestaurang och värmestugor.',r:'Nattåg till Röjan, sedan kort transfer.'},
'Lofsdalen':{q:2,t:['off','lugn','bill'],d:540,v:2310,p:'11 december 2026 till 11 april 2027',x:'En av landets största fallhöjder och sällan långa köer. Bra för blandade familjer.',o:'Topptursåkning och skog på Hovärken.',b:'Fjällhotell och många privata stugor.',m:'Krogar i byn och på fjället.',r:'Bil via Sveg. Tåget går inte hela vägen.'},
'Ramundberget':{q:2,t:['off','langd','sno','lugn'],d:655,v:3130,p:'19 december 2026',x:'Snörikt berg i Funäsfjällen med familjär stämning och stora längdspår.',o:'Lättillgängliga raviner och ripor runt berget. Lavinfara förekommer.',b:'Ramundbergets Fjällgård och stugor.',m:'Fjällgårdens kök och våffelstugor längs lederna.',r:'Bil, eller buss från Östersund och Röros.',l:'Del av Funäsfjällens stora sammanhängande spår- och ledsystem.'},
'Tänndalen':{q:2,t:['sno','off','barn'],d:655,v:3130,p:'24 oktober 2026',x:'Hög höjd ger tidig start. Åkning på båda sidor av dalen på samma liftkort som resten av Funäsfjällen.',o:'Öppna fjällsidor och bra toppturer från dalen.',b:'Hotell Tänndalen och Hamrafjällets Högfjällshotell.',m:'Hotellens restauranger och värmestugor.',r:'Någon mil väster om Funäsdalen.',l:'Tidig natursnö på fjället.'},
'Funäsdalsberget':{q:2,t:['barn','off'],d:655,v:3130,p:'18 december 2026, preliminärt',x:'Gondol mitt i byn, med mataffär, krogar och museum på gångavstånd.',b:'Hotell och lägenheter i Funäsdalens by.',m:'Störst krogutbud i Funäsfjällen.',r:'Buss från Östersund och Röros.'},
'Bydalsfjällen':{q:2,t:['off','lugn','bill'],d:440,v:2075,x:'Tre små områden med stor offpistprofil och avspänd stämning.',o:'Dromskåran är en svensk klassiker. Brant och lavinfarligt, åk med guide.',b:'Stugor och mindre hotell i Bydalen och Höglekardalen.',m:'Fjällkrogar och våfflor.',r:'Sju mil väster om Östersund.'},
'Trillevallen':{q:3,t:['lugn','barn','bill'],d:485,v:2330,p:'19 december 2026, preliminärt',x:'Litet familjeberg i Undersåker, högt beläget och utan stress.',b:'Högfjällshotell och stugor.',m:'Hotellets restaurang.',r:'Tåg till Undersåker och transfer.'},
'Storlien':{q:3,t:['tag','langd','lugn','bill'],d:465,v:2270,x:'Klassisk ort vid norska gränsen med snäll åkning och mycket snö.',b:'Storliens Högfjällshotell och stugor.',m:'Hotellet och små krogar i byn.',r:'Tågstation i byn.',l:'Fina turer på kalfjället.'},
'Hemavan':{q:1,t:['off','sno','sen'],d:665,v:2955,p:'27 november 2026, preliminärt',x:'Stort nordligt system med gondol och nära 700 meters fallhöjd. Södra änden av Kungsleden.',o:'Stora öppna fjällsidor, toppturer och heliski i området.',b:'Hotell och stugor i byn.',m:'Fjällkrogar i byn och Sånninggården norrut.',r:'Flyg till Hemavan från Stockholm, eller tåg till Umeå och buss.'},
'Tärnaby':{q:3,t:['lugn'],d:665,v:2955,p:'24 oktober 2026, preliminärt',x:'Hembygd för Ingemar Stenmark, Anja Pärson och Stig Strand. Samma liftkort som Hemavan.',b:'Hotell och stugor.',m:'Krogar i byn.',r:'Cirka två mil från Hemavan.'},
'Kittelfjäll':{q:1,t:['off','lugn','sno'],d:540,v:2075,p:'28 november 2026, preliminärt',x:'Offpiståkarnas favorit i södra Lappland, med brant terräng direkt från liften.',o:'Huvuddelen av åkningen är opistad. Heliski finns. Kräver lavinutrustning och kunskap.',b:'Hotell Kittelfjäll och stugor.',m:'Hotellets restaurang och afterski.',r:'Flyg till Vilhelmina eller Hemavan, sedan bil.'},
'Borgafjäll':{q:2,t:['off','lugn','bill'],d:462,v:1963,p:'11 december 2026, preliminärt',x:'Litet liftsystem men stora fjäll, populärt för topptur och skoter.',o:'Lättillgänglig terräng ovanför liftarna.',b:'Hotell Borgafjäll, ritat av Ralph Erskine.',m:'Hotellrestaurang.',r:'Tio mil väster om Dorotea.'},
'Riksgränsen':{q:1,t:['off','sen','tag','sno'],d:546,v:2673,p:'18 februari till 23 maj 2027',x:'Vårvinterns huvudort, med skidåkning långt in i maj när nätterna är ljusa. Säsongen börjar i februari, när ljuset är tillbaka.',o:'Hela berget är en lekplats. Prognos för lavinfara finns på lavinprognoser.se från 15 januari.',b:'Hotell Riksgränsen, Meteorologen och Niehku Mountain Villa.',m:'Hotellens restauranger och afterski på Grönan.',r:'Nattåg till egen station, eller flyg till Kiruna och tåg eller bil.'},
'Björkliden':{q:2,t:['off','tag','sen'],d:546,v:2673,p:'4 februari 2027, preliminärt',x:'Utsikt mot Lapporten och Torneträsk. Delar liftkort och ägare med Riksgränsen.',o:'Turer mot Låktatjåkko, Sveriges högst belägna fjällstation.',b:'Hotell Fjället och stugor.',m:'Våfflor på Låktatjåkko.',r:'Egen tågstation på linjen Kiruna till Narvik.'},
'Dundret':{q:2,t:['tag','sno'],d:450,v:2250,p:'28 november 2026, preliminärt',x:'Fjäll alldeles intill Gällivare, med tidig säsong och chans till norrsken.',b:'Hotell och stugor på fjället eller i staden.',m:'Restaurang på området.',r:'Nattåg eller flyg till Gällivare.'},
'Kåbdalis':{q:3,t:['sno','barn'],d:450,v:1850,p:'17 oktober 2026',x:'Tidigast i landet i höst, med premiär redan i oktober.',b:'Stugor och ställplatser.',m:'Restaurang vid backen.',r:'Mellan Jokkmokk och Arvidsjaur.'},
'Branäs':{q:1,t:['barn','dag'],d:595,v:2710,p:'11 december 2026 till 4 april 2027',x:'Värmlands stora familjeberg med ski-in ski-out och lång erfarenhet av barnfamiljer.',b:'Stugor och lägenheter på toppen och vid dalen.',m:'Familjerestauranger på torget.',r:'Bil cirka fyra och en halv timme från Göteborg.'},
'Hovfjället':{q:3,t:['barn','langd','lugn'],d:495,v:1900,p:'19 december 2026 till 28 mars 2027',x:'Litet och tryggt, ett av landets sydligaste fjäll.',b:'Stugor nära backen.',m:'Restaurang på området.',r:'Norr om Torsby, nära skidtunneln.',l:'Bra spår och skidtunnel i Torsby.'},
'Järvsöbacken':{q:2,t:['barn','tag','dag'],d:495,v:2090,p:'18 december 2026, preliminärt',x:'Utsikt över Ljusnan och en trivsam by nedanför. Bra första skidresa.',b:'Järvsöbaden, hotell i byn och stugor vid backen.',m:'Gårdskrogar och restaurang på toppen.',r:'Tåg till Järvsö och nära till liften.'},
'Hassela Ski Resort':{q:3,t:['barn','dag','bill'],d:480,v:2040,p:'5 december 2026, preliminärt',x:'Stor fallhöjd för att inte ligga i fjällen.',b:'Stugor och hotell vid backen.',m:'Restaurang på området.',r:'Tre timmar från Stockholm.'},
'Romme Alpin':{q:1,t:['dag','barn','park'],d:625,v:2590,p:'19 december 2026',x:'Sveriges stora dagsturberg, med många expressliftar och två och en halv timme från Stockholm.',b:'Eget hotell och hotell i Borlänge.',m:'Flera serveringar och matsäcksstugor.',r:'Dagsbussar från Stockholm och Mälardalen. Tåg till Borlänge.'},
'Bjursås':{q:3,t:['barn','langd','dag'],d:545,v:2225,p:'18 december 2026, preliminärt',x:'Överskådligt familjeberg utanför Falun.',b:'Stugor, hotell och camping.',m:'Restauranger på berget.',r:'Två mil från Falun.'},
'Orsa Grönklitt':{q:2,t:['barn','langd'],d:615,v:2710,p:'5 december 2026, preliminärt',x:'Snäll åkning, mycket längd och stugor nära både backe och spår.',b:'Stugor, vandrarhem och camping.',m:'Värdshus på området.',r:'Tåg till Mora, sedan bil eller buss.',l:'Tillhör landets bättre system.'},
'Säfsen':{q:3,t:['barn','dag','langd'],d:535,v:2097,x:'Familjeort i södra Dalarna med både backar och längdspår.',b:'Stugby och hotell.',m:'Restauranger i anläggningen.',r:'Cirka tre timmar från Stockholm.'},
'Kungsberget':{q:1,ps:'Helgdag. Vardag 540 kr.',t:['dag','barn'],d:575,v:2205,p:'11 december 2026',x:'Två timmar från Stockholm med expresslift och välskötta pister. Sara Hectors hemmaberg.',b:'Lägenheter och stugor vid berget.',m:'Restauranger och matsäcksstugor.',r:'Dagsbussar från Stockholm. Bil via Sandviken.'},
'Isaberg':{q:1,t:['dag','barn'],d:535,v:2675,x:'Södra Sveriges klassiska skidanläggning vid Hestra, med expresslift och hyrstugor.',b:'Stugor, camping och hotell i närheten.',m:'Restauranger på området.',r:'Cirka en timme från Jönköping och två från Göteborg. Tåg till Hestra.'},
'SkiBikeHike Ulricehamn':{q:1,t:['dag','barn','park'],d:600,ps:'Vuxen på plats. Förbokat 480 kr. Ungdom 7–14 år 410 kr och barn 1–6 år 150 kr förbokat.',p:'I drift, säsongen 2026/27',x:'Skidanläggningen strax norr om Ulricehamn, i västgötsk skogsbygd. Åtta backar från gröna till röda, stor snowpark, funride, pulkabacke och skidskola. På sommaren blir berget cykelpark.',f:[['Backar','Lilla Gläntan, Stora Gläntan, Soldagsbacken, Kullabacken, Vist, Fun Ride, Ulricabacken och Bogebacken (snowpark)'],['Liftar','Gläntan, Ätran, Vist, Bogeliften, Parken och Stigen (rullband)'],['Jullov, 21 dec till 10 jan','Alla dagar 9–16, onsdag och fredag till 20. Stängt på julafton. Ingen kvällsåkning 23 och 25 december eller 1 januari.'],['Från 11 januari','Onsdag och fredag 9–20, torsdag, lördag och söndag 9–16. Måndag och tisdag stängt.'],['Sportlov, vecka 7–8','Alla dagar 9–16, onsdag och fredag till 20.'],['Kvällspass vuxen','400 kr på plats, 320 kr förbokat. På onsdagar halva priset av det du betalar på plats. Barn 1–6 år åker gratis på fredagskvällar.'],['Kortet','Alla skipass laddas på ett Ski Data Card, 60 kr.'],['Hyra helt paket, en dag','Vuxen 395 kr, ungdom 295 kr, barn 235 kr.'],['Evenemang','SM i skicross 3–4 april 2027.'],['Telefon','0321-345 245']],b:'Samarbetshotell några minuter bort, paket från 1 580 kr enligt anläggningen. Ställplatser finns vid backen.',m:'Restaurang Dalstugan mitt i backen, snabbmat i Dalfickan, värmestuga och grillplatser för egen mat.',r:'Cirka tio mil från Göteborg via riksväg 40, en till en och en halv timme med bil.',l:'Lassalyckans skidstadion ligger i Ulricehamn.',w:'Fallhöjden är 140 meter enligt anläggningen. Andra mätningar anger omkring 110 meter.'},
'Vallåsen':{q:2,t:['dag'],x:'Sydsveriges stora backe på Hallandsåsen. Säsongen beror helt på kylan.',b:'Stugor och hotell i Våxtorp och Laholm.',m:'Restaurang vid backen.',r:'Cirka en och en halv timme från Malmö.'},
'Hammarbybacken':{q:2,t:['dag','tag'],d:354,x:'Skidåkning med utsikt över Stockholm, perfekt efter jobbet.',b:'Stockholms hela hotellutbud.',m:'Servering vid backen, krogar i Hammarby sjöstad.',r:'Tvärbana eller tunnelbana och promenad.'},
'Gesundaberget':{q:3,t:['barn','dag','bill'],d:425,v:1925,x:'Storslagen utsikt över Siljan. Öppnade igen 2025.',b:'Stugor och hotell i Mora.',m:'Servering vid backen.',r:'Cirka två mil från Mora.'},
'Tännäskröket':{q:3,t:['lugn'],d:655,v:3130,p:'19 december 2026, preliminärt',x:'Funäsfjällens lugnaste område, på samma liftkort.',b:'Stugor och hotell vid backen.',m:'Restaurang på hotellet.',r:'Söder om Funäsdalen.'},
'Kappruet':{q:4,t:['lugn','bill'],d:465,v:1995,x:'Litet och personligt i Messlingen, med enkel charm.',b:'Stugor i Messlingen.',m:'Våffelstuga.',r:'Öster om Funäsdalen.'},
'Klimpfjäll':{q:4,t:['off','lugn'],x:'Snörik by vid Vildmarksvägen, nära gränsen till Norge.',b:'Stugor och hotell.',m:'Hotellrestaurang.',r:'Väster om Vilhelmina.'},
'Stora Blåsjön':{q:4,t:['off','lugn','sno'],p:'1 februari 2027, preliminärt',x:'Stor fallhöjd och natursnö längst upp i Jämtland.',b:'Stugor vid sjön.',m:'Enkel servering.',r:'Längs Vildmarksvägen, norr om Gäddede.'},
'Galtis':{q:4,t:['lugn','bill'],d:400,v:1650,p:'27 december 2026, preliminärt',x:'Liten fjällanläggning vid Arjeplog.',r:'Drygt en mil från Arjeplog.'},
'Nalovardo':{q:4,t:['lugn','bill'],d:420,v:1770,p:'12 december 2026, preliminärt',x:'Över 300 meters fallhöjd utan köer, nära Sorsele.'},
'Almåsa':{q:4,t:['bill'],d:260,ps:'Sju dagar 1 650 kr',x:'Brant tävlingsbacke väster om Östersund med ett av landets lägsta dagspriser.'}
};
const LAND=[[20.55,69.06],[20.06,69.05],[20.31,68.92],[20.33,68.8],[20.06,68.59],[20.22,68.49],[19.91,68.36],[18.98,68.52],[18.4,68.58],[18.13,68.54],[18.1,68.4],[18.15,68.19],[17.9,67.97],[17.28,68.12],[16.74,67.92],[16.56,67.65],[16.41,67.53],[16.15,67.52],[16.08,67.43],[16.41,67.2],[16.39,67.05],[16.03,66.91],[15.38,66.48],[15.49,66.28],[15.03,66.15],[14.52,66.13],[14.62,65.81],[14.5,65.52],[14.5,65.31],[14.32,65.12],[13.97,64.85],[13.66,64.58],[13.89,64.5],[14.12,64.46],[14.15,64.18],[13.99,64.01],[13.21,64.1],[12.92,64.06],[12.68,63.97],[12.33,63.73],[12.15,63.59],[12.2,63.46],[11.98,63.27],[12.22,63],[12.07,62.9],[12.14,62.75],[12.05,62.61],[12.29,62.3],[12.14,61.72],[12.42,61.56],[12.58,61.57],[12.87,61.36],[12.81,61.21],[12.69,61.06],[12.22,61.02],[12.33,60.89],[12.39,60.73],[12.52,60.6],[12.61,60.4],[12.5,60.32],[12.54,60.19],[12.34,59.97],[12.16,59.89],[11.84,59.85],[11.93,59.69],[11.7,59.61],[11.82,59.33],[11.78,59.09],[11.66,58.92],[11.46,58.89],[11.4,59.05],[11.33,59.11],[11.16,59.08],[11.11,59.01],[10.96,58.88],[11.1,58.8],[11.14,58.69],[11.03,58.6],[11.23,58.47],[11.14,58.37],[11.32,58.24],[11.3,58.09],[11.42,58.05],[11.53,57.9],[11.58,57.72],[11.7,57.61],[11.72,57.5],[11.86,57.48],[11.91,57.29],[12.04,57.31],[12.16,57.12],[12.31,56.98],[12.41,56.89],[12.55,56.79],[12.66,56.65],[12.88,56.6],[12.86,56.46],[12.61,56.45],[12.77,56.26],[12.41,56.33],[12.54,56.13],[12.72,55.97],[12.79,55.84],[12.89,55.73],[13.02,55.67],[12.88,55.58],[12.89,55.47],[12.76,55.38],[13.14,55.33],[13.88,55.41],[14.18,55.36],[14.37,55.48],[14.23,55.74],[14.38,55.91],[14.65,55.97],[14.89,56.01],[14.75,56.13],[15.26,56.12],[15.71,56.02],[15.86,56.03],[16.06,56.19],[16.18,56.41],[16.4,56.68],[16.51,56.82],[16.6,57],[16.65,57.14],[16.54,57.23],[16.67,57.27],[16.67,57.38],[16.81,57.53],[16.77,57.65],[16.84,57.7],[16.89,57.99],[16.91,58.14],[17.04,58.17],[17.08,58.38],[17.06,58.5],[16.93,58.58],[17.17,58.62],[17.36,58.72],[17.48,58.65],[17.62,58.79],[17.82,58.74],[17.98,58.83],[18.29,58.89],[18.59,58.96],[18.78,59.1],[18.91,59.22],[19.09,59.28],[19.08,59.42],[19.13,59.56],[19.37,59.59],[19.46,59.74],[19.19,59.81],[19.01,59.93],[18.86,60.13],[18.95,60.28],[18.64,60.32],[18.67,60.43],[18.47,60.54],[18.32,60.44],[18.05,60.62],[17.72,60.6],[17.45,60.7],[17.58,60.75],[17.38,60.83],[17.27,60.96],[17.38,61.13],[17.29,61.2],[17.37,61.37],[17.23,61.48],[17.53,61.51],[17.43,61.59],[17.58,61.7],[17.45,61.77],[17.41,61.9],[17.58,61.95],[17.5,62.06],[17.62,62.18],[17.77,62.21],[17.49,62.32],[17.78,62.42],[17.92,62.5],[18.13,62.6],[18.29,62.79],[18.51,62.88],[18.68,62.99],[18.86,63.12],[19.11,63.2],[19.29,63.32],[19.33,63.43],[19.64,63.41],[19.92,63.46],[20.06,63.57],[20.34,63.63],[20.6,63.72],[20.8,63.82],[20.93,63.97],[21.06,64.15],[21.38,64.27],[21.66,64.43],[21.55,64.59],[21.33,64.64],[21.37,64.7],[21.19,64.8],[21.34,64.88],[21.43,64.99],[21.65,65.07],[21.88,65.1],[21.98,65.17],[21.9,65.25],[21.96,65.33],[22.18,65.38],[22.45,65.34],[22.56,65.41],[22.4,65.47],[22.76,65.45],[22.84,65.55],[22.67,65.63],[22.85,65.69],[23.08,65.61],[23.19,65.7],[23.61,65.73],[23.75,65.64],[23.81,65.56],[24.16,65.61],[24.17,65.73],[24.15,65.86],[24.05,65.97],[23.94,66.08],[23.92,66.16],[23.69,66.23],[23.65,66.31],[23.65,66.46],[23.89,66.59],[23.88,66.76],[23.99,66.82],[23.86,66.93],[23.66,67.08],[23.57,67.26],[23.77,67.34],[23.76,67.43],[23.42,67.47],[23.55,67.62],[23.49,67.79],[23.66,67.93],[23.47,68.02],[23.26,68.16],[23.14,68.18],[23.15,68.24],[22.91,68.34],[22.65,68.41],[22.35,68.48],[22.04,68.48],[21.7,68.6],[21.42,68.7],[21.39,68.76],[21.19,68.83],[21,68.9],[20.88,68.92],[20.91,68.97]];
const ISL=[[[16.39,56.2],[16.42,56.19],[16.58,56.31],[16.7,56.56],[16.89,56.8],[17.11,57.21],[17.14,57.37],[17,57.37],[16.87,57.17],[16.68,56.92],[16.46,56.73],[16.34,56.45]],[[18.12,57.53],[18.2,57.32],[18.1,57.25],[18.18,57.05],[18.2,56.92],[18.38,56.98],[18.5,57.13],[18.75,57.25],[18.8,57.45],[18.95,57.7],[19.1,57.85],[19.3,57.97],[19.05,57.97],[18.75,57.88],[18.4,57.75]]];
const LAKE=[[[12.45,58.6],[12.9,58.5],[13.15,58.55],[13.2,58.65],[13.6,58.68],[13.95,58.8],[14.05,59],[13.75,59.1],[13.7,59.3],[13.45,59.35],[13.1,59.3],[12.95,59.15],[13.05,58.95],[12.75,58.95],[12.55,58.8]],[[14.2,57.8],[14.4,57.95],[14.6,58.2],[14.85,58.5],[14.95,58.75],[14.7,58.72],[14.5,58.5],[14.3,58.2]],[[14.3,63.15],[14.6,63.2],[14.45,63.3],[14.35,63.25]],[[14.7,60.95],[14.95,60.85],[15.1,60.9],[14.9,61.05],[14.7,61.02]]];
const SRC={ih:['Idre Himmelfjäll, skidåkning','https://www.idrehimmelfjall.se/skidakning'],siln:['Siljan News om Idre Himmelfjäll','https://www.siljannews.se/naringsliv/jattesatsning-pa-idre-himmelfjall-350-miljoner-investeras/'],wiki:['Svenska Wikipedia, anläggningslistan','https://sv.wikipedia.org/wiki/Lista_%C3%B6ver_alpina_skidanl%C3%A4ggningar_i_Sverige'],fr:['Freeride, liftkortspriser vecka 8','https://www.freeride.se/liftkortspriser-sverige-fjallen/'],st:['Freeride, öppnings- och stängningsdatum','https://www.freeride.se/nar-oppnar-sveriges-skidorter/'],sn:['Åka Skidor, liftar och höjder','https://www.akaskidor.se/'],sb:['SkiBikeHike, öppettider','https://skibikehike.se/oppettider/'],sp:['SkiBikeHike, priser','https://skibikehike.se/skidor/priser-skipass-liftkort/'],om:['SkiStar, billigare områdespass','https://www.skistar.com/en/inspiration/news/'],la:['Lavinprognoser.se, Naturvårdsverket','https://www.lavinprognoser.se/'],sj:['Snälltåget','https://www.snalltaget.se/'],sw:['Swilderness om tåg till fjällen','https://swilderness.com/'],ar:['SkiStar, nytt i Åre','https://www.skistar.com/en/ski-destinations/are/winter-in-are/news/'],ny:['SkiStar, nytt i Vemdalen','https://www.skistar.com/en/ski-destinations/vemdalen/winter-in-vemdalen/news/'],da:['Visit Dalarna, nyheter','https://www.mynewsdesk.com/visit-dalarna-ab/pressreleases/dalarnas-biggest-ever-celebration-of-skiing-across-every-discipline-3485609'],sl:['Norwegian, lov och röda dagar 2027','https://www.norwegian.com/se/semestertyper/roda-dagar-2027/']};
const LOV=[['Vecka 7','15–21 februari','Göteborg, större delen av Västra Götaland och Jönköpings län'],['Vecka 8','22–28 februari','Skåne, Halland, Östergötland, Örebro, Uppsala och Småland i övrigt'],['Vecka 9','1–7 mars','Stockholms län, Värmland, Dalarna och Västmanland'],['Vecka 10','8–14 mars','Främst norra Sverige'],['Påsk','26–29 mars','Långfredag till annandag påsk. Påsklovet ligger vecka 12 eller 13']];
const CITY={'Göteborg':[57.71,11.97],'Stockholm':[59.33,18.07],'Malmö':[55.6,13],'Ulricehamn':[57.79,13.42],'Borås':[57.72,12.94],'Jönköping':[57.78,14.16],'Linköping':[58.41,15.62],'Örebro':[59.27,15.21],'Uppsala':[59.86,17.64],'Karlstad':[59.38,13.5],'Gävle':[60.67,17.14],'Sundsvall':[62.39,17.31],'Östersund':[63.18,14.64],'Umeå':[63.83,20.26],'Luleå':[65.58,22.15]};
/* Liftarna i Ulricehamn: OpenStreetMap via OpenSkiMap, ODbL */
const SBH=[['Gläntan',[13.410934,57.8189411],[13.4099148,57.8197393]],['Rullband',[13.4107058,57.8187364],[13.409748,57.8193115]],['Ätran',[13.4118582,57.8195208],[13.409609,57.8204067]],['Vist',[13.4124428,57.8204772],[13.405842,57.8230477]],['Parken',[13.4098106,57.8218102],[13.4067969,57.8228065]],['Bogeliften',[13.4143528,57.8221457],[13.4068267,57.8237537]]];
/* Foton med fri licens, laddas från källan: [bild, bildtext, upphov, sida, licens, beskärning] */
const PX=(id,slug)=>['https://images.pexels.com/photos/'+id+'/pexels-photo-'+id+'.jpeg?auto=compress&cs=tinysrgb&w=1000','https://www.pexels.com/photo/'+slug+'-'+id+'/'];
const FOTO={};
for(const [id,b,txt,av,lic,pos] of [
['are',['https://live.staticflickr.com/3607/3468693406_20b74203bc_b.jpg','https://www.flickr.com/photos/petritech/3468693406/'],'Kabinbanan i Åre','petritech, Flickr','CC BY-SA 2.0','50% 48%'],
['riksgransen',['https://live.staticflickr.com/3083/2513658623_194aa5f916_b.jpg','https://www.flickr.com/photos/hvrauhal/2513658623/'],'Nordalsfjället vid Riksgränsen','Heikki Rauhala, Flickr','CC BY 2.0','50% 45%'],
['duved-och-tegefjall',PX(15948354,'forest-and-hills-in-winter'),'Vinterutsikt i Åre','Pexels','','50% 62%'],
['hemavan',PX(36915432,'skiers-enjoying-winter-in-hemavan-sweden'),'Skidåkare i Hemavan','Pexels','','50% 62%'],
['idre-fjall',['https://thumb.wikimedia.org/wikipedia/commons/thumb/0/01/Chocken%2C_Idre_fj%C3%A4ll%2C_2018.jpg/1280px-Chocken%2C_Idre_fj%C3%A4ll%2C_2018.jpg','https://commons.wikimedia.org/wiki/File:Chocken%2C_Idre_fj%C3%A4ll%2C_2018.jpg'],'Pisten Chocken på Idre Fjäll','Axel Pettersson, Wikimedia Commons','CC BY 4.0','50% 45%'],
['idre-himmelfjall',['https://live.staticflickr.com/151/436835534_43863610b6_b.jpg','https://www.flickr.com/photos/mprinke/436835534/'],'Vinter på Städjan, fjället nära Idre Himmelfjäll','m.prinke, Flickr','CC BY-SA 2.0','50% 36%'],
['orsa-gronklitt',['https://live.staticflickr.com/7018/6831861449_02903cd58e_b.jpg','https://www.flickr.com/photos/andreasivarsson/6831861449/'],'Vinter i Orsa Grönklitt','Andreas Ivarsson, Flickr','CC BY 2.0','50% 55%'],
['branas',['img/branas-1.jpg',''],'Låg sol över dalen i Branäs','Skidplaner.se','','38% 50%'],
['bjorkliden',PX(31867125,'crescent-moon-over-snowy-abisko-mountains'),'Lapporten, sedd från Abisko','Francis Joseph Serina, Pexels','','50% 78%'],
['abisko-nuolja',PX(31867125,'crescent-moon-over-snowy-abisko-mountains'),'Lapporten, sedd från Abisko','Francis Joseph Serina, Pexels','','50% 78%'],
['rattviksbacken',PX(30165965,'winter-scene-in-rattvik-dalarna-county-sweden'),'Rättvik med backen i bakgrunden','Pexels','','50% 55%'],
['lindvallen',['https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/S%C3%A4len_-Su%C3%A8de.JPG/1280px-S%C3%A4len_-Su%C3%A8de.JPG','https://commons.wikimedia.org/wiki/File:S%C3%A4len_-Su%C3%A8de.JPG'],'Utsikt över pisten i Lindvallen','Stephvvv, Wikimedia Commons','CC BY-SA 3.0','50% 45%'],
['tandadalen',['https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/Tand%C3%A5dalen.jpg/1280px-Tand%C3%A5dalen.jpg','https://commons.wikimedia.org/wiki/File:Tand%C3%A5dalen.jpg'],'Pisterna i Tandådalen, sedda från Hundfjället','David Castor, Wikimedia Commons','','42% 50%'],
['hundfjallet',['https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/Hundfj%C3%A4llet_2020_05.jpg/1280px-Hundfj%C3%A4llet_2020_05.jpg','https://commons.wikimedia.org/wiki/File:Hundfj%C3%A4llet_2020_05.jpg'],'Sen eftermiddag på Hundfjället','I99pema, Wikimedia Commons','CC BY-SA 4.0','50% 50%'],
['hogfjallet',['https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fe/H%C3%B6gfj%C3%A4llet.JPG/1280px-H%C3%B6gfj%C3%A4llet.JPG','https://commons.wikimedia.org/wiki/File:H%C3%B6gfj%C3%A4llet.JPG'],'Stugor på Högfjället','Stephvvv, Wikimedia Commons','CC BY-SA 3.0','50% 50%'],
['vemdalsskalet',['https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6f/Vemdalsskalet_2018.jpg/1280px-Vemdalsskalet_2018.jpg','https://commons.wikimedia.org/wiki/File:Vemdalsskalet_2018.jpg'],'Vemdalsskalet i december','Ainali, Wikimedia Commons','CC BY-SA 4.0','68% 50%'],
['bjornrike',['https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fd/Bj%C3%B6rnrike_-_Mapillary_%28dZQYENwv-H8PYPXp0AJGAQ%29.jpg/1280px-Bj%C3%B6rnrike_-_Mapillary_%28dZQYENwv-H8PYPXp0AJGAQ%29.jpg','https://commons.wikimedia.org/wiki/File:Bj%C3%B6rnrike_-_Mapillary_%28dZQYENwv-H8PYPXp0AJGAQ%29.jpg'],'Backarna i Björnrike','Ainali, Mapillary','CC BY-SA 4.0','50% 50%'],
['klovsjo-och-storhogna',['https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ca/Klovsjo_kyrka.jpg/1280px-Klovsjo_kyrka.jpg','https://commons.wikimedia.org/wiki/File:Klovsjo_kyrka.jpg'],'Vinter vid Klövsjö kyrka','Tomas S, Wikimedia Commons','CC BY-SA 3.0','50% 40%'],
['lofsdalen',['https://live.staticflickr.com/6113/6326974056_3caf6ce03e_b.jpg','https://www.flickr.com/photos/invvigren/6326974056/'],'Svanhågna i Lofsdalen','Invvigren, Flickr','CC BY-SA 2.0','50% 50%'],
['ramundberget',['https://images.unsplash.com/photo-1546196994-34bcf68856f5?fm=jpg&q=70&w=1000','https://unsplash.com/photos/pile-of-snow-nUQSWM5lInA'],'Mittåkläppen vid Bruksvallarna','Jaanus Jagomägi, Unsplash','','50% 50%'],
['funasdalsberget',['https://images.unsplash.com/photo-1545586860-95d2040c1680?fm=jpg&q=70&w=1000','https://unsplash.com/photos/FFUPFHcp2YU'],'Vintermorgon vid Bruksvallarna','Jaanus Jagomägi, Unsplash','','50% 55%'],
['tanndalen',['https://images.unsplash.com/photo-1540580689749-1de69d04d350?fm=jpg&q=70&w=1000','https://unsplash.com/photos/OkT2j2iUBeE'],'Kalfjället vid Tänndalen','Marcus Löfvenberg, Unsplash','','50% 50%'],
['romme-alpin',['https://live.staticflickr.com/65535/52836303259_6e46b8f75a_b.jpg','https://www.flickr.com/photos/84554176@N00/52836303259/'],'Romme Alpin','Giåm, Flickr','CC BY-SA 2.0','50% 50%'],
['hovfjallet',['https://thumb.wikimedia.org/wikipedia/commons/thumb/8/88/Hovfj%C3%A4llet.JPG/1280px-Hovfj%C3%A4llet.JPG','https://commons.wikimedia.org/wiki/File:Hovfj%C3%A4llet.JPG'],'Vinter på Hovfjället','Eoosterhof, Wikimedia Commons','CC BY-SA 3.0','50% 60%'],
['vallasen',['https://live.staticflickr.com/3394/3411398054_bd2da08739_b.jpg','https://www.flickr.com/photos/84554176@N00/3411398054/'],'Vallåsen','Giåm, Flickr','CC BY 2.0','50% 45%'],
['hammarbybacken',['https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/Hammarbybacken_February_2026_02.jpg/1280px-Hammarbybacken_February_2026_02.jpg','https://commons.wikimedia.org/wiki/File:Hammarbybacken_February_2026_02.jpg'],'Liften på toppen av Hammarbybacken','ArildV, Wikimedia Commons','CC BY-SA 4.0','50% 45%'],
['klappen',['https://thumb.wikimedia.org/wikipedia/commons/thumb/4/46/Kl%C3%A4ppen_gondolbana.png/1280px-Kl%C3%A4ppen_gondolbana.png','https://commons.wikimedia.org/wiki/File:Kl%C3%A4ppen_gondolbana.png'],'Gondolbanan i Kläppen','Jonathan Haars, Wikimedia Commons','CC BY-SA 4.0','60% 40%'],
['isaberg',['img/isaberg-1.jpg',''],'Utsikt över vinterskogen från Isaberg','Skidplaner.se','','50% 58%'],
['skibikehike-ulricehamn',['img/ulricehamn-1.jpg',''],'Nypistat i Ulricehamn med solen över dalen','Skidplaner.se','','50% 30%'],
['stoten',['img/stoten-3.jpg',''],'Stolslift i solen i Stöten','Skidplaner.se','','50% 36%'],
['grovelfjall',['https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/Skidsp%C3%A5r_i_L%C3%A5ngfj%C3%A4llets_naturreservat_%282020%29_01.jpg/1280px-Skidsp%C3%A5r_i_L%C3%A5ngfj%C3%A4llets_naturreservat_%282020%29_01.jpg','https://commons.wikimedia.org/wiki/File:Skidsp%C3%A5r_i_L%C3%A5ngfj%C3%A4llets_naturreservat_%282020%29_01.jpg'],'Skidspår i Långfjällets naturreservat','YesDi, Wikimedia Commons','CC BY-SA 4.0','50% 50%'],
['lovasliften-grovelsjon',['https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fe/Skidsp%C3%A5r_i_L%C3%A5ngfj%C3%A4llets_naturreservat_%282020%29_02.jpg/1280px-Skidsp%C3%A5r_i_L%C3%A5ngfj%C3%A4llets_naturreservat_%282020%29_02.jpg','https://commons.wikimedia.org/wiki/File:Skidsp%C3%A5r_i_L%C3%A5ngfj%C3%A4llets_naturreservat_%282020%29_02.jpg'],'Skidspår i Långfjällets naturreservat','YesDi, Wikimedia Commons','CC BY-SA 4.0','50% 55%'],
['fjatervalen',['https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/St%C3%A4djan-Nipfj%C3%A4llet_during_sunset.jpg/1280px-St%C3%A4djan-Nipfj%C3%A4llet_during_sunset.jpg','https://commons.wikimedia.org/wiki/File:St%C3%A4djan-Nipfj%C3%A4llet_during_sunset.jpg'],'Städjan i solnedgång, fjället nära Fjätervålen','ClaudiaTen, Wikimedia Commons','CC BY-SA 4.0','50% 50%'],
['bydalsfjallen',['https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3f/Dromsk%C3%A5ran_fr%C3%A5n_Hovde2.jpg/1280px-Dromsk%C3%A5ran_fr%C3%A5n_Hovde2.jpg','https://commons.wikimedia.org/wiki/File:Dromsk%C3%A5ran_fr%C3%A5n_Hovde2.jpg'],'Dromskåran sedd från Hovde','Jonny Hansson, Wikimedia Commons','CC BY-SA 3.0','50% 45%'],
['storlien',['https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/Snow_Mobile_-_panoramio.jpg/1280px-Snow_Mobile_-_panoramio.jpg','https://commons.wikimedia.org/wiki/File:Snow_Mobile_-_panoramio.jpg'],'Skotrar i vintersolen vid Storlien','Alireza Shakernia, Wikimedia Commons','CC BY-SA 3.0','50% 70%'],
['dundret',['https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/Dundret.jpg/1280px-Dundret.jpg','https://commons.wikimedia.org/wiki/File:Dundret.jpg'],'Skidbacke på Dundret i Gällivare','carolinqua, Wikimedia Commons','CC BY 2.0','50% 55%'],
['kabdalis',['https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6e/Kabdalis-ski.jpg/1280px-Kabdalis-ski.jpg','https://commons.wikimedia.org/wiki/File:Kabdalis-ski.jpg'],'Kåbdalis i rosa morgonljus','Gunnar1m, Wikimedia Commons','CC BY-SA 3.0','50% 45%'],
['safsen',['https://live.staticflickr.com/1479/26395786625_986f668410_b.jpg','https://www.flickr.com/photos/139907006@N06/26395786625/'],'Skidåkning i Säfsen','Joakim Karlsson, Flickr','CC BY-SA 2.0','50% 85%'],
['jarvsobacken',['https://live.staticflickr.com/1592/25054462004_0888917152_b.jpg','https://www.flickr.com/photos/isabelsommerfeld/25054462004/'],'Solnedgång i backen i Järvsö','Isabel Sommerfeld, Flickr','CC BY 2.0','50% 45%'],
['kittelfjall',['https://live.staticflickr.com/2389/2260519537_9fbcf784e4_b.jpg','https://www.flickr.com/photos/ainudil/2260519537/'],'Liften i Kittelfjäll','ainudil, Flickr','CC BY-SA 2.0','50% 60%'],
['tarnaby',['https://live.staticflickr.com/5204/5275189746_f23ab9d246_b.jpg','https://www.flickr.com/photos/mortsen/5275189746/'],'Vinterkväll i Tärnaby','Marianne Lindgren, Flickr','CC BY-SA 2.0','50% 50%'],
['kungsberget',['https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/Sn%C3%B6l%C3%A4ggning_Kungsberget.jpg/1280px-Sn%C3%B6l%C3%A4ggning_Kungsberget.jpg','https://commons.wikimedia.org/wiki/File:Sn%C3%B6l%C3%A4ggning_Kungsberget.jpg'],'Snöläggning i kvällsljus på Kungsberget','ANDRUN1, Wikimedia Commons','','50% 55%'],
['gesundaberget',['https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/Gesundaberget,_Mora_Sweden.JPG/1280px-Gesundaberget,_Mora_Sweden.JPG','https://commons.wikimedia.org/wiki/File:Gesundaberget,_Mora_Sweden.JPG'],'Utsikt över Siljan från Gesundaberget','Perigesunda, Wikimedia Commons','CC BY-SA 4.0','50% 55%'],
['edsasdalen',['https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/Vita_Renen.jpg/1280px-Vita_Renen.jpg','https://commons.wikimedia.org/wiki/File:Vita_Renen.jpg'],'Vita Renen i Edsåsdalen','Wikimedia Commons','','50% 60%'],
['galtis',['https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bc/Galtis_-_panoramio.jpg/1280px-Galtis_-_panoramio.jpg','https://commons.wikimedia.org/wiki/File:Galtis_-_panoramio.jpg'],'Backen på Galtis','Sladde, Wikimedia Commons','CC BY 3.0','50% 60%'],
['ammarnas',['https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bf/Raststuga_vid_Juovvatj%C3%A5hkk%C3%A5.jpg/1280px-Raststuga_vid_Juovvatj%C3%A5hkk%C3%A5.jpg','https://commons.wikimedia.org/wiki/File:Raststuga_vid_Juovvatj%C3%A5hkk%C3%A5.jpg'],'Raststuga vid Juovvatjåhkkå, fjället vid Ammarnäs','EmotionalVulture, Wikimedia Commons','CC BY-SA 4.0','50% 60%'],
['ski-sunne',['https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6b/Skisunne-Ekeby.jpg/1280px-Skisunne-Ekeby.jpg','https://commons.wikimedia.org/wiki/File:Skisunne-Ekeby.jpg'],'Utsikt över Fryksdalen från Ski Sunne','Gräsmark, Wikimedia Commons','CC BY-SA 4.0','50% 55%'],
['hallstaberget-solleftea',['https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/Sollefte%C3%A53.jpg/1280px-Sollefte%C3%A53.jpg','https://commons.wikimedia.org/wiki/File:Sollefte%C3%A53.jpg'],'Hallstaberget sett från Sollefteå','Fwl, Wikimedia Commons','','50% 35%'],
['flottsbro',['https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0b/Flottsbro%2C_jan_2021b.jpg/1280px-Flottsbro%2C_jan_2021b.jpg','https://commons.wikimedia.org/wiki/File:Flottsbro,_jan_2021b.jpg'],'Pistmaskin i Flottsbro','Holger.Ellgaard, Wikimedia Commons','CC BY-SA 4.0','50% 55%'],
['rodebybacken',['https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/R%C3%B6debybacken_pistmaskin_-_kopia.jpg/1280px-R%C3%B6debybacken_pistmaskin_-_kopia.jpg','https://commons.wikimedia.org/wiki/File:R%C3%B6debybacken_pistmaskin_-_kopia.jpg'],'Pistmaskin i Rödebybacken','MattiasSve, Wikimedia Commons','CC BY-SA 4.0','50% 45%'],
['granberget',['https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9b/Granberget_2011_-_1.JPG/1280px-Granberget_2011_-_1.JPG','https://commons.wikimedia.org/wiki/File:Granberget_2011_-_1.JPG'],'Granberget i Leksand','Jan Ainali, Wikimedia Commons','CC BY-SA 3.0','50% 55%'],
['husa',['https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ce/Communication_mast_at_%C3%A5reskutan.jpg/1280px-Communication_mast_at_%C3%A5reskutan.jpg','https://commons.wikimedia.org/wiki/File:Communication_mast_at_%C3%A5reskutan.jpg'],'Nedisad mast på Åreskutan, ovanför Huså','Averater, Wikimedia Commons','CC BY-SA 3.0','50% 60%'],
['tanndalsvallen',['https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9b/Hamrafj%C3%A4llet_20240319.jpg/1280px-Hamrafj%C3%A4llet_20240319.jpg','https://commons.wikimedia.org/wiki/File:Hamrafj%C3%A4llet_20240319.jpg'],'Skidtur vid Hamrafjället i Tänndalen','Tage Hansson, Wikimedia Commons','CC BY-SA 4.0','50% 50%'],
['dunsjoliften-ljungdalen',['https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/Ljungdalen_April_2015_04.jpg/1280px-Ljungdalen_April_2015_04.jpg','https://commons.wikimedia.org/wiki/File:Ljungdalen_April_2015_04.jpg'],'Vinter i Ljungdalen','Arild Vågen, Wikimedia Commons','CC BY-SA 4.0','50% 55%'],
['gustavsbergsbacken-froson',['https://thumb.wikimedia.org/wikipedia/commons/thumb/6/61/Fr%C3%B6s%C3%B6n.JPG/1280px-Fr%C3%B6s%C3%B6n.JPG','https://commons.wikimedia.org/wiki/File:Fr%C3%B6s%C3%B6n.JPG'],'Backen på Frösön sedd från Storsjön','Andreaze, Wikimedia Commons','','50% 50%'],
['ladangen-froson',['https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f0/Fr%C3%B6s%C3%B6n_fr%C3%A5n_hamnen_vintertid.jpg/1280px-Fr%C3%B6s%C3%B6n_fr%C3%A5n_hamnen_vintertid.jpg','https://commons.wikimedia.org/wiki/File:Fr%C3%B6s%C3%B6n_fr%C3%A5n_hamnen_vintertid.jpg'],'Frösön från hamnen i Östersund','Eizenstahl, Wikimedia Commons','CC BY-SA 4.0','50% 45%'],
['torkilstoten',['https://thumb.wikimedia.org/wikipedia/commons/thumb/4/41/Torkilst%C3%B6ten_December_2013_05.jpg/1280px-Torkilst%C3%B6ten_December_2013_05.jpg','https://commons.wikimedia.org/wiki/File:Torkilst%C3%B6ten_December_2013_05.jpg'],'Vinterljus vid Torkilstöten','Arild Vågen, Wikimedia Commons','CC BY-SA 3.0','50% 50%'],
['valadalens-fjallstation',['https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/V%C3%A5l%C3%A5dalens_Naturreservat.jpg/1280px-V%C3%A5l%C3%A5dalens_Naturreservat.jpg','https://commons.wikimedia.org/wiki/File:V%C3%A5l%C3%A5dalens_Naturreservat.jpg'],'Skidtur i Vålådalens naturreservat','Gabrielwennstig, Wikimedia Commons','CC BY-SA 4.0','50% 55%'],
['bomyrberget-vuollerim',['https://thumb.wikimedia.org/wikipedia/commons/thumb/0/01/Bomyrberget_from_BD810.jpg/1280px-Bomyrberget_from_BD810.jpg','https://commons.wikimedia.org/wiki/File:Bomyrberget_from_BD810.jpg'],'Bomyrberget i Vuollerim','MikaPr65, Wikimedia Commons','','50% 50%'],
['luossabacken',['https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e5/Kiirunavaaragruvan_seen_from_Luossavaara_Kiruna_with_snow_2026-01-10_14.jpg/1280px-Kiirunavaaragruvan_seen_from_Luossavaara_Kiruna_with_snow_2026-01-10_14.jpg','https://commons.wikimedia.org/wiki/File:Kiirunavaaragruvan_seen_from_Luossavaara_Kiruna_with_snow_2026-01-10_14.jpg'],'Gruvberget Kiirunavaara sett från Luossavaara','Leonhard Lenz, Wikimedia Commons','','50% 50%'],
['porjus',['https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/Inside_the_Polar_Circle_in_Arctic_Sweden.jpg/1280px-Inside_the_Polar_Circle_in_Arctic_Sweden.jpg','https://commons.wikimedia.org/wiki/File:Inside_the_Polar_Circle_in_Arctic_Sweden.jpg'],'Vinterljus vid Porjus','Bjarki Mikkelsen, Wikimedia Commons','CC BY-SA 2.0','50% 50%'],
['tjamstan',['https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0b/Tjamstanbackarna.jpg/1280px-Tjamstanbackarna.jpg','https://commons.wikimedia.org/wiki/File:Tjamstanbackarna.jpg'],'Kvällsåkning på Tjamstan','Sprucecopse, Wikimedia Commons','CC BY-SA 4.0','50% 50%'],
['nolbybacken',['https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/Nolbykullen.jpg/1280px-Nolbykullen.jpg','https://commons.wikimedia.org/wiki/File:Nolbykullen.jpg'],'Nolbybacken','Johnny Blästa, Wikimedia Commons','CC BY-SA 3.0','50% 65%'],
['sidsjobacken',['https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3b/Sidsj%C3%B6_naturreservat_Sundsvall_01.jpg/1280px-Sidsj%C3%B6_naturreservat_Sundsvall_01.jpg','https://commons.wikimedia.org/wiki/File:Sidsj%C3%B6_naturreservat_Sundsvall_01.jpg'],'Skidbacken vid Sidsjön i Sundsvall','Hans Lindqvist, Wikimedia Commons','CC BY-SA 4.0','50% 45%'],
['sodra-berget',['https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/Sun_pillar_above_S%C3%B6dra_Berget_in_Sundsvall.jpg/1280px-Sun_pillar_above_S%C3%B6dra_Berget_in_Sundsvall.jpg','https://commons.wikimedia.org/wiki/File:Sun_pillar_above_S%C3%B6dra_Berget_in_Sundsvall.jpg'],'Ljuspelare över Södra berget','Henrik Sendelbach, Wikimedia Commons','CC BY-SA 3.0','50% 45%'],
['gruvberget',['https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cd/Gruvberget_boden.jpeg/1280px-Gruvberget_boden.jpeg','https://commons.wikimedia.org/wiki/File:Gruvberget_boden.jpeg'],'Gruvberget i Boden','Andreas, Wikimedia Commons','CC BY-SA 4.0','50% 50%'],
['ormberget',['https://thumb.wikimedia.org/wikipedia/commons/thumb/0/01/Ormberget,_Lule%C3%A5.jpg/1280px-Ormberget,_Lule%C3%A5.jpg','https://commons.wikimedia.org/wiki/File:Ormberget,_Lule%C3%A5.jpg'],'Ormberget sett från isen i Luleå','Stylva, Wikimedia Commons','CC BY-SA 2.0','50% 75%'],
['pagla',['https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c1/Snow_cannon_pagla_boden.jpeg/1280px-Snow_cannon_pagla_boden.jpeg','https://commons.wikimedia.org/wiki/File:Snow_cannon_pagla_boden.jpeg'],'Snökanon i Pagla','Andreas Lakso, Wikimedia Commons','CC BY-SA 4.0','50% 55%'],
['svanstein',['https://thumb.wikimedia.org/wikipedia/commons/thumb/d/da/Svanstein.png/1280px-Svanstein.png','https://commons.wikimedia.org/wiki/File:Svanstein.png'],'Vinterutsikt i Svanstein','Joujou321, Wikimedia Commons','CC BY-SA 4.0','50% 50%'],
['strutsabacken-huskvarna',['https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fe/Strutsabacken.JPG/1280px-Strutsabacken.JPG','https://commons.wikimedia.org/wiki/File:Strutsabacken.JPG'],'Strutsabacken i Huskvarna','Tanzania, Wikimedia Commons','','50% 40%'],
['aboda-klint',['https://thumb.wikimedia.org/wikipedia/commons/thumb/9/98/Allgunnen.JPG/1280px-Allgunnen.JPG','https://commons.wikimedia.org/wiki/File:Allgunnen.JPG'],'Sjön Allgunnen, nära Aboda Klint','En.viss.niklas, Wikimedia Commons','CC BY-SA 4.0','50% 50%'],
['storstenshojden',['https://thumb.wikimedia.org/wikipedia/commons/thumb/4/48/Kilsbergen2.JPG/1280px-Kilsbergen2.JPG','https://commons.wikimedia.org/wiki/File:Kilsbergen2.JPG'],'Vinter i Kilsbergen','Lars Lykta, Wikimedia Commons','','50% 55%'],
['brukets-skidbacke',['https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d2/Brukets_skidbacke,_2016a.jpg/1280px-Brukets_skidbacke,_2016a.jpg','https://commons.wikimedia.org/wiki/File:Brukets_skidbacke,_2016a.jpg'],'Brukets skidbacke','Bysmon, Wikimedia Commons','CC BY-SA 4.0','50% 55%'],
['ekebyhovsbacken',['https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/Ekebyhovsbacken_2012a.jpg/1280px-Ekebyhovsbacken_2012a.jpg','https://commons.wikimedia.org/wiki/File:Ekebyhovsbacken_2012a.jpg'],'Snötillverkning i Ekebyhovsbacken','Holger.Ellgaard, Wikimedia Commons','CC BY-SA 3.0','50% 55%'],
['ekholmsnasbacken',['https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f2/Ekholmsn%C3%A4sbacken_feb_2009.jpg/1280px-Ekholmsn%C3%A4sbacken_feb_2009.jpg','https://commons.wikimedia.org/wiki/File:Ekholmsn%C3%A4sbacken_feb_2009.jpg'],'Ekholmsnäsbacken på Lidingö','Lidingo, Wikimedia Commons','CC BY-SA 3.0','50% 50%'],
['lida',['https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b0/Lida_friluftsg%C3%A5rd,_febr_2021b.jpg/1280px-Lida_friluftsg%C3%A5rd,_febr_2021b.jpg','https://commons.wikimedia.org/wiki/File:Lida_friluftsg%C3%A5rd,_febr_2021b.jpg'],'Backen vid Lida friluftsgård','Holger.Ellgaard, Wikimedia Commons','CC BY-SA 4.0','50% 45%'],
['vasjobacken',['https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/V%C3%A4sj%C3%B6backen_februari_2013.jpg/1280px-V%C3%A4sj%C3%B6backen_februari_2013.jpg','https://commons.wikimedia.org/wiki/File:V%C3%A4sj%C3%B6backen_februari_2013.jpg'],'Väsjöbacken','Larske, Wikimedia Commons','CC BY-SA 3.0','50% 50%'],
['sunnerstabacken',['https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a8/Almost_there_-_panoramio.jpg/1280px-Almost_there_-_panoramio.jpg','https://commons.wikimedia.org/wiki/File:Almost_there_-_panoramio.jpg'],'Kvällssol på isen vid Sunnersta','KmK, Wikimedia Commons','CC BY 3.0','50% 45%'],
['langberget',['https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fe/Letafors._Far_from_home_-_panoramio.jpg/1280px-Letafors._Far_from_home_-_panoramio.jpg','https://commons.wikimedia.org/wiki/File:Letafors._Far_from_home_-_panoramio.jpg'],'Skotertur vid Letafors, nära Långberget','Carsten Wiehe, Wikimedia Commons','CC BY-SA 3.0','50% 60%'],
['brantberget',['https://thumb.wikimedia.org/wikipedia/commons/thumb/5/58/Braentberget.jpg/1280px-Braentberget.jpg','https://commons.wikimedia.org/wiki/File:Braentberget.jpg'],'Bräntberget i Umeå','RØDGRØD, Wikimedia Commons','CC BY-SA 3.0','50% 40%'],
['brudarebacken',['https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0c/Brudarebacken_Vastergotland_Sweden_downhill_skiing_13Feb21.jpg/1280px-Brudarebacken_Vastergotland_Sweden_downhill_skiing_13Feb21.jpg','https://commons.wikimedia.org/wiki/File:Brudarebacken_Vastergotland_Sweden_downhill_skiing_13Feb21.jpg'],'Soldag i Brudarebacken','R. Henrik Nilsson, Wikimedia Commons','CC BY-SA 4.0','50% 50%'],
['falkoping-alpin-mosseberg',['https://thumb.wikimedia.org/wikipedia/commons/thumb/3/36/M%C3%B6ssebergsbacken_Falk%C3%B6ping_Sweden.JPG/1280px-M%C3%B6ssebergsbacken_Falk%C3%B6ping_Sweden.JPG','https://commons.wikimedia.org/wiki/File:M%C3%B6ssebergsbacken_Falk%C3%B6ping_Sweden.JPG'],'Skymning i Mössebergsbacken','Nasko, Wikimedia Commons','','50% 45%'],
['vedbobacken',['https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b8/Skid%C3%A5kning_i_Vedbobacken_V%C3%A4ster%C3%A5s.jpg/1280px-Skid%C3%A5kning_i_Vedbobacken_V%C3%A4ster%C3%A5s.jpg','https://commons.wikimedia.org/wiki/File:Skid%C3%A5kning_i_Vedbobacken_V%C3%A4ster%C3%A5s.jpg'],'Skidåkning i Vedbobacken','Dependability, Wikimedia Commons','CC BY-SA 4.0','50% 50%'],
['junsele',['https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e5/Ski_slope_in_Junsele_-_panoramio.jpg/1280px-Ski_slope_in_Junsele_-_panoramio.jpg','https://commons.wikimedia.org/wiki/File:Ski_slope_in_Junsele_-_panoramio.jpg'],'Skidbacken i Junsele','Mats Sjödin, Wikimedia Commons','CC BY 3.0','50% 55%'],
['vardkasbacken',['https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cb/V%C3%A5rdkasen.jpg/1280px-V%C3%A5rdkasen.jpg','https://commons.wikimedia.org/wiki/File:V%C3%A5rdkasen.jpg'],'Vårdkasen i Härnösand','Flingonsoppa, Wikimedia Commons','CC BY-SA 4.0','50% 55%'],
['asbacken',['https://thumb.wikimedia.org/wikipedia/commons/thumb/4/42/%C3%85sbacken.JPG/1280px-%C3%85sbacken.JPG','https://commons.wikimedia.org/wiki/File:%C3%85sbacken.JPG'],'Åsbacken','Nicesmurf, Wikimedia Commons','CC BY-SA 3.0','50% 45%'],
['yxbacken',['https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/Yxbacken.jpg/1280px-Yxbacken.jpg','https://commons.wikimedia.org/wiki/File:Yxbacken.jpg'],'Yxbacken','jockrutherford, Wikimedia Commons','CC BY-SA 2.0','50% 60%']
])FOTO[id]={src:b[0],sida:b[1],txt,av,lic,pos,nd:lic.includes('ND')};
/* Längre beskrivningar */
const MER={
"Åre": "Åreskutan når 1 420 meter och reser sig rakt ovanför byn och Åresjön. Redan 1910 fick Åre en bergbana, och 1976 kom kabinbanan. Alpina VM har avgjorts här tre gånger: 1954, 2007 och 2019. Mitt i byn ligger också en medeltida stenkyrka.",
"Duved och Tegefjäll": "Byarna ligger strax väster om Åre by, med egna backar och ett lugnare tempo. I Duved står Karolinermonumentet till minne av soldaterna som frös ihjäl på reträtten över fjället vid nyåret 1719.",
"Edsåsdalen": "En liten fjällby söder om Undersåker, vid foten av Renfjället. Här åker man för lugnet, turerna och närheten till Åre, inte för ett stort liftsystem.",
"Huså": "Byn ligger på baksidan av Åreskutan och växte fram kring ett kopparbruk på 1700-talet. Herrgården och resterna av bruket finns kvar. Hit kommer också offpiståkare som tar sig över från Åresidan.",
"Trillevallen": "Området ligger på Vällistes sluttning, ovanför dalen mellan Undersåker och Vålådalen. Från toppen är det fri sikt mot Jämtlandsfjällen, och vandringsleder och skidturer börjar direkt vid anläggningen.",
"Vålådalens fjällstation": "Vålådalen är klassisk mark för uthållighetsidrott. Gösta Olander byggde upp träningen här, och löparen Gunder Hägg hörde till dem som formades i dalen. Backarna är ett komplement, för det är längdspår och turer i naturreservatet som är huvudsaken.",
"Storlien": "Järnvägen över gränsen till Norge öppnade 1882 och gjorde Storlien till en av landets första fjällorter. Kungafamiljen har sin fjällstuga här. Byn ligger högt, nära trädgränsen, så kalfjället börjar nästan vid dörren.",
"Bydalsfjällen": "Området ligger i Oviksfjällen, de fjäll man ser från Östersund på andra sidan Storsjön. Här finns både snälla backar och riktigt brant terräng, vilket är ovanligt för en så liten ort.",
"Dunsjöliften, Ljungdalen": "Ljungdalen är utgångspunkt för turer mot Helags, som med sina 1 797 meter är Sveriges högsta berg söder om polcirkeln och har landets sydligaste glaciär. Vägen över Flatruet mot Funäsdalen är landets högst belägna allmänna väg.",
"Vemdalsskalet": "Skalet ligger på passet mellan Vemdalen och Klövsjö, så backarna börjar redan på hög höjd. Nere i Vemdalens by står en åttkantig träkyrka i rokoko från 1700-talet, en av Härjedalens mest omtyckta.",
"Björnrike": "Boendet är samlat kring liftarna, så barnfamiljer kan klara veckan utan att flytta bilen.",
"Klövsjö och Storhogna": "Klövsjö brukar kallas en av Sveriges vackraste byar, med gamla timmerhus och öppna ängar ned mot sjön. Storhogna ligger högre upp mot kalfjället, med spår och hotell.",
"Lofsdalen": "Byn ligger vid sjön Lofssjön med Hovärken som hemmaberg. Österut finns Sonfjällets nationalpark, känd för sin björnstam.",
"Funäsdalsberget": "Funäsdalen är Funäsfjällens största by. Fjällmuseet berättar om samer, bönder och gruvfolk i Härjedalen. Över gränsen ligger Røros, den gamla gruvstaden som är världsarv.",
"Ramundberget": "Ramundberget ligger längst in i dalen där Ljusnan rinner upp, och molnen från Atlanten lämnar ofta mycket snö här. Vägen tar slut vid anläggningen. Därefter väntar Helagsfjällen.",
"Tänndalen": "Dalen ligger mellan höga fjäll nära norska gränsen. Söderut breder Rogens naturreservat ut sig, och i trakten finns Sveriges enda vilda myskoxar. De ska betraktas på långt håll.",
"Tännäskröket": "Närmaste by är Tännäs, som räknas som Sveriges högst belägna kyrkby. Trakten är känd för fiske och för lugnet på vägen in mot Funäsfjällen.",
"Kappruet": "Messlingen ligger vid vägen upp mot Flatruet, landets högst belägna allmänna väg. Vid Ruändan i närheten finns hällmålningar som är flera tusen år gamla.",
"Hedebacken, Hede": "Hede ligger vid Ljusnan, med Sonfjällets nationalpark söder om byn. Backen är bygdens egen och passar en eftermiddag på väg till eller från fjällen.",
"Björnberget, Sveg": "Sveg är Härjedalens centralort och ett naturligt stopp på vägen till fjällen. Vid infarten står en jättelik björn i trä, 13 meter hög.",
"Lindvallen": "I Sälen startar Vasaloppet första söndagen i mars. Loppet går nio mil till Mora och har körts sedan 1922. Lindvallen ligger närmast Sälens by och har också äventyrsbadet Experium.",
"Högfjället": "Sälens Högfjällshotell öppnade 1937 och var början på Sälen som skidort. Härifrån går man på skidor direkt ut på kalfjället, och längdspåren ligger högt och fritt.",
"Tandådalen": "Dalen har skidåkning på flera bergssidor, från gröna transportpister till brantare åkning. Via liftsystemet når man också Hundfjället, så de två områdena fungerar som ett.",
"Hundfjället": "Väggen lutar upp till 45 grader och har haft skidåkare att tveka på kanten i årtionden. Trollskogen är motsatsen: en slinga mellan hundratals troll för de yngsta.",
"Stöten": "Stöten har stått på egna ben medan grannorterna gått samman. Från toppen ser man in i Norge. Närmaste flygplats, Scandinavian Mountains Airport, öppnade 2019.",
"Kläppen": "Parken är riksanläggning för slopestyle och har format många svenska landslagsåkare. Berget ligger för sig självt vid Västerdalälven, och nästan alla pister leder ned mot samma centrum.",
"Idre Fjäll": "Anläggningen öppnade 1968 och ägs av en stiftelse, så överskottet går tillbaka till fjället. Idre är Sveriges sydligaste sameby. I närheten finns Städjan med sin tydliga kon, Nipfjället och vattenfallet Njupeskär i Fulufjället.",
"Idre Himmelfjäll": "Himmelfjäll byggdes från grunden och öppnade 2019. Därför är pisterna breda, liftarna moderna och husen placerade nära backen. Till vintern 2026/27 växte orten från 24 till 31 nedfarter, med ett nytt område i söderläge mot Idre Fjäll. Dit går den nya sexstolsliften Sydexpressen, som är 1 240 meter lång.",
"Fjätervålen": "Berget ligger ensamt med utsikt mot Städjan och Långfjället. Fallhöjden är stor i förhållande till antalet liftar, så det blir långa åk och få köer.",
"Grövelfjäll": "Backarna ligger vid Grövelsjön, längst upp i Dalarna. Härifrån når man Långfjällets naturreservat och norska Femundsmarka på turskidor. Carl von Linné kom förbi på sin dalaresa 1734.",
"Lövåsliften, Grövelsjön": "En liten lift högt över havet, nära Grövelsjöns fjällstation. Den passar bäst som en paus mellan turerna på Långfjället.",
"Hemavan": "Hemavan är södra änden av Kungsleden, som fortsätter ungefär 44 mil norrut till Abisko. Byn är också porten till Vindelfjällen, ett av Europas största skyddade naturområden, med Syterskalet och Norra Storfjället.",
"Tärnaby": "Ingemar Stenmark tog 86 segrar i världscupen och två OS-guld 1980. Anja Pärson följde med eget OS-guld 2006. Att en by med några hundra invånare fostrat dem båda är svårslaget, och hemmabacken används fortfarande.",
"Kittelfjäll": "Fjället når drygt 1 200 meter, långt högre än liftarna. Ravinerna i de branta sidorna är det som lockar, och den största bildades vid ett stort skred 1909. Byn grundades 1815 av nybyggare från Dalarna. I dag finns också barnområde, park och elljusspår.",
"Borgafjäll": "Byn ligger vid Borgasjön med Borgahällans branter ovanför. Hotellet från 1950-talet är ritat av Ralph Erskine så att taket möter marken och snön kan ligga kvar som en del av huset.",
"Klimpfjäll": "Vildmarksvägen passerar byn och fortsätter över Stekenjokk, som är vinterstängt. Österut ligger Fatmomakke, en samisk kyrkstad med kåtor och timmerstugor.",
"Stora Blåsjön": "Byn ligger vid Vildmarksvägen, nära Norge. I trakten finns Korallgrottan, Sveriges längsta grotta, och den gamla kyrkplatsen Ankarede där samer och nybyggare möttes.",
"Riksgränsen": "Järnvägen till Narvik invigdes 1903, och länge var tåget enda vägen hit. Scandinavian Big Mountain Championships har körts här sedan 1992. Runt midsommar går solen aldrig ned.",
"Björkliden": "Låktatjåkko fjällstation ligger på 1 228 meter och nås med pistmaskin eller på turskidor. Sommartid finns en av världens nordligaste golfbanor i byn. Mellan september och mars är chansen till norrsken god när himlen är klar.",
"Abisko, Nuolja": "Abisko nationalpark bildades 1909 och Kungsleden börjar här. Trakten ligger i regnskugga och har därför ofta klar himmel, vilket gjort den berömd för norrsken. På Nuolja ligger Aurora Sky Station. Åkningen är opistad och för den som kan läsa terrängen.",
"Dundret": "Dundret reser sig till drygt 820 meter mellan Gällivare och de stora myrarna. Från toppen syns midnattssolen i juni och början av juli. Orten har också ordnat världscup i längdåkning.",
"Kåbdalis": "Byn ligger söder om polcirkeln, i en kall del av landet. Kylan gör att snökanonerna kan starta tidigt på hösten.",
"Galtis": "Arjeplog är centrum för biltillverkarnas vintertester, så räkna med främmande bilmodeller på vägen. I byn finns Silvermuseet, och Hornavan är Sveriges djupaste sjö med 221 meter.",
"Jäckvik": "Kungsleden korsar Silvervägen i byn, och Pieljekaise nationalpark ligger strax söderut. Backen är liten i drift men har stor fallhöjd, och åkningen beror helt på natursnön.",
"Ammarnäs": "Byn ligger där vägen tar slut, inne i Vindelfjällens naturreservat. Kungsleden går förbi. Potatisbacken, en brant moränkulle där man odlar mandelpotatis, är byns mest kända syn.",
"Nalovardo": "Berget ligger utanför Sorsele, vid Vindelälven och Inlandsbanan. Fallhöjden är större än på många mer kända orter.",
"Prästberget": "Backen ligger intill Arvidsjaur. I samhället finns Lappstaden, en välbevarad kyrkstad med samiska timmerkåtor. Flygplatsen gör orten lätt att nå.",
"Vittjåkk": "Lågfjället ligger mellan Arvidsjaur och Arjeplog, i ett område med mycket vinter och få människor.",
"Luossabacken": "Backen ligger på Luossavaara, ett gammalt gruvberg med utsikt över Kiruna och Kiirunavaara. Härifrån ser man både gruvan och staden som flyttas för gruvans skull.",
"Porjus": "Porjus byggdes kring vattenkraftverket från 1915, ett av de första stora i norr. Backen är liten och drivs för ortsborna.",
"Bomyrberget, Vuollerim": "I Vuollerim finns en av Nordens mest undersökta stenåldersboplatser, omkring 6 000 år gammal. Backen har överraskande stor fallhöjd för sin storlek.",
"Tjamstan": "Tjamstan ligger alldeles intill Malå, med hela samhället nedanför backen. Många pister på få liftar gör det till ett av inlandets mer varierade berg.",
"Bocksliden": "Backen hör till Lycksele, som också är känt för sin djurpark med nordiska djur.",
"Granbergsbacken": "Backen ligger vid Vilhelmina, där den gamla kyrkstaden med timmerstugor finns kvar mitt i samhället.",
"Storklinten": "Ett av Norrbottens större berg utanför fjällen, i skogslandet väster om Boden. Här finns hela spannet från barnbacke till långa pister.",
"Svanstein": "Backen ligger vid Torne älv med Finland på andra sidan. Fem liftar och 16 backar gör den till Tornedalens största.",
"Vallsberget, Lindbäcksstadion": "En del av Piteås stora vinterarena, där alpint samsas med längdspår och skidskytte.",
"Solia": "Norsjö är känt för linbanan mellan Örträsk och Mensträsk, 13 kilometer lång och byggd för malm.",
"Vitberget": "Vitberget är Skellefteås friluftsberg, med spår, stigar och utsikt över staden bara några minuter från centrum.",
"Bygdsiljum": "Tolv backar på ett skogsberg söder om Skellefteå. Bygdens eldsjälar har gjort det till ett av Västerbottens mest omtyckta familjeberg.",
"Bräntberget": "Stadsbacken i Umeå, nära centrum. Perfekt för ett par timmar på kvällen.",
"Buberget": "Backen ligger vid Vindeln, där Vindelälven bryter fram i forsar. Fyra liftar är mycket för en så liten ort.",
"Branäs": "Berget ligger vid Klarälven i norra Värmland. Mycket av boendet finns uppe på toppen, så dagen börjar med att åka ned. Långa gröna pister gör att även nybörjare får hela fallhöjden.",
"Hovfjället": "Backarna ligger i norra Värmlands finnskogar, dit skogsfinnar kom på 1600-talet. Kring fjället finns vargrevir, och anläggningen har länge ordnat turer på spåret efter dem.",
"Långberget": "Långberget är först och främst en längdort, högt beläget med tidig och säker snö. Den lilla backen är ett tillskott för barnen.",
"Ski Sunne": "Sunne ligger vid Frykensjöarna. Här finns Selma Lagerlöfs Mårbacka och Rottneros park. Backen ligger nära samhället.",
"Valfjället": "Backen ligger nära norska gränsen, inte långt från Charlottenberg.",
"Rackstadbacken": "Namnet delar backen med Rackstadkolonin, konstnärerna som slog sig ned vid Racken kring förra sekelskiftet. Rackstadmuseet ligger i närheten.",
"Frykstabacken": "Vid Fryksta i Kil öppnade 1849 en av Sveriges första järnvägar, Frykstabanan. Backen ligger vid sjön Fryken och drar åkare från Karlstad.",
"Järvsöbacken": "Järvsö ligger i Hälsingland, där sju hälsingegårdar är världsarv. I byn finns djurparken Järvzoo med nordiska djur, och på sommaren blir backen en av landets mest kända cykelparker.",
"Hassela Ski Resort": "Backen ligger i norra Hälsingland, nära gränsen till Medelpad. Med över 200 meters fallhöjd är den ett alternativ till fjällen för den som åker från Mälardalen eller Sundsvall.",
"Edsbybacken": "Edsbyn är en av landets stora bandyorter, med en av de första inomhusarenorna för sporten. Backen är ortens andra vinternöje.",
"Bolleberget": "Bollnäs hemmabacke, med tre liftar och åkning som räcker för både nybörjare och träningsgrupper.",
"Romme Alpin": "Berget ligger söder om Borlänge och är byggt för många åkare på kort tid, med snabba liftar och stora parkeringar. Falu gruva, som är världsarv, ligger inom bekvämt avstånd för en vilodag.",
"Bjursås": "Från backen ser man över sjöar och dalabyar. I Sundborn på andra sidan Falun ligger Carl Larsson-gården.",
"Källviksbacken": "Faluns egen backe, nära Lugnet där skid-VM i längd och backhoppning har hållits flera gånger, senast 2015.",
"Orsa Grönklitt": "Från Grönklitt ser man ut över Orsasjön och Siljansringen, där en meteorit slog ned för omkring 380 miljoner år sedan. Den tidigare rovdjursparken intill stängde 2022.",
"Gesundaberget": "Berget stiger rakt upp från Siljan mittemot Sollerön. Utsikten når runt en stor del av Siljansringen. Tomteland ligger vid bergets fot.",
"Rättviksbacken": "Rättvik ligger vid Siljan och är känt för sin 628 meter långa brygga. Norr om samhället finns Dalhalla, konserthallen i ett gammalt kalkbrott.",
"Granberget": "Backen ligger i Leksands kommun, i samma landskap som Siljansbyarna. Fallhöjden är god för en föreningsbacke.",
"Säfsen": "Säfsen ligger i Fredriksberg i Dalarnas södra finnmark, med skog, sjöar och stugor. Lagom stort för familjer som vill göra annat än att bara åka utför.",
"Ryllshyttebacken": "Backen ligger vid Garpenberg, där en av världens modernaste zinkgruvor är i drift.",
"Fornby Klint": "Backen ligger nära Dalälven i Avesta kommun. I Avesta står också världens största dalahäst.",
"Sirapsbacken, Furudal": "Furudal är en gammal bruksort i Rättviks kommun. Backen är liten och bygger helt på natursnö.",
"Kungsberget": "Berget ligger vid Järbo i Gästrikland. OS-guldmedaljören Sara Hector är uppvuxen med backen. Läget gör det till ett av de närmaste större bergen för Uppsala och Stockholm.",
"Hemlingbybacken": "Del av Hemlingby friluftsområde i Gävle, med spår, stigar och lekplats. I december är stan också känd för sin halmbock.",
"Isaberg": "Berget höjer sig över skogen kring Hestra och har utsikt över sjöarna. På sommaren tar mountainbike, kanoter och höghöjdsbana över. Store Mosse nationalpark ligger en bit österut.",
"SkiBikeHike Ulricehamn": "Ulricehamn ligger vid sjön Åsunden. På Lassalyckan har staden arrangerat världscup i längdåkning, med stor publikfest i januari 2017.",
"Vallåsen": "Backen ligger på Hallandsåsens nordsida, vid gränsen mellan Halland och Skåne. På sommaren är berget en välkänd cykelpark för utförsåkning.",
"Hammarbybacken": "Berget är till stor del byggt av schaktmassor. Världscupen har kört parallellslalom här, med Globen och Södermalm som bakgrund.",
"Flottsbro": "Backen ligger vid Albysjön i Huddinge och är ett av södra Stockholms större friluftsområden, med camping, bad och spår.",
"Ekholmsnäsbacken": "Lidingös egen backe ligger vid vattnet, i samma terräng som Lidingöloppet löps varje höst.",
"Ekebyhovsbacken": "Backen ligger på Ekerö nära Ekebyhovs slott, ett av landets äldsta träslott.",
"Sunnerstabacken": "Backen ligger på Uppsalaåsen med utsikt mot Ekoln, Mälarens nordligaste vik.",
"Storstenshöjden": "Åkningen ligger i kanten av Kilsbergen, där slätten kring Örebro plötsligt möter skogen. Från toppen ser man långt över Närke.",
"Kvarntorpshögen": "Hela berget är gjort av människor. Det är rester från oljeutvinning ur skiffer under och efter andra världskriget, och högen är fortfarande varm inuti. På toppen finns en konstutställning utomhus.",
"Skuleberget": "Berget är hjärtat i Höga kusten, som är världsarv. Här syns världens högsta strandlinje från istiden, i dag 286 meter över havet. Liften går till toppen även på sommaren, och på bergssidan finns klätterleder.",
"Hallstaberget, Sollefteå": "Från Hallstaberget ser man över Sollefteå och Ångermanälven. Berget har också hoppbackar och har länge varit träningsplats för elitskidåkare.",
"Näsåker": "Vid Nämforsen i byn finns ett av norra Europas största hällristningsområden.",
"Vårdkasbacken": "Backen ligger på Vårdkasen med utsikt över Härnösand och Bottenhavet, i södra delen av Höga kusten.",
"Bjästabacken": "Backen ligger söder om Örnsköldsvik, nära Skuleskogens nationalpark och Höga kusten.",
"Södra berget": "Stadsberget i Sundsvall med spår, hotell och utsikt över staden och hamnen.",
"Gustavsbergsbacken, Frösön": "Backen ligger på Frösön, mitt emot Östersunds centrum, med utsikt över Storsjön. Frösö kyrka har en av landets mest kända utsikter.",
"Ladängen, Frösön": "En nära och enkel backe för Östersundsborna, på ön i Storsjön.",
"Kullstaberget, Hammarstrand": "I närheten ligger Döda fallet, vattenfallet som tystnade 1796 när Ragundasjön tömdes på några timmar. Hammarstrand är också känt för sin rodelbana.",
"Forsbacken, Bispfors": "I trakten står en thailändsk paviljong, byggd till minne av kung Chulalongkorns resa på Indalsälven 1897.",
"Mullsjö Alpin": "Backarna ligger på kanten mot Hökensås och är ett av Västergötlands största områden, med lätt väg från Jönköping.",
"Falköping Alpin, Mösseberg": "Mösseberg är ett av Västergötlands platåberg. Nedanför ligger Falbygden, med Sveriges tätaste samling gånggrifter.",
"Billingebacken": "Billingen är ett platåberg ovanför Skövde. På toppen finns längdspår, hotell och utsikt över slätten mot Vättern.",
"Brudarebacken": "Göteborgs stadsbacke ligger vid Delsjöområdet. Liten men nära, med åkning när kylan räcker till för snökanonerna.",
"Stenkällegården": "Anläggningen ligger i Tiveden, nära nationalparken med sina flyttblock och urskog. Här finns även längdspår.",
"Järabacken": "En av Jönköpings egna backar, med drygt 70 meters fallhöjd och nära till stan.",
"Strutsabacken, Huskvarna": "Backen ligger på sluttningen ovanför Huskvarna, med Vättern nedanför.",
"Aboda Klint": "Backen ligger i Högsby kommun, där Greta Garbos släkt hörde hemma. I Högsby finns ett museum om henne.",
"Lövhult": "Friluftsområdet hör till Nässjö och ligger högt på småländska höglandet, vilket ger bättre snöläge än omgivningen. Längdspåren är minst lika viktiga som backarna.",
"Rödebybacken": "Blekinge har också en skidbacke. Den ligger norr om Karlskrona, örlogsstaden som är världsarv.",
"Vångabacken": "Backen ligger vid Ivösjön, Skånes största sjö. Med 117 meters fallhöjd är den rejäl för att ligga i Skåne.",
"Ornahög, Brösarp": "Åkningen sker i Brösarps backar, det kulliga beteslandskapet på Österlen. Liften går bara när det finns natursnö, och det händer inte varje vinter.",
"Ombergsliden": "Omberg reser sig vid Vätterns strand. Nedanför ligger Alvastra klosterruin, och fågelsjön Tåkern är granne.",
"Asbybacken": "Backen ligger vid sjön Sommen i södra Östergötland, i ett kuperat landskap som liknar Småland.",
"Klackbergsbacken": "Klackberg i Norberg är gammal gruvmark. Trakten har brutit järn sedan medeltiden.",
"Salbohed": "Sala är känt för sin silvergruva, som i dag går att besöka långt under jord."
};
// Extra bilder som visas på ortens sida
const FLER={'skibikehike-ulricehamn':[['img/ulricehamn-2.jpg','Utsikt från backen i Ulricehamn','Skidplaner.se']],stoten:[['img/stoten-1.jpg','Nypistat i Stöten med utsikt över stugbyn','Skidplaner.se'],['img/stoten-4.jpg','Lössnö och utsikt över skogen i Stöten','Skidplaner.se'],['img/stoten-2.jpg','Sol över orörd snö i Stöten','Skidplaner.se']]};

/* Orter där liftkortspriset är kontrollerat på ortens egen prissida (29 december 2026). Övriga priser kommer från Freeride. */
const PRISK={"jarvsobacken":"https://www.jarvsobacken.se/priser/","bydalsfjallen":"https://hoglekardalen.com/skipass-bydalsfjallen/","almasa":"https://www.almasaalpin.se/sv/skipass","sogn-skisenter":"https://www.sognskisenter.no/opningstiderogpriser","norefjell":"https://www.norefjell.com/skipass","klappen": "https://www.klappen.se/skidakning/skipass/",
"idre-himmelfjall": "https://www.idrehimmelfjall.se/skidakning/skipass",
"stoten": "https://www.stoten.se/skidakning/skipass/",
"lofsdalen": "https://www.lofsdalen.com/sv/skipass",
"ramundberget": "https://www.ramundberget.se/sv/skidakning/liftkort",
"tanndalen": "https://www.tanndalen.com/skidaakning/liftkort",
"funasdalsberget": "https://funasdalen.se/vinter/skidakning/liftkort/",
"tannaskroket": "https://funasdalen.se/vinter/skidakning/liftkort/",
"bjorkliden": "https://bjorkliden.com/utbud-upplevelser/skidakning-spar/skidpass-arctic-skipass/",
"riksgransen": "https://riksgransen.se/utbud-upplevelser/skidakning-spar/liftkort-arctic-skipass/",
"branas": "https://www.branas.se/skidakning-i-branas/liftkort/",
"hassela-ski-resort": "https://hasselaski.se/skipass/",
"isaberg": "https://www.isaberg.com/sv/aktiviteter/skidakning/skipass-priser/",
"gesundaberget": "https://gesundaberget.se/liftkort/",
"kungsberget": "https://www.kungsberget.se/skidakning-i-kungsberget/liftkort/",
"trillevallen": "https://trillevallen.se/utbud/utforsakning/",
"kappruet": "https://kappruet.se/anlaggningen/priser/",
"skeikampen": "https://skeikampen.no/praktisk-info/aapningstider-og-priser/",
"strandafjellet": "https://www.strandafjellet.no/en/priser-og-villkar",
"skibikehike-ulricehamn": "https://skibikehike.se/skidor/priser-skipass-liftkort/"};
