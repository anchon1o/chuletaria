// Aula ilustrada de Chuletaria: personaxes, profe e escena a pantalla completa (SVG).
// ESTILO "aula de tarde": luz cálida que entra pola esquerda, formas xeométricas con dous tons (luz e sombra),
// sen contornos, cada personaxe coa súa silueta. Paleta: crema #f7e3bf, verde encerado #2f5a4f, madeira #b9784a,
// tinta #24324a, turquesa #2a9d8f, coral #e76f51, mostaza #e3a63c, ameixa #5b3a5e. Tipografía do encerado: Bricolage Grotesque.
const GENTE=[
 {n:'Brais',skin:'#f2c5a2',sh:'#dda07c',hair:'#9a4526',hs:'#743019',shirt:'#33507f',ss:'#263d63',f:'long',h:'curly',freck:1},
 {n:'Noa',skin:'#ad6e48',sh:'#8c5334',hair:'#2c1f24',hs:'#1b1217',shirt:'#e76f51',ss:'#c4533a',f:'round',h:'puffs',ear:1},
 {n:'Iria',skin:'#f5d0b4',sh:'#e0a98a',hair:'#262a45',hs:'#181b30',shirt:'#9a7fc0',ss:'#7a61a0',f:'oval',h:'fringe',gl:1},
 {n:'Xoán',skin:'#dfa67c',sh:'#c08560',hair:'#3d2a22',hs:'#2a1c16',shirt:'#f4ecdd',ss:'#d9ccb4',f:'square',h:'cap',cap:'#2a9d8f',cs:'#1f7a6f',stripe:'#3f7fbf'},
 {n:'Antía',skin:'#f7d6bd',sh:'#e4ae90',hair:'#dda548',hs:'#b9802c',shirt:'#6a994e',ss:'#4f7a39',f:'heart',h:'bun',strap:1}];
const CARA={long:'M-22-10C-22-38 22-38 22-10C22 12 15 36 0 36C-15 36-22 12-22-10Z',
 round:'M-27-5C-27-35 27-35 27-5C27 18 15 30 0 30C-15 30-27 18-27-5Z',
 oval:'M-24-8C-24-36 24-36 24-8C24 14 13 32 0 32C-13 32-24 14-24-8Z',
 square:'M-26-10C-26-36 26-36 26-10C26 4 25 16 19 25C13 33-13 33-19 25C-25 16-26 4-26-10Z',
 heart:'M-26-10C-26-37 26-37 26-10C26 8 10 33 0 33C-10 33-26 8-26-10Z'};
let _u=0;
// silueta con ondas (cabelo rizo): puntos sobre unha elipse unidos por arcos
function rizos(cx,cy,rx,ry,a0,a1,n,r){let d='';for(let i=0;i<=n;i++){const a=(a0+(a1-a0)*i/n)*Math.PI/180,x=cx+rx*Math.cos(a),y=cy+ry*Math.sin(a);d+=(i?`A${r} ${r} 0 0 1 `:'M')+x.toFixed(1)+' '+y.toFixed(1)}return d}
function peloAtras(c){const h=c.hair,s=c.hs;
 if(c.h==='fringe')return `<path d="M-31-12C-33-44 33-44 31-12L34 44C20 50-20 50-34 44Z" fill="${s}"/>`;
 if(c.h==='puffs')return [-1,1].map(k=>`<g transform="translate(${k*30} -26)"><path d="${rizos(0,0,15,15,0,360,9,6.2)}Z" fill="${k<0?h:s}"/></g>`).join('');
 if(c.h==='bun')return `<path d="M-15-30C-24-54-7-63 4-59C20-61 26-44 15-30Z" fill="${h}"/><path d="M4-59C20-61 26-44 15-30L4-32C14-41 13-53 4-59Z" fill="${s}"/><path d="M-13-46C-4-53 6-51 13-45" stroke="${s}" stroke-width="1.6" fill="none" stroke-linecap="round"/>`;
 if(c.h==='curly')return `<path d="${rizos(0,-14,27,26,160,380,9,8)}L20 0L-20 0Z" fill="${s}"/>`;
 return ''}
function peloDiante(c){const h=c.hair,s=c.hs;
 if(c.h==='curly')return `<path d="${rizos(0,-20,25,20,178,362,7,7.5)}C22-20 16-14 12-21C7-13 0-15-3-21C-8-13-16-14-25-19Z" fill="${h}"/><path d="M-17-33q4-5 9-3M0-38q5-3 9 1M13-30q5-1 7 4" stroke="${s}" stroke-width="2" fill="none" stroke-linecap="round"/>`;
 if(c.h==='puffs')return `<path d="M-28-4C-33-48 33-48 28-4C24-18 12-24 0-23C-12-24-24-18-28-4Z" fill="${h}"/><path d="M0-37V-23" stroke="${c.sh}" stroke-width="1.6"/><path d="M9-36C24-32 30-20 28-4C25-16 18-21 9-22.6Z" fill="${s}"/>`;
 if(c.h==='fringe')return `<path d="M-26 6C-32-42 32-42 26 6C26-4 24-9 22-10L-22-10C-24-9-26-4-26 6Z" fill="${h}"/><path d="M-20-27C-8-34 10-34 19-27" stroke="#5b6390" stroke-width="3.4" fill="none" stroke-linecap="round" opacity=".7"/><path d="M-9-22V-10M5-22V-10M14-20V-10" stroke="${s}" stroke-width="1.3"/>`;
 if(c.h==='cap')return `<path d="M-26-8v-6h4v9zM26-8v-6h-4v9z" fill="${h}"/><path d="M-28-13C-28-46 28-46 28-13C18-17-18-17-28-13Z" fill="${c.cap}"/><path d="M9-36C22-32 28-24 28-13C22-15 15-16 9-16Z" fill="${c.cs}"/><path d="M-10-15C-10-26 10-26 10-15Z" fill="${c.hair}"/><path d="M-11-15.6C-4-17.4 4-17.4 11-15.6" stroke="${c.cs}" stroke-width="3.4" fill="none" stroke-linecap="round"/>`;
 if(c.h==='bun')return `<path d="M-27-4C-31-42 31-42 27-4C25-16 20-22 8-24C2-20-12-20-20-17C-24-14-26-10-27-4Z" fill="${h}"/><path d="M-14-31C-8-26 2-24 8-24M2-35C6-30 12-27 20-20" stroke="${s}" stroke-width="1.7" fill="none" stroke-linecap="round"/><path d="M-27-6q-4 9 0 18q3-8 3-18zM27-6q4 8 1 15q-4-6-4-15z" fill="${h}"/>`;
 return ''}
function ollos(c,m,l){const X=10.5,lx=(l?l[0]:0),ly=(l?l[1]:0),ink='#24324a';
 if(m==='happy')return `<g stroke="${ink}" stroke-width="2.6" fill="none" stroke-linecap="round"><path d="M${-X-5} 1q5-7 10 0M${X-5} 1q5-7 10 0"/></g>`;
 const down=m==='idle',wide=m==='scared',ry=wide?7:6;
 const e=x=>`<ellipse cx="${x}" cy="0" rx="5.4" ry="${ry}" fill="#fffdf8"/><circle cx="${x+(down?0:lx)}" cy="${down?3.4:ly}" r="${wide?2.2:3.3}" fill="${ink}"/>${down?'':`<circle cx="${x+lx-1}" cy="${ly-1.3}" r="1.1" fill="#fff"/>`}`;
 const lid=down?`<path d="M${-X-6}-7h12v8.4q-6 2-12 0zM${X-6}-7h12v8.4q-6 2-12 0z" fill="${c.skin}"/><path d="M${-X-5.6} 1.4q5.6 2 11.2 0M${X-5.6} 1.4q5.6 2 11.2 0" stroke="${ink}" stroke-width="2" fill="none" stroke-linecap="round"/>`
  :m==='doubt'?`<path d="M${-X-6}-7.5h12v5q-6-1.5-12 0z" fill="${c.skin}"/><path d="M${-X-5.6}-2.3q5.6-1.4 11.2 0" stroke="${ink}" stroke-width="1.8" fill="none" stroke-linecap="round"/>`:'';
 return e(-X)+e(X)+lid}
function cabeza(c,m,l,o={}){const id='fc'+(++_u),F=CARA[c.f],ink='#24324a';
 const br=m==='sad'?'M-16-9l10-3M16-9l-10-3':m==='ask'?'M-16-12q5-4 10-1M6-13q5-3 10 1':m==='scared'?'M-16-14q5-4 10-2M6-16q5-2 10 2':m==='doubt'?'M-16-8l10 1M6-14q5-4 10 0':'M-16-9q5-3 10-1M6-10q5-2 10 1';
 const mo=m==='happy'?`<path d="M-8 16q8 11 16 0z" fill="#8e3b2f"/><path d="M-6.5 16.4h13l-1.4 2.4h-10z" fill="#fff"/>`:m==='ask'?`<ellipse cx="2" cy="18.5" rx="3.6" ry="4.2" fill="#8e3b2f"/>`:m==='scared'?`<path d="M-7 19q2-3 4.6 0t4.6 0t4.6 0" stroke="#8e3b2f" stroke-width="2.3" fill="none" stroke-linecap="round"/>`:m==='sad'?`<path d="M-6 20q6-6 12 0" stroke="#8e3b2f" stroke-width="2.4" fill="none" stroke-linecap="round"/>`:m==='doubt'?`<path d="M-6 19q6 1 11-3" stroke="#8e3b2f" stroke-width="2.4" fill="none" stroke-linecap="round"/>`:`<path d="M-5 18q5 2 9 0" stroke="#8e3b2f" stroke-width="2.3" fill="none" stroke-linecap="round"/>`;
 return `${peloAtras(c)}<g><ellipse cx="-25" cy="3" rx="5" ry="7.5" fill="${c.skin}"/><ellipse cx="25" cy="3" rx="5" ry="7.5" fill="${c.sh}"/>${c.ear?`<circle cx="-26" cy="13" r="3.4" fill="none" stroke="#f2c14e" stroke-width="1.8"/><circle cx="26" cy="13" r="3.4" fill="none" stroke="#f2c14e" stroke-width="1.8"/>`:''}</g>
 <clipPath id="${id}"><path d="${F}"/></clipPath><path d="${F}" fill="${c.sh}"/><g clip-path="url(#${id})"><path d="${F}" fill="${c.skin}" transform="translate(-6 -2)"/><path d="M-19 10q5 5 10 0q-2 7-6 6zM9 10q5 5 10 0q-4 8-8 5z" fill="#e2634a" opacity=".28"/>${c.freck?`<g fill="#b8633f" opacity=".7"><circle cx="-13" cy="9" r="1"/><circle cx="-9" cy="11" r="1"/><circle cx="-6" cy="8.6" r=".9"/><circle cx="7" cy="9" r="1"/><circle cx="11" cy="11" r="1"/><circle cx="14.5" cy="8.6" r=".9"/></g>`:''}</g>
 <g class="olhos">${ollos(c,m,l)}</g><path d="${br}" stroke="${c.h==='bun'?c.hs:c.hair}" stroke-width="2.8" fill="none" stroke-linecap="round"/>
 <path d="M1 2C4 7 5 10 1.5 11.5C0 12-1.5 11.6-2 11" stroke="${c.sh}" stroke-width="2.2" fill="none" stroke-linecap="round"/>${mo}${peloDiante(c)}
 ${c.gl?`<g fill="#ffffff22" stroke="#c4533a" stroke-width="2.2"><circle cx="-10.5" cy="0" r="9"/><circle cx="10.5" cy="0" r="9"/><path d="M-1.6-1q1.6-1.6 3.2 0" fill="none"/></g>`:''}
 ${m==='scared'||o.suor?`<path d="M31-22q5 7 0 10q-5-3 0-10z" fill="#8cc7e0"/>`:''}`}
function torso(c,back){const id='tc'+(++_u),B='M-50 104C-52 66-36 50-13 47L13 47C36 50 52 66 50 104Z';
 let ex='';
 if(c.stripe)ex=[60,72,84,96].map(y=>`<path d="M-54 ${y}Q0 ${y+5} 54 ${y}" stroke="${c.stripe}" stroke-width="5" fill="none"/>`).join('');
 if(c.strap)ex=`<path d="M-54 40H54V108H-54Z" fill="#fff6e6"/><path d="M26 40H54V108H30Z" fill="#e6d6bd"/><path d="M-27 46L-17 78H17L27 46H17L11 68H-11L-17 46Z" fill="${c.shirt}"/><path d="M-30 78H30V108H-36Z" fill="${c.shirt}"/><path d="M12 78H30L36 108H10Z" fill="${c.ss}"/>${back?'':'<circle cx="-15" cy="74" r="2.4" fill="#f2c14e"/><circle cx="15" cy="74" r="2.4" fill="#f2c14e"/>'}`;
 if(c.h==='curly')ex=back?`<path d="M-24 48C-22 74 22 74 24 48Z" fill="${c.ss}"/><path d="M-17 50C-14 66 14 66 17 50Z" fill="#1c2e4c"/>`:`<path d="M-24 48C-14 66 14 66 24 48L14 46H-14Z" fill="${c.ss}"/><path d="M-9 58v18M9 58v15" stroke="#f4ecdd" stroke-width="2.2" stroke-linecap="round"/>`;
 return `<path d="M-9 24H9V50C4 57-4 57-9 50Z" fill="${c.sh}"/><clipPath id="${id}"><path d="${B}"/></clipPath><g clip-path="url(#${id})"><path d="${B}" fill="${c.shirt}"/>${ex}<path d="M20 44H60V110H34C36 84 32 62 20 44Z" fill="${c.strap?'#00000014':c.ss}" opacity="${c.stripe?.5:.8}"/></g>${back||c.strap||c.h==='curly'?'':`<path d="M-13 47C-8 57 8 57 13 47" stroke="${c.ss}" stroke-width="3" fill="none" stroke-linecap="round"/>`}`}
const man=(x,y,r,c,s=1)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M-8 9C-11-2-9-10-3-12C4-14 9-9 9-1C9 6 7 10 5 12Z" fill="${c.skin}"/><path d="M-3-12L-4-20M2-13L2.5-22M7-9L9-17" stroke="${c.skin}" stroke-width="5.4" stroke-linecap="round"/><path d="M-8 1L-14-6" stroke="${c.skin}" stroke-width="5.4" stroke-linecap="round"/><path d="M-.6-11v-6M4.6-10v-6" stroke="${c.sh}" stroke-width="1.2"/></g>`;
// busto de fronte (viewBox -60 -72 120 172)
function busto(i,m,l){const c=GENTE[i],ask=m==='ask',lean=ask?-5:m==='happy'?3:m==='idle'?0:m==='doubt'?6:0;
 return `${torso(c)}<g class="cab" transform="rotate(${lean} 0 40) translate(0 ${m==='idle'?5:0})">${cabeza(c,m,l)}</g>${ask?`<path d="M44 104C46 80 42 62 34 46" stroke="${c.shirt}" stroke-width="17" fill="none" stroke-linecap="round"/>${man(29,33,-28,c,1.05)}`:''}`}
// de costas (fila de diante)
function costas(i){const c=GENTE[i],h=c.hair,s=c.hs;let hd;
 const ears=`<ellipse cx="-26" cy="3" rx="4.5" ry="7.5" fill="${c.skin}"/><ellipse cx="26" cy="3" rx="4.5" ry="7.5" fill="${c.sh}"/>`;
 if(c.h==='fringe')hd=`<path d="M-31-10C-33-44 33-44 31-10L35 52C18 60-18 60-35 52Z" fill="${h}"/><path d="M12-32C26-28 31-20 31-10L35 52C28 56 20 57 14 58C20 26 20-8 12-32Z" fill="${s}"/><path d="M-22-22C-10-30 4-31 14-26" stroke="#5b6390" stroke-width="4" fill="none" stroke-linecap="round" opacity=".7"/><path d="M-14-8C-16 16-16 36-18 54M2-10C2 16 2 36 1 57" stroke="${s}" stroke-width="1.4" fill="none"/>`;
 else if(c.h==='cap')hd=ears+`<path d="M-25-8C-25 14-20 28-12 31H12C20 28 25 14 25-8Z" fill="${h}"/><path d="M-28-4C-30-48 30-48 28-4C18-1-18-1-28-4Z" fill="${c.cap}"/><path d="M8-38C22-34 30-20 28-4C22-2 15-1.6 9-1.5C12-14 12-26 8-38Z" fill="${c.cs}"/><path d="M-30-3C-36 8-34 12-24 13C-10 16 10 16 24 13C34 12 36 8 30-3C16 2-16 2-30-3Z" fill="${c.cs}"/><circle cy="-37" r="2.6" fill="${c.cs}"/>`;
 else if(c.h==='bun')hd=peloAtras(c)+ears+`<path d="M-27-4C-31-42 31-42 27-4C26 14 20 26 12 30L0 24L-12 30C-20 26-26 14-27-4Z" fill="${h}"/><path d="M10-34C24-30 30-18 27-4C26 14 20 26 12 30L8 27C18 6 18-16 10-34Z" fill="${s}"/><path d="M-20-2C-14-20-6-30 2-38M-12 20C-10-4-2-22 4-38M6 22C8-2 8-22 6-38" stroke="${s}" stroke-width="1.7" fill="none" stroke-linecap="round"/>`;
 else if(c.h==='puffs')hd=peloAtras(c)+ears+`<path d="M-28-4C-32-46 32-46 28-4C26 14 18 26 0 28C-18 26-26 14-28-4Z" fill="${h}"/><path d="M8-36C24-32 30-20 28-4C26 14 18 26 2 28C14 8 16-16 8-36Z" fill="${s}"/><path d="M0-37C-2-16-2 6 0 27" stroke="#6b4a3c" stroke-width="1.6" fill="none"/>`;
 else hd=ears+`<path d="${rizos(0,-4,28,31,0,360,15,7)}Z" fill="${h}"/>`;
 return `${torso(c,1)}<g class="cab">${hd}</g>`}

// ---------- profe: Dona Obdulia (orixe nos pés, uns 236 de alto) ----------
const PF={skin:'#f0c8a8',sh:'#d79f7d',hair:'#e9e6e1',hs:'#bdb9bd',car:'#e3a63c',cs:'#bd8124',sk:'#5b3a5e',ks:'#452b48',gl:'#c8402f',ink:'#24324a'};
const profeCorpo=f=>`<path d="M-13-30L-11 0M13-30L11 0" stroke="${PF.sh}" stroke-width="9"/><path d="M-20 1C-20-7-8-7-5 1ZM20 1C20-7 8-7 5 1Z" fill="${PF.ink}"/>
 <path d="M-25-104L-36-22C-14-16 14-16 36-22L25-104Z" fill="${PF.sk}"/><path d="M8-104H25L36-22C26-19 18-18 10-17.6C16-50 14-80 8-104Z" fill="${PF.ks}"/>
 <path d="M-8-184H8V-164H-8Z" fill="${PF.sh}"/>
 <path d="M-9-172C-28-170-37-160-36-140L-30-92C-12-86 12-86 30-92L36-140C37-160 28-170 9-172Z" fill="${PF.car}"/><path d="M12-172C29-170 37-160 36-140L30-92C24-90 18-89 12-88.4C19-118 20-148 12-172Z" fill="${PF.cs}"/>
 ${f?`<path d="M-9-173L0-128L9-173C4-168-4-168-9-173Z" fill="#fffdf8"/><path d="M-12-172L-5-158L0-166L5-158L12-172L7-176L0-168L-7-176Z" fill="#fff"/><path d="M0-128V-88" stroke="${PF.cs}" stroke-width="1.8"/><g fill="#fff3d2"><circle cx="-4.5" cy="-118" r="1.9"/><circle cx="-4.5" cy="-104" r="1.9"/></g><path d="M20-152l3 4 5 .6-3.6 3.4.9 5-4.4-2.4-4.4 2.4.9-5-3.6-3.4 5-.6z" fill="#e76f51"/>`:`<path d="M0-166V-90" stroke="${PF.cs}" stroke-width="1.8"/>`}`;
const profeCab={
 back:`<path d="M-27-206C-31-238 31-238 27-206C31-190 28-178 23-173C8-168-8-168-23-173C-28-178-31-190-27-206Z" fill="${PF.hair}"/><path d="M8-231C26-226 30-214 27-206C31-190 28-178 23-173C17-171 12-170.4 8-170C16-190 16-212 8-231Z" fill="${PF.hs}"/><path d="M-16-212C-18-196-17-184-14-174M-2-226C-4-204-4-188-2-172" stroke="${PF.hs}" stroke-width="1.8" fill="none" stroke-linecap="round"/>`,
 prof:`<path d="M-15-176C-22-178-24-184-23-188L-30-192C-31-194-25-200-24-206C-23-222-8-228 4-224L10-180Z" fill="${PF.skin}"/><path d="M-22-187q3 2 7 1" stroke="#a5402f" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M-15-176C-10-172-2-174 4-180L2-190C-4-182-10-178-15-176Z" fill="${PF.sh}"/>
  <path d="M-20-214C-24-238 32-242 29-206C32-190 29-178 24-173C14-169 6-170 2-174C8-190-2-198-4-208C-10-208-16-210-20-214Z" fill="${PF.hair}"/><path d="M12-230C28-224 31-214 29-206C32-190 29-178 24-173C19-171 15-170.6 12-170.8C20-192 20-214 12-230Z" fill="${PF.hs}"/>
  <g class="pgl"><circle cx="-16" cy="-201" r="8" fill="#fffdf8" fill-opacity=".9" stroke="${PF.gl}" stroke-width="2.6"/><path d="M-8-202L4-205" stroke="${PF.gl}" stroke-width="2.4"/><circle class="pp" cx="-16" cy="-200" r="3.2" fill="${PF.ink}"/></g><path class="pbr" d="M-24-211L-10-212" stroke="#8f8a90" stroke-width="2.6" stroke-linecap="round"/>`,
 front:`<path d="M-29-206C-33-240 33-240 29-206C33-190 31-176 26-170L-26-170C-31-176-33-190-29-206Z" fill="${PF.hs}"/>
  <path d="M-22-206C-22-226 22-226 22-206C22-188 12-168 0-168C-12-168-22-188-22-206Z" fill="${PF.sh}"/><path d="M-22-206C-22-226 17-227 17-207C17-190 8-170-3-169C-14-171-22-189-22-206Z" fill="${PF.skin}"/>
  <path d="M-29-204C-34-242 34-242 29-204C29-192 28-182 25-176C21-184 23-200 19-213C8-208-8-210-16-218C-20-206-20-188-25-176C-28-182-29-192-29-204Z" fill="${PF.hair}"/><path d="M10-232C26-228 31-216 29-204C29-192 28-182 25-176C21-184 23-200 19-213C17-221 14-227 10-232Z" fill="${PF.hs}"/>
  <path d="M0-196L3-187C3-185-2-184-3-186" stroke="${PF.sh}" stroke-width="2.2" fill="none" stroke-linecap="round"/>
  <g class="gl"><circle cx="-10.5" cy="-200" r="9.6" fill="#fffdf8" fill-opacity=".92" stroke="${PF.gl}" stroke-width="3"/><circle cx="10.5" cy="-200" r="9.6" fill="#fffdf8" fill-opacity=".92" stroke="${PF.gl}" stroke-width="3"/><path d="M-2-202q2-2 4 0" stroke="${PF.gl}" stroke-width="2.6" fill="none"/>
  <g class="pup"><circle cx="-10.5" cy="-199" r="3.8" fill="${PF.ink}"/><circle cx="10.5" cy="-199" r="3.8" fill="${PF.ink}"/><circle cx="-11.8" cy="-200.6" r="1.2" fill="#fff"/><circle cx="9.2" cy="-200.6" r="1.2" fill="#fff"/></g><path d="M-16-206l6-2M5-206l6-2" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".9"/></g>
  <path class="br" d="M-19-213q8-4 15 0M4-213q8-4 15 0" stroke="#8f8a90" stroke-width="3.2" fill="none" stroke-linecap="round"/>
  <path class="bo" d="M-5-178q5-2 10 0" stroke="#a5402f" stroke-width="2.8" fill="none" stroke-linecap="round"/>`};
// brazo de dous ósos: ombro, destino, lado do cóbado
function brazo(S,T,bend,A=34,B=36){let dx=T[0]-S[0],dy=T[1]-S[1],d=Math.hypot(dx,dy)||1;const D=Math.min(d,A+B-.5);dx*=D/d;dy*=D/d;const a=Math.acos(Math.max(-1,Math.min(1,(A*A+D*D-B*B)/(2*A*D)))),b=Math.atan2(dy,dx)+a*bend;
 const E=[S[0]+A*Math.cos(b),S[1]+A*Math.sin(b)],H=[S[0]+dx,S[1]+dy];return{d:`M${S[0].toFixed(1)} ${S[1].toFixed(1)}L${E[0].toFixed(1)} ${E[1].toFixed(1)}L${H[0].toFixed(1)} ${H[1].toFixed(1)}`,H,ang:Math.atan2(H[1]-E[1],H[0]-E[0])*180/Math.PI}}
const ramBrazo=(k,col)=>`<g class="${k}"><path class="m" fill="none" stroke="${col}" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/><g class="h"><path d="M-3-6C4-8 11-6 12 0C11 6 4 8-3 6Z" fill="${PF.skin}"/><path d="M6-5l6-3M9-1h7M8 3l6 2" stroke="${PF.skin}" stroke-width="4" stroke-linecap="round"/><rect class="tiza" x="11" y="-6" width="10" height="4" rx="1.5" fill="#fff"/></g></g>`;

// ---------- escena ----------
// H fixa (480); o ancho segue a pantalla, así o aula enche vertical e horizontal sen recortar o importante
function Aula(svg,cfg={}){const H=480,U='q'+(++_u);let W=0,cx=0,R={},mood=[],tch={x:0,hx:0,hy:0,yaw:0,L:[-18,-120],Rr:[18,-120]},esc_=null,title='';
 const $=s=>svg.querySelector(s);
 function pos(i){const sp=Math.min(W*.3,190),sd=Math.min(W*.475,400),v=W<420;return i<2?[cx+(i?sd:-sd),v?392:352,v?1.2:1.34]:[cx+(i-3)*sp,(i===3?306:310)-(v?16:0),v?.86:.94]}
 function layout(){const r=svg.getBoundingClientRect(),w=Math.max(240,Math.round(H*(r.width||390)/(r.height||700)));if(w===W)return;W=w;cx=W/2;svg.setAttribute('viewBox',`0 0 ${W} ${H}`);build()}
 function build(){const bw=Math.min(W*.94,620),bx=cx-bw/2,by=66,bh=146,wide=W>760;esc_={bx,by,bw,bh};tch.x=tch.x||cx;tch.x=Math.max(bx+40,Math.min(bx+bw-60,tch.x));
  const win=x=>`<g transform="translate(${x} 40)"><rect x="-6" y="-6" width="112" height="172" rx="4" fill="#fff4dc"/><rect width="100" height="160" fill="url(#${U}aCeo)"/><path d="M0 118C14 98 30 104 44 112C60 92 82 96 100 108V160H0Z" fill="#7fae8c"/><path d="M0 136C24 122 52 134 100 124V160H0Z" fill="#5d9277"/><path d="M50 0V160M0 74H100" stroke="#fff4dc" stroke-width="7"/><path d="M6 6L38 6L6 60Z" fill="#fff" opacity=".35"/><rect x="-12" y="166" width="124" height="9" rx="3" fill="#e2c99c"/></g>`;
  const pw=n=>Array.from({length:n});
  svg.innerHTML=`<defs>
   <linearGradient id="${U}aPar" x1="0" x2="1"><stop offset="0" stop-color="#fdebc8"/><stop offset=".55" stop-color="#f5d9ab"/><stop offset="1" stop-color="#e3b982"/></linearGradient>
   <linearGradient id="${U}aZoc" x1="0" x2="1"><stop offset="0" stop-color="#9cc0a9"/><stop offset="1" stop-color="#6b937f"/></linearGradient>
   <linearGradient id="${U}aChan" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b87c49"/><stop offset="1" stop-color="#d39a62"/></linearGradient>
   <linearGradient id="${U}aEnc" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3b6b5d"/><stop offset=".6" stop-color="#2d574b"/><stop offset="1" stop-color="#23463d"/></linearGradient>
   <linearGradient id="${U}aCeo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fcbe0"/><stop offset=".7" stop-color="#fbe3b6"/></linearGradient>
   <linearGradient id="${U}aRaio" x1="0" y1="0" x2="1" y2=".7"><stop offset="0" stop-color="#fff3c9" stop-opacity=".42"/><stop offset="1" stop-color="#fff3c9" stop-opacity="0"/></linearGradient>
   <linearGradient id="${U}aMesa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c98a55"/><stop offset="1" stop-color="#b9784a"/></linearGradient>
   <radialGradient id="${U}aSom"><stop offset="0" stop-color="#3a1f14" stop-opacity=".42"/><stop offset="1" stop-color="#3a1f14" stop-opacity="0"/></radialGradient>
   <radialGradient id="${U}aVin" cx=".5" cy=".42" r=".78"><stop offset=".55" stop-color="#3a1f14" stop-opacity="0"/><stop offset="1" stop-color="#3a1f14" stop-opacity=".34"/></radialGradient>
   <radialGradient id="${U}aVer" cx=".5" cy=".45" r=".75"><stop offset=".4" stop-color="#d8402c" stop-opacity="0"/><stop offset="1" stop-color="#d8402c" stop-opacity=".8"/></radialGradient>
   <clipPath id="${U}aEncC"><rect x="${bx+6}" y="${by+6}" width="${bw-12}" height="${bh-12}"/></clipPath></defs>
  <rect width="${W}" height="280" fill="url(#${U}aPar)"/><rect y="212" width="${W}" height="70" fill="url(#${U}aZoc)"/><rect y="208" width="${W}" height="6" fill="#fff4dc"/><rect y="274" width="${W}" height="9" fill="#55392a" opacity=".55"/>
  <rect y="282" width="${W}" height="200" fill="url(#${U}aChan)"/><g stroke="#8f5a31" stroke-opacity=".28" stroke-width="1.6">${pw(13).map((_,i)=>{const k=(i-6);return `<path d="M${cx+k*W*.085} 282L${cx+k*W*.3} 480"/>`}).join('')}<path d="M0 306H${W}M0 344H${W}M0 398H${W}"/></g>
  ${wide?win(bx-136)+(W>1060?win(bx-280):''):''}
  ${wide?`<g transform="translate(${bx+bw+26} 62)"><rect width="92" height="116" rx="2" fill="#fffdf8"/><rect x="5" y="5" width="82" height="92" fill="#cfe6ea"/><g transform="translate(6 8) scale(.27)">${typeof MAP!=='undefined'?Object.values(MAP.gal.prov).map((d,i)=>`<path d="${d}" fill="${['#f2d27a','#e9a08a','#9cc7a0','#b9a4d6'][i]}" stroke="#fffdf8" stroke-width="5"/>`).join(''):''}</g><path d="M24 106H68" stroke="#24324a" stroke-width="3" stroke-linecap="round" opacity=".5"/><path d="M46 0v-7" stroke="#8a5a31" stroke-width="2"/><circle cy="-8" cx="46" r="2.4" fill="#e76f51"/></g>`:''}
  ${W>980?`<g transform="translate(${bx+bw+152} 74)"><path d="M0 206V0H92V206Z" fill="#a9683c"/><path d="M8 206V8H84V206Z" fill="#c98a55"/><rect x="20" y="22" width="52" height="58" rx="2" fill="#dff0ec"/><circle cx="74" cy="118" r="4" fill="#f2c14e"/></g>`:''}
  <g class="enc"><rect x="${bx-2}" y="${by+4}" width="${bw+4}" height="${bh+4}" rx="5" fill="#3a1f14" opacity=".22"/><rect x="${bx-5}" y="${by-5}" width="${bw+10}" height="${bh+10}" rx="5" fill="#a9683c"/><rect x="${bx-5}" y="${by-5}" width="${bw+10}" height="5" rx="2.5" fill="#d39a62"/><rect x="${bx}" y="${by}" width="${bw}" height="${bh}" rx="2" fill="url(#${U}aEnc)"/>
   <g clip-path="url(#${U}aEncC)"><path d="M${bx} ${by+bh}C${bx+bw*.3} ${by+40} ${bx+bw*.5} ${by+90} ${bx+bw*.8} ${by}H${bx+bw*.95}C${bx+bw*.6} ${by+100} ${bx+bw*.4} ${by+70} ${bx+bw*.12} ${by+bh}Z" fill="#fff" opacity=".045"/>
   <text class="tit" x="${bx+18}" y="${by+34}" font-family="'Bricolage Grotesque',Lexend,sans-serif" font-weight="800" font-size="24" fill="#f6f1de"></text><path class="esc0" fill="none" stroke="#f6f1de" stroke-opacity=".82" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><path class="esc1" fill="none" stroke="#f2d27a" stroke-opacity=".9" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></g>
   <rect x="${bx+bw*.1}" y="${by+bh+3}" width="${bw*.8}" height="6" rx="3" fill="#8a5330"/><rect x="${bx+bw*.16}" y="${by+bh-1}" width="14" height="4.5" rx="1.5" fill="#fff"/><rect x="${bx+bw*.16+20}" y="${by+bh-1}" width="10" height="4.5" rx="1.5" fill="#f2d27a"/><rect x="${bx+bw*.72}" y="${by+bh-6}" width="26" height="9" rx="2" fill="#5b3a5e"/></g>
  <g class="raio">${[0,56].map(o=>`<path d="M${(wide?bx-132:-80)+o} 44h44l${W*.5} 436h-92z" fill="url(#${U}aRaio)"/>`).join('')}</g>
  <g class="capaA"></g>
  <g class="mprofe" transform="translate(${cx+Math.min(W*.27,190)} 250)"><ellipse cx="0" cy="84" rx="92" ry="12" fill="url(#${U}aSom)"/><path d="M-62 14H62L58 82H-58Z" fill="#9a5f37"/><path d="M8 14H62L58 82H10Z" fill="#7f4b2a"/><rect x="-72" y="3" width="144" height="13" rx="3" fill="#d39a62"/><rect x="-72" y="12" width="144" height="4" fill="#a9683c"/><rect x="-54" y="-7" width="38" height="10" rx="1.5" fill="#e76f51"/><rect x="-50" y="-15" width="36" height="8" rx="1.5" fill="#3f7fbf"/><rect x="-52" y="-22" width="30" height="7" rx="1.5" fill="#f4ecdd"/><path d="M26 3C18 3 15-5 17-11C20-16 26-15 28-13C30-15 37-16 39-11C41-5 37 3 30 3Z" fill="#d8402c"/><path d="M28-13q0-6 4-8" stroke="#6a994e" stroke-width="2.4" fill="none" stroke-linecap="round"/></g>
  <g class="fila"></g><g class="capaB"></g><g class="lados"></g>
  <g class="amesa"><path d="M${-W*.1} 480L${W*.04} 436H${W*.96}L${W*1.1} 480Z" fill="url(#${U}aMesa)"/><path d="M${W*.04} 436H${W*.96}" stroke="#e5ae79" stroke-width="3"/><path d="M${cx-52} 480L${cx-38} 443H${cx+38}L${cx+52} 480Z" fill="#fffdf8"/><path d="M${cx-26} 454H${cx+24}M${cx-30} 464H${cx+16}" stroke="#24324a" stroke-width="2.4" opacity=".28" stroke-linecap="round"/></g>
  <g class="nota" opacity="0"><path d="M-15-10L14-12L16 9L-14 11Z" fill="#3a1f14" opacity=".25" transform="translate(3 5)"/><path d="M-15-10L14-12L16 9L-14 11Z" fill="#fff6c9"/><path d="M-15-10L1 1L14-12Z" fill="#f2d27a"/><g class="nman" transform="translate(4 14)"><path d="M14 60C12 36 10 24 6 14" stroke="#3d4b6e" stroke-width="24" stroke-linecap="round"/><path d="M-8 12C-12 0-8-8 0-9C9-10 16-4 16 6C16 13 13 18 10 20Z" fill="#eebd98"/><path d="M-4-6L-8-18M3-8L1-21M10-5L10-17" stroke="#eebd98" stroke-width="7" stroke-linecap="round"/><path d="M-9 6L-17 0" stroke="#eebd98" stroke-width="7" stroke-linecap="round"/></g></g>
  <g class="po">${pw(9).map((_,i)=>`<circle class="mota" cx="${(W*.1+i*W*.09).toFixed(0)}" cy="${120+((i*67)%220)}" r="${.8+(i%3)*.4}" fill="#fff6d6" opacity=".7" style="animation-delay:${-i*1.7}s"/>`).join('')}</g>
  <rect width="${W}" height="480" fill="url(#${U}aVin)"/><rect class="ver" width="${W}" height="480" fill="url(#${U}aVer)" opacity="0"/><g class="glob"></g>`;
  const pf=document.createElementNS('http://www.w3.org/2000/svg','g');pf.setAttribute('class','profe');
  pf.innerHTML=`<ellipse class="som" cx="0" cy="0" rx="52" ry="9" fill="url(#${U}aSom)"/><g class="cor"><g class="bB">${profeCorpo(0)}</g><g class="bF">${profeCorpo(1)}</g></g>${ramBrazo('bE',PF.car)}${ramBrazo('bD',PF.cs)}<g class="cabz"><g class="cB">${profeCab.back}</g><g class="cP">${profeCab.prof}</g><g class="cF">${profeCab.front}</g></g><g class="chis" opacity="0"><path d="M19-216l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill="#fff"/></g>`;
  $('.capaA').appendChild(pf);R={pf};for(const k of ['som','cor','bB','bF','bE','bD','cabz','cB','cP','cF','chis','pup','br','bo'])R[k]=pf.querySelector('.'+k);
  R.nota=$('.nota');R.ver=$('.ver');R.e0=$('.esc0');R.e1=$('.esc1');R.fila=$('.fila');R.lados=$('.lados');R.glob=$('.glob');R.A=$('.capaA');R.B=$('.capaB');
  setTit();linas();
  R.fila.innerHTML=[2,4,3].map(i=>mk(i)).join('');R.lados.innerHTML=[0,1].map(i=>mk(i)).join('');const mm=mood.slice();mood=[];[0,1,2,3,4].forEach(i=>api.mate(i,mm[i]?mm[i].m:'idle',mm[i]&&mm[i].b))}
 function mk(i){const [x,y,s]=pos(i),k=i===0?1:i===1?-1:1;
  return `<g class="mt mt${i}" transform="translate(${x} ${y})"><ellipse cx="0" cy="${98*s}" rx="${64*s}" ry="${12*s}" fill="url(#${U}aSom)"/><g transform="scale(${s*k} ${s})"><g class="fig"></g>${i<2?`<path d="M-76 92H92L104 112H-90Z" fill="#c98a55"/><path d="M-90 112H104V150H-90Z" fill="#9a5f37"/><path d="M-76 92H92" stroke="#e5ae79" stroke-width="2.6"/><path d="M20 94L62 94L70 106L22 106Z" fill="#fffdf8"/>`:`<path d="M-34 78C-34 70 34 70 34 78L37 130H-37Z" fill="#b9784a"/><path d="M8 72.5C24 73 34 74 34 78L37 130H12Z" fill="#9a5f37"/><path d="M-26 86H26" stroke="#9a5f37" stroke-width="4" stroke-linecap="round" opacity=".6"/>`}</g></g>`}
 function setTit(){const e=$('.tit'),{bw}=esc_;e.textContent=title;if(cfg.menu){const z=Math.min(84,bw*.7/(title.length*.53));e.setAttribute('font-size',z.toFixed(1));e.setAttribute('x',esc_.bx+bw*.04);e.setAttribute('y',esc_.by+73+z*.34);return}const mx=24;e.setAttribute('font-size',Math.min(mx,(bw-36)/(Math.max(4,title.length)*.56)).toFixed(1))}
 // escritura da profe: liñas con palabras feitas de trazos irregulares
 let ln=[],wi=0,wj=0,acc=['',''];
 function linas(){const {bx,by,bw}=esc_;if(cfg.menu){ln=[];return}ln=[62,88,114].map((dy,r)=>{const pts=[];let x=bx+20,seed=r*7+3;const end=bx+bw-(r===2?bw*.35:24);const rn=()=>(seed=(seed*16807+11)%2147483647)/2147483647;
   while(x<end-16){const w=18+rn()*34;let up=true;for(let k=0;k<w;k+=1.5){const a=k*.95+r;pts.push([x+k+1.9*Math.cos(a),by+dy+Math.sin(a)*(3.4+2.6*Math.sin(k*.31+seed%5)),up]);up=false}x+=w+9}return pts});
  wi=0;wj=0;acc=['',''];R.e0.setAttribute('d','');R.e1.setAttribute('d','')}
 function escribe(dt){if(!ln[wi])return[tch.x+46,120];wj+=dt*26;const L=ln[wi],n=Math.min(L.length-1,wj|0);const key=wi===1?1:0;let d='';for(let k=L._k||0;k<=n;k++)d+=(L[k][2]?'M':'L')+L[k][0].toFixed(1)+' '+L[k][1].toFixed(1);
  if(d){L._k=n+1;acc[key]+=d;R['e'+key].setAttribute('d',acc[key])}const p=L[n];if(wj>=L.length+8){wi++;wj=0;if(wi>=ln.length){linas()}}return p}
 const lerp=(a,b,k)=>a+(b-a)*k;
 const api={layout,get W(){return W},
  title(s){title=s;if($('.tit'))setTit()},fix(x){tch.fix=x},
  // estado do compañeiro: idle (de costas ou escribindo), ask, happy, sad, doubt, scared
  mate(i,m,b){const o=mood[i];if(o&&o.m===m&&o.b===b)return;mood[i]={m,b};const g=svg.querySelector('.mt'+i);if(!g)return;const turned=i<2||m!=='idle'&&m!=='scared';
   const look=i<2?[2.2,1]:i===2?[1.6,1.6]:i===4?[-1.6,1.6]:[0,2];g.querySelector('.fig').innerHTML=turned?busto(i,m,look)+(i<2&&m!=='ask'?`<path d="M34 62C50 74 52 84 44 92" stroke="${GENTE[i].ss}" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M36 88L50 70" stroke="#e3a63c" stroke-width="3" stroke-linecap="round"/><ellipse cx="42" cy="91" rx="8" ry="6" fill="${GENTE[i].skin}"/>`:''):costas(i);
   g.classList.toggle('pide',m==='ask');
   R.glob.innerHTML=mood.map((o,j)=>{if(!o||!o.b)return '';const [x,y,s]=pos(j),t=o.b,w=t.length*8.4+24,bx=Math.max(w/2+6,Math.min(W-w/2-6,x)),yy=y-(j<2?76:58)*s;return `<g class="gb"><path d="M${Math.max(bx-w/2+12,Math.min(bx+w/2-12,x))-7} ${yy-4}h14l-7 12z" fill="${o.m==='ask'?'#f2d27a':'#fffdf8'}"/><rect x="${bx-w/2}" y="${yy-32}" width="${w}" height="29" rx="14.5" fill="${o.m==='ask'?'#f2d27a':'#fffdf8'}"/><text x="${bx}" y="${yy-12}" text-anchor="middle" font-family="Lexend,sans-serif" font-weight="700" font-size="15" fill="#24324a">${t.replace(/[<&]/g,'')}</text></g>`}).join('')},
  // st: board|peek|turn|watch|back|near · sus 0–100 · pass 0–1 · who 0–4
  draw(st,dt,o){const T=tch,lv=Math.min(1,o.sus/100),now=performance.now()/1000;
   const wr=st==='board'||st==='peek';let p=null;
   if(wr){if(T.fix!=null)p=[cx+T.fix*esc_.bw/2+40+Math.sin(now*9)*4,126+Math.cos(now*7)*5];else p=escribe(dt);T.hx=p[0];T.hy=p[1]}
   const tx=st==='near'?cx+(o.who===2?-1:o.who===4?1:0)*Math.min(W*.1,60):wr?Math.max(esc_.bx+26,T.hx-44):T.x;if(T.fix!=null)T.x=cx+T.fix*esc_.bw/2;else T.x=lerp(T.x||cx,tx,1-Math.exp(-(st==='near'?2.2:5)*dt));
   T.nz=lerp(T.nz||0,st==='near'?1:0,1-Math.exp(-2.6*dt));const walking=Math.abs((st==='near'?1:0)-T.nz)>.06;
   T.yaw=lerp(T.yaw,st==='watch'||st==='near'?1:st==='turn'?.32:0,1-Math.exp(-(st==='watch'?16:11)*dt));
   const sx=Math.max(.42,Math.abs(Math.cos(Math.PI*T.yaw))),front=T.yaw>.5,z=1+T.nz*.52,y=322+T.nz*112+(walking?-Math.abs(Math.sin(now*7))*5:0);
   R.pf.setAttribute('transform',`translate(${T.x.toFixed(1)} ${y.toFixed(1)}) scale(${z.toFixed(3)}) rotate(${(walking?Math.sin(now*7)*1.6:0).toFixed(2)})`);
   const capa=T.nz>.3?R.B:R.A;if(R.pf.parentNode!==capa)capa.appendChild(R.pf);
   R.cor.setAttribute('transform',`scale(${sx.toFixed(3)} 1)`);R.bB.style.display=front?'none':'';R.bF.style.display=front?'':'none';
   const hs=st==='peek'||st==='turn'||T.yaw>.12&&T.yaw<.62?'P':front?'F':'B';R.cB.style.display=hs==='B'?'':'none';R.cP.style.display=hs==='P'?'':'none';R.cF.style.display=hs==='F'?'':'none';
   const br=Math.sin(now*2)*.8;R.cabz.setAttribute('transform',`translate(${hs==='F'?(Math.sin(now*1.5)*2).toFixed(1):0} ${br.toFixed(1)})`);
   // brazos
   const sL=[-26*sx,-156],sR=[26*sx,-156];let tL,tR;
   if(wr){tR=[(T.hx-T.x)/z,T.hy-322];tL=[-30,-98]}else if(front&&lv>.5){tL=[-30,-100];tR=[30,-100]}else if(front){tL=[17,-128];tR=[-17,-122]}else{tL=[-28,-94];tR=[34,-110]}
   const ease=wr?(st===T.ps?1:.4):1-Math.exp(-12*dt);T.L=T.L.map((v,k)=>lerp(v,tL[k],1-Math.exp(-10*dt)));T.Rr=T.Rr.map((v,k)=>lerp(v,tR[k],wr?Math.max(ease,1-Math.exp(-14*dt)):ease));T.ps=st;
   const a=brazo(sL,T.L,front&&lv>.5?1:1),b=brazo(sR,T.Rr,wr?1:-1);
   for(const [g,q] of [[R.bE,a],[R.bD,b]]){g.querySelector('.m').setAttribute('d',q.d);g.querySelector('.h').setAttribute('transform',`translate(${q.H[0].toFixed(1)} ${q.H[1].toFixed(1)}) rotate(${q.ang.toFixed(0)})`);}
   R.bE.querySelector('.tiza').style.display='none';R.bD.querySelector('.tiza').style.display=wr?'':'none';
   if(front!==T.pf){T.pf=front;R.pf.insertBefore(R.bE,front?R.cabz:R.cor);if(front)T.glint=.5}
   T.glint=Math.max(0,(T.glint||0)-dt);R.chis.setAttribute('opacity',T.glint>0?Math.sin(T.glint*6.28).toFixed(2):0);
   const look=o.risk?0:Math.sin(now*1.7)*4;R.pup.setAttribute('transform',`translate(${look.toFixed(1)} ${o.risk?1.5:0})`);
   R.br.setAttribute('d',lv>.35||o.risk?'M-20-215L-4-209M20-215L4-209':'M-19-213q8-4 15 0M4-213q8-4 15 0');R.bo.setAttribute('d',o.risk?'M-6-178C-6-184 6-184 6-178C6-172-6-172-6-178Z':lv>.35?'M-6-176q6-5 12 0':'M-5-178q5-2 10 0');
   R.ver.setAttribute('opacity',(o.risk?.5+.18*Math.sin(now*14):Math.max(0,lv-.35)*.7*(1+.15*Math.sin(now*5))).toFixed(2));
   // nota en man
   if(o.pass>0&&o.who!=null){const [mx,my,ms]=pos(o.who),x0=cx,y0=452,x1=mx+(o.who===0?46:o.who===1?-46:0),y1=my+(o.who<2?66:74)*ms,q=o.pass*o.pass*(3-2*o.pass);R.nota.setAttribute('opacity',1);R.nota.setAttribute('transform',`translate(${lerp(x0,x1,q).toFixed(1)} ${(lerp(y0,y1,q)-Math.sin(q*3.14)*14).toFixed(1)}) rotate(${((x1-x0)*.06*q).toFixed(1)}) scale(${(1.25-.3*q).toFixed(2)})`)}else R.nota.setAttribute('opacity',0);
  }};
 return api}

// man en primeira persoa cunha nota dobrada (vista da mesa)
const NOTA=`<svg viewBox="-46 -46 92 150"><path d="M-26-24L24-28L28 14L-24 18Z" fill="#3a1f14" opacity=".25" transform="translate(4 6)"/><path d="M-26-24L24-28L28 14L-24 18Z" fill="#fff6c9"/><path d="M-26-24L2-3L24-28Z" fill="#f2d27a"/><path d="M-18 9L10 7" stroke="#24324a" stroke-width="2.4" stroke-linecap="round" opacity=".35"/><path d="M26 112C25 80 20 58 12 42" stroke="#33507f" stroke-width="44" stroke-linecap="round"/><path d="M34 112C34 84 30 62 22 46" stroke="#263d63" stroke-width="20" stroke-linecap="round" opacity=".6"/><path d="M-14 30C-22 8-16-2 0-4C17-6 28 4 28 20C28 34 22 44 14 48C2 52-9 44-14 30Z" fill="#f2c5a2"/><path d="M-10 4L-15-16M1-1L-2-26M13 0L14-25M23 7L27-12" stroke="#f2c5a2" stroke-width="11.5" stroke-linecap="round"/><path d="M-12 24L-26 12" stroke="#f2c5a2" stroke-width="12" stroke-linecap="round"/><path d="M-4.6 1L-7-12M7-3L6.5-15M18.6 2L20-9" stroke="#dda07c" stroke-width="1.8" stroke-linecap="round"/><g fill="#fbe0cb"><ellipse cx="-15.6" cy="-18" rx="3" ry="3.6"/><ellipse cx="-2.2" cy="-28" rx="3" ry="3.6"/><ellipse cx="14.2" cy="-27" rx="3" ry="3.6"/><ellipse cx="27.6" cy="-14" rx="2.8" ry="3.4"/></g></svg>`;
