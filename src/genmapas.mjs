// Xera /home/claude/pasama/mapas.js: mapas reais simplificados (provincias, comunidades, Galicia, relevo, ríos, Europa)
import fs from 'fs';
import {geoPath,geoAzimuthalEqualArea,geoConicConformal} from 'd3-geo';
import {createRequire} from 'module';const {geoConicConformalSpain}=createRequire(import.meta.url)('./dcp.cjs');
import * as topo from 'topojson-client';
import {presimplify,simplify,quantile} from 'topojson-simplify';

const rd=s=>s.replace(/(\d+\.\d)\d+/g,'$1').replace(/\.0(?=\D)/g,'');
const es=JSON.parse(fs.readFileSync('node_modules/es-atlas/es/provinces.json'));
const esS=simplify(presimplify(es),quantile(presimplify(es),0.12));
const prov=topo.feature(esS,esS.objects.provinces).features.filter(f=>f.id!=='54');
const ccaa=topo.feature(esS,esS.objects.autonomous_regions).features.filter(f=>f.id!=='20');
const W=400,H=300;
const pS=geoConicConformalSpain().fitExtent([[6,6],[W-6,H-6]],{type:'FeatureCollection',features:prov});
const gS=geoPath(pS);
const out={};
const pathsOf=(feats,gp,pre)=>{const o={};for(const f of feats){const d=gp(f);if(d)o[pre+f.id]=rd(d)}return o};
const cent=(feats,gp,pre)=>{const o={};for(const f of feats){const c=gp.centroid(f);o[pre+f.id]=[+c[0].toFixed(1),+c[1].toFixed(1)]}return o};
out.es={vb:`0 0 ${W} ${H}`,prov:pathsOf(prov,gS,'p'),ccaa:pathsOf(ccaa,gS,'a'),cp:cent(prov,gS,'p'),ca:cent(ccaa,gS,'a'),
 inset:rd(gS.projection().getCompositionBorders?gS.projection().getCompositionBorders():'')};
// capitais (lon, lat)
const CAP={p02:[-1.86,38.99],p03:[-0.48,38.35],p04:[-2.46,36.84],p05:[-4.70,40.66],p06:[-6.97,38.88],p07:[2.65,39.57],p08:[2.17,41.39],p09:[-3.70,42.34],p10:[-6.37,39.47],p11:[-6.29,36.53],p12:[-0.04,39.99],p13:[-3.93,38.98],p14:[-4.78,37.89],p15:[-8.41,43.36],p16:[-2.13,40.07],p17:[2.82,41.98],p18:[-3.60,37.18],p19:[-3.17,40.63],p20:[-1.98,43.32],p21:[-6.95,37.26],p22:[-0.41,42.14],p23:[-3.79,37.77],p24:[-5.57,42.60],p25:[0.62,41.62],p26:[-2.45,42.47],p27:[-7.56,43.01],p28:[-3.70,40.42],p29:[-4.42,36.72],p30:[-1.13,37.98],p31:[-1.64,42.81],p32:[-7.86,42.34],p33:[-5.85,43.36],p34:[-4.53,42.01],p35:[-15.43,28.12],p36:[-8.64,42.43],p37:[-5.66,40.97],p38:[-16.25,28.46],p39:[-3.80,43.46],p40:[-4.12,40.95],p41:[-5.98,37.39],p42:[-2.47,41.76],p43:[1.25,41.12],p44:[-1.11,40.34],p45:[-4.02,39.86],p46:[-0.38,39.47],p47:[-4.72,41.65],p48:[-2.93,43.26],p49:[-5.75,41.50],p50:[-0.89,41.65],p51:[-5.32,35.89],p52:[-2.94,35.29],p01:[-2.67,42.85],
 mer:[-6.34,38.92],stg:[-8.54,42.88],vig:[-8.72,42.24],fer:[-8.23,43.48]};
out.es.cap={};for(const k in CAP){const p=pS(CAP[k]);if(p)out.es.cap[k]=[+p[0].toFixed(1),+p[1].toFixed(1)]}
// ríos e montes (lon, lat)
const RIOS={mino:[[-7.6,43.2],[-7.55,42.75],[-7.95,42.3],[-8.25,42.1],[-8.87,41.87]],
 douro:[[-2.85,41.95],[-4.0,41.6],[-5.4,41.5],[-6.2,41.3],[-6.9,41.05],[-8.0,41.15],[-8.67,41.15]],
 texo:[[-1.7,40.4],[-3.0,40.05],[-4.0,39.86],[-5.6,39.8],[-6.9,39.65],[-8.4,39.45],[-9.2,38.7]],
 guadiana:[[-2.9,39.0],[-3.9,39.1],[-5.0,39.0],[-6.9,38.85],[-7.3,38.4],[-7.45,37.2]],
 guadalquivir:[[-2.9,37.95],[-3.8,38.0],[-4.8,37.88],[-5.98,37.39],[-6.2,36.85],[-6.36,36.78]],
 ebro:[[-4.1,43.0],[-2.9,42.65],[-2.45,42.47],[-1.6,42.05],[-0.9,41.65],[0.2,41.1],[0.85,40.7]],
 xucar:[[-1.9,40.4],[-2.1,39.6],[-1.0,39.1],[-0.3,39.2]],
 segura:[[-2.4,38.0],[-1.6,38.2],[-1.1,38.0],[-0.65,38.1]]};
const MONTES={pireneos:[[-1.8,43.1],[0.0,42.75],[1.5,42.5],[3.1,42.45]],
 cantabrica:[[-7.0,42.9],[-5.5,43.0],[-4.3,43.05],[-3.3,43.05]],
 galaico:[[-7.3,42.75],[-7.0,42.3],[-7.4,41.95]],
 central:[[-7.0,40.2],[-5.5,40.3],[-4.2,40.75],[-3.3,41.1]],
 iberico:[[-3.3,42.1],[-2.3,41.8],[-1.6,41.2],[-1.2,40.4],[-0.9,39.9]],
 toledo:[[-5.4,39.45],[-4.5,39.4],[-3.9,39.4]],
 morena:[[-7.2,38.0],[-5.8,38.1],[-4.5,38.35],[-3.2,38.4]],
 beticos:[[-5.6,36.6],[-4.0,36.95],[-3.1,37.05],[-2.0,37.6],[-0.8,38.4]]};
const PICOS={mulhacen:[-3.31,37.05],aneto:[0.66,42.63],teide:[-16.64,28.27],almanzor:[-5.30,40.25],moncayo:[-1.84,41.79],cerredo:[-4.85,43.2]};
const line=pts=>rd('M'+pts.map(p=>pS(p).map(v=>v.toFixed(1)).join(' ')).join('L'));
out.es.rios={};for(const k in RIOS)out.es.rios[k]=line(RIOS[k]);
out.es.montes={};for(const k in MONTES)out.es.montes[k]=line(MONTES[k]);
out.es.picos={};for(const k in PICOS){const p=pS(PICOS[k]);out.es.picos[k]=[+p[0].toFixed(1),+p[1].toFixed(1)]}
out.es.land=rd(gS(topo.merge(esS,esS.objects.provinces.geometries.filter(g=>g.id!=='54'))));
// países veciños (gris) no mapa de España
{const w0=JSON.parse(fs.readFileSync('node_modules/world-atlas/countries-50m.json'));const w1=simplify(presimplify(w0),quantile(presimplify(w0),0.3));
 const nb=topo.feature(w1,w1.objects.countries).features.filter(f=>['Portugal','France','Andorra','Morocco','Algeria'].includes(f.properties.name));
 out.es.bg=rd(nb.map(f=>gS(f)||'').join(''));}
// Galicia
const gal=prov.filter(f=>['15','27','32','36'].includes(f.id));
const pG=geoConicConformal().rotate([8,0]).parallels([42,43.5]).fitExtent([[8,8],[300-8,300-8]],{type:'FeatureCollection',features:gal});
const gG=geoPath(pG);
out.gal={vb:'0 0 300 300',prov:pathsOf(gal,gG,'p'),cp:cent(gal,gG,'p'),cap:{}};
for(const k of ['p15','p27','p32','p36','stg','vig','fer']){const p=pG(CAP[k]);out.gal.cap[k]=[+p[0].toFixed(1),+p[1].toFixed(1)]}
out.gal.mino=line.call(null,[]) // placeholder
const lineG=pts=>rd('M'+pts.map(p=>pG(p).map(v=>v.toFixed(1)).join(' ')).join('L'));
out.gal.rios={mino:lineG(RIOS.mino),sil:lineG([[-6.6,42.75],[-7.0,42.45],[-7.4,42.4],[-7.6,42.42]]),ulla:lineG([[-7.95,42.9],[-8.4,42.78],[-8.75,42.62]]),tambre:lineG([[-8.05,43.05],[-8.5,42.95],[-8.95,42.82]])};
delete out.gal.mino;
// Europa
const w=JSON.parse(fs.readFileSync('node_modules/world-atlas/countries-50m.json'));
const wS=simplify(presimplify(w),quantile(presimplify(w),0.35));
const EU={Portugal:'pt',Spain:'es',France:'fr',Italy:'it',Germany:'de','United Kingdom':'gb',Ireland:'ie',Belgium:'be',Netherlands:'nl',Luxembourg:'lu',Switzerland:'ch',Austria:'at',Poland:'pl',Czechia:'cz',Slovakia:'sk',Hungary:'hu',Slovenia:'si',Croatia:'hr','Bosnia and Herz.':'ba',Serbia:'rs',Montenegro:'me',Kosovo:'xk',Albania:'al',Macedonia:'mk','North Macedonia':'mk',Greece:'gr',Bulgaria:'bg',Romania:'ro',Moldova:'md',Ukraine:'ua',Belarus:'by',Lithuania:'lt',Latvia:'lv',Estonia:'ee',Finland:'fi',Sweden:'se',Norway:'no',Denmark:'dk',Iceland:'is',Russia:'ru',Turkey:'tr',Cyprus:'cy',Malta:'mt',Andorra:'ad','N. Cyprus':'cy2',Morocco:'ma',Algeria:'dz',Tunisia:'tn',Libya:'ly',Egypt:'eg',Syria:'sy',Georgia:'ge',Armenia:'am',Azerbaijan:'az',Kazakhstan:'kz',Iraq:'iq',Iran:'ir',Israel:'il',Lebanon:'lb',Jordan:'jo','Saudi Arabia':'sa'};
const OUT=new Set(['ma','dz','tn','ly','eg','sy','ge','am','az','kz','iq','ir','il','lb','jo','sa','cy2','ad']);
const wf=topo.feature(wS,wS.objects.countries).features.filter(f=>EU[f.properties.name]);
const names=new Set(wf.map(f=>f.properties.name));console.error('falta',Object.keys(EU).filter(n=>!names.has(n)).join(','));
const EW=400,EH=330;
const pE=geoAzimuthalEqualArea().rotate([-12,-52]).clipExtent([[0,0],[EW,EH]]);
pE.fitExtent([[0,0],[EW,EH]],{type:'MultiPoint',coordinates:[[-24,64],[-10,36],[40,36],[42,68],[25,71],[-10,58],[30,34]]});
const gE=geoPath(pE);
out.eu={vb:`0 0 ${EW} ${EH}`,c:{},bg:{},cp:{}};
for(const f of wf){const id=EU[f.properties.name];const d=gE(f);if(!d)continue;if(OUT.has(id))out.eu.bg[id]=rd(d);else{out.eu.c[id]=rd(d);const c=gE.centroid(f);out.eu.cp[id]=[+c[0].toFixed(1),+c[1].toFixed(1)]}}
const ECAP={pt:[-9.14,38.72],es:[-3.70,40.42],fr:[2.35,48.86],it:[12.50,41.90],de:[13.40,52.52],gb:[-0.13,51.51],ie:[-6.26,53.35],be:[4.35,50.85],nl:[4.90,52.37],lu:[6.13,49.61],ch:[7.45,46.95],at:[16.37,48.21],pl:[21.01,52.23],cz:[14.42,50.08],sk:[17.11,48.15],hu:[19.04,47.50],si:[14.51,46.06],hr:[15.98,45.81],ba:[18.41,43.86],rs:[20.46,44.79],me:[19.26,42.44],al:[19.82,41.33],mk:[21.43,42.00],gr:[23.73,37.98],bg:[23.32,42.70],ro:[26.10,44.43],md:[28.86,47.01],ua:[30.52,50.45],by:[27.56,53.90],lt:[25.28,54.69],lv:[24.11,56.95],ee:[24.75,59.44],fi:[24.94,60.17],se:[18.07,59.33],no:[10.75,59.91],dk:[12.57,55.68],is:[-21.94,64.15],ru:[37.62,55.76],tr:[32.86,39.93],cy:[33.36,35.17],mt:[14.51,35.90]};
out.eu.cap={};for(const k in ECAP){const p=pE(ECAP[k]);out.eu.cap[k]=[+p[0].toFixed(1),+p[1].toFixed(1)]}
const js='// Xerado por src/genmapas.mjs a partir de es-atlas e world-atlas (Natural Earth). Non editar a man.\nconst MAP='+JSON.stringify(out)+';\n';
fs.writeFileSync('/home/claude/pasama/mapas_datos.js',js);
console.error('bytes',js.length,Object.keys(out.eu.c).length,'países');

// ---------- Mundo ----------
{
const rdi=x=>x.replace(/(\d)\.\d+/g,'$1').replace(/L(-?\d+),(-?\d+)L\1,\2/g,'L$1,$2');
const {createRequire:cr}=await import('module');const req=cr(import.meta.url);
const WC=req('world-countries');const reg={};for(const c of WC)reg[c.ccn3]=[c.region,c.subregion];
const {geoEqualEarth,geoArea}=await import('d3-geo');
const w0=JSON.parse(fs.readFileSync('node_modules/world-atlas/countries-110m.json'));
const feats=topo.feature(w0,w0.objects.countries).features;
const cont=f=>{const r=reg[f.id]||[];const n=f.properties.name;
 if(n==='N. Cyprus')return 'as';if(n==='Somaliland')return 'af';if(n==='Kosovo')return 'eu';
 if(r[0]==='Africa')return 'af';if(r[0]==='Europe')return 'eu';if(r[0]==='Asia')return 'as';if(r[0]==='Oceania')return 'oc';if(r[0]==='Antarctic')return 'an';
 if(r[0]==='Americas')return r[1]==='South America'?'sa':'na';return n==='Antarctica'?'an':'na'};
const WW=480,WH=250;
const pW=geoEqualEarth().fitExtent([[4,4],[WW-4,WH-4]],{type:'Sphere'});const gW=geoPath(pW);
const NAMED={'United States of America':'us',Canada:'ca',Mexico:'mx',Brazil:'br',Argentina:'ar',Chile:'cl',Peru:'pe',Colombia:'co',China:'cn',India:'in',Japan:'jp',Australia:'au',Egypt:'eg',Morocco:'ma','South Africa':'za',Nigeria:'ng','Saudi Arabia':'sa',Russia:'ru',Turkey:'tr',Spain:'es',France:'fr',Italy:'it',Germany:'de','United Kingdom':'gb',Portugal:'pt',Indonesia:'id'};
const mundo={vb:`0 0 ${WW} ${WH}`,sphere:rdi(gW({type:'Sphere'})),grat:'',cont:{},pais:{},cp:{}};
const byC={};for(const f of feats){const c=cont(f);(byC[c]=byC[c]||[]).push(f)}
for(const c in byC){mundo.cont[c]=byC[c].filter(f=>!NAMED[f.properties.name]).map(f=>rdi(gW(f)||'')).join('')}
for(const f of feats){const id=NAMED[f.properties.name];if(id){mundo.pais[id]={d:rdi(gW(f)),c:cont(f)};const ce=gW.centroid(f);mundo.cp[id]=[+ce[0].toFixed(1),+ce[1].toFixed(1)]}}
// centros de continente (para etiquetas)
const CC={na:[-100,45],sa:[-60,-15],eu:[15,52],af:[20,5],as:[90,45],oc:[135,-25],an:[20,-80]};
mundo.cc={};for(const k in CC){const p=pW(CC[k]);mundo.cc[k]=[+p[0].toFixed(1),+p[1].toFixed(1)]}
// océanos (polígonos amplos; a terra vai por riba)
const ring=pts=>{let g={type:'Polygon',coordinates:[[...pts,pts[0]]]};if(geoArea(g)>2*Math.PI)g={type:'Polygon',coordinates:[[...pts,pts[0]].reverse()]};return g};
const OC={atlantico:[[-100,66],[-20,72],[15,62],[15,30],[25,-60],[-68,-60],[-80,5],[-98,18],[-100,30]],
 pacifico:[[-180,66],[-160,66],[-100,62],[-100,30],[-98,18],[-80,5],[-68,-60],[-180,-60]],
 pacifico2:[[120,40],[140,55],[180,66],[180,-60],[147,-60],[147,-42],[135,-30],[131,-11],[125,-8],[118,5],[105,22]],
 indico:[[25,-60],[147,-60],[147,-42],[135,-30],[131,-11],[125,-8],[118,5],[100,10],[95,25],[50,30],[35,30],[25,-35]],
 artico:[[-180,66],[-100,66],[-20,72],[15,72],[60,70],[180,66],[180,89],[-180,89]],
 antartico:[[-180,-60],[180,-60],[180,-89],[-180,-89]]};
mundo.oc={};for(const k in OC){const d=gW(ring(OC[k]));mundo.oc[k]=rdi(d||'')}
const OCL={atlantico:[-35,15],pacifico:[-140,0],indico:[78,-25],artico:[0,82],antartico:[60,-66]};
mundo.ocl={};for(const k in OCL){const p=pW(OCL[k]);mundo.ocl[k]=[+p[0].toFixed(1),+p[1].toFixed(1)]}
out.mundo=mundo;
// liñas: ecuador, trópicos, círculos polares, meridiano 0
const par=lat=>gW({type:'LineString',coordinates:Array.from({length:73},(_,i)=>[-180+i*5,lat])});
mundo.lin={ecuador:rdi(par(0)),cancer:rdi(par(23.44)),capricornio:rdi(par(-23.44)),artico_c:rdi(par(66.56)),antartico_c:rdi(par(-66.56)),greenwich:rdi(gW({type:'LineString',coordinates:Array.from({length:37},(_,i)=>[0,-90+i*5])}))};
}
const js2='// Xerado por src/genmapas.mjs a partir de es-atlas, world-atlas (Natural Earth) e world-countries. Non editar a man.\nconst MAP='+JSON.stringify(out)+';\n';
fs.writeFileSync('/home/claude/pasama/mapas_datos.js',js2);
console.error('bytes con mundo',js2.length);
