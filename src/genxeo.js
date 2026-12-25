// Xera xeo.js: preguntas de xeografía (ubicar, capitais, bandeiras, ríos, montes) a partir de mapas.js
// Uso: node src/genxeo.js
const fs=require('fs'),vm=require('vm'),D=__dirname+'/../';
const ctx={};vm.createContext(ctx);
for(const f of ['figs.js','chuletas.js','mapas_datos.js','mapas.js'])vm.runInContext(fs.readFileSync(D+f,'utf8').replace(/^const (\w+)=/gm,'var $1='),ctx);
const {LBL,NOM,PICO_INFO,MAP}=ctx;
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const pickN=(a,n,ex=[])=>shuf(a.filter(x=>!ex.includes(x))).slice(0,n);
const L=['gl','es','ca','eu'];
const n=(id,i)=>{const v=LBL[id];if(!v)throw new Error('sen nome '+id);return v[i]};
const v4=(v,i)=>typeof v==='string'?v:v[i];
const fill=(t,o)=>t.replace(/\{(\w+)\}/g,(_,k)=>o[k]);
const P=[];
const item=(k,a,t,extra,per)=>{const o={k,a,t,...extra};L.forEach((lg,i)=>o[lg]=per(i));P.push(o)};
const TT=(arr,o)=>i=>fill(arr[i],typeof o==='function'?o(i):o);

// ---------- textos ----------
const Q={
 toca:["Toca {x}","Toca {x}","Toca {x}","Ukitu {x}"],
 cidade:["Toca a cidade: {x}","Toca la ciudad: {x}","Toca la ciutat: {x}","Ukitu hiria: {x}"],
 rio:["Toca o río {x}","Toca el río {x}","Toca el riu {x}","Ukitu {x} ibaia"],
 cap:["{x}: cal é a súa capital?","{x}: ¿cuál es su capital?","{x}: quina és la seva capital?","{x}: zein da bere hiriburua?"],
 marcP:["Que provincia está marcada?","¿Qué provincia está marcada?","Quina província està marcada?","Zein probintzia dago markatuta?"],
 marcA:["Que comunidade está marcada?","¿Qué comunidad está marcada?","Quina comunitat està marcada?","Zein erkidego dago markatuta?"],
 marcE:["Que país está marcado?","¿Qué país está marcado?","Quin país està marcat?","Zein herrialde dago markatuta?"],
 perten:["{x}: a que comunidade pertence?","{x}: ¿a qué comunidad pertenece?","{x}: a quina comunitat pertany?","{x}: zein erkidegotakoa da?"],
 band:["Toca a bandeira: {x}","Toca la bandera: {x}","Toca la bandera: {x}","Ukitu bandera: {x}"],
 bandQ:["De quen é esta bandeira?","¿De quién es esta bandera?","De qui és aquesta bandera?","Noren bandera da hau?"],
 relA:["Relaciona cada comunidade coa súa capital","Relaciona cada comunidad con su capital","Relaciona cada comunitat amb la seva capital","Lotu erkidego bakoitza bere hiriburuarekin"],
 relE:["Relaciona cada país coa súa capital","Relaciona cada país con su capital","Relaciona cada país amb la seva capital","Lotu herrialde bakoitza bere hiriburuarekin"],
 clsR:["Clasifica os ríos pola vertente","Clasifica los ríos por su vertiente","Classifica els rius pel vessant","Sailkatu ibaiak isurialdearen arabera"],
 clsU:["Clasifica: dentro ou fóra da UE","Clasifica: dentro o fuera de la UE","Classifica: dins o fora de la UE","Sailkatu: EBn ala kanpoan"],
 ordH:["Ordena de máis alto a máis baixo","Ordena de más alto a más bajo","Ordena de més alt a més baix","Ordenatu altuenetik baxuenera"],
 pkSis:["{x}: en que sistema está?","{x}: ¿en qué sistema está?","{x}: en quin sistema és?","{x}: zein mendilerrotan dago?"],
 rioCid:["{x}: que río pasa por alí?","{x}: ¿qué río pasa por allí?","{x}: quin riu hi passa?","{x}: zein ibai igarotzen da bertatik?"],
};
const W={capital:["capital","capital","capital","hiriburua"],provs:["provincias","provincias","províncies","probintziak"],
 ue:["na UE","en la UE","a la UE","EBn"],noue:["fóra da UE","fuera de la UE","fora de la UE","EBtik kanpo"],
 vert:[["Atlántica","Mediterránea"],["Atlántica","Mediterránea"],["Atlàntica","Mediterrània"],["Atlantikoa","Mediterraneoa"]],
 vertF:["vertente","vertiente","vessant","isurialdea"],pasa:["pasa por","pasa por","passa per","hiriak"],
 ueG:[["Na UE","Fóra da UE"],["En la UE","Fuera de la UE"],["A la UE","Fora de la UE"],["EBn","EBtik kanpo"]],
 alto:["o máis alto de España","el más alto de España","el més alt d'Espanya","Espainiako altuena"],
 band:["Bandeira","Bandera","Bandera","Bandera"]};
const capP=(c,i)=>NOM.pcap[c]?v4(NOM.pcap[c],i):n('p'+c,i);
const ccaaOf=c=>Object.keys(NOM.pa).find(a=>NOM.pa[a].includes(c));
const fProv=c=>i=>`${n('p'+c,i)} · ${n('a'+ccaaOf(c),i)} · ${W.capital[i]}: ${capP(c,i)}`;
const fCcaa=a=>i=>`${n('a'+a,i)} · ${W.capital[i]}: ${v4(NOM.acap[a],i)} · ${W.provs[i]}: ${NOM.pa[a].map(c=>n('p'+c,i)).join(', ')}`;
const fPais=e=>i=>`${n('e-'+e,i)} · ${W.capital[i]}: ${n('k-'+e,i)} · ${NOM.ue.includes(e)?W.ue[i]:W.noue[i]}`;
const ATL=['mino','douro','texo','guadiana','guadalquivir'],MED=['ebro','xucar','segura'];
const RCID={mino:['c27','c32'],douro:['c42','c49'],texo:['c45','k-pt'],guadiana:['mer','c06'],guadalquivir:['c14','c41'],ebro:['c26','c50'],xucar:['c16'],segura:['c30']};
LBL.mer=['Mérida','Mérida','Mèrida','Merida'];
const fRio=r=>i=>`${n(r,i)} · ${W.vertF[i]}: ${W.vert[i][ATL.includes(r)?0:1].toLowerCase()}${RCID[r]?` · ${W.pasa[i]}: ${RCID[r].map(c=>n(c,i)).join(', ')}`:''}`;
const MDESC={"m-pireneos":["entre España e Francia","entre España y Francia","entre Espanya i França","Espainia eta Frantzia artean"],"m-cantabrica":["norte, paralela ao Cantábrico","norte, paralela al Cantábrico","nord, paral·lela al Cantàbric","iparraldean, Kantauriarekiko paraleloa"],"m-galaico":["Galicia, no noroeste","Galicia, en el noroeste","Galícia, al nord-oest","Galizia, ipar-mendebaldean"],"m-central":["separa as dúas submesetas","separa las dos submesetas","separa les dues submesetes","bi azpimesetak bereizten ditu"],"m-iberico":["leste da Meseta","este de la Meseta","est de la Meseta","Mesetaren ekialdean"],"m-toledo":["dentro da submeseta sur","dentro de la submeseta sur","dins de la submeseta sud","hegoaldeko azpimesetaren barruan"],"m-morena":["borde sur da Meseta","borde sur de la Meseta","límit sud de la Meseta","Mesetaren hegoaldeko ertza"],"m-beticos":["sueste; teñen o Mulhacén","sureste; tienen el Mulhacén","sud-est; hi ha el Mulhacén","hego-ekialdean; Mulhacén dute"]};
const fMonte=m=>i=>`${n(m,i)} · ${MDESC[m][i]}`;
const fPico=p=>i=>{const [h,m]=PICO_INFO[p];return `${n(p,i)} · ${h.toLocaleString('de-DE')} m · ${m?n(m,i):'Tenerife (Canarias), '+W.alto[i]}`};

// ---------- xeradores ----------
const G={};
G.rios=(k,a,t)=>{for(const r of [...ATL,...MED])item(k,a,t,{ty:'hot',fig:'esrios',ans:r},i=>[fill(Q.rio[i],{x:n(r,i)}),fRio(r)(i)]);
 for(let v=0;v<3;v++){const its=shuf([...pickN(ATL,3),...pickN(MED,2)]);item(k,a,t,{ty:'cls'},i=>[Q.clsR[i],W.vert[i],its.map(r=>[n(r,i),ATL.includes(r)?0:1]),its.map(r=>n(r,i)).join(', ')+': '+W.vert[i].join(' / ').toLowerCase()])}
 const pairs=[['c41','guadalquivir'],['c14','guadalquivir'],['c50','ebro'],['c26','ebro'],['c45','texo'],['c06','guadiana'],['mer','guadiana'],['c49','douro'],['c32','mino'],['c27','mino'],['c30','segura'],['c16','xucar']];
 for(const [c,r] of pairs){const ds=pickN([...ATL,...MED],3,[r]);item(k,a,t,{},i=>[fill(Q.rioCid[i],{x:n(c,i)}),n(r,i),...ds.map(x=>n(x,i)),fRio(r)(i)])}};
G.montes=(k,a,t,all)=>{for(const m of Object.keys(MDESC))item(k,a,t,{ty:'hot',fig:'esmontes',fo:{pk:0},ans:m},i=>[fill(Q.toca[i],{x:n(m,i)}),fMonte(m)(i)]);
 const pks=all?Object.keys(PICO_INFO):['pk-mulhacen','pk-aneto','pk-teide'];
 for(const p of pks)item(k,a,t,{ty:'hot',fig:'esmontes',ans:p},i=>[fill(Q.toca[i],{x:n(p,i)}),fPico(p)(i)]);
 for(const p of pks.filter(p=>PICO_INFO[p][1])){const m=PICO_INFO[p][1],ds=pickN(Object.keys(MDESC),3,[m]);item(k,a,t,{},i=>[fill(Q.pkSis[i],{x:n(p,i)}),n(m,i),...ds.map(x=>n(x,i)),fPico(p)(i)])}
 if(all)for(let v=0;v<2;v++){const ps=pickN(Object.keys(PICO_INFO),4).sort((x,y)=>PICO_INFO[y][0]-PICO_INFO[x][0]);item(k,a,t,{ty:'ord'},i=>[Q.ordH[i],ps.map(p=>n(p,i)),ps.map(p=>n(p,i)+' '+PICO_INFO[p][0].toLocaleString('de-DE')+' m').join(' > ')])}};
const AC=Object.keys(NOM.ccaa).sort().filter(x=>+x<18),PV=Object.keys(NOM.prov).sort().filter(c=>!['51','52'].includes(c));
G.ccaa=(k,a,t)=>{for(const c of AC){item(k,a,t,{ty:'hot',fig:'esccaa',ans:'a'+c},i=>[fill(Q.toca[i],{x:n('a'+c,i)}),fCcaa(c)(i)]);
  const ds=pickN(AC,3,[c]);item(k,a,t,{},i=>[fill(Q.cap[i],{x:n('a'+c,i)}),v4(NOM.acap[c],i),...ds.map(x=>v4(NOM.acap[x],i)),fCcaa(c)(i)]);
  const d2=pickN(AC,3,[c]);item(k,a,t,{fig:'esccaa',fo:{hl:'a'+c}},i=>[Q.marcA[i],n('a'+c,i),...d2.map(x=>n('a'+x,i)),fCcaa(c)(i)])}
 for(let v=0;v<4;v++){const cs=pickN(AC,4);item(k,a,t,{ty:'rel'},i=>[Q.relA[i],cs.map(c=>[n('a'+c,i),v4(NOM.acap[c],i)]),cs.map(c=>n('a'+c,i)+' → '+v4(NOM.acap[c],i)).join(' · ')])}};
G.prov=(k,a,t)=>{for(const c of PV){item(k,a,t,{ty:'hot',fig:'esprov',ans:'p'+c},i=>[fill(Q.toca[i],{x:n('p'+c,i)}),fProv(c)(i)]);
  const ac=ccaaOf(c),ds=pickN(AC,3,[ac]);item(k,a,t,{},i=>[fill(Q.perten[i],{x:n('p'+c,i)}),n('a'+ac,i),...ds.map(x=>n('a'+x,i)),fProv(c)(i)])}
 for(const c of pickN(PV,24)){const ds=pickN(PV,3,[c]);item(k,a,t,{fig:'esprov',fo:{hl:'p'+c}},i=>[Q.marcP[i],n('p'+c,i),...ds.map(x=>n('p'+x,i)),fProv(c)(i)])}
 for(const c of Object.keys(NOM.pcap)){const ds=pickN(Object.keys(NOM.pcap),3,[c]);item(k,a,t,{},i=>[fill(Q.cap[i],{x:n('p'+c,i)}),capP(c,i),...ds.map(x=>capP(x,i)),fProv(c)(i)])}
 for(const c of [...Object.keys(NOM.pcap),...pickN(PV,16,Object.keys(NOM.pcap))])item(k,a,t,{ty:'hot',fig:'escap',ans:'c'+c},i=>[fill(Q.cidade[i],{x:capP(c,i)}),fProv(c)(i)])};
G.bandA=(k,a,t)=>{for(const c of AC){const ids=shuf(['fa'+c,...pickN(AC,3,[c]).map(x=>'fa'+x)]);item(k,a,t,{ty:'hot',fig:'bandeiras',fo:{ids},ans:'fa'+c},i=>[fill(Q.band[i],{x:n('a'+c,i)}),W.band[i]+': '+fCcaa(c)(i)]);
  const ds=pickN(AC,3,[c]);item(k,a,t,{fig:'bandeira',fo:{id:'fa'+c}},i=>[Q.bandQ[i],n('a'+c,i),...ds.map(x=>n('a'+x,i)),W.band[i]+': '+fCcaa(c)(i)])}};
const SMALL=['lu','mt','cy','xk','me','mk','si','ad'];
const EC=Object.keys(NOM.pais).filter(e=>MAP.eu.c[e]);
const FLAGS=['fr','it','ie','be','ro','de','nl','lu','at','hu','bg','ru','lt','ee','lv','pl','ua','se','no','dk','fi','is','ch','gr','cz','pt','es','gb','tr'];
G.europa=(k,a,t,lite)=>{const big=EC.filter(e=>!SMALL.includes(e));const sel=lite?['pt','es','fr','it','de','gb','ie','pl','gr','se','no','fi','ro','ua','nl','be','ch','at','dk','is']:big;
 for(const e of sel)item(k,a,t,{ty:'hot',fig:'europa',ans:'e-'+e},i=>[fill(Q.toca[i],{x:n('e-'+e,i)}),fPais(e)(i)]);
 for(const e of (lite?sel:EC.filter(e=>e!=='xk'))){const ds=pickN(EC.filter(x=>x!=='xk'),3,[e]);item(k,a,t,{},i=>[fill(Q.cap[i],{x:n('e-'+e,i)}),n('k-'+e,i),...ds.map(x=>n('k-'+x,i)),fPais(e)(i)])}
 for(const e of pickN(sel,lite?8:16)){const ds=pickN(sel,3,[e]);item(k,a,t,{fig:'europa',fo:{hl:e}},i=>[Q.marcE[i],n('e-'+e,i),...ds.map(x=>n('e-'+x,i)),fPais(e)(i)])}
 for(const e of pickN(sel.filter(e=>MAP.eu.cap[e]),lite?10:22))item(k,a,t,{ty:'hot',fig:'eucap',ans:'k-'+e},i=>[fill(Q.cidade[i],{x:n('k-'+e,i)}),fPais(e)(i)]);
 const fl=lite?FLAGS.filter(f=>sel.includes(f)):FLAGS;
 for(const e of fl){const ids=shuf(['fe-'+e,...pickN(fl,3,[e]).map(x=>'fe-'+x)]);item(k,a,t,{ty:'hot',fig:'bandeiras',fo:{ids},ans:'fe-'+e},i=>[fill(Q.band[i],{x:n('e-'+e,i)}),W.band[i]+': '+fPais(e)(i)]);
  const ds=pickN(fl,3,[e]);item(k,a,t,{fig:'bandeira',fo:{id:e}},i=>[Q.bandQ[i],n('e-'+e,i),...ds.map(x=>n('e-'+x,i)),W.band[i]+': '+fPais(e)(i)])}
 for(let v=0;v<(lite?2:4);v++){const cs=pickN(sel,4);item(k,a,t,{ty:'rel'},i=>[Q.relE[i],cs.map(e=>[n('e-'+e,i),n('k-'+e,i)]),cs.map(e=>n('e-'+e,i)+' → '+n('k-'+e,i)).join(' · ')])}
 if(!lite)for(let v=0;v<4;v++){const non=['gb','no','ch','is','ua','rs','al','tr','ru','by','md','ba'];const its=shuf([...pickN(NOM.ue,3),...pickN(non,2)]);item(k,a,t,{ty:'cls'},i=>[Q.clsU[i],W.ueG[i],its.map(e=>[n('e-'+e,i),NOM.ue.includes(e)?0:1]),its.map(e=>n('e-'+e,i)+' '+(NOM.ue.includes(e)?W.ue[i]:W.noue[i])).join(' · ')])}};
G.galicia=(k,a,t)=>{const GP=['15','27','32','36'];
 for(const c of GP){item(k,a,t,{ty:'hot',fig:'galicia',ans:'p'+c},i=>[fill(Q.toca[i],{x:n('p'+c,i)}),fProv(c)(i)]);item(k,a,t,{fig:'galicia',fo:{hl:'p'+c}},i=>[Q.marcP[i],n('p'+c,i),...GP.filter(x=>x!==c).map(x=>n('p'+x,i)),fProv(c)(i)])}
 const fc={stg:["capital de Galicia, na provincia da Coruña","capital de Galicia, en la provincia de A Coruña","capital de Galícia, a la província de la Corunya","Galiziako hiriburua, A Coruñako probintzian"],vig:["a cidade máis poboada de Galicia (Pontevedra)","la ciudad más poblada de Galicia (Pontevedra)","la ciutat més poblada de Galícia (Pontevedra)","Galiziako hiririk jendetsuena (Pontevedra)"],fer:["cidade naval da provincia da Coruña","ciudad naval de la provincia de A Coruña","ciutat naval de la província de la Corunya","A Coruñako probintziako itsas hiria"]};
 for(const c of ['c15','c27','c32','c36','stg','vig','fer'])item(k,a,t,{ty:'hot',fig:'galicia',fo:{cid:1},ans:c},i=>[fill(Q.cidade[i],{x:n(c,i)}),fc[c]?n(c,i)+' · '+fc[c][i]:fProv(c.slice(1))(i)]);
 const fr={mino:["o río máis longo de Galicia; fronteira con Portugal","el río más largo de Galicia; frontera con Portugal","el riu més llarg de Galícia; frontera amb Portugal","Galiziako ibairik luzeena; Portugalekiko muga"],sil:["principal afluente do Miño; Ribeira Sacra","principal afluente del Miño; Ribeira Sacra","principal afluent del Miño; Ribeira Sacra","Miñoren ibaiadar nagusia; Ribeira Sacra"],ulla:["desemboca na ría de Arousa","desemboca en la ría de Arousa","desemboca a la ria d'Arousa","Arousako itsasadarrean isurtzen da"],tambre:["desemboca na ría de Muros e Noia","desemboca en la ría de Muros y Noia","desemboca a la ria de Muros i Noia","Muros eta Noiako itsasadarrean isurtzen da"]};
 for(const r of Object.keys(fr))item(k,a,t,{ty:'hot',fig:'galicia',fo:{rh:1},ans:r},i=>[fill(Q.rio[i],{x:n(r,i)}),n(r,i)+' · '+fr[r][i]]);
 item(k,a,t,{},i=>[fill(Q.cap[i],{x:n('a12',i)}),'Santiago de Compostela','A Coruña','Vigo','Lugo',fCcaa('12')(i)]);
 item(k,a,t,{ty:'rel'},i=>[["Relaciona cada provincia coa súa capital","Relaciona cada provincia con su capital","Relaciona cada província amb la seva capital","Lotu probintzia bakoitza bere hiriburuarekin"][i],GP.map(c=>[n('p'+c,i),capP(c,i)]),GP.map(c=>fProv(c)(i)).join(' · ')])};

// ---------- reparto por cursos ----------
G.rios('1eso/xh',0,1);G.montes('1eso/xh',0,1,false);
G.ccaa('3eso/xh',1,0);G.prov('3eso/xh',1,0);G.bandA('3eso/xh',1,0);
G.europa('3eso/xh',1,2,false);
G.galicia('3eso/xh',2,1);
G.rios('2bac/xeo',0,0);G.montes('2bac/xeo',0,0,true);
G.ccaa('2bac/xeo',2,0);G.europa('2bac/xeo',2,0,true);
// comprobación
let bad=0;for(const o of P)for(const lg of L){const q=o[lg];if(!o.ty&&(q.length!==6||new Set(q.slice(1,5)).size!==4)){bad++;console.error('mal',o.k,lg,q)}}
fs.writeFileSync(D+'xeo.js','// Xerado por src/genxeo.js. Non editar a man.\nP.push(\n'+P.map(o=>JSON.stringify(o)).join(',\n')+'\n);\n');
const cnt={};P.forEach(o=>{const key=o.k+'|'+o.a+'|'+o.t+'|'+(o.ty||'test');cnt[key]=(cnt[key]||0)+1});
console.log(P.length,'preguntas, mal:',bad);console.log(cnt);
