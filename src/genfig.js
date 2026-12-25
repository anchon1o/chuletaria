// Xera figq.js: preguntas sobre figuras reutilizables (mapa do mundo e táboa periódica).
// Uso: node src/genfig.js
const fs=require('fs'),vm=require('vm'),D=__dirname+'/../';
const ctx={};vm.createContext(ctx);
for(const f of ['figs.js','chuletas.js','mapas_datos.js','mapas.js','taboa.js'])vm.runInContext(fs.readFileSync(D+f,'utf8').replace(/^const (\w+)=/gm,'var $1='),ctx);
const {LBL,MUNDO,MAP,TP,FAM,ELN,FAMN}=ctx;
let seed=11;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const pickN=(a,n,ex=[])=>shuf(a.filter(x=>!ex.includes(x))).slice(0,n);
const L=['gl','es','ca','eu'],P=[];
const n=(id,i)=>{const v=LBL[id];if(!v)throw new Error('sen nome '+id);return v[i]};
const fill=(t,o)=>t.replace(/\{(\w+)\}/g,(_,k)=>o[k]);
const item=(k,a,t,extra,per)=>{const o={k,a,t,...extra};L.forEach((lg,i)=>o[lg]=per(i));P.push(o)};
const Q={toca:["Toca {x}","Toca {x}","Toca {x}","Ukitu {x}"],
 marcC:["Que continente está marcado?","¿Qué continente está marcado?","Quin continent està marcat?","Zein kontinente dago markatuta?"],
 marcO:["Que océano está marcado?","¿Qué océano está marcado?","Quin oceà està marcat?","Zein ozeano dago markatuta?"],
 marcL:["Que liña está marcada?","¿Qué línea está marcada?","Quina línia està marcada?","Zein lerro dago markatuta?"],
 marcP:["Que país está marcado?","¿Qué país está marcado?","Quin país està marcat?","Zein herrialde dago markatuta?"],
 cap:["{x}: cal é a súa capital?","{x}: ¿cuál es su capital?","{x}: quina és la seva capital?","{x}: zein da bere hiriburua?"],
 contDe:["{x}: en que continente está?","{x}: ¿en qué continente está?","{x}: a quin continent és?","{x}: zein kontinentetan dago?"],
 simb:["Que elemento ten o símbolo {x}?","¿Qué elemento tiene el símbolo {x}?","Quin element té el símbol {x}?","Zein elementuk du {x} ikurra?"],
 simb2:["{x}: cal é o seu símbolo?","{x}: ¿cuál es su símbolo?","{x}: quin és el seu símbol?","{x}: zein da bere ikurra?"],
 marcE:["Que elemento está marcado?","¿Qué elemento está marcado?","Quin element està marcat?","Zein elementu dago markatuta?"],
 prot:["{x}: cantos protóns ten?","{x}: ¿cuántos protones tiene?","{x}: quants protons té?","{x}: zenbat protoi ditu?"],
 tocaZ:["Toca o elemento con Z = {x}","Toca el elemento con Z = {x}","Toca l'element amb Z = {x}","Ukitu Z = {x} duen elementua"],
 tocaF:["Toca un elemento desta familia: {x}","Toca un elemento de esta familia: {x}","Toca un element d'aquesta família: {x}","Ukitu familia honetako elementu bat: {x}"],
 fam:["{x}: a que familia pertence?","{x}: ¿a qué familia pertenece?","{x}: a quina família pertany?","{x}: zein familiatakoa da?"],
 per:["{x}: en que período está?","{x}: ¿en qué período está?","{x}: en quin període és?","{x}: zein periodotan dago?"],
 gru:["{x}: en que grupo está?","{x}: ¿en qué grupo está?","{x}: en quin grup és?","{x}: zein taldetan dago?"],
 clsM:["Clasifica: metal ou non metal","Clasifica: metal o no metal","Classifica: metall o no-metall","Sailkatu: metala ala ez-metala"],
 ordZ:["Ordena de menor a maior número atómico","Ordena de menor a mayor número atómico","Ordena de menor a major nombre atòmic","Ordenatu zenbaki atomiko txikienetik handienera"]};
const W={per:["Período","Período","Període","periodoa"],gru:["Grupo","Grupo","Grup","taldea"],MN:[["Metal","Non metal"],["Metal","No metal"],["Metall","No-metall"],["Metala","Ez-metala"]],cap:["capital","capital","capital","hiriburua"]};
const perL=(p,i)=>i===3?`${p}. ${W.per[i]}`:`${W.per[i]} ${p}`,gruL=(g,i)=>i===3?`${g}. ${W.gru[i]}`:`${W.gru[i]} ${g}`;

// ---------- Mundo ----------
const CF={na:["inclúe Canadá, Estados Unidos, México e América Central","incluye Canadá, Estados Unidos, México y América Central","inclou el Canadà, els Estats Units, Mèxic i l'Amèrica Central","Kanada, AEB, Mexiko eta Erdialdeko Amerika"],sa:["unida a América do Norte polo istmo de Panamá","unida a América del Norte por el istmo de Panamá","unida a l'Amèrica del Nord per l'istme de Panamà","Panamako istmoaz Ipar Amerikari lotua"],eu:["unida a Asia: xuntos forman Eurasia","unida a Asia: juntas forman Eurasia","unida a Àsia: juntes formen Euràsia","Asiari lotua: biek Eurasia osatzen dute"],af:["atravésaa o ecuador; separada de Europa polo Mediterráneo","la atraviesa el ecuador; separada de Europa por el Mediterráneo","la travessa l'equador; separada d'Europa per la Mediterrània","ekuatoreak zeharkatzen du; Mediterraneoak Europatik bereizten du"],as:["o continente máis grande e máis poboado","el continente más grande y más poblado","el continent més gran i més poblat","kontinente handiena eta jendetsuena"],oc:["o continente máis pequeno; Australia e moitas illas","el continente más pequeño; Australia y muchas islas","el continent més petit; Austràlia i moltes illes","kontinente txikiena; Australia eta uharte asko"],an:["cuberta de xeo e sen poboación permanente","cubierta de hielo y sin población permanente","coberta de gel i sense població permanent","izotzez estalia eta biztanle iraunkorrik gabe"]};
const OF={pacifico:["o máis grande e profundo","el más grande y profundo","el més gran i profund","handiena eta sakonena"],atlantico:["separa América de Europa e África","separa América de Europa y África","separa Amèrica d'Europa i Àfrica","Amerika Europatik eta Afrikatik bereizten du"],indico:["entre África, Asia e Oceanía","entre África, Asia y Oceanía","entre Àfrica, Àsia i Oceania","Afrika, Asia eta Ozeania artean"],artico:["o máis pequeno, arredor do polo norte","el más pequeño, alrededor del polo norte","el més petit, al voltant del pol nord","txikiena, ipar poloaren inguruan"],antartico:["arredor da Antártida","alrededor de la Antártida","al voltant de l'Antàrtida","Antartikaren inguruan"]};
const LF={ecuador:["latitude 0º: separa os hemisferios norte e sur","latitud 0º: separa los hemisferios norte y sur","latitud 0º: separa els hemisferis nord i sud","0º latitudea: ipar eta hego hemisferioak bereizten ditu"],cancer:["paralelo 23,4º N","paralelo 23,4º N","paral·lel 23,4º N","23,4º N paraleloa"],capricornio:["paralelo 23,4º S","paralelo 23,4º S","paral·lel 23,4º S","23,4º S paraleloa"],artico_c:["paralelo 66,6º N","paralelo 66,6º N","paral·lel 66,6º N","66,6º N paraleloa"],antartico_c:["paralelo 66,6º S","paralelo 66,6º S","paral·lel 66,6º S","66,6º S paraleloa"],greenwich:["lonxitude 0º: separa os hemisferios leste e oeste","longitud 0º: separa los hemisferios este y oeste","longitud 0º: separa els hemisferis est i oest","0º longitudea: ekialdeko eta mendebaldeko hemisferioak bereizten ditu"]};
const CT=Object.keys(MUNDO.cont),OC=Object.keys(MUNDO.oc),LN=Object.keys(MUNDO.lin);
const fC=c=>i=>`${n('ct-'+c,i)} · ${CF[c][i]}`,fO=o=>i=>`${n('oc-'+o,i)} · ${OF[o][i]}`,fL=l=>i=>`${n('ln-'+l,i)} · ${LF[l][i]}`;
const WP=Object.keys(MAP.mundo.pais).filter(k=>LBL['w-'+k]);
const fP=p=>i=>`${n('w-'+p,i)} · ${n('ct-'+MAP.mundo.pais[p].c,i)} · ${W.cap[i]}: ${n('wk-'+p,i)}`;
const G={};
G.cont=(k,a,t)=>{for(const c of CT){item(k,a,t,{ty:'hot',fig:'mundo',fo:{m:'cont'},ans:'ct-'+c},i=>[fill(Q.toca[i],{x:n('ct-'+c,i)}),fC(c)(i)]);
  const ds=pickN(CT,3,[c]);item(k,a,t,{fig:'mundo',fo:{m:'cont',hl:'ct-'+c}},i=>[Q.marcC[i],n('ct-'+c,i),...ds.map(x=>n('ct-'+x,i)),fC(c)(i)])}};
G.lin=(k,a,t)=>{for(const l of LN){item(k,a,t,{ty:'hot',fig:'mundo',fo:{m:'lin'},ans:'ln-'+l},i=>[fill(Q.toca[i],{x:n('ln-'+l,i)}),fL(l)(i)]);
  const ds=pickN(LN,3,[l]);item(k,a,t,{fig:'mundo',fo:{m:'lin',hl:'ln-'+l}},i=>[Q.marcL[i],n('ln-'+l,i),...ds.map(x=>n('ln-'+x,i)),fL(l)(i)])}};
G.oc=(k,a,t)=>{for(const o of OC){item(k,a,t,{ty:'hot',fig:'mundo',fo:{m:'oc'},ans:'oc-'+o},i=>[fill(Q.toca[i],{x:n('oc-'+o,i)}),fO(o)(i)]);
  const ds=pickN(OC,3,[o]);item(k,a,t,{fig:'mundo',fo:{m:'oc',hl:'oc-'+o}},i=>[Q.marcO[i],n('oc-'+o,i),...ds.map(x=>n('oc-'+x,i)),fO(o)(i)])}};
G.pais=(k,a,t)=>{for(const p of WP){item(k,a,t,{ty:'hot',fig:'mundo',fo:{m:'pais'},ans:'w-'+p},i=>[fill(Q.toca[i],{x:n('w-'+p,i)}),fP(p)(i)]);
  const ds=pickN(WP,3,[p]);item(k,a,t,{},i=>[fill(Q.cap[i],{x:n('w-'+p,i)}),n('wk-'+p,i),...ds.map(x=>n('wk-'+x,i)),fP(p)(i)]);
  const c=MAP.mundo.pais[p].c,dc=pickN(CT.filter(x=>x!=='an'),3,[c]);item(k,a,t,{},i=>[fill(Q.contDe[i],{x:n('w-'+p,i)}),n('ct-'+c,i),...dc.map(x=>n('ct-'+x,i)),fP(p)(i)])}
 for(const p of pickN(WP,12)){const ds=pickN(WP,3,[p]);item(k,a,t,{fig:'mundo',fo:{m:'pais',hl:'w-'+p}},i=>[Q.marcP[i],n('w-'+p,i),...ds.map(x=>n('w-'+x,i)),fP(p)(i)])}};

// ---------- Táboa periódica ----------
const pos={};TP.rows.forEach((r,p)=>r.forEach((e,g)=>{if(e)pos[e]=[p+1,g+1]}));
const famOf=s=>Object.keys(FAM).find(f=>FAM[f].includes(s));
const EL=Object.keys(ELN).filter(s=>pos[s]);
const fE=s=>i=>`${n('el-'+s,i)} (${s}) · Z = ${TP.Z[s]} · ${FAMN[famOf(s)][i]} · ${perL(pos[s][0],i)}, ${gruL(pos[s][1],i)}`;
const COMUNS=['H','He','C','N','O','Na','Mg','Al','Si','P','S','Cl','K','Ca','Fe','Cu','Zn','Ag','Au','Hg','Pb','Sn','I','Ne','Ar','F','Li','Pt'];
G.simbolos=(k,a,t)=>{for(const s of COMUNS){item(k,a,t,{ty:'hot',fig:'taboa',ans:'el-'+s},i=>[fill(Q.toca[i],{x:n('el-'+s,i)}),fE(s)(i)]);
  const ds=pickN(COMUNS,3,[s]);item(k,a,t,{},i=>[fill(Q.simb[i],{x:s}),n('el-'+s,i),...ds.map(x=>n('el-'+x,i)),fE(s)(i)]);
  const d2=pickN(COMUNS,3,[s]);item(k,a,t,{},i=>[fill(Q.simb2[i],{x:n('el-'+s,i)}),s,...d2,fE(s)(i)])}
 for(const s of pickN(COMUNS,14)){const ds=pickN(COMUNS,3,[s]);item(k,a,t,{fig:'taboa',fo:{hl:'el-'+s}},i=>[Q.marcE[i],n('el-'+s,i),...ds.map(x=>n('el-'+x,i)),fE(s)(i)])}
 const MET=EL.filter(s=>['alc','alt','tra','met'].includes(famOf(s))),NON=EL.filter(s=>['non','hal','nob'].includes(famOf(s)));
 for(let v=0;v<4;v++){const its=shuf([...pickN(MET,3),...pickN(NON,3)]);item(k,a,t,{ty:'cls'},i=>[Q.clsM[i],W.MN[i],its.map(s=>[n('el-'+s,i),NON.includes(s)?1:0]),its.map(s=>`${n('el-'+s,i)}: ${W.MN[i][NON.includes(s)?1:0].toLowerCase()}`).join(' · ')])}};
G.atomos=(k,a,t)=>{for(const s of pickN(EL.filter(s=>TP.Z[s]<=36),18)){const z=TP.Z[s];const ds=shuf([z+1,z-1>0?z-1:z+3,z+2,2*z].filter(x=>x!==z)).slice(0,3);
  item(k,a,t,{},i=>[fill(Q.prot[i],{x:n('el-'+s,i)}),String(z),...ds.map(String),fE(s)(i)]);
  item(k,a,t,{ty:'hot',fig:'taboa',ans:'el-'+s},i=>[fill(Q.tocaZ[i],{x:z}),fE(s)(i)])}
 for(let v=0;v<3;v++){const ss=pickN(EL.filter(s=>TP.Z[s]<=56),4).sort((x,y)=>TP.Z[x]-TP.Z[y]);item(k,a,t,{ty:'ord'},i=>[Q.ordZ[i],ss.map(s=>n('el-'+s,i)),ss.map(s=>`${n('el-'+s,i)} ${TP.Z[s]}`).join(' < ')])}};
G.familias=(k,a,t)=>{const FS=['alc','alt','hal','nob','tra','non'];
 for(const f of FS){const ids=FAM[f].filter(s=>ELN[s]&&pos[s]).map(s=>'el-'+s);item(k,a,t,{ty:'hot',fig:'taboa',fo:{cat:1},ans:ids},i=>[fill(Q.tocaF[i],{x:FAMN[f][i].toLowerCase()}),FAMN[f][i]+': '+FAM[f].filter(s=>pos[s]).slice(0,7).join(', ')])}
 for(const s of pickN(EL.filter(s=>FS.includes(famOf(s))),16)){const f=famOf(s),ds=pickN(FS,3,[f]);item(k,a,t,{},i=>[fill(Q.fam[i],{x:n('el-'+s,i)}),FAMN[f][i],...ds.map(x=>FAMN[x][i]),fE(s)(i)])}
 for(const s of pickN(EL,10)){const p=pos[s][0],ds=shuf([1,2,3,4,5,6,7].filter(x=>x!==p)).slice(0,3);item(k,a,t,{},i=>[fill(Q.per[i],{x:n('el-'+s,i)}),perL(p,i),...ds.map(x=>perL(x,i)),fE(s)(i)])}
 for(const s of pickN(EL.filter(s=>[1,2,13,14,15,16,17,18].includes(pos[s][1])),10)){const g=pos[s][1],ds=shuf([1,2,13,14,15,16,17,18].filter(x=>x!==g)).slice(0,3);item(k,a,t,{},i=>[fill(Q.gru[i],{x:n('el-'+s,i)}),gruL(g,i),...ds.map(x=>gruL(x,i)),fE(s)(i)])}
 const VF=[[["Os gases nobres están no grupo 18","Los gases nobles están en el grupo 18","Els gasos nobles són al grup 18","Gas nobleak 18. taldean daude"],true],[["O hidróxeno é un metal alcalino","El hidrógeno es un metal alcalino","L'hidrogen és un metall alcalí","Hidrogenoa metal alkalinoa da"],false],[["Na mesma fila (período) os elementos teñen propiedades parecidas","En la misma fila (período) los elementos tienen propiedades parecidas","A la mateixa fila (període) els elements tenen propietats semblants","Errenkada (periodo) berean elementuek antzeko propietateak dituzte"],false],[["Os metais están á esquerda e no centro da táboa","Los metales están a la izquierda y en el centro de la tabla","Els metalls són a l'esquerra i al centre de la taula","Metalak taularen ezkerrean eta erdian daude"],true]];
 const VFE=[["Os de propiedades parecidas están na mesma columna (grupo)","Los de propiedades parecidas están en la misma columna (grupo)","Els de propietats semblants són a la mateixa columna (grup)","Antzeko propietatekoak zutabe (talde) berean daude"]];
 VF.forEach(([q,b])=>item(k,a,t,{ty:'vf'},i=>[q[i],b,VFE[0][i]]))};

// ---------- reparto ----------
G.cont('1eso/xh',0,0);G.lin('1eso/xh',0,0);G.oc('1eso/xh',0,1);
G.pais('3eso/xh',1,1);
G.simbolos('2eso/fq',1,1);G.atomos('3eso/fq',1,0);G.familias('4eso/fq',0,1);G.simbolos('4eso/fq',0,1);
let bad=0;for(const o of P)for(const lg of L){const q=o[lg];if(!o.ty&&(q.length!==6||new Set(q.slice(1,5)).size!==4)){bad++;console.error('mal',o.k,lg,q)}}
fs.writeFileSync(D+'figq.js','// Xerado por src/genfig.js. Non editar a man.\nP.push(\n'+P.map(o=>JSON.stringify(o)).join(',\n')+'\n);\n');
const cnt={};P.forEach(o=>{const key=o.k+'|'+o.a+'|'+o.t;cnt[key]=(cnt[key]||0)+1});console.log(P.length,'mal',bad,cnt);
