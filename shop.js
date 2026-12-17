const $=i=>document.getElementById(i),money=n=>'$'+n.toFixed(2);
const q={};P.forEach(p=>q[p.id]=0);const b=new URLSearchParams(location.search).get('b');if(b in q)q[b]=1;
let list=[],store=null,ready=false;
const count=()=>Object.values(q).reduce((a,c)=>a+c,0),sub=()=>P.reduce((a,p)=>a+p.p*q[p.id],0);
function age(v){const d=new Date(v+'T00:00'),n=new Date();let a=n.getFullYear()-d.getFullYear();if(n<new Date(n.getFullYear(),d.getMonth(),d.getDate()))a--;return a}
function windows(){const o=[];for(let i=1;i<4;i++){const d=new Date();d.setDate(d.getDate()+i);const l=d.toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric'});['12 to 1pm','5 to 6pm'].forEach(t=>o.push(l+', '+t))}$('win').innerHTML=o.map(x=>`<option>${x}</option>`).join('')}
function items(){$('items').innerHTML=P.map(p=>`<div class="it"><img src="assets/${p.i}" alt="" width="76" height="76"><div><b>${p.n}</b><small>${p.m}</small></div><div class="q"><button type="button" data-d="-1" data-p="${p.id}" aria-label="Remove one ${p.n}">&minus;</button><span>${q[p.id]}</span><button type="button" data-d="1" data-p="${p.id}" aria-label="Add one ${p.n}">+</button></div></div>`).join('')}
function stores(){$('stores').innerHTML=list.map(s=>`<label class="st"><input type="radio" name="st" value="${s.id}" ${store===s?'checked':''}><span><b>${s.n}</b><small>${s.c}</small><small>Delivered by the store's own staff</small></span><span class="r">${money(P[0].p)} a bottle<small>${money(s.f)} store delivery</small></span></label>`).join('')}
function draw(){const n=count();$('s2').classList.toggle('off',!ready);$('s3').classList.toggle('off',!ready||!n);$('s4').classList.toggle('off',!ready||!n||!store);
[['s2',!ready],['s3',!ready||!n],['s4',!ready||!n||!store]].forEach(([i,x])=>$(i).inert=x);
const s=store,t=s?(sub()+s.f)*.0881:0,fee=.31;
$('seller').textContent=s?`Sold by ${s.n}, ${s.c}. Your card is charged by the store.`:'';
$('oktx').textContent=s?`I'm buying from ${s.n}, and someone 21 or older with valid ID will be there for the delivery.`:'';
$('place').disabled=!(s&&n&&$('ok').checked);
$('sum').innerHTML=`<h2>Your order</h2>${s?`<div class="sel">Sold and delivered by<b>${s.n}</b>${s.c}</div>`:''}${P.filter(p=>q[p.id]).map(p=>`<div class="row"><span>${q[p.id]} x ${p.n}</span><span>${money(p.p*q[p.id])}</span></div>`).join('')||'<div class="row">No bottles yet</div>'}${s&&n?`<div class="row"><span>Store delivery</span><span>${money(s.f)}</span></div><div class="row"><span>Colorado delivery fee</span><span>${money(fee)}</span></div><div class="row"><span>Estimated tax</span><span>${money(t)}</span></div><div class="row tot"><span>Total</span><span>${money(sub()+s.f+fee+t)}</span></div>`:''}`}
$('s1').onsubmit=e=>{e.preventDefault();const m=$('m1'),z=$('zip').value.trim();ready=false;store=null;list=[];m.className='msg';
if(!$('nm').value.trim()||!$('dob').value||!$('ad').value.trim()||!/^\d{5}$/.test(z))m.textContent='Please fill in your name, date of birth, address and 5-digit ZIP code.';
else if(age($('dob').value)<21)m.textContent='You must be 21 or older to order.';
else if(!/^8[01]/.test(z))m.textContent='This shop covers Colorado. Orders to other states would go to licensed retailers in our network that can serve that address.';
else{list=S.filter(s=>s.z.test(z));if(!list.length)m.textContent='No store delivers to this ZIP code yet. The Denver area comes first.';else{ready=true;m.className='msg ok';m.textContent=list.length===1?'1 store delivers to you.':list.length+' stores deliver to you.'}}
stores();draw()};
$('s1').oninput=()=>{if(ready){ready=false;store=null;$('m1').textContent='';stores();draw()}};
$('smp').onclick=()=>{$('nm').value='Sample Customer';$('dob').value='1988-06-14';$('ad').value='1437 Bannock St, Denver, CO';$('zip').value='80202';$('s1').requestSubmit()};
$('items').onclick=e=>{const t=e.target.closest('button');if(!t)return;q[t.dataset.p]=Math.min(6,Math.max(0,q[t.dataset.p]+ +t.dataset.d));items();draw()};
$('stores').onchange=e=>{store=S.find(s=>s.id===e.target.value);$('ok').checked=false;draw()};$('ok').onchange=draw;
$('s4').onsubmit=e=>{e.preventDefault();if($('place').disabled)return;const s=store;$('done').innerHTML=`<h2>Demo order placed with ${s.n}</h2><p class="s">In a live shop, this is what happens next.</p><ol><li>The customer's receipt comes from ${s.n}, the seller.</li><li>The full payment goes to ${s.n}.</li><li>A store employee delivers it on ${$('win').value}.</li><li>They check ID at the door and log the name and ID number. If no one 21 or older is there, the bottle goes back to the store.</li></ol><p style="margin:22px 0 0"><a class="btn" href="shop.html">Start again</a></p>`;$('shop').hidden=true;$('done').hidden=false;scrollTo(0,0)};
windows();items();stores();draw();
