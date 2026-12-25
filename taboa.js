// Táboa periódica tocable. ids: el-Símbolo (só os que teñen nome) · familias en FAM.
const TP=(()=>{const rows=[
 ['H',,,,,,,,,,,,,,,,,'He'],
 ['Li','Be',,,,,,,,,,,'B','C','N','O','F','Ne'],
 ['Na','Mg',,,,,,,,,,,'Al','Si','P','S','Cl','Ar'],
 ['K','Ca','Sc','Ti','V','Cr','Mn','Fe','Co','Ni','Cu','Zn','Ga','Ge','As','Se','Br','Kr'],
 ['Rb','Sr','Y','Zr','Nb','Mo','Tc','Ru','Rh','Pd','Ag','Cd','In','Sn','Sb','Te','I','Xe'],
 ['Cs','Ba','La','Hf','Ta','W','Re','Os','Ir','Pt','Au','Hg','Tl','Pb','Bi','Po','At','Rn'],
 ['Fr','Ra','Ac','Rf','Db','Sg','Bh','Hs','Mt','Ds','Rg','Cn','Nh','Fl','Mc','Lv','Ts','Og']];
 const Z={};let z=0;rows.forEach((r,p)=>{for(let g=0;g<18;g++){const s=r[g];if(!s)continue;z++;if(s==='Hf')z=72;if(s==='Rf')z=104;Z[s]=z}});
 return {rows,Z}})();
const FAM={alc:['Li','Na','K','Rb','Cs','Fr'],alt:['Be','Mg','Ca','Sr','Ba','Ra'],tra:'Sc Ti V Cr Mn Fe Co Ni Cu Zn Y Zr Nb Mo Tc Ru Rh Pd Ag Cd La Hf Ta W Re Os Ir Pt Au Hg Ac Rf Db Sg Bh Hs Mt Ds Rg Cn'.split(' '),
 met:['Al','Ga','In','Sn','Tl','Pb','Bi','Nh','Fl','Mc','Lv'],sem:['B','Si','Ge','As','Sb','Te','Po'],non:['H','C','N','O','P','S','Se'],hal:['F','Cl','Br','I','At','Ts'],nob:['He','Ne','Ar','Kr','Xe','Rn','Og']};
const FAMC={alc:'#f6c9b8',alt:'#f8dcae',tra:'#f1e6cc',met:'#dfe6d2',sem:'#cfe3dc',non:'#cde3ee',hal:'#d9d3ee',nob:'#ecd3e6'};
const FAMN={alc:["Metais alcalinos","Metales alcalinos","Metalls alcalins","Metal alkalinoak"],alt:["Alcalinotérreos","Alcalinotérreos","Alcalinoterris","Lur-alkalinoak"],tra:["Metais de transición","Metales de transición","Metalls de transició","Trantsizio-metalak"],met:["Outros metais","Otros metales","Altres metalls","Beste metal batzuk"],sem:["Semimetais","Semimetales","Semimetalls","Erdimetalak"],non:["Non metais","No metales","No-metalls","Ez-metalak"],hal:["Halóxenos","Halógenos","Halògens","Halogenoak"],nob:["Gases nobres","Gases nobles","Gasos nobles","Gas nobleak"]};
const ELN={H:["Hidróxeno","Hidrógeno","Hidrogen","Hidrogenoa"],He:["Helio","Helio","Heli","Helioa"],Li:["Litio","Litio","Liti","Litioa"],Be:["Berilio","Berilio","Beril·li","Berilioa"],B:["Boro","Boro","Bor","Boroa"],C:["Carbono","Carbono","Carboni","Karbonoa"],N:["Nitróxeno","Nitrógeno","Nitrogen","Nitrogenoa"],O:["Osíxeno","Oxígeno","Oxigen","Oxigenoa"],F:["Flúor","Flúor","Fluor","Fluorra"],Ne:["Neon","Neón","Neó","Neona"],Na:["Sodio","Sodio","Sodi","Sodioa"],Mg:["Magnesio","Magnesio","Magnesi","Magnesioa"],Al:["Aluminio","Aluminio","Alumini","Aluminioa"],Si:["Silicio","Silicio","Silici","Silizioa"],P:["Fósforo","Fósforo","Fòsfor","Fosforoa"],S:["Xofre","Azufre","Sofre","Sufrea"],Cl:["Cloro","Cloro","Clor","Kloroa"],Ar:["Argon","Argón","Argó","Argona"],K:["Potasio","Potasio","Potassi","Potasioa"],Ca:["Calcio","Calcio","Calci","Kaltzioa"],Ti:["Titanio","Titanio","Titani","Titanioa"],Cr:["Cromo","Cromo","Crom","Kromoa"],Mn:["Manganeso","Manganeso","Manganès","Manganesoa"],Fe:["Ferro","Hierro","Ferro","Burdina"],Co:["Cobalto","Cobalto","Cobalt","Kobaltoa"],Ni:["Níquel","Níquel","Níquel","Nikela"],Cu:["Cobre","Cobre","Coure","Kobrea"],Zn:["Cinc","Cinc","Zinc","Zinka"],Br:["Bromo","Bromo","Brom","Bromoa"],Kr:["Crípton","Kriptón","Criptó","Kriptona"],Ag:["Prata","Plata","Plata","Zilarra"],Sn:["Estaño","Estaño","Estany","Eztainua"],I:["Iodo","Yodo","Iode","Iodoa"],Xe:["Xenon","Xenón","Xenó","Xenona"],Ba:["Bario","Bario","Bari","Barioa"],W:["Wolframio","Wolframio","Tungstè","Wolframioa"],Pt:["Platino","Platino","Platí","Platinoa"],Au:["Ouro","Oro","Or","Urrea"],Hg:["Mercurio","Mercurio","Mercuri","Merkurioa"],Pb:["Chumbo","Plomo","Plom","Beruna"],Rn:["Radon","Radón","Radó","Radona"],U:["Uranio","Uranio","Urani","Uranioa"],Ra:["Radio","Radio","Radi","Radioa"],Ge:["Xermanio","Germanio","Germani","Germanioa"],As:["Arsénico","Arsénico","Arsènic","Artsenikoa"],Se:["Selenio","Selenio","Seleni","Selenioa"],Sr:["Estroncio","Estroncio","Estronci","Estrontzioa"],Rb:["Rubidio","Rubidio","Rubidi","Rubidioa"],Cs:["Cesio","Cesio","Cesi","Zesioa"]};
Object.keys(ELN).forEach(s=>LBL['el-'+s]=ELN[s]);
Object.keys(FAMN).forEach(f=>LBL['fam-'+f]=FAMN[f]);
const famOf=s=>Object.keys(FAM).find(f=>FAM[f].includes(s));
FIG.taboa=(lg,o={})=>{const CW=20,CH=23,X0=6,Y0=14,hit=!o.hl;let s=`<svg class="fsvg" viewBox="0 0 372 186" xmlns="http://www.w3.org/2000/svg"><rect width="372" height="186" fill="#fffdf8"/>`;
 if(o.lbl)for(let g=0;g<18;g++)s+=`<text x="${X0+g*CW+CW/2}" y="10" font-size="6" text-anchor="middle" fill="#7b8794" font-family="Lexend,sans-serif">${g+1}</text>`;
 TP.rows.forEach((r,p)=>{if(o.lbl)s+=`<text x="2" y="${Y0+p*CH+14}" font-size="6" fill="#7b8794" font-family="Lexend,sans-serif">${p+1}</text>`;
  for(let g=0;g<18;g++){const e=r[g];if(!e)continue;const x=X0+g*CW,y=Y0+p*CH,id='el-'+e,f=famOf(e),named=!!ELN[e];
   const hl=o.hl===id||(o.fam&&FAM[o.fam]&&FAM[o.fam].includes(e)&&o.hlfam);
   const fill=hl?'#f2c76a':(o.cat?FAMC[f]:(named?'#f4ecdd':'#f7f2e8'));
   s+=`<g ${named&&hit?`data-id="${id}" class="hit"`:''}><rect x="${x+.8}" y="${y+.8}" width="${CW-1.6}" height="${CH-1.6}" rx="2.5" fill="${fill}"/>`+
    `<text x="${x+CW/2}" y="${y+15}" font-size="${e.length>1?8.5:9.5}" font-weight="700" text-anchor="middle" fill="${named?'#24324a':'#9aa3ad'}" font-family="Lexend,sans-serif" pointer-events="none">${e}</text>`+
    `<text x="${x+2.5}" y="${y+7}" font-size="4.6" fill="#7b8794" font-family="Lexend,sans-serif" pointer-events="none">${TP.Z[e]}</text></g>`}});
 if(o.cat&&o.lbl){const ks=Object.keys(FAMC);ks.forEach((k,i)=>{const x=52+(i%2)*98,y=30+(i>>1)*12;s+=`<rect x="${x}" y="${y-7}" width="8" height="8" rx="2" fill="${FAMC[k]}"/><text x="${x+11}" y="${y}" font-size="6.5" fill="#24324a" font-family="Lexend,sans-serif">${FAMN[k][LI_(lg)]}</text>`})}
 return s+'</svg>'};
// chuletas debuxadas
(()=>{const S4=(a,b,c,d)=>[a,b,c,d];
 ESQ["2eso/fq|1|1"]=lg=>FIG.taboa(lg,{cat:1,lbl:1});
 ESQ["3eso/fq|1|0"]=lg=>FIG.taboa(lg,{cat:1,lbl:1})+`<p>Z = protóns · p⁺ = e⁻ (átomo neutro)</p>`;
 ESQ["4eso/fq|0|1"]=lg=>FIG.taboa(lg,{cat:1,lbl:1});
 Object.assign(SUB,{"2eso/fq|1|1":S4("Símbolos e familias da táboa","Símbolos y familias de la tabla","Símbols i famílies de la taula","Taulako ikurrak eta familiak"),
  "3eso/fq|1|0":S4("Número atómico e posición na táboa","Número atómico y posición en la tabla","Nombre atòmic i posició a la taula","Zenbaki atomikoa eta taulako kokapena"),
  "4eso/fq|0|1":S4("Grupos, períodos e familias","Grupos, períodos y familias","Grups, períodes i famílies","Taldeak, periodoak eta familiak")});
})();
