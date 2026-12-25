// Mapas reais (datos en mapas_datos.js), bandeiras e nomes en 4 linguas [gl, es, ca, eu].
// Ids tocables: pNN provincia · aNN comunidade · cNN capital de provincia · e-xx país · k-xx capital de país
// río (mino, douro…) · m-… sistema montañoso · pk-… pico · fe-xx bandeira de país · fa-NN bandeira de comunidade
const NOM={
prov:{"02":"Albacete","03":["Alacante","Alicante","Alacant","Alacant"],"04":["Almería","Almería","Almeria","Almeria"],"05":["Ávila","Ávila","Àvila","Avila"],"06":["Badaxoz","Badajoz","Badajoz","Badajoz"],"07":["Illas Baleares","Islas Baleares","Illes Balears","Balear Uharteak"],"08":"Barcelona","09":"Burgos","10":["Cáceres","Cáceres","Càceres","Caceres"],"11":["Cádiz","Cádiz","Cadis","Cadiz"],"12":["Castelló","Castellón","Castelló","Castelló"],"13":["Cidade Real","Ciudad Real","Ciudad Real","Ciudad Real"],"14":["Córdoba","Córdoba","Còrdova","Kordoba"],"15":["A Coruña","A Coruña","la Corunya","A Coruña"],"16":["Cuenca","Cuenca","Conca","Cuenca"],"17":["Xirona","Girona","Girona","Girona"],"18":"Granada","19":["Guadalaxara","Guadalajara","Guadalajara","Guadalajara"],"20":["Guipúscoa","Guipúzcoa","Guipúscoa","Gipuzkoa"],"21":"Huelva","22":["Huesca","Huesca","Osca","Huesca"],"23":["Xaén","Jaén","Jaén","Jaén"],"24":["León","León","Lleó","León"],"25":"Lleida","26":["A Rioxa","La Rioja","la Rioja","Errioxa"],"27":"Lugo","28":["Madrid","Madrid","Madrid","Madril"],"29":["Málaga","Málaga","Màlaga","Malaga"],"30":["Murcia","Murcia","Múrcia","Murtzia"],"31":["Navarra","Navarra","Navarra","Nafarroa"],"32":"Ourense","33":["Asturias","Asturias","Astúries","Asturias"],"34":"Palencia","35":"Las Palmas","36":"Pontevedra","37":"Salamanca","38":"Santa Cruz de Tenerife","39":["Cantabria","Cantabria","Cantàbria","Kantabria"],"40":["Segovia","Segovia","Segòvia","Segovia"],"41":"Sevilla","42":"Soria","43":"Tarragona","44":["Teruel","Teruel","Terol","Teruel"],"45":"Toledo","46":["Valencia","Valencia","València","Valentzia"],"47":"Valladolid","48":["Biscaia","Vizcaya","Biscaia","Bizkaia"],"49":"Zamora","50":["Zaragoza","Zaragoza","Saragossa","Zaragoza"],"51":"Ceuta","52":"Melilla","01":["Álava","Álava","Àlaba","Araba"]},
// capitais distintas do nome da provincia
pcap:{"07":"Palma","20":["Donostia","San Sebastián","Sant Sebastià","Donostia"],"26":"Logroño","31":["Pamplona","Pamplona","Pamplona","Iruñea"],"33":"Oviedo","35":"Las Palmas de Gran Canaria","39":"Santander","48":["Bilbao","Bilbao","Bilbao","Bilbo"],"01":["Vitoria","Vitoria","Vitòria","Gasteiz"],"12":["Castelló de la Plana","Castellón de la Plana","Castelló de la Plana","Castelló de la Plana"]},
ccaa:{"01":["Andalucía","Andalucía","Andalusia","Andaluzia"],"02":["Aragón","Aragón","Aragó","Aragoi"],"03":["Asturias","Asturias","Astúries","Asturias"],"04":["Illas Baleares","Islas Baleares","Illes Balears","Balear Uharteak"],"05":["Canarias","Canarias","Canàries","Kanariak"],"06":["Cantabria","Cantabria","Cantàbria","Kantabria"],"07":["Castela e León","Castilla y León","Castella i Lleó","Gaztela eta Leon"],"08":["Castela-A Mancha","Castilla-La Mancha","Castella-la Manxa","Gaztela-Mantxa"],"09":["Cataluña","Cataluña","Catalunya","Katalunia"],"10":["Comunidade Valenciana","Comunidad Valenciana","Comunitat Valenciana","Valentziako Erkidegoa"],"11":["Estremadura","Extremadura","Extremadura","Extremadura"],"12":["Galicia","Galicia","Galícia","Galizia"],"13":["Comunidade de Madrid","Comunidad de Madrid","Comunitat de Madrid","Madrilgo Erkidegoa"],"14":["Rexión de Murcia","Región de Murcia","Regió de Múrcia","Murtziako Eskualdea"],"15":["Navarra","Navarra","Navarra","Nafarroa"],"16":["País Vasco","País Vasco","País Basc","Euskadi"],"17":["A Rioxa","La Rioja","la Rioja","Errioxa"],"18":"Ceuta","19":"Melilla"},
acap:{"01":"Sevilla","02":["Zaragoza","Zaragoza","Saragossa","Zaragoza"],"03":"Oviedo","04":"Palma","05":["Las Palmas e Santa Cruz","Las Palmas y Santa Cruz","Las Palmas i Santa Cruz","Las Palmas eta Santa Cruz"],"06":"Santander","07":"Valladolid","08":"Toledo","09":"Barcelona","10":["Valencia","Valencia","València","Valentzia"],"11":"Mérida","12":"Santiago de Compostela","13":["Madrid","Madrid","Madrid","Madril"],"14":["Murcia","Murcia","Múrcia","Murtzia"],"15":["Pamplona","Pamplona","Pamplona","Iruñea"],"16":["Vitoria-Gasteiz","Vitoria-Gasteiz","Vitòria","Gasteiz"],"17":"Logroño"},
// provincias de cada comunidade
pa:{"01":["04","11","14","18","21","23","29","41"],"02":["22","44","50"],"03":["33"],"04":["07"],"05":["35","38"],"06":["39"],"07":["05","09","24","34","37","40","42","47","49"],"08":["02","13","16","19","45"],"09":["08","17","25","43"],"10":["03","12","46"],"11":["06","10"],"12":["15","27","32","36"],"13":["28"],"14":["30"],"15":["31"],"16":["01","20","48"],"17":["26"],"18":["51"],"19":["52"]},
pais:{pt:["Portugal","Portugal","Portugal","Portugal"],es:["España","España","Espanya","Espainia"],fr:["Francia","Francia","França","Frantzia"],it:["Italia","Italia","Itàlia","Italia"],de:["Alemaña","Alemania","Alemanya","Alemania"],gb:["Reino Unido","Reino Unido","Regne Unit","Erresuma Batua"],ie:["Irlanda","Irlanda","Irlanda","Irlanda"],be:["Bélxica","Bélgica","Bèlgica","Belgika"],nl:["Países Baixos","Países Bajos","Països Baixos","Herbehereak"],lu:["Luxemburgo","Luxemburgo","Luxemburg","Luxenburgo"],ch:["Suíza","Suiza","Suïssa","Suitza"],at:["Austria","Austria","Àustria","Austria"],pl:["Polonia","Polonia","Polònia","Polonia"],cz:["Chequia","Chequia","Txèquia","Txekia"],sk:["Eslovaquia","Eslovaquia","Eslovàquia","Eslovakia"],hu:["Hungría","Hungría","Hongria","Hungaria"],si:["Eslovenia","Eslovenia","Eslovènia","Eslovenia"],hr:["Croacia","Croacia","Croàcia","Kroazia"],ba:["Bosnia e Hercegovina","Bosnia y Herzegovina","Bòsnia i Hercegovina","Bosnia-Herzegovina"],rs:["Serbia","Serbia","Sèrbia","Serbia"],me:["Montenegro","Montenegro","Montenegro","Montenegro"],xk:["Kosovo","Kosovo","Kosovo","Kosovo"],al:["Albania","Albania","Albània","Albania"],gr:["Grecia","Grecia","Grècia","Grezia"],bg:["Bulgaria","Bulgaria","Bulgària","Bulgaria"],ro:["Romanía","Rumanía","Romania","Errumania"],md:["Moldavia","Moldavia","Moldàvia","Moldavia"],ua:["Ucraína","Ucrania","Ucraïna","Ukraina"],by:["Bielorrusia","Bielorrusia","Bielorússia","Bielorrusia"],lt:["Lituania","Lituania","Lituània","Lituania"],lv:["Letonia","Letonia","Letònia","Letonia"],ee:["Estonia","Estonia","Estònia","Estonia"],fi:["Finlandia","Finlandia","Finlàndia","Finlandia"],se:["Suecia","Suecia","Suècia","Suedia"],no:["Noruega","Noruega","Noruega","Norvegia"],dk:["Dinamarca","Dinamarca","Dinamarca","Danimarka"],is:["Islandia","Islandia","Islàndia","Islandia"],ru:["Rusia","Rusia","Rússia","Errusia"],tr:["Turquía","Turquía","Turquia","Turkia"],mk:["Macedonia do Norte","Macedonia del Norte","Macedònia del Nord","Ipar Mazedonia"],cy:["Chipre","Chipre","Xipre","Zipre"],mt:["Malta","Malta","Malta","Malta"]},
pcapi:{pt:"Lisboa",es:["Madrid","Madrid","Madrid","Madril"],fr:["París","París","París","Paris"],it:["Roma","Roma","Roma","Erroma"],de:["Berlín","Berlín","Berlín","Berlin"],gb:"Londres",ie:["Dublín","Dublín","Dublín","Dublin"],be:["Bruxelas","Bruselas","Brussel·les","Brusela"],nl:["Ámsterdam","Ámsterdam","Amsterdam","Amsterdam"],lu:["Luxemburgo","Luxemburgo","Luxemburg","Luxenburgo"],ch:"Berna",at:"Viena",pl:["Varsovia","Varsovia","Varsòvia","Varsovia"],cz:"Praga",sk:"Bratislava",hu:"Budapest",si:["Liubliana","Liubliana","Ljubljana","Ljubljana"],hr:"Zagreb",ba:["Saraxevo","Sarajevo","Sarajevo","Sarajevo"],rs:["Belgrado","Belgrado","Belgrad","Belgrad"],me:"Podgorica",al:"Tirana",gr:["Atenas","Atenas","Atenes","Atenas"],bg:["Sofía","Sofía","Sofia","Sofia"],ro:["Bucarest","Bucarest","Bucarest","Bukarest"],md:"Chisinau",ua:["Kiev","Kiev","Kíiv","Kiev"],by:"Minsk",lt:"Vilnius",lv:"Riga",ee:"Tallinn",fi:["Helsinqui","Helsinki","Hèlsinki","Helsinki"],se:["Estocolmo","Estocolmo","Estocolm","Stockholm"],no:"Oslo",dk:["Copenhague","Copenhague","Copenhaguen","Kopenhage"],is:["Reiquiavik","Reikiavik","Reykjavík","Reykjavik"],ru:["Moscova","Moscú","Moscou","Mosku"],tr:["Ancara","Ankara","Ankara","Ankara"],mk:["Skopje","Skopie","Skopje","Skopje"],cy:["Nicosia","Nicosia","Nicòsia","Nikosia"],mt:["A Valletta","La Valeta","La Valletta","Valletta"]},
ue:["at","be","bg","hr","cy","cz","dk","ee","fi","fr","de","gr","hu","ie","it","lv","lt","lu","mt","nl","pl","pt","ro","sk","si","es","se"],
rio:{mino:"Miño",douro:["Douro","Duero","Duero","Duero"],texo:["Texo","Tajo","Tajo","Tajo"],guadiana:"Guadiana",guadalquivir:"Guadalquivir",ebro:["Ebro","Ebro","Ebre","Ebro"],xucar:["Xúcar","Júcar","Xúquer","Xukar"],segura:"Segura",sil:"Sil",ulla:"Ulla",tambre:"Tambre"},
monte:{"m-pireneos":["Pireneos","Pirineos","Pirineus","Pirinioak"],"m-cantabrica":["Cordilleira Cantábrica","Cordillera Cantábrica","Serralada Cantàbrica","Kantauriar mendilerroa"],"m-galaico":["Macizo Galaico","Macizo Galaico","Massís Galaic","Galiziako mendigunea"],"m-central":["Sistema Central","Sistema Central","Sistema Central","Erdiko mendilerroa"],"m-iberico":["Sistema Ibérico","Sistema Ibérico","Sistema Ibèric","Iberiar mendilerroa"],"m-toledo":["Montes de Toledo","Montes de Toledo","Muntanyes de Toledo","Toledoko mendiak"],"m-morena":["Serra Morena","Sierra Morena","Serra Morena","Sierra Morena"],"m-beticos":["Sistemas Béticos","Sistemas Béticos","Sistemes Bètics","Betikoak"]},
pico:{"pk-mulhacen":["Mulhacén","Mulhacén","Mulhacén","Mulhacén"],"pk-aneto":"Aneto","pk-teide":"Teide","pk-almanzor":"Almanzor","pk-moncayo":"Moncayo","pk-cerredo":["Torre Cerredo","Torre Cerredo","Torre Cerredo","Torre Cerredo"]},
cid:{stg:"Santiago de Compostela",vig:"Vigo",fer:"Ferrol"}
};
// alturas e onde están (para os apuntamentos)
const PICO_INFO={"pk-mulhacen":[3479,"m-beticos"],"pk-aneto":[3404,"m-pireneos"],"pk-teide":[3715,null],"pk-almanzor":[2591,"m-central"],"pk-moncayo":[2314,"m-iberico"],"pk-cerredo":[2648,"m-cantabrica"]};
(()=>{const add=(pre,o,f)=>{for(const k in o)LBL[pre+k]=typeof o[k]==='string'?[o[k],o[k],o[k],o[k]]:o[k]};
 add('p',NOM.prov);add('a',NOM.ccaa);add('e-',NOM.pais);add('k-',NOM.pcapi);add('',NOM.rio);add('',NOM.monte);add('',NOM.pico);add('',NOM.cid);add('fe-',NOM.pais);add('fa',NOM.ccaa);
 for(const k in NOM.prov)LBL['c'+k]=LBL['p'+k];add('c',NOM.pcap)})();
const nm=(id,lg)=>lb(id,lg);
const CCK=Object.keys(NOM.ccaa).sort().filter(k=>+k<18);

// ---------- bandeiras (60×40) ----------
const FL=(()=>{const r=(x,y,w,h,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`;
 const h3=(a,b,c)=>r(0,0,60,14,a)+r(0,13.3,60,13.4,b)+r(0,26.6,60,13.4,c),v3=(a,b,c)=>r(0,0,20,40,a)+r(20,0,20,40,b)+r(40,0,20,40,c),h2=(a,b)=>r(0,0,60,20,a)+r(0,20,60,20,b);
 const nord=(bg,cr,inn)=>r(0,0,60,40,bg)+r(16,0,10,40,cr)+r(0,15,60,10,cr)+(inn?r(19,0,4,40,inn)+r(0,18,60,4,inn):'');
 const sen=n=>{let s=r(0,0,60,40,'#fcdd09');for(let i=0;i<4;i++)s+=r(0,4.44*(2*i+1),60,4.44,'#da121a');return s};
 const cast=(x,y,s,c)=>`<path transform="translate(${x} ${y}) scale(${s})" fill="${c}" d="M0 10V3h1.6V1.5h1.4V3h1.2V0h1.6v3h1.2V1.5h1.4V3H10v7z"/>`;
 const star=(x,y,s,c)=>`<path transform="translate(${x} ${y}) scale(${s})" fill="${c}" d="M0-1L.29-.4.95-.31.48.15.59.81 0 .5-.59.81-.48.15-.95-.31-.29-.4z"/>`;
 const F={
 fr:v3('#0055a4','#fff','#ef4135'),it:v3('#009246','#fff','#ce2b37'),ie:v3('#169b62','#fff','#ff883e'),be:v3('#111','#fdda24','#ef3340'),ro:v3('#002b7f','#fcd116','#ce1126'),
 de:h3('#111','#dd0000','#ffce00'),nl:h3('#ae1c28','#fff','#21468b'),lu:h3('#ed2939','#fff','#00a1de'),at:h3('#ed2939','#fff','#ed2939'),hu:h3('#ce2939','#fff','#477050'),bg:h3('#fff','#00966e','#d62612'),ru:h3('#fff','#0039a6','#d52b1e'),lt:h3('#fdb913','#006a44','#c1272d'),ee:h3('#0072ce','#111','#fff'),
 lv:r(0,0,60,40,'#9e3039')+r(0,16,60,8,'#fff'),pl:h2('#fff','#dc143c'),ua:h2('#0057b7','#ffd700'),
 se:nord('#006aa7','#fecc00'),no:nord('#ba0c2f','#fff','#00205b'),dk:nord('#c8102e','#fff'),fi:nord('#fff','#002f6c'),is:nord('#02529c','#fff','#dc1e35'),
 ch:r(0,0,60,40,'#da291c')+r(26,10,8,20,'#fff')+r(20,16,20,8,'#fff'),
 gr:(()=>{let s='';for(let i=0;i<9;i++)s+=r(0,i*40/9,60,40/9+.1,i%2?'#fff':'#0d5eaf');return s+r(0,0,22.2,22.2,'#0d5eaf')+r(8.9,0,4.4,22.2,'#fff')+r(0,8.9,22.2,4.4,'#fff')})(),
 cz:h2('#fff','#d7141a')+'<path d="M0 0L30 20 0 40z" fill="#11457e"/>',
 pt:r(0,0,24,40,'#046a38')+r(24,0,36,40,'#da291c')+'<circle cx="24" cy="20" r="7" fill="#ffe000"/><circle cx="24" cy="20" r="4.5" fill="#fff" stroke="#da291c" stroke-width="1.5"/>',
 es:r(0,0,60,40,'#c60b1e')+r(0,10,60,20,'#ffc400')+r(14,14,7,10,'#c60b1e')+r(14,14,3.5,5,'#ffc400'),
 gb:r(0,0,60,40,'#012169')+'<path d="M0 0L60 40M60 0L0 40" stroke="#fff" stroke-width="8"/><path d="M0 0L60 40M60 0L0 40" stroke="#c8102e" stroke-width="2.6"/>'+r(24,0,12,40,'#fff')+r(0,14,60,12,'#fff')+r(26.5,0,7,40,'#c8102e')+r(0,16.5,60,7,'#c8102e'),
 tr:r(0,0,60,40,'#e30a17')+'<circle cx="22" cy="20" r="10" fill="#fff"/><circle cx="24.6" cy="20" r="8" fill="#e30a17"/>'+star(33,20,4.5,'#fff'),
 // comunidades
 fa01:r(0,0,60,40,'#007a3d')+r(0,13.3,60,13.4,'#fff'),
 fa02:sen()+'<path d="M8 9h12v12q0 8-6 9-6-1-6-9z" fill="#fff" stroke="#24324a" stroke-width=".6"/><path d="M14 10v19M8.5 16h11" stroke="#da121a" stroke-width="2"/>',
 fa03:r(0,0,60,40,'#0066cc')+r(27,6,6,30,'#fcd116')+r(19,13,22,5,'#fcd116'),
 fa04:sen()+r(0,0,25,22.2,'#6b2d8b')+cast(7.5,6,1,'#fff'),
 fa05:v3('#fff','#0768a9','#fedd00'),fa06:h2('#fff','#d8232a'),
 fa07:r(0,0,60,40,'#fff')+r(0,0,30,20,'#c8102e')+r(30,20,30,20,'#c8102e')+cast(10,4,1.1,'#fcd116')+cast(40,24,1.1,'#fcd116')+'<path d="M40 6q4-3 7 0l2 4-2 6h-5l1-4-3-2z" fill="#7b2a8b"/><path d="M10 26q4-3 7 0l2 4-2 6h-5l1-4-3-2z" fill="#7b2a8b"/>',
 fa08:r(0,0,30,40,'#a41034')+r(30,0,30,40,'#fff')+cast(9.5,13,1.1,'#fcd116'),
 fa09:sen(),
 fa10:sen()+r(0,0,13,40,'#0057b8')+r(13,0,1.6,40,'#da121a')+'<path d="M3 4h7l-1 3H4z" fill="#fcd116"/>',
 fa11:h3('#00a650','#fff','#111'),
 fa12:r(0,0,60,40,'#fff')+'<path d="M-2 4L6-4 62 36 54 44z" fill="#0099cc"/>',
 fa13:r(0,0,60,40,'#c8102e')+[14,24,36,46].map(x=>star(x,15,3.2,'#fff')).join('')+[19,30,41].map(x=>star(x,25,3.2,'#fff')).join(''),
 fa14:r(0,0,60,40,'#9b1b30')+[[3,3],[10,3],[3,10],[10,10]].map(([x,y])=>cast(x,y,.55,'#fcd116')).join('')+[[36,26],[42,26],[48,26],[54,26],[39,32],[45,32],[51,32]].map(([x,y])=>`<path transform="translate(${x-2.5} ${y})" d="M0 4V0l1.25 2L2.5 0l1.25 2L5 0v4z" fill="#fcd116"/>`).join(''),
 fa15:r(0,0,60,40,'#da121a')+'<rect x="22" y="12" width="16" height="18" rx="2" fill="none" stroke="#fcd116" stroke-width="2"/><path d="M22 12l16 18M38 12L22 30M30 12v18M22 21h16" stroke="#fcd116" stroke-width="1.6"/><path d="M23 6h14l-1 4H24z" fill="#fcd116"/>',
 fa16:r(0,0,60,40,'#d52b1e')+'<path d="M0 0L60 40M60 0L0 40" stroke="#009b48" stroke-width="5"/>'+r(26.5,0,7,40,'#fff')+r(0,16.5,60,7,'#fff'),
 fa17:r(0,0,60,10,'#c8102e')+r(0,10,60,10,'#fff')+r(0,20,60,10,'#009b3a')+r(0,30,60,10,'#ffd100')
 };return F})();
const flagSvg=(id,x,y,w)=>`<svg x="${x}" y="${y}" width="${w}" height="${w*2/3}" viewBox="0 0 60 40" preserveAspectRatio="none"><rect width="60" height="40" fill="#fff"/>${FL[id]}<rect width="60" height="40" fill="none" stroke="#24324a" stroke-opacity=".25" stroke-width="1"/></svg>`;

// ---------- mapas ----------
(()=>{const SEA='#d8ebee',LAND='#f6eedd',LINE='#c7b08b',BORD='#8a6a4a',HL='#f2c76a';
 const d=(p,attrs)=>`<path d="${p}" ${attrs}/>`;
 const svgW=(vb,inner)=>`<svg class="fsvg map" viewBox="${vb}" xmlns="http://www.w3.org/2000/svg"><rect x="-50" y="-50" width="600" height="600" fill="${SEA}"/>${inner}</svg>`;
 const M=()=>MAP.es;
 const svgE=(inner)=>svgW(M().vb,(M().bg?d(M().bg,'fill="#e9e2d2" stroke="#d4c7ad" stroke-width=".4" pointer-events="none"'):'')+inner);
 const provs=(o,hit)=>Object.entries(M().prov).map(([k,p])=>d(p,`${hit?`data-id="${k}" class="hit"`:''} fill="${o.hl===k?HL:LAND}" stroke="${LINE}" stroke-width=".6"`)).join('');
 const ccaaB=()=>Object.values(M().ccaa).map(p=>d(p,`fill="none" stroke="${BORD}" stroke-width="1.1" pointer-events="none"`)).join('');
 const inset=()=>M().inset?d(M().inset,`fill="none" stroke="${BORD}" stroke-width=".8" stroke-dasharray="3 2" pointer-events="none"`):'';
 const txt=(x,y,s,fs=7,w=600)=>`<text x="${x}" y="${y}" font-size="${fs}" font-weight="${w}" text-anchor="middle" fill="#24324a" stroke="#fffdf8" stroke-width="2.2" paint-order="stroke" pointer-events="none" font-family="Lexend,sans-serif">${s}</text>`;
 const dot=(x,y,id,r=2.6)=>`<g ${id?`data-id="${id}" class="hit"`:''}><circle cx="${x}" cy="${y}" r="7" fill="#000" fill-opacity="0"/><circle cx="${x}" cy="${y}" r="${r}" fill="#e76f51" stroke="#fff" stroke-width="1.2"/></g>`;
 FIG.esprov=(lg,o={})=>svgE(provs(o,!o.hl)+ccaaB()+inset()+(o.lbl?Object.entries(M().cp).map(([k,c])=>txt(c[0],c[1]+2,nm(k,lg),5.5,500)).join(''):''));
 FIG.esccaa=(lg,o={})=>svgE(Object.entries(M().ccaa).map(([k,p])=>d(p,`${o.hl?'':`data-id="${k}" class="hit"`} fill="${o.hl===k?HL:LAND}" stroke="${BORD}" stroke-width="1"`)).join('')+inset()+
  (o.num?CCK.map((k,i)=>{const c=M().ca['a'+k];return txt(c[0],c[1]+3,i+1,9,800)}).join(''):''));
 FIG.escap=(lg,o={})=>svgE(provs({},false)+ccaaB()+inset()+Object.keys(NOM.prov).map(k=>{const c=M().cap['p'+k];return c?dot(c[0],c[1],'c'+k):''}).join(''));
 const landOnly=()=>d(M().land,`fill="${LAND}" stroke="${BORD}" stroke-width=".8"`)+inset();
 const lineHit=(id,p,col,w,dash)=>`<g data-id="${id}" class="hit"><path d="${p}" fill="none" stroke="#000" stroke-opacity="0" stroke-width="13" stroke-linecap="round"/><path d="${p}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${dash?`stroke-dasharray="${dash}"`:''}/></g>`;
 const lblAt=(p,s)=>{const m=p.match(/[-\d.]+/g).map(Number),n=m.length/2|0,i=(n/2|0)*2;return txt(m[i],m[i+1]-5,s,7)};
 FIG.esrios=(lg,o={})=>svgE(landOnly()+Object.entries(M().rios).map(([k,p])=>lineHit(k,p,'#3f7fbf',2.4)).join('')+(o.lbl?Object.entries(M().rios).map(([k,p])=>lblAt(p,nm(k,lg))).join(''):''));
 const tri=(x,y,id)=>`<g data-id="${id}" class="hit"><circle cx="${x}" cy="${y}" r="11" fill="#000" fill-opacity="0"/><path d="M${x} ${y-8}l7 11.5h-14z" fill="#24324a" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"/></g>`;
 FIG.esmontes=(lg,o={})=>svgE(landOnly()+Object.entries(M().montes).map(([k,p])=>lineHit('m-'+k,p,'#a5763f',5,'')).join('')+(o.pk!==0?Object.entries(M().picos).map(([k,c])=>tri(c[0],c[1],'pk-'+k)).join(''):'')+(o.lbl?Object.entries(M().montes).map(([k,p])=>lblAt(p,nm('m-'+k,lg))).join('')+Object.entries(M().picos).map(([k,c])=>txt(c[0],c[1]+10,nm('pk-'+k,lg),6)).join(''):''));
 FIG.esfis=(lg,o={})=>svgE(landOnly()+Object.entries(M().montes).map(([k,p])=>d(p,`fill="none" stroke="#c9a06a" stroke-width="5" stroke-linecap="round" stroke-opacity=".8"`)).join('')+Object.entries(M().rios).map(([k,p])=>d(p,`fill="none" stroke="#3f7fbf" stroke-width="2"`)).join('')+
  Object.entries(M().montes).map(([k,p])=>lblAt(p,`<tspan fill="#8a5a2b" font-style="italic">${nm('m-'+k,lg)}</tspan>`)).join('')+Object.entries(M().rios).map(([k,p])=>lblAt(p,nm(k,lg))).join('')+Object.entries(M().picos).map(([k,c])=>`<path d="M${c[0]} ${c[1]-4}l3.5 6h-7z" fill="#5e4234"/>`+txt(c[0],c[1]+9,nm('pk-'+k,lg),5.5)).join(''));
 const G=()=>MAP.gal;
 FIG.galicia=(lg,o={})=>svgW(G().vb,Object.entries(G().prov).map(([k,p])=>d(p,`${o.cid||o.hl||o.rh?'':`data-id="${k}" class="hit"`} fill="${o.hl===k?HL:LAND}" stroke="${BORD}" stroke-width="1.2"`)).join('')+
  (o.rios||o.rh?Object.entries(G().rios).map(([k,p])=>(o.rh?lineHit(k,p,'#3f7fbf',2.6):d(p,`fill="none" stroke="#3f7fbf" stroke-width="2.2"`))+(o.lbl?(()=>{const m=p.match(/[-\d.]+/g).map(Number);return txt(m[0],m[1]-5,nm(k,lg),9)})():'')).join(''):'')+
  (o.cid?Object.entries(G().cap).map(([k,c])=>dot(c[0],c[1],k.replace(/^p/,'c'),3.5)).join(''):'')+
  (o.lbl?Object.entries(G().cp).map(([k,c])=>txt(c[0],c[1]+26,nm(k,lg).toUpperCase(),9,800)).join('')+Object.entries(G().cap).map(([k,c])=>dot(c[0],c[1],'',3)+txt(c[0],c[1]+12,nm(k.replace(/^p/,'c'),lg),8,500)).join(''):''));
 const E=()=>MAP.eu;
 const euBase=(o,hit)=>Object.values(E().bg).map(p=>d(p,`fill="#e9e2d2" stroke="#d4c7ad" stroke-width=".4"`)).join('')+Object.entries(E().c).map(([k,p])=>d(p,`${hit?`data-id="e-${k}" class="hit"`:''} fill="${o.hl===k?HL:(o.ue&&NOM.ue.includes(k)?'#dfe9f7':LAND)}" stroke="${LINE}" stroke-width=".6"`)).join('');
 FIG.europa=(lg,o={})=>svgW(E().vb,euBase(o,!o.hl)+(o.cod?Object.entries(E().cp).filter(([k])=>NOM.pais[k]&&k!=='xk').map(([k,c])=>txt(c[0],c[1]+2,k.toUpperCase(),6,700)).join(''):''));
 FIG.eucap=(lg,o={})=>svgW(E().vb,euBase({},false)+Object.entries(E().cap).map(([k,c])=>dot(c[0],c[1],'k-'+k,2.4)).join(''));
 // bandeiras
 FIG.bandeira=(lg,o={})=>`<svg class="fsvg" viewBox="0 0 66 46" xmlns="http://www.w3.org/2000/svg">${flagSvg(o.id,3,3,60)}</svg>`;
 FIG.bandeiras=(lg,o={})=>`<svg class="fsvg" viewBox="0 0 136 96" xmlns="http://www.w3.org/2000/svg">${o.ids.map((id,i)=>`<g data-id="${id}" class="hit">${flagSvg(id.replace(/^f[ea]-?/,m=>m==='fa'?'fa':''),4+(i%2)*68,4+(i/2|0)*48,60)}</g>`).join('')}</svg>`;
})();

// ---------- chuletas debuxadas destes temas ----------
(()=>{const chip=(a,b)=>`<span><i>${a}</i>${b}</span>`;
 const ccaaList=lg=>`<div class="chain">${CCK.map((k,i)=>chip(i+1+' '+nm('a'+k,lg),nm2(NOM.acap[k],lg))).join('')}</div>`;
 const nm2=(v,lg)=>typeof v==='string'?v:v[LI_(lg)];
 const euList=(lg,ks)=>`<div class="chain">${ks.map(k=>chip(k.toUpperCase()+' '+nm('e-'+k,lg),nm('k-'+k,lg))).join('')}</div>`;
 const euAll=Object.keys(NOM.pcapi);
 ESQ["3eso/xh|1|0"]=lg=>FIG.esccaa(lg,{num:1})+ccaaList(lg);
 ESQ["3eso/xh|1|2"]=lg=>FIG.europa(lg,{cod:1,ue:1})+euList(lg,euAll);
 ESQ["3eso/xh|2|1"]=lg=>FIG.galicia(lg,{lbl:1,rios:1});
 ESQ["2bac/xeo|0|0"]=lg=>FIG.esfis(lg);
 ESQ["2bac/xeo|2|0"]=lg=>FIG.esccaa(lg,{num:1})+ccaaList(lg)+euList(lg,NOM.ue);
 ESQ["1eso/xh|0|1"]=lg=>FIG.esfis(lg)+`<p>${tx('oceanos',lg)}</p>`;
 const S4=(a,b,c,d)=>[a,b,c,d];
 Object.assign(SUB,{
  "3eso/xh|1|0":S4("Comunidades, provincias, capitais e bandeiras","Comunidades, provincias, capitales y banderas","Comunitats, províncies, capitals i banderes","Erkidegoak, probintziak, hiriburuak eta banderak"),
  "3eso/xh|1|2":S4("Países de Europa, capitais e a UE","Países de Europa, capitales y la UE","Països d'Europa, capitals i la UE","Europako herrialdeak, hiriburuak eta EB"),
  "3eso/xh|2|1":S4("Provincias, cidades e ríos de Galicia","Provincias, ciudades y ríos de Galicia","Províncies, ciutats i rius de Galícia","Galiziako probintziak, hiriak eta ibaiak"),
  "2bac/xeo|0|0":S4("Ríos, montañas e picos de España","Ríos, montañas y picos de España","Rius, muntanyes i cims d'Espanya","Espainiako ibaiak, mendiak eta gailurrak"),
  "2bac/xeo|2|0":S4("Comunidades, capitais e países da UE","Comunidades, capitales y países de la UE","Comunitats, capitals i països de la UE","Erkidegoak, hiriburuak eta EBko herrialdeak"),
  "1eso/xh|0|1":S4("Ríos, montañas e picos de España","Ríos, montañas y picos de España","Rius, muntanyes i cims d'Espanya","Espainiako ibaiak, mendiak eta gailurrak")});
})();

// ---------- Mundo: continentes, océanos, liñas e países ----------
// ids: ct-xx continente · oc-xx océano · ln-xx liña imaxinaria · w-xx país
const MUNDO={
 cont:{na:["América do Norte","América del Norte","Amèrica del Nord","Ipar Amerika"],sa:["América do Sur","América del Sur","Amèrica del Sud","Hego Amerika"],eu:["Europa","Europa","Europa","Europa"],af:["África","África","Àfrica","Afrika"],as:["Asia","Asia","Àsia","Asia"],oc:["Oceanía","Oceanía","Oceania","Ozeania"],an:["Antártida","Antártida","Antàrtida","Antartika"]},
 oc:{atlantico:["Océano Atlántico","Océano Atlántico","Oceà Atlàntic","Ozeano Atlantikoa"],pacifico:["Océano Pacífico","Océano Pacífico","Oceà Pacífic","Ozeano Barea"],indico:["Océano Índico","Océano Índico","Oceà Índic","Indiako Ozeanoa"],artico:["Océano Glacial Ártico","Océano Glacial Ártico","Oceà Glacial Àrtic","Ozeano Artikoa"],antartico:["Océano Glacial Antártico","Océano Glacial Antártico","Oceà Glacial Antàrtic","Hegoaldeko Ozeanoa"]},
 lin:{ecuador:["Ecuador","Ecuador","Equador","Ekuatorea"],cancer:["Trópico de Cancro","Trópico de Cáncer","Tròpic de Càncer","Kantzerreko tropikoa"],capricornio:["Trópico de Capricornio","Trópico de Capricornio","Tròpic de Capricorn","Kaprikornioko tropikoa"],artico_c:["Círculo polar ártico","Círculo polar ártico","Cercle polar àrtic","Ipar zirkulu polarra"],antartico_c:["Círculo polar antártico","Círculo polar antártico","Cercle polar antàrtic","Hego zirkulu polarra"],greenwich:["Meridiano de Greenwich","Meridiano de Greenwich","Meridià de Greenwich","Greenwichko meridianoa"]},
 pais:{us:["Estados Unidos","Estados Unidos","Estats Units","Estatu Batuak"],ca:["Canadá","Canadá","Canadà","Kanada"],mx:["México","México","Mèxic","Mexiko"],br:["Brasil","Brasil","Brasil","Brasil"],ar:["Arxentina","Argentina","Argentina","Argentina"],cl:["Chile","Chile","Xile","Txile"],pe:["Perú","Perú","Perú","Peru"],co:["Colombia","Colombia","Colòmbia","Kolonbia"],cn:["China","China","Xina","Txina"],in:["India","India","Índia","India"],jp:["Xapón","Japón","Japó","Japonia"],au:["Australia","Australia","Austràlia","Australia"],eg:["Exipto","Egipto","Egipte","Egipto"],ma:["Marrocos","Marruecos","Marroc","Maroko"],za:["Suráfrica","Sudáfrica","Sud-àfrica","Hegoafrika"],ng:["Nixeria","Nigeria","Nigèria","Nigeria"],sa:["Arabia Saudí","Arabia Saudí","Aràbia Saudita","Saudi Arabia"],id:["Indonesia","Indonesia","Indonèsia","Indonesia"]},
 capi:{us:"Washington",ca:"Ottawa",mx:["Cidade de México","Ciudad de México","Ciutat de Mèxic","Mexiko Hiria"],br:"Brasilia",ar:["Bos Aires","Buenos Aires","Buenos Aires","Buenos Aires"],cl:"Santiago",pe:"Lima",co:"Bogotá",cn:["Pequín","Pekín","Pequín","Pekin"],in:["Nova Delhi","Nueva Delhi","Nova Delhi","New Delhi"],jp:["Tokio","Tokio","Tòquio","Tokio"],au:"Canberra",eg:["O Cairo","El Cairo","el Caire","Kairo"],ma:"Rabat",za:"Pretoria",ng:["Abuxa","Abuya","Abuja","Abuja"],sa:"Riad",id:["Iacarta","Yakarta","Jakarta","Jakarta"]}
};
(()=>{const A=(pre,o)=>{for(const k in o)LBL[pre+k]=typeof o[k]==='string'?[o[k],o[k],o[k],o[k]]:o[k]};
 A('ct-',MUNDO.cont);A('oc-',MUNDO.oc);A('ln-',MUNDO.lin);A('w-',MUNDO.pais);A('wk-',MUNDO.capi);
 for(const k of ['ru','tr','es','fr','it','de','gb','pt']){LBL['w-'+k]=LBL['e-'+k];LBL['wk-'+k]=LBL['k-'+k]}})();
(()=>{const SEA='#d8ebee',LAND='#f6eedd',LINE='#c7b08b',HL='#f2c76a';
 const CT={na:'#f3d9b8',sa:'#d9e8c4',eu:'#dfe0f2',af:'#f6d2c4',as:'#f5e7bd',oc:'#cfe7e2',an:'#eef2f4'};
 const txt=(x,y,s,fs=8,w=700,c='#24324a')=>`<text x="${x}" y="${y}" font-size="${fs}" font-weight="${w}" text-anchor="middle" fill="${c}" stroke="#fffdf8" stroke-width="2.2" paint-order="stroke" pointer-events="none" font-family="Lexend,sans-serif">${s}</text>`;
 FIG.mundo=(lg,o={})=>{const W=MAP.mundo,m=o.m||'cont',hit=!o.hl&&!o.lbl;
  let s=`<svg class="fsvg map" viewBox="${W.vb}" xmlns="http://www.w3.org/2000/svg"><path d="${W.sphere}" fill="${SEA}"/>`;
  // océanos
  s+=Object.entries(W.oc).map(([k,d])=>{const id='oc-'+k.replace('2','');return `<path d="${d}" ${m==='oc'&&hit?`data-id="${id}" class="hit"`:''} fill="${o.hl===id?HL:SEA}" fill-opacity="${o.hl===id?1:0}"/>`}).join('');
  // continentes (cos países nomeados dentro)
  s+=Object.keys(W.cont).map(c=>{const id='ct-'+c,fill=o.hl===id?HL:(o.lbl&&m==='cont'?CT[c]:LAND);
   const own=Object.entries(W.pais).filter(([,v])=>v.c===c).map(([k,v])=>{const pid='w-'+k;return `<path d="${v.d}" ${m==='pais'&&hit?`data-id="${pid}" class="hit"`:''} fill="${o.hl===pid?HL:fill}" stroke="${m==='pais'?LINE:'none'}" stroke-width=".5"/>`}).join('');
   return `<g ${m==='cont'&&hit?`data-id="${id}" class="hit"`:''}><path d="${W.cont[c]}" fill="${fill}" stroke="${m==='pais'?LINE:'none'}" stroke-width=".4"/>${own}</g>`}).join('');
  // liñas
  if(m==='lin'||o.lin)s+=Object.entries(W.lin).map(([k,d])=>{const id='ln-'+k,col=k==='ecuador'?'#e76f51':k==='greenwich'?'#2a9d8f':'#7b8fb0';
   return `<g ${m==='lin'&&hit?`data-id="${id}" class="hit"`:''}><path d="${d}" fill="none" stroke="#000" stroke-opacity="0" stroke-width="12"/><path d="${d}" fill="none" stroke="${o.hl===id?'#e76f51':col}" stroke-width="${o.hl===id?3:1.6}" stroke-dasharray="${k==='ecuador'||k==='greenwich'?'':'5 3'}"/></g>`}).join('');
  if(o.lbl){if(m==='cont'||m==='oc')s+=Object.entries(W.cc).map(([k,c])=>txt(c[0],c[1],LBL['ct-'+k][LI_(lg)],9)).join('')+Object.entries(W.ocl).map(([k,c])=>txt(c[0],c[1],LBL['oc-'+k][LI_(lg)],7,600,'#2f6f9f')).join('');
   if(m==='pais')s+=Object.entries(W.cp).map(([k,c])=>txt(c[0],c[1],LBL['w-'+k][LI_(lg)],6,600)).join('');}
  return s+'</svg>'};
})();
// chuletas co mapa do mundo
(()=>{const S4=(a,b,c,d)=>[a,b,c,d],chip=(a,b)=>`<span><i>${a}</i>${b}</span>`;
 const old0=ESQ["1eso/xh|0|0"],old1=ESQ["1eso/xh|0|1"];
 ESQ["1eso/xh|0|0"]=lg=>FIG.mundo(lg,{lbl:1,lin:1})+(old0?old0(lg):'');
 ESQ["1eso/xh|0|1"]=lg=>FIG.mundo(lg,{m:'oc',lbl:1})+(old1?old1(lg):'');
 ESQ["3eso/xh|1|1"]=lg=>FIG.mundo(lg,{m:'pais',lbl:1})+`<div class="chain">${Object.keys(MAP.mundo.pais).filter(k=>LBL['wk-'+k]).map(k=>chip(LBL['w-'+k][LI_(lg)],LBL['wk-'+k][LI_(lg)])).join('')}</div>`;
 Object.assign(SUB,{"1eso/xh|0|0":S4("Continentes, paralelos e meridianos","Continentes, paralelos y meridianos","Continents, paral·lels i meridians","Kontinenteak, paraleloak eta meridianoak"),
  "1eso/xh|0|1":S4("Océanos, ríos, montañas e picos","Océanos, ríos, montañas y picos","Oceans, rius, muntanyes i cims","Ozeanoak, ibaiak, mendiak eta gailurrak"),
  "3eso/xh|1|1":S4("Países do mundo e as súas capitais","Países del mundo y sus capitales","Països del món i les seves capitals","Munduko herrialdeak eta hiriburuak")});
})();
