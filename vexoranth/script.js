const $=s=>document.querySelector(s),view=$('#view');
const W={
first:'Aren Ilse Tovin Maelis Corin Sabe Orrin Nyra Kestrel Ivo Liora Dax Wren Oskar Zelie Ansel Mira Caius Talia Renn Ysolde Bram Nadia Elio'.split(' '),
last:'Vale Ashgrove Quell Marrow Sunder Holt Ferrin Okonde Irvane Castell Moreau Dunmore Kaito Ravel Thorne Ibarra Sorrel Lindqvist Amari Voss'.split(' '),
role:'cartographer,tide reader,glass engineer,archivist,orbital gardener,clockmaker,signal diver,beekeeper,bridge poet,storm broker,seed librarian,lens grinder,night baker,fossil tuner,kite pilot,echo surveyor'.split(','),
place:'the Salt Terraces,Nine Lantern Harbor,the Glass Steppe,Low Orbit Ward 6,the Moss Cities,Vanta Ridge,the Drowned Library,Copper Delta,the Quiet Moon,Halcyon Yards,the Paper Coast,Ember Station'.split(','),
habit:'keeps a map of every door that sticks,names each cloud before noon,trades recipes for old radio parts,sketches strangers’ shoes,collects keys with no known lock,writes letters to future neighbors,hums while repairing things,counts bridges on the way home,presses weeds into notebooks,sets every clock three minutes fast'.split(','),
goal:'to chart a river that moves at night,to build a house that remembers birthdays,to hear the lowest note a planet makes,to revive a lost shade of blue,to cross the sea in a paper-thin boat,to teach a machine to whistle,to plant an orchard in vacuum,to finish a single perfect loaf'.split(','),
trait:'patient curious blunt gentle restless precise playful stubborn hopeful wry careful bold'.split(' ')};
const SYL=['va','xo','ra','ni','ku','te','lo','mi','se','zu'];
function rng(s){let a=0x9e3779b9,b=0x243f6a88,c=0xb7e15162,d=0xdeadbeef;
for(let i=0;i<s.length;i++){let k=s.charCodeAt(i);a=b^Math.imul(a^k,597399067);b=c^Math.imul(b^k,2869860233);c=d^Math.imul(c^k,951274213);d=a^Math.imul(d^k,2716044179)}
return()=>{let t=(a+b|0)+d|0;d=d+1|0;a=b^b>>>9;b=c+(c<<3)|0;c=(c<<21|c>>>11)+t|0;return(t>>>0)/4294967296}}
function sigil(r){const h=Math.floor(r()*360);let o=`<svg viewBox="-1 -1 12 12" role="img" aria-label="Sigil"><rect x="-1" y="-1" width="12" height="12" rx="2" fill="hsl(${h} 45% 20%)"/>`;
for(let y=0;y<10;y++)for(let x=0;x<5;x++)if(r()<.42){const c=`fill="hsl(${(h+(r()<.25?150:35))%360} 85% 72%)"`;o+=`<rect x="${x}" y="${y}" width="1.02" height="1.02" ${c}/><rect x="${9-x}" y="${y}" width="1.02" height="1.02" ${c}/>`}
return o+'</svg>'}
function profile(id){const r=rng(id),p=a=>a[Math.floor(r()*a.length)];
const name=p(W.first)+' '+p(W.last),role=p(W.role),place=p(W.place),habit=p(W.habit),goal=p(W.goal),t1=p(W.trait);let t2=p(W.trait);while(t2===t1)t2=p(W.trait);
return{name,role,place,habit,goal,traits:t1+' and '+t2,age:19+Math.floor(r()*70),svg:sigil(r)}}
const short=id=>id.length>40?id.slice(0,18)+'…'+id.slice(-18)+' ('+id.length+' digits)':id;
const signature=id=>[...id].map((c,i)=>(i&&i%4===0?'-':'')+SYL[c.charCodeAt(0)-48]).join('');
const bio=p=>`A ${p.role} from ${p.place} who ${p.habit}.`;
function step(id,d){const n=(BigInt(id)+d).toString();return id[0]==='0'?n.padStart(id.length,'0'):n}
function randomId(){const u=new Uint8Array(41);crypto.getRandomValues(u);let s=String(1+u[0]%9);for(let i=1,n=6+u[40]%35;i<n;i++)s+=u[i]%10;return s}
const OPEN=['Today I','This morning I','Last night I','Somehow I','Against all advice, I','For once I','Before sunrise I','On the way home I'],
DID='found a note tucked inside,finally repaired,got completely lost near,made a careful drawing of,spent three hours watching,traded my lunch for,apologised to,started a small argument about'.split(','),
THING='a brass compass,the oldest stairwell,a jar of blue sand,my neighbor’s weather vane,a radio that only hums,the last ferry timetable,a very stubborn lemon tree,an unlabelled seed packet'.split(','),
AFTER=['I would do it again.','Ask me about it later.','It changed my whole week.','Nobody believes me yet.','I am writing it all down.','Has this happened to you?','Small victories count.','More tomorrow, maybe.'];
function scene(s,video){const r=rng(s),h=Math.floor(r()*360),sx=50+r()*220;
const move=(to,d)=>video?`<animateTransform attributeName="transform" type="translate" values="0 0;${to};0 0" dur="${d}s" repeatCount="indefinite"/>`:'';
let o=`<svg viewBox="0 0 320 180" role="img" aria-label="Generated ${video?'video':'photo'}"><rect width="320" height="180" fill="hsl(${h} 60% 72%)"/><circle cx="${sx}" cy="${35+r()*40}" r="${16+r()*18}" fill="hsl(${(h+50)%360} 95% 88%)">${move('30 25',8)}</circle><ellipse cx="${40+r()*200}" cy="${25+r()*40}" rx="36" ry="9" fill="#fff" opacity=".75">${move('80 0',6)}</ellipse>`;
for(let k=0;k<3;k++){let d='M-20 180';for(let x=-20;x<=340;x+=40)d+=` L${x} ${75+k*30+r()*40}`;o+=`<path d="${d} L340 180Z" fill="hsl(${(h+160+k*15)%360} 40% ${48-k*13}%)"/>`}
return o+'</svg>'}
function post(id,p,n){const r=rng(id+'/post/'+n),q=a=>a[Math.floor(r()*a.length)];
return `<article class="card"><div><p><strong>${p.name}</strong>, post ${n}</p><p>${q(OPEN)} ${q(DID)} ${q(THING)} in ${p.place}. ${q(AFTER)}</p><div class="media">${scene(id+'/media/'+n,false)}</div>${n%3===2?`<button data-video="${id}/media/${n}">Play video</button>`:''}<p class="id">${Math.floor(r()*900)} likes</p><p class="id">${q(W.first)} ${q(W.last)}: ${q(['Love this.','Tell me more!','I was there.','Save me a seat next time.','This made my day.'])}</p></div></article>`}
view.addEventListener('click',e=>{const b=e.target.closest('[data-video]');if(!b)return;const play=b.textContent==='Play video';b.previousElementSibling.innerHTML=scene(b.dataset.video,play);b.textContent=play?'Stop video':'Play video'});
function friends(id){const r=rng(id+'/friends');let h='';for(let i=0;i<6;i++){const f=String(1+Math.floor(r()*1e9));h+=`<li><a href="#p-${f}">${profile(f).name}</a>, ${profile(f).role}</li>`}return `<h3>Friends</h3><ul>${h}</ul>`}
let next=1n,exploring=false;
function more(){if(!exploring)return;let h='';for(let i=0;i<12;i++,next++){const id=next.toString(),p=profile(id);
h+=`<article class="card">${p.svg}<div><h3><a href="#p-${id}">${p.name}</a></h3><div class="id">ID ${short(id)}</div><p>${bio(p)}</p><div class="media">${scene(id+'/cover',false)}</div></div></article>`}
view.insertAdjacentHTML('beforeend',h)}
function fill(){if(exploring&&$('#end').getBoundingClientRect().top<innerHeight+600){more();requestAnimationFrame(fill)}}
function route(){const m=/^#p-([0-9]+)$/.exec(location.hash);$('#msg').textContent='';scrollTo(0,0);
if(!m){exploring=true;next=1n;view.innerHTML='<h2>Explore profiles</h2><p>Scroll on. The list continues from ID 1.</p>';more();fill();return}
exploring=false;const id=m[1],p=profile(id),zero=BigInt(id)===0n;
view.innerHTML=`<article class="big"><div class="media">${scene(id+'/cover',false)}</div>${p.svg}<h2>${p.name}</h2><p>${bio(p)}</p><p>Their ambition is ${p.goal}.</p>
<dl><dt>ID</dt><dd><div class="id">${id}</div></dd><dt>Signature</dt><dd class="sig">${signature(id)}</dd><dt>Age</dt><dd>${p.age}</dd><dt>Home</dt><dd>${p.place}</dd><dt>Temperament</dt><dd>${p.traits}</dd><dt>Followers</dt><dd>${Math.floor(rng(id+'/followers')()*50000)}</dd></dl>${friends(id)}
<div class="row"><button id="prev"${zero?' disabled':''}>Previous ID</button><button class="go" id="nx">Next ID</button><button id="cp">Copy ID</button><button id="all">Explore all</button></div></article><h2>Posts</h2><div id="posts"></div><button id="older">Show older posts</button>`;
let count=0;const older=()=>{let h='';for(let i=0;i<5;i++){count++;h+=post(id,p,count)}$('#posts').insertAdjacentHTML('beforeend',h)};
$('#older').onclick=older;older();
$('#prev').onclick=()=>location.hash='p-'+step(id,-1n);
$('#nx').onclick=()=>location.hash='p-'+step(id,1n);
$('#all').onclick=()=>location.hash='explore';
$('#cp').onclick=async()=>{try{await navigator.clipboard.writeText(id);$('#msg').textContent='ID copied.'}catch(e){$('#msg').textContent='Copying is blocked here. Select the ID and copy it.'}}}
$('#f').onsubmit=e=>{e.preventDefault();const id=$('#q').value.trim();
if(!/^[0-9]+$/.test(id)){$('#msg').textContent='Use digits 0–9 only, with no spaces, commas or signs.';return}
if(location.hash==='#p-'+id)route();else location.hash='p-'+id};
$('#rnd').onclick=()=>location.hash='p-'+randomId();
addEventListener('hashchange',route);
addEventListener('scroll',fill,{passive:true});
route();
