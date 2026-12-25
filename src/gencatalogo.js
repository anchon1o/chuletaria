// Xera catalogo.json: figuras dispoñibles, opcións e ids tocables (con nome en galego)
const fs=require('fs'),vm=require('vm'),D=__dirname+'/../';
const ctx={};vm.createContext(ctx);
for(const f of ['figs.js','chuletas.js','mapas_datos.js','mapas.js','taboa.js','figs_extra.js'])vm.runInContext(fs.readFileSync(D+f,'utf8').replace(/^const (\w+)=/gm,'var $1='),ctx);
const {FIG,LBL}=ctx;
const DESC={
 sistema:['Sistema solar: Sol e planetas',{}],terra:['Capas da Terra (corte)',{}],celula:['Célula (partes)',{}],planta:['Planta (partes)',{}],
 iberia:['Mapa esquemático da Península con ríos (antigo; mellor esrios)',{}],globo:['Globo con paralelos, meridianos, polos e trópicos',{}],
 linas:['Tipos de liñas',{}],rodacor:['Círculo cromático tradicional de 6 cores',{}],xeo1:['Trazados: mediatriz, perpendicular, oblicua, paralela',{}],
 angulo:['Ángulo e bisectriz',{}],circ:['Circunferencia: radio, diámetro, corda, tanxente',{}],poligonos:['Polígonos',{}],simetria:['Simetría',{}],
 comic:['Recursos do cómic: bocadillo, pensamento, cartela, onomatopea',{}],planos:['Planos de imaxe: xeral, medio, primeiro, detalle',{}],angcam:['Ángulos de cámara',{}],
 esprov:['España: provincias (pNN). o.hl marca unha; o.lbl nomes',{}],esccaa:['España: comunidades autónomas (aNN). o.hl, o.num',{}],
 escap:['España: capitais de provincia como puntos (cNN)',{}],esrios:['España: ríos principais (mino, douro, texo, guadiana, guadalquivir, ebro, xucar, segura). o.lbl',{}],
 esmontes:['España: sistemas montañosos (m-…) e picos (pk-…). o.pk:0 oculta os picos',{}],esfis:['España física con etiquetas (só chuleta)',{}],
 galicia:['Galicia: provincias (pNN); o.cid:1 cidades (cNN, stg, vig, fer); o.rh:1 ríos tocables (mino, sil, ulla, tambre); o.hl; o.lbl',[{},{cid:1},{rh:1}]],
 europa:['Europa: países (e-xx). o.hl; o.ue colorea a UE; o.cod siglas',{}],eucap:['Europa: capitais como puntos (k-xx)',{}],
 bandeira:['Unha bandeira grande: o.id = "fr" (país) ou "fa12" (comunidade)',null],bandeiras:['Catro bandeiras tocables: o.ids = ["fe-fr","fa12",…]',null],
 mundo:['Mundo. o.m: "cont" continentes (ct-…), "oc" océanos (oc-…), "lin" liñas imaxinarias (ln-…), "pais" países (w-…). o.hl marca; o.lbl etiquetas; o.lin engade liñas',[{m:'cont'},{m:'oc'},{m:'lin'},{m:'pais'}]],
 taboa:['Táboa periódica (el-Símbolo). o.cat cores por familia; o.lbl números de grupo/período e lenda; o.hl marca un elemento',{}]};
const out={nota:'Figuras de FIG (figs.js, mapas.js, taboa.js, figs_extra.js). Uso nunha pregunta: "fig":"nome","fo":{opcións}. Os ids son os data-id tocables; o nome (gl) vén de LBL. Para «que está marcado?» usa un test con "fo":{hl:"id"}.',figuras:{}};
for(const name of Object.keys(FIG)){const [desc,modes]=DESC[name]||['(sen descrición)',{}];const ids={};
 const ms=modes===null?[]:Array.isArray(modes)?modes:[modes];
 for(const o of ms){let s='';try{s=FIG[name]('gl',o)}catch(e){continue}for(const m of s.matchAll(/data-id="([^"]+)"/g)){const id=m[1];ids[id]=LBL[id]?LBL[id][0]:'(sen nome)'}}
 out.figuras[name]={descricion:desc,ids}}
out.bandeiras_dispoñibles='fe-xx: '+['fr','it','ie','be','ro','de','nl','lu','at','hu','bg','ru','lt','ee','lv','pl','ua','se','no','dk','fi','is','ch','gr','cz','pt','es','gb','tr'].join(',')+' · fa01–fa17 (comunidades)';
fs.writeFileSync(D+'catalogo.json',JSON.stringify(out,null,1));
console.log(Object.keys(out.figuras).length,'figuras',JSON.stringify(out).length,'bytes');
const sinNome=Object.entries(out.figuras).flatMap(([k,v])=>Object.entries(v.ids).filter(([,n])=>n==='(sen nome)').map(([id])=>k+':'+id));console.log('sen nome',sinNome.slice(0,20),sinNome.length);
