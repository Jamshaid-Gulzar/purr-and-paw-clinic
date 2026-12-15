{
const NULLEL=document.createElement('div');
const $=(s,r=document)=>(r||document).querySelector(s)||NULLEL, $$=(s,r=document)=>[...(r||document).querySelectorAll(s)];
const has=s=>!!document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ic=(d,x='')=>`<svg class="ic" viewBox="0 0 24 24">${x}<path d="${d}"/></svg>`;
const star5=Array(5).fill('<svg><use href="#star"/></svg>').join('');
const G=!!(window.gsap&&window.ScrollTrigger);
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
const anim=G&&!reduce;
if(!anim)document.documentElement.classList.add('nog');else document.documentElement.classList.add('ld');
let lenis=null;
const scrollToEl=t=>{if(lenis){const d=Math.abs(t.getBoundingClientRect().top-90);lenis.scrollTo(t,{offset:-90,duration:Math.min(2.4,Math.max(1.1,.9+d/2600)),easing:x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2})}else t.scrollIntoView({behavior:reduce?'auto':'smooth'})};

/* ---------- content ---------- */
const services=[
 {n:'Wellness exam',p:65,t:'Nose-to-tail checkups that catch problems early, with a clear plan to keep your pet healthy.',d:'M6 3v5a4 4 0 0 0 8 0V3M10 12v3a5 5 0 0 0 10 0v-2',x:'<circle cx="20" cy="11" r="2"/>'},
 {n:'Vaccinations',p:25,t:'Core and lifestyle vaccines for dogs and cats on a schedule that fits your pet.',d:'M18 2l4 4M17 7l3-3M19 9L9 19l-4 1 1-4L16 6zM12 9l3 3M3 21l3-3'},
 {n:'Dental care',p:280,t:'Cleanings, dental x-rays and extractions under carefully monitored anesthesia.',d:'M7 3C5 3 3 5 3 8c0 4 2 5 2 9 0 2 1 4 2 4s2-3 2-5 1-3 3-3 3 1 3 3 1 5 2 5 2-2 2-4c0-4 2-5 2-9 0-3-2-5-4-5-2 0-3 1-5 1S9 3 7 3z'},
 {n:'Surgery',p:350,t:'Spay, neuter and soft-tissue surgery with pain control and a recovery check-in call.',d:'M12 2l8 3v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V5zM12 8v6M9 11h6'},
 {n:'Senior care',p:95,t:'Bloodwork, arthritis relief and comfort plans that keep older pets happy and moving.',d:'M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l8.8 8.8 8.8-8.8a5.5 5.5 0 0 0 0-7.8zM3.5 12h4.5l2-3 3 6 2-3h5'},
 {n:'Grooming',p:45,t:'Gentle baths, nail trims and coat care in a quiet room, away from the waiting area.',d:'M20 4L8.1 15.9M14.5 14.5L20 20M8.1 8.1L12 12',x:'<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/>'}
];
$('#track').innerHTML=services.map((s,k)=>`<article class="sc c${k+1}" data-svc="${s.n}"><svg class="ghost ic" viewBox="0 0 24 24">${s.x||''}<path d="${s.d}"/></svg><div class="top"><span class="si">${ic(s.d,s.x||'')}</span><span class="pr">from $${s.p}</span></div><h3>${s.n}</h3><p>${s.t}</p><button class="bk" type="button" data-svc="${s.n}"><i><svg><use href="#arrow"/></svg></i>Book this</button></article>`).join('');
$('#service').insertAdjacentHTML('beforeend',services.map(s=>`<option>${s.n}</option>`).join('')+'<option>Sick or injured pet</option><option>Not sure, help me choose</option>');

const why=[
 {h:'Fear-free handling',t:'Treats, calm rooms and gentle holds. Your pet sets the pace, never the clock.',d:'M12 2l8 3v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V5zM12 15s-3-2-3-4a1.5 1.5 0 0 1 3-.5 1.5 1.5 0 0 1 3 .5c0 2-3 4-3 4z'},
 {h:'Same-day appointments',t:'We keep slots open every day for pets who can\'t wait until next week.',d:'M12 6.5V12l3.5 2',x:'<circle cx="12" cy="12" r="9.5"/>'},
 {h:'In-house lab and x-ray',t:'Most results are ready within an hour, so you leave with answers, not more waiting.',d:'M6 18h8M3 22h18M14 22a7 7 0 1 0 0-14h-1M9 14h2M9 12a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2zM12 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3'},
 {h:'Prices before treatment',t:'You get a written estimate first, so there are no surprises when you pay.',d:'M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1zM16 8H8M16 12H8M13 16H8'}
];
$('#why').innerHTML=why.map(w=>`<div class="fr"><span class="ln"></span><span class="ico">${ic(w.d,w.x||'')}</span><div><h3>${w.h}</h3><p>${w.t}</p></div></div>`).join('');

const av=v=>{
 const back=v.hair==='bun'?`<circle cx="100" cy="44" r="17" fill="${v.hc}"/>`:'';
 const front=v.hair==='short'?`<path d="M65 86c0-30 15-46 35-46s35 16 35 46c-6-12-16-18-35-18s-29 6-35 18z" fill="${v.hc}"/>`:`<path d="M65 90c0-32 16-48 35-48s35 16 35 48c-8-15-20-24-35-24s-27 9-35 24z" fill="${v.hc}"/>`;
 return `<svg viewBox="0 0 200 220" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="200" height="220" fill="${v.bg}"/><circle cx="168" cy="30" r="50" fill="#fff" opacity=".25"/>${back}<path d="M26 230c4-60 34-86 74-86s70 26 74 86z" fill="#fff"/><path d="M78 146l22 44 22-44z" fill="#0f766e"/><rect x="88" y="120" width="24" height="30" rx="10" fill="${v.sk}"/><ellipse cx="100" cy="92" rx="34" ry="39" fill="${v.sk}"/>${front}<circle cx="88" cy="96" r="3.4" fill="#1e293b"/><circle cx="112" cy="96" r="3.4" fill="#1e293b"/><path d="M89 110q11 9 22 0" stroke="#1e293b" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M66 160c0 26 68 26 68 0" stroke="#334155" stroke-width="4" fill="none"/><circle cx="128" cy="186" r="8" fill="#cbd5e1" stroke="#334155" stroke-width="3"/></svg>`;
};
const vets=[
 {n:'Dr. Claire Whitman, DVM',r:'Lead vet · Internal medicine',t:'Twelve years in practice. Shares her home with a three-legged cat called Tripod.',img:'img/vet-maya.webp'},
 {n:'Dr. Ethan Brooks, DVM',img:'img/vet-ethan.webp',r:'Surgery & orthopedics',t:'Calm hands in the operating room. Weekend trail runner with his border collie, Scout.',bg:'#fde3ae',sk:'#7a4b2e',hc:'#16110e',hair:'short'},
 {n:'Dr. Olivia Grant, DVM',img:'img/vet-olivia.webp',r:'Dentistry & exotic pets',t:'Our go-to for rabbits, birds and reptiles, and for anything to do with teeth.',bg:'#f9d1cd',sk:'#e0ad86',hc:'#6b3d22',hair:'bun'}
];
const vMedia=v=>v.img?`<img src="${v.img}" alt="Portrait of ${v.n}" loading="lazy" width="700" height="933">`:av(v);
const vShort=v=>v.n.replace('Dr. ','').replace(', DVM','');
$('#vetlist').innerHTML=vets.map((v,i)=>`<li class="vrow" data-i="${i}"><span class="vln"></span><div class="vthumb">${vMedia(v)}</div><div class="vname"><div class="vmask"><h3><span class="vn-out">${vShort(v)}</span><span class="vn-ink" aria-hidden="true">${vShort(v)}</span><span class="vn-fill" aria-hidden="true">${vShort(v)}</span></h3></div><span class="vdeg">DVM</span></div><div class="vmeta"><b>${v.r}</b><span>${v.t}</span></div><button class="varr" type="button" aria-label="Book with ${v.n}"><svg><use href="#arrow"/></svg></button></li>`).join('');
$('#vfin').innerHTML=vets.map(v=>`<div class="vf-it">${vMedia(v)}<span class="vf-tag">${v.r}</span></div>`).join('');
$('#vetlist').addEventListener('click',e=>{const r=e.target.closest('.vrow');if(!r)return;const v=vets[+r.dataset.i];const n=$('#notes');if(n&&!n.value.includes(v.n))n.value=(`Preferred vet: ${v.n}. `+n.value).trim();openBook()});

const steps=[
 ['Book in two minutes','Online or by phone. Choose a time that suits you, including same day.',ic('M3 10h18M8 2.5v4M16 2.5v4','<rect x="3" y="4.5" width="18" height="17" rx="3"/>')],
 ['Share your pet\'s history','A short form, plus past records if you have them. We\'ll request them from your old vet for you.',ic('M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M8 13h8M8 17h5')],
 ['An unhurried exam','A 30-minute visit with treats and time to settle, and room for all your questions.',ic('M6 3v5a4 4 0 0 0 8 0V3M10 12v3a5 5 0 0 0 10 0v-2','<circle cx="20" cy="11" r="2"/>')],
 ['Leave with a plan','A written care plan and estimate, with a follow-up call a few days later.',ic('M20 6L9 17l-5-5')]
];
$('#steps').insertAdjacentHTML('beforeend',steps.map(s=>`<div class="st"><span class="dot">${s[2]}</span><h3>${s[0]}</h3><p>${s[1]}</p></div>`).join(''));

const chat=[
 {k:'in',n:'Sarah',p:'Bella, beagle',c:'#0f766e',t:"Bella panics at every vet. Dr. Whitman sat on the floor with her until she calmed down. First time she's left a clinic wagging!"},
 {k:'out',t:"She did so well! Tell Bella the treat jar is waiting for her next time."},
 {k:'in',n:'Daniel',p:'Miso, tabby cat',c:'#c27803',t:"You found the dental infection two other clinics missed. Written estimate first, and texts during her surgery. Thank you."},
 {k:'out',t:"Miso's recovery check is booked for Friday. Call any time before then."},
 {k:'in',n:'Priya',p:'Clover, rabbit',c:'#e5484d',t:"Clover stopped eating on a Saturday morning and you saw him within two hours. He's eating everything again."},
 {k:'rate',t:'5.0 left on Google'}
];
$('#msgs').innerHTML=chat.map(m=>m.k==='rate'?`<div class="msg rate"><svg class="gmini"><use href="#gg"/></svg><div class="stars">${star5}</div>${m.t}</div>`:m.k==='in'?`<div class="msg in"><div class="who"><i style="background:${m.c}">${m.n[0]}</i>${m.n}<span>· ${m.p}</span></div>${m.t}</div>`:`<div class="msg out">${m.t}</div>`).join('');

const faqs=window.__faqs||[
 ['What are your opening hours?','Monday to Friday 8 AM–7 PM and Saturday 9 AM–4 PM. We\'re closed on Sundays. Out of hours, call Lone Star Pet ER on (555) 214-0911. It\'s open 24/7.'],
 ['How much does a visit cost?','A wellness exam starts at $65, and your first one is free for new dogs and cats. Before any treatment we give you a written estimate, and nothing happens until you approve it.'],
 ['Which animals do you treat?','Dogs, cats, rabbits, guinea pigs, ferrets, hamsters, birds and most reptiles. If your pet isn\'t on that list, give us a call.'],
 ['Do you accept pet insurance?','Yes. We work with all major pet insurers and will help you file claims. We accept cards, Apple Pay and Google Pay, and offer CareCredit and Scratchpay payment plans.'],
 ['What should I bring to the first visit?','Any past medical records, a list of current medications and food, and a fresh stool sample if you can. Dogs on a leash, cats in a carrier, please.'],
 ['Is there parking?','Yes. There\'s free parking right outside, with two spaces held for pets with mobility problems.'],
 ['Can I stay with my pet during the exam?','Almost always, yes. Most pets are calmer with you there. For surgery and some x-rays we\'ll take great care of them in the back and update you by text.'],
 ['Can I get a same-day appointment?','Yes. We hold same-day slots every day for pets who are sick or hurt. Book online or call us and we\'ll fit you in.'],
 ['My pet is nervous at the vet. Can you help?','That\'s what we do best. Every visit is fear-free: treats, quiet rooms, calming scents and no rushing. Feel free to bring a favorite blanket or toy too.'],
 ['How do I get my pet\'s medical records?','Just ask at the desk, call us, or send a postcard from our Contact page. We email full records within one business day, free of charge.']
];
$('#faqs').innerHTML=faqs.map((f,k)=>`<details${k?'':' open class="op"'}><summary>${f[0]}<i></i></summary><div class="ans"><p>${f[1]}</p></div></details>`).join('');

const tIc={
 steth:['M6 3v5a4 4 0 0 0 8 0V3M10 12v3a5 5 0 0 0 10 0v-2','<circle cx="20" cy="11" r="2"/>'],
 tooth:['M7 3C5 3 3 5 3 8c0 4 2 5 2 9 0 2 1 4 2 4s2-3 2-5 1-3 3-3 3 1 3 3 1 5 2 5 2-2 2-4c0-4 2-5 2-9 0-3-2-5-4-5-2 0-3 1-5 1S9 3 7 3z'],
 syr:['M18 2l4 4M17 7l3-3M19 9L9 19l-4 1 1-4L16 6zM12 9l3 3M3 21l3-3'],
 clock:['M12 6.5V12l3.5 2','<circle cx="12" cy="12" r="9.5"/>'],
 heart:['M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l8.8 8.8 8.8-8.8a5.5 5.5 0 0 0 0-7.8z'],
 shield:['M12 2l8 3v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V5zM12 8v6M9 11h6'],
 lab:['M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3M7 15h10'],
 sciss:['M20 4L8.1 15.9M14.5 14.5L20 20M8.1 8.1L12 12','<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/>']
};
const tSvc={'Wellness exams':'Wellness exam','Vaccinations':'Vaccinations','Dental care':'Dental care','Surgery':'Surgery','Senior care':'Senior care','Grooming':'Grooming','Microchipping':'Wellness exam','Same-day visits':'Sick or injured pet','First exam free':'Wellness exam'};
const tile=t=>t.img?`<div class="tile"><img src="${t.img}" alt="" loading="lazy"><span class="tlab">${t.l}</span></div>`:`<div class="tile tc t-${t.c}"${tSvc[t.b]?` data-svc="${tSvc[t.b]}"`:''}>${ic(tIc[t.i][0],tIc[t.i][1]||'')}<div><b>${t.b}</b><span>${t.l}</span></div>${tSvc[t.b]?'<span class="tgo"><svg><use href="#arrow"/></svg></span>':''}</div>`;
const row1=[{img:'img/hero.webp',l:'Fear-free care'},{c:'amb',i:'steth',b:'Wellness exams',l:'from $65'},{img:'img/exam-room.webp',l:'Calm exam rooms'},{c:'mint',i:'clock',b:'Same-day visits',l:'Urgent slots every day'},{img:'img/vet-maya.webp',l:'Dr. Claire Whitman'},{c:'cor',i:'tooth',b:'Dental care',l:'from $280'},{c:'sky',i:'lab',b:'In-house lab',l:'Results in under an hour'},{img:'img/vet-ethan.webp',l:'Dr. Ethan Brooks'},{c:'tl',i:'heart',b:'Senior care',l:'from $95'}];
const row2=[{c:'mint',i:'syr',b:'Vaccinations',l:'from $25'},{c:'amb',i:'shield',b:'Surgery',l:'from $350'},{img:'img/vet-olivia.webp',l:'Dr. Olivia Grant'},{c:'cor',i:'heart',b:'First exam free',l:'For new dogs and cats'},{c:'sky',i:'sciss',b:'Grooming',l:'from $45'},{c:'tl',i:'clock',b:'Open 6 days',l:'Mon to Sat'},{c:'amb',i:'syr',b:'Microchipping',l:'from $45'},{c:'mint',i:'shield',b:'Pet insurance',l:'All major plans accepted'},{c:'cor',i:'heart',b:'Payment plans',l:'CareCredit & Scratchpay'}];
$('#sr1').innerHTML=row1.map(tile).join('');$('#sr2').innerHTML=row2.map(tile).join('');

const animals=['Dogs','Cats','Rabbits','Birds','Guinea pigs','Ferrets','Reptiles'];
const mqHtml=animals.map(a=>`<span>${a}<svg><use href="#paw"/></svg></span>`).join('');
$$('.mq-t').forEach(t=>t.innerHTML=mqHtml);

$('#pets').innerHTML=['Dog','Cat','Rabbit','Bird','Other'].map(p=>`<label class="opt"><input type="radio" name="pet" value="${p}"><span><svg><use href="#paw"/></svg>${p}</span></label>`).join('');

/* ---------- hours ---------- */
const hours={0:null,1:[8,19],2:[8,19],3:[8,19],4:[8,19],5:[8,19],6:[9,16]};
const dn=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
const fmtH=h=>`${h>12?h-12:h} ${h>=12?'PM':'AM'}`;
const now=new Date(),today=now.getDay();
$('#hrs').innerHTML=[['Mon – Fri','8 AM – 7 PM',[1,2,3,4,5]],['Saturday','9 AM – 4 PM',[6]],['Sunday','Closed',[0]]].map(g=>`<li class="${g[2].includes(today)?'today':''}"><span>${g[0]}</span><span>${g[1]}</span></li>`).join('');
{
 const h=hours[today],m=now.getHours()+now.getMinutes()/60,st=$('#status');let txt;
 if(h&&m>=h[0]&&m<h[1]){st.classList.add('open');txt=`Open now · Closes ${fmtH(h[1])}`}
 else if(h&&m<h[0])txt=`Closed · Opens ${fmtH(h[0])} today`;
 else{let d=today,i=0;do{d=(d+1)%7;i++}while(!hours[d]);txt=`Closed · Opens ${i===1?'tomorrow':dn[d]} ${fmtH(hours[d][0])}`}
 st.lastElementChild.textContent=txt;const fs2=$('#fstat');if(fs2){fs2.lastElementChild.textContent=txt;fs2.classList.toggle('open',st.classList.contains('open'))}
}

/* ---------- scratch ticket ---------- */
if(has('#scratch')){
 const cv=$('#scratch'),tk=$('#ticket'),cx=cv.getContext('2d');let started=false,done=false,drawing=false,last=null,moves=0;
 const paint=()=>{if(started)return;const r=cv.getBoundingClientRect(),d=devicePixelRatio||1;if(!r.width)return;
  cv.width=Math.round(r.width*d);cv.height=Math.round(r.height*d);cx.setTransform(d,0,0,d,0,0);
  cx.globalCompositeOperation='source-over';cx.fillStyle='#0a3330';cx.fillRect(0,0,r.width,r.height);
  cx.fillStyle='rgba(245,165,36,.22)';
  for(let y=24;y<r.height;y+=58)for(let x=(y/58%2)*34+20;x<r.width;x+=68){cx.beginPath();cx.ellipse(x,y+5,7,6,0,0,7);cx.fill();[[-7,-4],[-2.5,-9],[2.5,-9],[7,-4]].forEach(([a,b])=>{cx.beginPath();cx.ellipse(x+a,y+b,2.4,3,0,0,7);cx.fill()})}
  cx.fillStyle='#f6f1e7';cx.textAlign='center';cx.font='800 26px Outfit, system-ui, sans-serif';cx.fillText('Scratch here',r.width/2,r.height/2);
  cx.font='700 15px "Nunito Sans", system-ui, sans-serif';cx.fillStyle='rgba(246,241,231,.75)';cx.fillText('Drag your mouse or finger across',r.width/2,r.height/2+28)};
 paint();if(document.fonts)document.fonts.ready.then(paint);addEventListener('resize',paint);
 const pos=e=>{const r=cv.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
 const line=(a,b)=>{cx.globalCompositeOperation='destination-out';cx.lineWidth=48;cx.lineCap='round';cx.lineJoin='round';cx.beginPath();cx.moveTo(a[0],a[1]);cx.lineTo(b[0],b[1]);cx.stroke()};
 const cleared=()=>{const d=cx.getImageData(0,0,cv.width,cv.height).data;let n=0,t=0;for(let i=3;i<d.length;i+=64){t++;if(d[i]===0)n++}return n/t};
 const reveal=()=>{if(done)return;done=true;tk.classList.add('done');$('#reveal').hidden=true;$('#claim').hidden=false;
  const c=$('#tconf');c.innerHTML=Array.from({length:22},(_,k)=>`<i style="background:${['#0f766e','#f5a524','#e5484d','#0a3330'][k%4]}"></i>`).join('');
  if(anim){gsap.fromTo('.prize b',{scale:.6},{scale:1,duration:1,ease:'elastic.out(1,.5)'});
   $$('i',c).forEach((p,k)=>{const a=k/22*Math.PI*2;gsap.fromTo(p,{x:0,y:0,opacity:1,rotation:0},{x:Math.cos(a)*(140+k%3*50),y:Math.sin(a)*(110+k%3*40),rotation:k*60,opacity:0,duration:1.3,ease:'expo.out'})});
   gsap.from('#claim',{y:20,opacity:0,duration:.8,ease:'expo.out'})}
  const n=$('#notes');if(n&&!n.value.includes('WELCOME-PAW'))n.value=('Offer code: WELCOME-PAW. '+n.value).trim()};
 cv.addEventListener('pointerdown',e=>{if(done)return;started=true;drawing=true;cv.setPointerCapture(e.pointerId);last=pos(e);line(last,[last[0]+.1,last[1]])});
 cv.addEventListener('pointermove',e=>{if(!drawing)return;const p=pos(e);line(last,p);last=p;if(++moves%10===0&&cleared()>.45)reveal()});
 const up=()=>{if(!drawing)return;drawing=false;if(cleared()>.45)reveal()};
 cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
 $('#reveal').addEventListener('click',reveal);
}

/* ---------- Biscuit the FAQ dog ---------- */
if(has('#dog')){
 const dog=$('#dog'),bub=$('#bubble'),pup=$('#dog .pupils'),eyes=$('#dog .eyes');
 const lines=window.__faqLines||["We're open 6 days a week!","Your first exam is on us!","Bunnies are my friends too.","We'll help with the claim forms.","Bring treats. For me. Kidding!","Parking's right by the door.","Of course you can stay with them!","Same-day slots, every day!","Nervous? I was too, once!","Records? Easy peasy."];
 const say=t=>{bub.textContent=t;bub.classList.remove('pop');void bub.offsetWidth;bub.classList.add('pop')};
 let exT;
 const excite=()=>{dog.classList.add('excited');clearTimeout(exT);exT=setTimeout(()=>dog.classList.remove('excited'),1800)};
 $$('#faqs details').forEach((d,i)=>{
  $('summary',d).addEventListener('click',()=>setTimeout(()=>{if(d.classList.contains('op')){say(lines[i]||'Good question!');excite();dog.classList.remove('wave');void dog.getBoundingClientRect();dog.classList.add('wave');dog.classList.toggle('tilt2',i%2===1);dog.classList.toggle('tilt',i%2===0)}},30));
  d.addEventListener('mouseenter',()=>{dog.classList.add(i%2?'tilt2':'tilt')});
  d.addEventListener('mouseleave',()=>{dog.classList.remove('tilt','tilt2')});
 });
 dog.addEventListener('click',()=>{say('Woof! Woof!');excite();dog.classList.remove('jump');void dog.getBoundingClientRect();dog.classList.add('jump')});
 if(matchMedia('(pointer:fine)').matches&&!reduce){
  addEventListener('mousemove',e=>{const r=eyes.getBoundingClientRect();if(r.bottom<-200||r.top>innerHeight+200)return;
   const dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2),d=Math.hypot(dx,dy)||1,k=Math.min(4.5,d/40);
   pup.style.transform=`translate(${(dx/d*k).toFixed(2)}px,${(dy/d*k).toFixed(2)}px)`},{passive:true});
 }
}

/* ---------- hero: size the card fan from the space under the buttons ---------- */
const fitFan=()=>{if(!has('#fan .card'))return;const hero=$('.hero'),cta=$('.htop .cta'),fan=$('#fan');if(!hero||!cta||!fan)return;
 hero.style.removeProperty('--cw');hero.style.removeProperty('height');fan.style.top='';
 const hh=hero.clientHeight,cb=cta.offsetTop+cta.offsetHeight+$('.htop').offsetTop,gap=34,lift=26;
 const maxCw=parseFloat(getComputedStyle(fan.querySelector('.card')).width);
 const avail=hh-cb-gap-lift;
 let cw=Math.min(maxCw,avail/(1.3*1.1*.7));cw=Math.max(130,cw);
 hero.style.setProperty('--cw',cw.toFixed(1)+'px');
 const ch=cw*1.3;fan.style.top=(cb+gap+lift+ch*1.1*1.06/2)+'px';
 /* short phones: grow the hero so the cards are never cut off */
 const need=cb+gap+lift+ch*1.1*1.06+28;if(innerWidth<=920&&need>hh)hero.style.height=need+'px'};
fitFan();addEventListener('resize',fitFan);if(document.fonts)document.fonts.ready.then(fitFan);

/* ---------- custom service dropdown + other pet ---------- */
{
 const sel=$('#service'),dd=$('#dd'),btn=$('#ddbtn'),list=$('#ddlist'),val=$('#ddval');
 const price=n=>{const x=services.find(v=>v.n===n);return x?`from $${x.p}`:''};
 const opts=[...sel.options].filter(o=>o.value);
 list.innerHTML=opts.map((o,i)=>`<li role="option" id="ddo${i}" data-v="${o.value}" aria-selected="false"><span class="dot"><svg><use href="#paw"/></svg></span>${o.value}<span class="pr2">${price(o.value)}</span></li>`).join('');
 const items=$$('li',list);let act=-1;
 window.syncSvc=()=>{const v=sel.value;val.textContent=v||'Choose a service';btn.classList.toggle('ph',!v);items.forEach(li=>li.setAttribute('aria-selected',li.dataset.v===v))};
 const setAct=i=>{act=Math.max(0,Math.min(items.length-1,i));items.forEach((li,k)=>li.classList.toggle('act',k===act));list.setAttribute('aria-activedescendant',items[act].id);items[act].scrollIntoView({block:'nearest'})};
 const open=()=>{dd.classList.add('open');btn.setAttribute('aria-expanded','true');const k=items.findIndex(li=>li.dataset.v===sel.value);setAct(k<0?0:k);list.focus({preventScroll:true})};
 const close=(f=true)=>{dd.classList.remove('open');btn.setAttribute('aria-expanded','false');if(f)btn.focus({preventScroll:true})};
 const choose=i=>{sel.value=items[i].dataset.v;sel.dispatchEvent(new Event('change',{bubbles:true}));syncSvc();close()};
 btn.addEventListener('click',()=>dd.classList.contains('open')?close():open());
 btn.addEventListener('keydown',e=>{if(['ArrowDown','ArrowUp','Enter',' '].includes(e.key)){e.preventDefault();open()}});
 list.addEventListener('click',e=>{const li=e.target.closest('li');if(li)choose(items.indexOf(li))});
 list.addEventListener('mousemove',e=>{const li=e.target.closest('li');if(li&&items.indexOf(li)!==act)setAct(items.indexOf(li))});
 list.addEventListener('keydown',e=>{
  if(e.key==='ArrowDown'){e.preventDefault();setAct(act+1)}else if(e.key==='ArrowUp'){e.preventDefault();setAct(act-1)}
  else if(e.key==='Home'){e.preventDefault();setAct(0)}else if(e.key==='End'){e.preventDefault();setAct(items.length-1)}
  else if(e.key==='Enter'||e.key===' '){e.preventDefault();choose(act)}else if(e.key==='Escape'||e.key==='Tab'){e.stopPropagation();close(e.key==='Escape')}
  else if(e.key.length===1){const k=items.findIndex((li,i)=>i>act&&li.dataset.v.toLowerCase().startsWith(e.key.toLowerCase()));const k2=k<0?items.findIndex(li=>li.dataset.v.toLowerCase().startsWith(e.key.toLowerCase())):k;if(k2>=0)setAct(k2)}});
 document.addEventListener('click',e=>{if(dd.classList.contains('open')&&!dd.contains(e.target))close(false)});
 syncSvc();
 const ow=$('#otherw'),op=$('#otherpet');
 $('#pets').addEventListener('change',e=>{const o=e.target.value==='Other';if(o!==!ow.hidden){ow.hidden=!o;if(o)setTimeout(()=>op.focus({preventScroll:true}),50)}});
 op.addEventListener('input',()=>{sum();$('#e1').textContent=''});
}

/* ---------- Google review carousel ---------- */
if(has('#gtrack')){
 const G=[
  {n:'Sarah Mitchell',t:'2 weeks ago',c:'#0f766e',p:'Bella, beagle',r:"Bella panics at every vet. Dr. Whitman sat on the floor with her until she calmed down. First time she's left a clinic wagging. We're not going anywhere else."},
  {n:'Daniel Reyes',t:'1 month ago',c:'#c27803',p:'Miso, tabby cat',r:"They found a dental infection two other clinics missed. Written estimate before anything, and text updates during surgery. Miso is eating like a champ again."},
  {n:'Priya Kapoor',t:'3 weeks ago',c:'#e5484d',p:'Clover, rabbit',r:"Our rabbit stopped eating on a Saturday morning. They saw him within two hours and actually know exotic pets. Can't recommend them enough."},
  {n:'Marcus Lee',t:'5 days ago',c:'#3b6fb6',p:'Scout, border collie',r:"Same-day appointment for a cut paw. In and out in 40 minutes, clear price up front, and Scout got more treats than I'd like to admit."},
  {n:'Emily Carter',t:'2 months ago',c:'#7c5d12',p:'Oliver, senior cat',r:"Dr. Grant made Oliver's senior care plan so easy to follow. They call to check in after every visit. It feels like family here."},
  {n:'Jasmine Ortiz',t:'1 week ago',c:'#0a3330',p:'Pepper, puppy',r:"Brought our new puppy for her first shots. The fear-free approach is real: quiet room, lots of patience, zero crying (from her or me)."},
  {n:'Tom Nguyen',t:'3 months ago',c:'#b8326b',p:'Kiwi, parrot',r:"Hard to find a vet who treats birds. They were knowledgeable, gentle with Kiwi, and explained everything in plain English."}
 ];
 const track=$('#gtrack'),dots=$('#gdots'),car=$('#gcar');
 const card=g=>`<article class="gcard"><div class="gc-top"><span class="gc-av" style="background:${g.c}">${g.n[0]}</span><div><b>${g.n}</b><small>${g.t}</small></div><svg class="g"><use href="#gg"/></svg></div><div class="stars">${star5}</div><p>${g.r}</p><span class="gc-pet">${g.p}</span></article>`;
 track.innerHTML=G.map(card).join('')+G.slice(0,3).map(card).join('');
 dots.innerHTML=G.map((_,i)=>`<button type="button" aria-label="Show review ${i+1}"></button>`).join('');
 let idx=0,timer=null,hover=false;
 const step=()=>{const c=track.children[0];return c?c.offsetWidth+20:0};
 const paint=()=>{track.style.transform=`translateX(${-idx*step()}px)`;$$('button',dots).forEach((d,i)=>d.setAttribute('aria-current',i===idx%G.length))};
 const go=i=>{idx=i;track.classList.remove('nt');paint()};
 track.addEventListener('transitionend',e=>{if(e.target!==track)return;if(idx>=G.length){idx=idx%G.length;track.classList.add('nt');paint();void track.offsetWidth;track.classList.remove('nt')}else if(idx<0){idx=G.length+idx;track.classList.add('nt');paint();void track.offsetWidth;track.classList.remove('nt')}});
 const next=()=>go(idx+1),prev=()=>{if(idx===0){idx=G.length;track.classList.add('nt');paint();void track.offsetWidth}go(idx-1)};
 $('#gnext').addEventListener('click',()=>{next();restart()});$('#gprev').addEventListener('click',()=>{prev();restart()});
 dots.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;go([...dots.children].indexOf(b));restart()});
 const restart=()=>{clearInterval(timer);if(!reduce)timer=setInterval(()=>{if(!hover&&!document.hidden)next()},3600)};
 car.addEventListener('mouseenter',()=>hover=true);car.addEventListener('mouseleave',()=>hover=false);
 addEventListener('resize',()=>{track.classList.add('nt');paint();void track.offsetWidth;track.classList.remove('nt')});
 paint();restart();
}

/* ---------- active nav link ---------- */
{const pg=document.body.dataset.page||'home';$$('.links a[data-nav]').forEach(a=>a.classList.toggle('on',a.dataset.nav===pg))}

/* ---------- header / progress / mobile bar ---------- */
const hd=$('#hd'),prog=$('#prog'),mbar=$('#mbar'),hero=document.querySelector('.hero')||document.querySelector('.phero')||$('.hero');
let lastY=0,menuOpen=false;
const onScroll=()=>{
 const y=scrollY,H=document.documentElement.scrollHeight-innerHeight;
 hd.classList.toggle('solid',innerWidth<=920||y>hero.offsetHeight-90);
 if(!menuOpen&&y>lastY+2&&y>innerHeight*.5)hd.classList.add('hide');
 else if(y<lastY-2||y<innerHeight*.5)hd.classList.remove('hide');
 lastY=y;
 prog.style.transform=`scaleX(${H>0?y/H:0})`;
 mbar.classList.toggle('show',y>hero.offsetHeight*.7);
};
addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',onScroll);onScroll();

const burger=$('#burger'),links=$('#links');
const setMenu=o=>{menuOpen=o;links.classList.toggle('open',o);hd.classList.toggle('menu',o);hd.classList.remove('hide');burger.setAttribute('aria-expanded',o);burger.setAttribute('aria-label',o?'Close menu':'Open menu');if(lenis)o?lenis.stop():lenis.start()};
burger.addEventListener('click',()=>setMenu(!menuOpen));
links.addEventListener('click',e=>{if(e.target.closest('a'))setMenu(false)});

const bm=$('#bmodal');let bookOpener=null;
const openBook=svc=>{bookOpener=document.activeElement;if(svc)pickService(svc);showStep(1);bm.classList.add('open');if(menuOpen)setMenu(false);if(lenis)lenis.stop();document.documentElement.style.overflow='hidden';setTimeout(()=>{const f=$('#pets input',bm);f&&f.focus({preventScroll:true})},450)};
const closeBook=(keepFocus)=>{bm.classList.remove('open');document.documentElement.style.overflow='';if(lenis)lenis.start();if(!keepFocus&&bookOpener&&bookOpener.focus)bookOpener.focus({preventScroll:true})};
bm.addEventListener('click',e=>{if(e.target.closest('[data-bclose]'))closeBook()});
$$('.petbtn').forEach(b=>b.addEventListener('click',()=>{openBook();const r=$(`#pets input[value="${b.dataset.pet}"]`);if(r){r.checked=true;r.dispatchEvent(new Event('change',{bubbles:true}))}}));
$('#totop').addEventListener('click',()=>{dispatchEvent(new Event('vfclose'));if(lenis)lenis.scrollTo(0,{duration:1.6});else scrollTo({top:0,behavior:reduce?'auto':'smooth'})});
const giant=$('#giant');
const fitGiant=()=>{giant.style.fontSize='100px';giant.style.width='max-content';const w=giant.offsetWidth;giant.style.width='';const t=giant.parentElement.clientWidth;if(w&&t)giant.style.fontSize=(100*t/w*.995).toFixed(2)+'px'};
fitGiant();addEventListener('resize',fitGiant);if(document.fonts)document.fonts.ready.then(fitGiant);
document.addEventListener('click',e=>{
 const s=e.target.closest('[data-svc]');
 if(s){e.preventDefault();openBook(s.dataset.svc);return}
 const bk=e.target.closest('a[href="#book"]');
 if(bk){e.preventDefault();openBook();return}
 const a=e.target.closest('a[href^="#"]');
 if(!a)return;const id=a.getAttribute('href');const t=id.length>1&&document.querySelector(id);
 if(t){e.preventDefault();scrollToEl(t)}
});

/* ---------- booking ---------- */
const KEY='wc-bookings';
const load=()=>{try{return JSON.parse(localStorage.getItem(KEY))||[]}catch(e){return []}};
const save=b=>{try{const a=load();a.push(b);localStorage.setItem(KEY,JSON.stringify(a))}catch(e){}};
const pad=n=>String(n).padStart(2,'0');
const ymd=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const mins=s=>{const[t,ap]=s.split(' ');let[h,m]=t.split(':').map(Number);if(ap==='PM'&&h!==12)h+=12;return h*60+m};
const SL={wk:['8:30 AM','9:30 AM','10:00 AM','11:30 AM','1:00 PM','2:30 PM','3:30 PM','5:00 PM','6:00 PM'],sat:['9:00 AM','10:30 AM','11:30 AM','1:00 PM','2:30 PM']};
const hash=s=>{let h=0;for(const c of s)h=(h*31+c.charCodeAt(0))|0;return Math.abs(h)};
const days=[];{const d=new Date();d.setHours(12,0,0,0);while(days.length<8){if(d.getDay()!==0)days.push(new Date(d));d.setDate(d.getDate()+1)}}
const state={pet:'',service:'',date:'',time:''};
const todayKey=()=>ymd(new Date());
$('#dates').innerHTML=days.map(d=>`<label class="opt"><input type="radio" name="date" value="${ymd(d)}"><span><small>${ymd(d)===todayKey()?'Today':d.toLocaleDateString('en-US',{weekday:'short'})}</small><b>${d.getDate()}</b><small>${d.toLocaleDateString('en-US',{month:'short'})}</small></span></label>`).join('');
const slotsFor=key=>{
 const d=days.find(x=>ymd(x)===key),list=d.getDay()===6?SL.sat:SL.wk,booked=load().filter(b=>b.date===key).map(b=>b.time);
 const isToday=key===todayKey(),nm=new Date().getHours()*60+new Date().getMinutes()+60;
 return list.map(t=>({t,off:booked.includes(t)||hash(key+t)%4===0||(isToday&&mins(t)<nm)}));
};
const renderTimes=()=>{
 const box=$('#times');
 if(!state.date){box.innerHTML='<span class="sum">Choose a day to see open times.</span>';return}
 const sl=slotsFor(state.date);
 if(!sl.some(s=>!s.off)){box.innerHTML='<span class="sum">This day is fully booked. Please try another day.</span>';return}
 box.innerHTML=sl.map(s=>`<label class="opt"><input type="radio" name="time" value="${s.t}"${s.off?' disabled':''}${s.t===state.time&&!s.off?' checked':''}><span>${s.t}</span></label>`).join('');
 if(anim)gsap.from('#times .opt',{y:16,opacity:0,stagger:.03,duration:.5,ease:'expo.out'});
};
const firstOpen=()=>{const t=new Date(),tm=new Date();tm.setDate(t.getDate()+1);for(const d of days){const s=slotsFor(ymd(d)).find(x=>!x.off);if(s){const k=ymd(d)===ymd(t)?'Today':ymd(d)===ymd(tm)?'Tomorrow':d.toLocaleDateString('en-US',{weekday:'long'});return `${k}, ${s.t}`}}return 'This week'};
const prettyDate=key=>days.find(x=>ymd(x)===key).toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric'});
const petLabel=()=>{const o=$('#otherpet');return state.pet==='Other'&&o&&o.value.trim()?o.value.trim():state.pet};
const sum=()=>{$('#sum1').textContent=[petLabel(),state.service,state.date&&prettyDate(state.date),state.time].filter(Boolean).join(' · ')};
const refresh=()=>{renderTimes();sum();const fo=firstOpen();$('#nextSlot').textContent=fo;$('#nextSlot2').textContent=fo;if(window.renderBoard)renderBoard();const n4=$('#nextSlot4');if(n4)n4.textContent=fo;const n3=$('#nextSlot3');if(n3)n3.textContent=fo};
refresh();
/* ---------- branded dropdowns for plain selects (sel[data-dd]) ---------- */
window.brandSelect=(sel,priceOf)=>{
 const wrap=document.createElement('div');wrap.className='dd';
 const btn=document.createElement('button');btn.type='button';btn.className='dd-btn';btn.setAttribute('aria-haspopup','listbox');btn.setAttribute('aria-expanded','false');
 btn.innerHTML='<span class="ddv"></span><svg viewBox="0 0 24 24" class="ic"><path d="M6 9l6 6 6-6"/></svg>';
 const list=document.createElement('ul');list.className='dd-list';list.setAttribute('role','listbox');list.tabIndex=-1;
 sel.parentNode.insertBefore(wrap,sel);wrap.append(btn,list,sel);sel.classList.add('sr-sel');sel.tabIndex=-1;sel.setAttribute('aria-hidden','true');
 const lab=document.querySelector(`label[for="${sel.id}"]`);if(lab){btn.id=sel.id+'-btn';lab.htmlFor=btn.id}
 let items=[],act=-1;
 const sync=()=>{const opts=[...sel.options].filter(o=>o.value);
  list.innerHTML=opts.map((o,i)=>`<li role="option" id="${sel.id}-o${i}" data-v="${esc(o.value)}" aria-selected="${o.value===sel.value}"${o.disabled?' aria-disabled="true"':''}><span class="dot"><svg><use href="#paw"/></svg></span>${esc(o.textContent)}${priceOf&&priceOf(o.value)?`<span class="pr2">${priceOf(o.value)}</span>`:''}</li>`).join('');
  items=[...list.children];const cur=sel.options[sel.selectedIndex];
  btn.querySelector('.ddv').textContent=sel.value?cur.textContent:(sel.options[0]&&!sel.options[0].value?sel.options[0].textContent:sel.dataset.dd||'Choose');
  btn.classList.toggle('ph',!sel.value);btn.disabled=sel.disabled};
 const setAct=i=>{if(!items.length)return;act=Math.max(0,Math.min(items.length-1,i));items.forEach((li,k)=>li.classList.toggle('act',k===act));items[act].scrollIntoView({block:'nearest'})};
 const open=()=>{if(sel.disabled)return;document.querySelectorAll('.dd.open').forEach(d=>d!==wrap&&d.classList.remove('open'));wrap.classList.add('open');btn.setAttribute('aria-expanded','true');const k=items.findIndex(li=>li.dataset.v===sel.value);setAct(k<0?0:k);list.focus({preventScroll:true})};
 const close=(f=true)=>{wrap.classList.remove('open');btn.setAttribute('aria-expanded','false');if(f)btn.focus({preventScroll:true})};
 const choose=i=>{const li=items[i];if(!li||li.getAttribute('aria-disabled')==='true')return;sel.value=li.dataset.v;sel.dispatchEvent(new Event('change',{bubbles:true}));sync();close()};
 btn.addEventListener('click',()=>wrap.classList.contains('open')?close():open());
 btn.addEventListener('keydown',e=>{if(['ArrowDown','ArrowUp','Enter',' '].includes(e.key)){e.preventDefault();open()}});
 list.addEventListener('click',e=>{const li=e.target.closest('li');if(li)choose(items.indexOf(li))});
 list.addEventListener('mousemove',e=>{const li=e.target.closest('li');if(li)setAct(items.indexOf(li))});
 list.addEventListener('keydown',e=>{if(e.key==='ArrowDown'){e.preventDefault();setAct(act+1)}else if(e.key==='ArrowUp'){e.preventDefault();setAct(act-1)}else if(e.key==='Enter'||e.key===' '){e.preventDefault();choose(act)}else if(e.key==='Escape'||e.key==='Tab'){e.stopPropagation();close(e.key==='Escape')}});
 document.addEventListener('click',e=>{if(wrap.classList.contains('open')&&!wrap.contains(e.target))close(false)});
 sel.addEventListener('change',sync);
 new MutationObserver(sync).observe(sel,{childList:true,attributes:true,attributeFilter:['disabled']});
 sync();return{sync};
};

/* ---------- simple booking form ---------- */
if(has('#qform')){
 const qf=$('#qform'),qday=$('#qday'),qtime=$('#qtime'),qsvc=$('#qsvc');
 qsvc.insertAdjacentHTML('beforeend',services.map(v=>`<option>${v.n}</option>`).join('')+'<option>Sick or injured pet</option><option>Not sure, help me choose</option>');
 const fillDays=()=>{const keep=qday.value;qday.innerHTML='<option value="">Choose a day</option>'+days.map(d=>{const k=ymd(d),n=slotsFor(k).filter(x=>!x.off).length;return `<option value="${k}"${n?'':' disabled'}>${k===todayKey()?'Today':d.toLocaleDateString('en-US',{weekday:'short'})}, ${d.toLocaleDateString('en-US',{month:'short',day:'numeric'})}${n?'':' (full)'}</option>`}).join('');if(keep)qday.value=keep;fillTimes()};
 const fillTimes=()=>{const k=qday.value;if(!k){qtime.innerHTML='<option value="">Pick a day first</option>';qtime.disabled=true;return}
  const open=slotsFor(k).filter(x=>!x.off);qtime.disabled=false;qtime.innerHTML='<option value="">Choose a time</option>'+open.map(x=>`<option>${x.t}</option>`).join('')};
 qday.addEventListener('change',fillTimes);
 const priceOf=v=>{const x=services.find(z=>z.n===v);return x?`from $${x.p}`:''};
 const dsvc=brandSelect(qsvc,priceOf),dday=brandSelect(qday),dtime=brandSelect(qtime);
 const qpet=$('#qpet'),qpets=$('#qpets');
 qpets.innerHTML=['Dog','Cat','Rabbit','Bird','Other'].map(p=>`<button type="button" role="radio" aria-checked="false" data-p="${p}"><svg><use href="#paw"/></svg>${p}</button>`).join('');
 const syncPets=()=>$$('button',qpets).forEach(b=>b.setAttribute('aria-checked',b.dataset.p===qpet.value));
 qpets.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;qpet.value=b.dataset.p;syncPets();qpets.removeAttribute('aria-invalid')});
 const qp=$('#qphone');qp.addEventListener('input',()=>{let d=qp.value.replace(/\D/g,'');if(d.length===11&&d[0]==='1')d=d.slice(1);d=d.slice(0,10);qp.value=d.length>6?`(${d.slice(0,3)}) ${d.slice(3,6)}-${d.slice(6)}`:d.length>3?`(${d.slice(0,3)}) ${d.slice(3)}`:d});
 window.renderBoard=fillDays;
 fillDays();
 qf.addEventListener('submit',e=>{
  e.preventDefault();
  const v={pet:$('#qpet').value,service:qsvc.value,date:qday.value,time:qtime.value,owner:$('#qname').value.trim(),phone:qp.value,notes:$('#qnote').value.trim()};
  const miss=[!v.pet&&'pet',!v.service&&'service',!v.date&&'day',!v.time&&'time',v.owner.length<2&&'your name',qp.value.replace(/\D/g,'').length!==10&&'a 10-digit phone number'].filter(Boolean);
  $$('[aria-invalid]',qf).forEach(el=>el.removeAttribute('aria-invalid'));
  if(miss.length){$('#qerr').textContent='Please add '+miss.join(', ').replace(/, ([^,]*)$/,' and $1')+'.';
   [['qpets',!v.pet],['qsvc-btn',!v.service],['qday-btn',!v.date],['qtime-btn',!v.time],['qname',v.owner.length<2],['qphone',qp.value.replace(/\D/g,'').length!==10]].forEach(([id,bad])=>{const el=$('#'+id);if(el&&bad)el.setAttribute('aria-invalid','true')});
   qf.classList.remove('shake');void qf.offsetWidth;qf.classList.add('shake');return}
  $('#qerr').textContent='';
  const btn=$('#qsubmit');btn.classList.add('loading');
  setTimeout(()=>{
   btn.classList.remove('loading');
   const ref='PP-'+(1000+hash(Date.now()+'')%9000);
   save({...v,ref,at:Date.now()});
   $('#mt').textContent=`You're booked, ${v.owner.split(' ')[0]}!`;
   $('#msub').textContent=`We can't wait to meet your ${v.pet.toLowerCase()}. Please arrive 10 minutes early.`;
   const rows=[['Pet',v.pet],['Service',v.service],['When',`${prettyDate(v.date)} at ${v.time}`],['Where','2418 Hollow Oak Ln, Austin'],['Booking ref',ref]];
   $('#mdl').innerHTML=rows.map(r=>`<dt>${esc(r[0])}</dt><dd>${esc(r[1])}</dd>`).join('');
   lastText=rows.map(r=>r[0]+': '+r[1]).join('\n');
   openModal();
   qf.reset();syncPets();dsvc.sync();refresh();
  },1000);
 });
}

const form=$('#bform');
form.addEventListener('change',e=>{
 const t=e.target;
 if(t.name==='pet')state.pet=t.value;
 if(t.id==='service')state.service=t.value;
 if(t.name==='date'){state.date=t.value;state.time='';renderTimes()}
 if(t.name==='time')state.time=t.value;
 $('#e1').textContent='';sum();
});
function pickService(n){const sel=$('#service');sel.value=n;state.service=n;sum();if(window.syncSvc)syncSvc();$('#ddbtn').animate([{boxShadow:'0 0 0 0 rgba(245,165,36,.9)'},{boxShadow:'0 0 0 12px rgba(245,165,36,0)'}],{duration:1000,delay:900})}
function showStep(n,back){
 const s1=$('#s1'),s2=$('#s2'),to=n===1?s1:s2;
 if(to.classList.contains('on'))return;
 s1.classList.toggle('on',n===1);s2.classList.toggle('on',n===2);
 $('#prog2').classList.toggle('s2',n===2);$('#pd2').classList.toggle('on',n===2);
 if(anim)gsap.fromTo(to.children,{x:back?-40:40,opacity:0},{x:0,opacity:1,duration:.6,stagger:.05,ease:'expo.out'});
}
const shake=el=>{el.classList.remove('shake');void el.offsetWidth;el.classList.add('shake')};
$('#next').addEventListener('click',()=>{
 const miss=[!state.pet&&'pet',state.pet==='Other'&&!$('#otherpet').value.trim()&&'pet type',!state.service&&'service',!state.date&&'day',!state.time&&'time'].filter(Boolean);
 if(miss.length){$('#e1').textContent='Please choose a '+miss.join(', ').replace(/, ([^,]*)$/,' and $1')+'.';shake(form);return}
 showStep(2);$('#owner').focus({preventScroll:true});
});
$('#back').addEventListener('click',()=>showStep(1,true));
const phone=$('#ownphone');
phone.addEventListener('input',()=>{let d=phone.value.replace(/\D/g,'');if(d.length===11&&d[0]==='1')d=d.slice(1);d=d.slice(0,10);phone.value=d.length>6?`(${d.slice(0,3)}) ${d.slice(3,6)}-${d.slice(6)}`:d.length>3?`(${d.slice(0,3)}) ${d.slice(3)}`:d});
const rules={
 owner:v=>v.trim().length>=2||'Please enter your name.',
 ownphone:v=>v.replace(/\D/g,'').length===10||'Please enter a 10-digit US phone number.',
 email:v=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim())||'Please enter a valid email address.',
 petname:v=>v.trim().length>=1||'What\'s your pet\'s name?'
};
const check=id=>{const el=$('#'+id),r=rules[id](el.value),ok=r===true;el.setAttribute('aria-invalid',!ok);el.setAttribute('aria-describedby','e-'+id);$('#e-'+id).textContent=ok?'':r;return ok};
Object.keys(rules).forEach(id=>{const el=$('#'+id);el.addEventListener('blur',()=>{if(el.value)check(id)});el.addEventListener('input',()=>{if(el.getAttribute('aria-invalid')==='true')check(id)})});

const modal=$('#modal');let lastFocus=null,lastText='';
$('#conf').innerHTML=Array.from({length:24},(_,k)=>{const a=k/24*Math.PI*2,r=110+(k%3)*45;return `<i style="background:${['#0f766e','#f5a524','#e5484d','#3cc4b4'][k%4]};--x:${(Math.cos(a)*r).toFixed(0)}px;--y:${(Math.sin(a)*r).toFixed(0)}px;--r:${k*47}deg"></i>`}).join('');
$('#pawrain').innerHTML=Array.from({length:16},(_,k)=>`<i style="--l:${(k*6.3+3)%100}%;--s:${14+(k*7)%16}px;--c:${['#f5a524','#f6f1e7','#9fe3dc'][k%3]};--d:${2+(k%5)*.4}s;--dl:${(k*.23)%2.2}s;--r:${k%2?180:-160}deg"><svg><use href="#paw"/></svg></i>`).join('');
const openModal=()=>{lastFocus=document.activeElement;modal.classList.add('open');if(lenis)lenis.stop();setTimeout(()=>$('.x',modal).focus(),60)};
const closeModal=()=>{modal.classList.remove('open');if(lenis)lenis.start();lastFocus&&lastFocus.focus&&lastFocus.focus({preventScroll:true})};
modal.addEventListener('click',e=>{if(e.target.closest('[data-close]'))closeModal()});
addEventListener('keydown',e=>{
 if(e.key==='Escape'){if(modal.classList.contains('open'))closeModal();else if(bm.classList.contains('open'))closeBook();else if(menuOpen)setMenu(false)}
 if(e.key==='Tab'&&bm.classList.contains('open')&&!modal.classList.contains('open')){const f=$$('button,input:not([disabled]),select,textarea,a[href]',bm).filter(x=>x.offsetParent),a=f[0],z=f[f.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}
 if(e.key==='Tab'&&modal.classList.contains('open')){const f=$$('button',modal),a=f[0],z=f[f.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}
});
/* ---------- call links: dial on phones, show the number on desktops ---------- */
{
 const cs=$('#csheet'),names={'+15552149111':'Calling Purr & Paw','+15552140911':'Calling Lone Star Pet ER (24/7)','+18884264435':'Calling ASPCA Poison Control'};
 const closeC=()=>{cs.classList.remove('open');if(lenis&&!$('#bmodal').classList.contains('open'))lenis.start()};
 document.addEventListener('click',e=>{const a=e.target.closest('a[href^="tel:"]');if(!a||cs.contains(a))return;
  if(matchMedia('(pointer:coarse)').matches)return;
  const num=a.getAttribute('href').slice(4),pretty=num==='+18884264435'?'(888) 426-4435':num==='+15552140911'?'(555) 214-0911':'(555) 214-9111';
  $('#cst').textContent=names[num]||'Calling';$('#cnum').textContent=pretty;$('#cnum').href=$('#cgo').href='tel:'+num;
  cs.classList.add('open');if(lenis)lenis.stop();setTimeout(()=>$('.x',cs).focus(),60)});
 cs.addEventListener('click',e=>{if(e.target.closest('[data-cclose]'))closeC()});
 addEventListener('keydown',e=>{if(e.key==='Escape'&&cs.classList.contains('open'))closeC()});
 $('#ccopy').addEventListener('click',async()=>{try{await navigator.clipboard.writeText($('#cnum').textContent);toast('Number copied')}catch(err){toast('Copy not available here')}});
}

const toast=msg=>{const t=$('#toast');t.textContent=msg;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2200)};
$('#copy').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(lastText);toast('Details copied')}catch(e){toast('Copy not available here')}});
form.addEventListener('submit',e=>{
 e.preventDefault();
 const ok=Object.keys(rules).map(check).every(Boolean);
 if(!ok){shake(form);const bad=$('[aria-invalid=true]',form);bad&&bad.focus();return}
 const btn=$('#submit');btn.classList.add('loading');
 setTimeout(()=>{
  btn.classList.remove('loading');
  const ref='PP-'+(1000+hash(Date.now()+'')%9000);
  const b={...state,pet:petLabel(),owner:$('#owner').value.trim(),phone:phone.value,email:$('#email').value.trim(),petname:$('#petname').value.trim(),ref,at:Date.now()};
  save(b);
  $('#mt').textContent=`You're booked, ${b.owner.split(' ')[0]}!`;
  $('#msub').textContent=`We can't wait to meet ${b.petname}. Please arrive 10 minutes early.`;
  const rows=[['Pet',`${b.petname} (${b.pet})`],['Service',b.service],['When',`${prettyDate(b.date)} at ${b.time}`],['Where','2418 Hollow Oak Ln, Austin'],['Booking ref',ref]];
  $('#mdl').innerHTML=rows.map(r=>`<dt>${esc(r[0])}</dt><dd>${esc(r[1])}</dd>`).join('');
  lastText=rows.map(r=>r[0]+': '+r[1]).join('\n');
  const op=bookOpener;closeBook(true);openModal();lastFocus=op;if(lenis)lenis.stop();
  form.reset();Object.assign(state,{pet:'',service:'',date:'',time:''});$('#otherw').hidden=true;if(window.syncSvc)syncSvc();
  $$('[aria-invalid]',form).forEach(x=>x.removeAttribute('aria-invalid'));
  showStep(1,true);refresh();
 },1200);
});

/* ---------- FAQ accordion ---------- */
/* one question open at a time: opening one closes the others in the same list */
const closeD=d=>{const a=$('.ans',d);d.classList.remove('op');if(anim)gsap.to(a,{height:0,duration:.45,ease:'power3.inOut',overwrite:true,onComplete:()=>{d.open=false;gsap.set(a,{clearProps:'height'})}});else d.open=false};
$$('.faq details').forEach(d=>{
 const s=$('summary',d),a=$('.ans',d);
 s.addEventListener('click',e=>{
  e.preventDefault();
  if(d.classList.contains('op')){closeD(d);return}
  $$('details',d.closest('.faq')).forEach(o=>{if(o!==d&&o.classList.contains('op'))closeD(o)});
  d.open=true;d.classList.add('op');if(anim)gsap.fromTo(a,{height:0},{height:'auto',duration:.6,ease:'power3.out',overwrite:true,clearProps:'height'});
 });
});

/* ---------- animation ---------- */
const countUp=el=>{const to=+el.dataset.count,dec=+(el.dataset.dec||0),sep=el.dataset.sep,o={v:0};
 return gsap.to(o,{v:to,duration:2,ease:'power3.out',onUpdate:()=>{el.textContent=sep?Math.round(o.v).toLocaleString('en-US'):o.v.toFixed(dec)}})};

const build=()=>{
 gsap.registerPlugin(ScrollTrigger);gsap.config({nullTargetWarn:false});
 const hasSplit=!!window.SplitText;if(hasSplit)gsap.registerPlugin(SplitText);
 if(window.Lenis){
  lenis=new Lenis({lerp:.085});
  lenis.on('scroll',ScrollTrigger.update);
  gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0);
 }
 const split=(el,type)=>hasSplit?SplitText.create(el,{type,mask:'lines'}):null;
 const fine=matchMedia('(pointer:fine)').matches;

 if(has('#fan')){
 /* hero: 3D card fan */
 const fan=$('#fan'),cards=$$('.card',fan),ctr=cards.find(c=>c.dataset.d==='0'),sides=cards.filter(c=>c!==ctr);
 const B=c=>{const d=+c.dataset.d,a=Math.abs(d),w=c.offsetWidth;return{x:d*w*.74,y:a*a*w*.05+a*w*.05,r:d*8,s:d?1-a*.03:1.1,z:-a*40}};
 const heroIn=gsap.timeline({paused:true});
 heroIn.fromTo(cards,{x:0,y:()=>innerHeight*.55,rotation:()=>gsap.utils.random(-16,16),scale:.7,opacity:0},{y:30,opacity:1,scale:.92,duration:.8,ease:'expo.out',stagger:.07},0)
  .to(cards,{x:i=>B(cards[i]).x,y:i=>B(cards[i]).y,rotation:i=>B(cards[i]).r,scale:i=>B(cards[i]).s,z:i=>B(cards[i]).z,duration:1.4,ease:'expo.inOut',stagger:.04},.7)
  .from('.htop .li',{yPercent:118,rotate:4,duration:1.3,ease:'expo.out',stagger:.12},.15)
  .from('.hchip,.hsub,.htop .cta>*',{y:30,opacity:0,duration:1,ease:'expo.out',stagger:.08},.55)
  .from('.paw',{scale:0,opacity:0,duration:1,stagger:.1,ease:'back.out(2)'},.9)
  .from('.hd .nav>*',{y:-30,opacity:0,stagger:.06,duration:.8,ease:'expo.out',clearProps:'transform,opacity'},.2);
 window.__playHero=()=>heroIn.play();
 addEventListener('resize',()=>{if(scrollY<30&&!heroIn.isActive()&&heroIn.progress()===1)cards.forEach(c=>gsap.set(c,B(c)))});

 /* hero mouse: tilt the fan, lift hovered card */
 const atTop=()=>scrollY<30;
 if(fine){
  const tx=gsap.quickTo(fan,'rotationY',{duration:1,ease:'power3'}),ty=gsap.quickTo(fan,'rotationX',{duration:1,ease:'power3'});
  const pw=$$('[data-depth]');
  hero.addEventListener('mousemove',e=>{if(!atTop())return;const dx=e.clientX/innerWidth-.5,dy=e.clientY/innerHeight-.5;tx(dx*18);ty(-dy*12);
   pw.forEach(p=>gsap.to(p,{x:dx*p.dataset.depth*2,y:dy*p.dataset.depth*2,duration:1.2,ease:'power3.out'}))});
  hero.addEventListener('mouseleave',()=>{tx(0);ty(0)});
  let dim=false;addEventListener('scroll',()=>{if(!atTop()){tx(0);ty(0);if(dim){dim=false;gsap.to(cards,{opacity:1,duration:.3,overwrite:'auto'})}}},{passive:true});
  const ready=()=>atTop()&&heroIn.progress()===1;
  cards.forEach(c=>{
   c.addEventListener('mouseenter',()=>{if(!ready())return;const b=B(c);gsap.to(c,{y:b.y-24,scale:b.s*1.06,rotation:b.r*.3,z:90,duration:.6,ease:'expo.out',overwrite:'auto'});dim=true;gsap.to(cards.filter(x=>x!==c),{opacity:.5,duration:.4,overwrite:'auto'})});
   c.addEventListener('mouseleave',()=>{if(!ready())return;const b=B(c);gsap.to(c,{y:b.y,scale:b.s,rotation:b.r,z:b.z,duration:.8,ease:'expo.out',overwrite:'auto'});dim=false;gsap.to(cards,{opacity:1,duration:.4,overwrite:'auto'})});
  });
 }

 /* hero scroll: side cards fly away, centre card fills the screen */
 const hmm=gsap.matchMedia();
 hmm.add('(min-width:921px)',()=>{
  gsap.timeline({scrollTrigger:{trigger:'.hero',start:'top top',end:'+=190%',pin:true,scrub:1,invalidateOnRefresh:true,onEnter:()=>gsap.to(cards,{opacity:1,duration:.3}),onUpdate:self=>$('#hx').classList.toggle('on',self.progress>.7)}})
   .to('.htop',{y:-170,opacity:0,ease:'power2.in',duration:.4},0)
   .to('.card .cl',{opacity:0,duration:.2},0)
   .to(sides,{x:i=>+sides[i].dataset.d*innerWidth*.6,y:i=>-innerHeight*.18*Math.abs(+sides[i].dataset.d),rotation:i=>+sides[i].dataset.d*30,ease:'power2.in',duration:.7},.05)
   .to(ctr,{x:0,y:0,rotation:0,z:0,scale:1,width:()=>innerWidth,height:()=>innerHeight,left:()=>-innerWidth/2,top:()=>-fan.offsetTop,ease:'power2.inOut',duration:1},.1)
   .to(ctr,{borderRadius:0,ease:'power3.in',duration:.5},.55)
   .to(sides,{opacity:0,ease:'power1.in',duration:.3},.45)
   .to('.paw,.scrollhint',{opacity:0,duration:.3},0)
   .to('#hx',{autoAlpha:1,duration:.25,ease:'none'},1.05)
   .fromTo('#hx .kick',{y:20,opacity:0},{y:0,opacity:1,duration:.2},1.1)
   .fromTo('#hx .w',{yPercent:115},{yPercent:0,stagger:.08,duration:.3,ease:'power3.out'},1.12)
   .fromTo('.hx-btn',{scale:0,rotation:-120},{scale:1,rotation:0,duration:.35,ease:'back.out(1.8)'},1.3)
   .fromTo('.hx-sub',{y:20,opacity:0},{y:0,opacity:1,duration:.25},1.4)
   .to({},{duration:.5});
 });
 hmm.add('(max-width:920px)',()=>{gsap.to(fan,{y:-70,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}})});

 }
 if(has('#sr1')){
 /* proof: photo rows slide in opposite directions on scroll */
 gsap.fromTo('#sr1',{xPercent:0},{xPercent:-32,ease:'none',scrollTrigger:{trigger:'.strip',start:'top bottom',end:'bottom top',scrub:true}});
 gsap.fromTo('#sr2',{xPercent:-32},{xPercent:0,ease:'none',scrollTrigger:{trigger:'.strip',start:'top bottom',end:'bottom top',scrub:true}});
 gsap.fromTo('.tile',{y:80,opacity:0,rotate:()=>gsap.utils.random(-6,6)},{y:0,opacity:1,rotate:0,duration:1.2,ease:'expo.out',stagger:.04,clearProps:'transform,opacity',scrollTrigger:{trigger:'.strip',start:'top 90%'}});

 }
 if(has('.mq')){
 /* velocity marquee */
 const loops=$$('.mq-row').map((r,i)=>gsap.fromTo($$('.mq-t',r),{xPercent:i?-100:0},{xPercent:i?0:-100,duration:28,ease:'none',repeat:-1}));
 let dir=1;const vel={s:1};
 const setTS=()=>loops.forEach(l=>l.timeScale(vel.s*dir));
 ScrollTrigger.create({trigger:'.mq',start:'top bottom',end:'bottom top',onUpdate:self=>{
  dir=self.direction;const v=Math.min(Math.abs(self.getVelocity())/180,9);
  gsap.to(vel,{s:1+v,duration:.2,overwrite:true,onUpdate:setTS,onComplete:()=>gsap.to(vel,{s:1,duration:1.2,ease:'power3.out',onUpdate:setTS})});
 }});

 }
 if(has('#track')){
 /* services horizontal */
 const mm=gsap.matchMedia();
 mm.add('(min-width:921px)',()=>{
  document.documentElement.classList.add('hs');
  const tr=$('#track'),dist=()=>Math.max(0,tr.scrollWidth-innerWidth);
  const tw=gsap.to(tr,{x:()=>-dist(),ease:'none',scrollTrigger:{trigger:'.svc-pin',start:'top top',end:()=>'+='+dist(),pin:true,scrub:1,invalidateOnRefresh:true}});
  gsap.to('.hs-bar i',{scaleX:1,ease:'none',scrollTrigger:{trigger:'.svc-pin',start:'top top',end:()=>'+='+dist(),scrub:true,invalidateOnRefresh:true}});
  $$('.sc').forEach(c=>gsap.from(c,{rotate:8,y:90,opacity:.3,ease:'none',scrollTrigger:{trigger:c,containerAnimation:tw,start:'left 105%',end:'left 62%',scrub:true}}));
  return()=>document.documentElement.classList.remove('hs');
 });
 mm.add('(max-width:920px)',()=>{gsap.fromTo('.sc',{x:120,opacity:0},{x:0,opacity:1,stagger:.1,duration:1.1,ease:'expo.out',clearProps:'transform,opacity',scrollTrigger:{trigger:'.track',start:'top 85%'}})});

 }
 /* split headings */
 $$('.sh').forEach(el=>{const s=split(el,'lines');if(!s)return;gsap.from(s.lines,{yPercent:110,duration:1.2,ease:'expo.out',stagger:.1,scrollTrigger:{trigger:el,start:'top 88%'}})});

 /* generic reveals */
 gsap.set('[data-r]',{y:60,opacity:0});
 ScrollTrigger.batch('[data-r]',{start:'top 92%',onEnter:b=>gsap.to(b,{y:0,opacity:1,duration:1.1,ease:'expo.out',stagger:.1,overwrite:true})});

 if(has('.fr')){
 /* why rows */
 $$('.fr').forEach(r=>{gsap.timeline({scrollTrigger:{trigger:r,start:'top 85%'}})
  .from($('.ln',r),{scaleX:0,duration:1.2,ease:'expo.inOut'})
  .from($('.ico',r),{scale:0,rotate:-90,duration:.8,ease:'back.out(2)'},.3)
  .from($$('h3,p',r),{y:30,opacity:0,stagger:.08,duration:.9,ease:'expo.out'},.35)});
 $$('.stats [data-count]').forEach(el=>ScrollTrigger.create({trigger:el,start:'top 90%',once:true,onEnter:()=>countUp(el)}));
 gsap.from('.stats>div',{y:60,opacity:0,stagger:.12,duration:1.1,ease:'expo.out',scrollTrigger:{trigger:'.stats',start:'top 88%'}});

 }
 if(has('#vetlist')){
 /* vets: rows reveal on scroll, names fill as you pass, portrait follows the cursor */
 $$('.vrow').forEach((r,i)=>{
  gsap.timeline({scrollTrigger:{trigger:r,start:'top 88%'}})
   .from($('.vln',r),{scaleX:0,duration:1.4,ease:'expo.inOut'})
   .from($('.vname h3',r),{yPercent:105,duration:1.2,ease:'expo.out'},.2)
   .from($$('.vdeg,.vmeta,.varr,.vthumb',r),{y:30,opacity:0,stagger:.08,duration:1,ease:'expo.out'},.35);
  gsap.fromTo($('.vn-ink',r),{clipPath:'inset(0% 100% 0% 0%)'},{clipPath:'inset(0% 0% 0% 0%)',ease:'none',scrollTrigger:{trigger:r,start:'top 82%',end:'top 42%',scrub:true}});
 });
 if(fine&&innerWidth>920){
  const vf=$('#vfollow'),vin=$('#vfin'),its=$$('.vf-it',vin);
  gsap.set(vf,{xPercent:-50,yPercent:-50});
  gsap.set(its,{yPercent:i=>i?100:0});
  const fx=gsap.quickTo(vf,'x',{duration:.7,ease:'power3'}),fy=gsap.quickTo(vf,'y',{duration:.7,ease:'power3'}),fr=gsap.quickTo(vf,'rotation',{duration:.8,ease:'power3'});
  let cur=0,lx=0,mx=-1,my=-1,open=false;
  const list=$('#vetlist');
  const show=n=>{if(n===cur)return;const d=n>cur?1:-1;
   gsap.to(its[cur],{yPercent:-100*d,duration:.7,ease:'expo.inOut'});gsap.fromTo(its[n],{yPercent:100*d},{yPercent:0,duration:.7,ease:'expo.inOut'});cur=n};
  const openF=()=>{if(open)return;open=true;gsap.set(vf,{x:mx,y:my});gsap.to(vin,{clipPath:'inset(0% 0% 0% 0% round 26px)',duration:.7,ease:'expo.out',overwrite:true})};
  const closeF=(fast)=>{if(!open)return;open=false;fr(0);gsap.to(vin,{clipPath:'inset(50% 50% 50% 50% round 26px)',duration:fast?.15:.35,ease:'expo.in',overwrite:true})};
  /* decide from the real cursor position, so scrolling away (no mouse event) still closes it */
  const sync=()=>{if(mx<0)return;const el=document.elementFromPoint(mx,my),row=el&&el.closest('.vrow');
   if(row&&list.contains(row)){openF();show(+row.dataset.i)}else closeF()};
  addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY;if(open){fx(mx);fy(my);fr(gsap.utils.clamp(-14,14,(mx-lx)*.6))}lx=mx;sync()},{passive:true});
  addEventListener('vfclose',()=>closeF(true));
  /* scrolling never opens the photo (fast scrolls / back-to-top would flash it); it only closes it */
  addEventListener('scroll',()=>{if(!open||mx<0)return;const el=document.elementFromPoint(mx,my),row=el&&el.closest('.vrow');if(!row||!list.contains(row))closeF()},{passive:true});
  document.addEventListener('mouseleave',closeF);
  ScrollTrigger.create({trigger:list,start:'top bottom',end:'bottom top',onLeave:closeF,onLeaveBack:closeF});
 }

 }
 if(has('.steps')){
 /* process rail */
 gsap.to('.steps .rail i',{scaleY:1,ease:'none',scrollTrigger:{trigger:'.steps',start:'top 60%',end:'bottom 60%',scrub:true}});
 $$('.st').forEach(s=>{ScrollTrigger.create({trigger:s,start:'top 62%',toggleClass:{targets:s,className:'on'}});gsap.from($$('h3,p',s),{x:60,opacity:0,stagger:.1,duration:1,ease:'expo.out',scrollTrigger:{trigger:s,start:'top 82%'}})});

 }
 if(has('#ticket')){
 /* offer: ticket drops in */
 gsap.from('.ticket',{y:160,rotation:-12,opacity:0,duration:1.6,ease:'expo.out',scrollTrigger:{trigger:'.tkw',start:'top 88%'}});
 gsap.from('.tkact,.tfine',{y:30,opacity:0,duration:1,ease:'expo.out',stagger:.1,scrollTrigger:{trigger:'.tkw',start:'top 70%'}});

 }
 if(has('.rvw2')){
 /* reviews: chat plays on its own; further scroll swaps phone for Google reviews */
 {
  const body=$('.cbody'),msgs=$('#msgs'),typing=$('#typing'),ms=$$('.msg',msgs);
  const yFor=k=>()=>Math.min(0,body.clientHeight-(ms[k].offsetTop+ms[k].offsetHeight)-46);
  gsap.set(ms,{opacity:0,y:24,scale:.85,transformOrigin:(i)=>ms[i].classList.contains('out')?'100% 100%':'0% 100%'});
  const chat=gsap.timeline({paused:true});
  ms.forEach((m,k)=>{
   if(m.classList.contains('in'))chat.to(typing,{opacity:1,duration:.16}).to(typing,{opacity:0,duration:.05});
   chat.to(msgs,{y:yFor(k),duration:.3,ease:'power2.out'}).to(m,{opacity:1,y:0,scale:1,duration:.35,ease:'back.out(1.6)'},'<').to({},{duration:.12});
  });
  ScrollTrigger.create({trigger:'.rvw2',start:'top 55%',once:true,onEnter:()=>chat.timeScale(1.7).play()});
  const cm=gsap.matchMedia();
  cm.add('(min-width:921px)',()=>{
   gsap.timeline({scrollTrigger:{trigger:'.rvw2',start:'top top',end:'+=130%',pin:true,scrub:1,invalidateOnRefresh:true,
     onUpdate:self=>{if(self.progress>.25&&chat.progress()<1)chat.timeScale(4).play()}}})
    .to({},{duration:.45})
    .to('.sceneA .pwrap',{y:-220,rotation:6,autoAlpha:0,duration:.45,ease:'power2.in'})
    .to('.sceneA>div:first-child',{y:-140,autoAlpha:0,duration:.4,ease:'power2.in'},'<.05')
    .fromTo('.sceneB',{y:180,autoAlpha:0},{y:0,autoAlpha:1,duration:.5,ease:'power3.out'},'<.2')
    .fromTo('.gcard',{y:80,rotation:3},{y:0,rotation:0,stagger:.05,duration:.4,ease:'power3.out'},'<.1')
    .to({},{duration:.35});
  });
  cm.add('(max-width:920px)',()=>{gsap.fromTo('.gcard',{y:60,opacity:0},{y:0,opacity:1,stagger:.08,duration:1,ease:'expo.out',clearProps:'transform,opacity',scrollTrigger:{trigger:'.sceneB',start:'top 85%'}})});
  $$('.ftag').forEach((t,i)=>gsap.fromTo(t,{y:40*(i%2?1:-1)},{y:-40*(i%2?1:-1),ease:'none',scrollTrigger:{trigger:'.pwrap',start:'top bottom',end:'bottom top',scrub:true}}));
  gsap.from('.phone',{y:120,rotate:-6,opacity:0,duration:1.4,ease:'expo.out',scrollTrigger:{trigger:'.pwrap',start:'top 85%'}});
 }

 }
 if(has('#qform')){
 /* simple booking form */
 gsap.from('.qform',{y:80,opacity:0,duration:1.2,ease:'expo.out',clearProps:'transform,opacity',scrollTrigger:{trigger:'.qg',start:'top 80%'}});

 }
 if(has('.faq')){
 /* faq */
 gsap.fromTo('.faq details',{x:60,opacity:0},{x:0,opacity:1,stagger:.07,duration:1,ease:'expo.out',clearProps:'transform,opacity',scrollTrigger:{trigger:'.faq',start:'top 85%'}});
 gsap.from('#dog',{y:140,opacity:0,rotation:-8,duration:1.4,ease:'back.out(1.6)',scrollTrigger:{trigger:'.stage',start:'top 85%'}});
 gsap.from('#bubble',{scale:0,opacity:0,duration:.8,ease:'back.out(2)',delay:.6,scrollTrigger:{trigger:'.stage',start:'top 85%'}});

 }
 /* footer */
 fitGiant();
 const gs=hasSplit?SplitText.create('#giant',{type:'chars',charsClass:'gch'}):null;
 if(gs){const g=document.getElementById('giant');gs.chars.forEach((c,k)=>c.style.setProperty('--i',k));g.classList.add('split');
  const giantObs=new IntersectionObserver(es=>{if(es[0].isIntersecting){g.classList.add('in');giantObs.disconnect();setTimeout(()=>g.classList.add('done'),1800);setTimeout(()=>window.__gdogIn&&__gdogIn(),1300)}},{threshold:.1});giantObs.observe(g)}
 /* footer: a puppy hides behind the letters and peeks over whichever one you hover, paws on top */
 if(gs){
  const g=document.getElementById('giant');
  const chars=gs.chars.filter(c=>c.textContent.trim());
  const wrap=document.createElement('div');wrap.className='gdog';wrap.setAttribute('aria-hidden','true');
  const pup=new Image();pup.src='img/dog-peek.webp';pup.alt='';pup.width=520;pup.height=520;
  if(chars.length){
   wrap.appendChild(pup);g.appendChild(wrap);
   const cx=document.createElement('canvas').getContext('2d');
   const OVER=.0725; /* share of the image (paws) that hangs over the letter's top edge */
   let cur=-1,tl=null,dw=0,hideT;
   const size=()=>{const F=parseFloat(getComputedStyle(g).fontSize);dw=Math.max(58,F*.4);wrap.style.width=wrap.style.height=dw+'px'};
   const topOf=ch=>{const F=parseFloat(getComputedStyle(g).fontSize);cx.font=`900 ${F}px Outfit`;const m=cx.measureText(ch.textContent),a=m.fontBoundingBoxAscent,d=m.fontBoundingBoxDescent,L=ch.offsetHeight;return ch.offsetTop+(L-(a+d))/2+a-m.actualBoundingBoxAscent};
   const spot=ch=>({x:ch.offsetLeft+ch.offsetWidth/2-dw/2,y:topOf(ch)+dw*OVER-dw});
   const squash=ch=>gsap.fromTo(ch,{scaleY:1},{keyframes:[{scaleY:.95,duration:.1},{scaleY:1,duration:.5,ease:'elastic.out(1,.4)'}],transformOrigin:'50% 100%',overwrite:'auto'});
   gsap.set(pup,{yPercent:101});
   const show=i=>{
    clearTimeout(hideT);if(i===cur)return;
    if(tl)tl.kill();
    const was=cur,dir=was<0?0:(i>was?1:-1),p=spot(chars[i]);cur=i;
    tl=gsap.timeline();
    if(was>=0)tl.to(pup,{yPercent:101,duration:.2,ease:'power2.in'});
    tl.set(wrap,{x:p.x,y:p.y,opacity:1})
      .fromTo(pup,{yPercent:101,rotation:dir*-10},{yPercent:0,duration:.6,ease:'back.out(1.7)'})
      .to(pup,{rotation:0,duration:1,ease:'elastic.out(1,.35)'},'<.15')
      .add(()=>squash(chars[i]),'<.1');
   };
   const hide=()=>{if(cur<0)return;if(tl)tl.kill();cur=-1;tl=gsap.timeline().to(pup,{yPercent:101,duration:.35,ease:'power2.in'})};
   window.__gdogIn=()=>{size();show(0);gsap.delayedCall(2,()=>window.__gdogIdle&&window.__gdogIdle())};
   chars.forEach((c,i)=>{c.addEventListener('mouseenter',()=>{pauseIdle();show(i)});c.addEventListener('click',()=>{pauseIdle();show(i)})});
   /* always visible: every few seconds the pup tilts its head and bobs, so visitors notice it */
   const idle=gsap.timeline({repeat:-1,repeatDelay:2.6,paused:true})
    .to(pup,{rotation:-9,yPercent:-4,duration:.35,ease:'power2.out'})
    .to(pup,{rotation:7,duration:.4,ease:'sine.inOut'})
    .to(pup,{rotation:0,yPercent:0,duration:.6,ease:'elastic.out(1,.4)'});
   let idleOn=false;window.__gdogIdle=()=>{idleOn=true;idle.restart(true)};
   const pauseIdle=()=>{idle.pause();gsap.set(pup,{rotation:0});if(idleOn)gsap.delayedCall(2.5,()=>{if(!tl||!tl.isActive())idle.restart(true)})};
   addEventListener('resize',()=>{size();if(cur>=0){const p=spot(chars[cur]);gsap.set(wrap,{x:p.x,y:p.y})}});
  }
 }

 gsap.from('.fcta2',{y:90,scale:.96,opacity:0,duration:1.3,ease:'expo.out',scrollTrigger:{trigger:'.fcta2',start:'top 85%'}});
 gsap.fromTo('.petbtn',{y:60,rotation:()=>gsap.utils.random(-8,8),opacity:0},{y:0,rotation:0,opacity:1,stagger:.08,duration:1.1,ease:'back.out(1.7)',clearProps:'transform,opacity',scrollTrigger:{trigger:'.petbtns',start:'top 90%'}});
 gsap.from('.fgrid>div',{y:50,opacity:0,stagger:.1,duration:1,ease:'expo.out',scrollTrigger:{trigger:'.fgrid',start:'top 92%'}});

 /* magnetic buttons + cursor */
 if(fine){
  $$('.mag').forEach(b=>{const qx=gsap.quickTo(b,'x',{duration:.6,ease:'elastic.out(1,.4)'}),qy=gsap.quickTo(b,'y',{duration:.6,ease:'elastic.out(1,.4)'});
   b.addEventListener('mousemove',e=>{const r=b.getBoundingClientRect();qx((e.clientX-r.left-r.width/2)*.3);qy((e.clientY-r.top-r.height/2)*.4)});
   b.addEventListener('mouseleave',()=>{qx(0);qy(0)})});
  const cur=$('#cur'),cd=$('#curd'),cx=gsap.quickTo(cur,'x',{duration:.5,ease:'power3'}),cy=gsap.quickTo(cur,'y',{duration:.5,ease:'power3'}),dx=gsap.quickTo(cd,'x',{duration:.1}),dy=gsap.quickTo(cd,'y',{duration:.1});
  gsap.set([cur,cd],{opacity:0});addEventListener("mousemove",e=>{gsap.set([cur,cd],{opacity:1});cx(e.clientX);cy(e.clientY);dx(e.clientX);dy(e.clientY)});
  document.addEventListener('mouseover',e=>cur.classList.toggle('big',!!e.target.closest('a,button,.opt,summary,select,.sc')));
 }

 /* page-specific animations queued by each page */
 window.__siteCtx={gsap,ScrollTrigger,split,countUp,fine,lenis,has};
 (window.__pageQ||[]).forEach(f=>{try{f(window.__siteCtx)}catch(err){console.error(err)}});window.__pageQ=[];
 addEventListener('load',()=>ScrollTrigger.refresh());
};

if(anim){
 const fontsReady=Promise.race([document.fonts?document.fonts.ready:Promise.resolve(),new Promise(r=>setTimeout(r,2500))]);
 const exitLoader=()=>{const vl=$('#vl');document.documentElement.classList.remove('ld');if(lenis)lenis.start();
  if(!vl)return;const sn=document.documentElement.classList.contains('seen');if(sn){const pt=$('#pt');pt.classList.add('out')}vl.classList.add('exit');setTimeout(()=>window.__playHero&&window.__playHero(),sn?0:250);setTimeout(()=>{vl.remove();ScrollTrigger.refresh();if(location.hash&&location.hash.length>1){try{const t=document.querySelector(location.hash);if(t)setTimeout(()=>scrollToEl(t),200)}catch(e){}}},sn?40:800)};
 fontsReady.then(()=>{
  /* CSS transform transitions fight GSAP while it measures: switch them off during build and every refresh */
  const R=document.documentElement,notr=()=>R.classList.add('notr'),ontr=()=>requestAnimationFrame(()=>requestAnimationFrame(()=>R.classList.remove('notr')));
  ScrollTrigger.addEventListener('refreshInit',notr);ScrollTrigger.addEventListener('refresh',ontr);
  notr();try{build();if(lenis)lenis.stop()}catch(err){console.error(err);document.documentElement.classList.add('nog');gsap.set('[data-r]',{clearProps:'all'})}
  ontr();setTimeout(exitLoader,document.documentElement.classList.contains('seen')?0:Math.max(0,1900-performance.now()));
 });
}
/* page transition: curtain covers the screen, then the next page loads underneath it */
if(anim){
 const pt=document.getElementById('pt');
 document.addEventListener('click',e=>{
  if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
  const a=e.target.closest('a[href]');if(!a||a.target==='_blank'||a.hasAttribute('download'))return;
  const href=a.getAttribute('href');if(!href||href[0]==='#'||/^(mailto|tel|javascript):/i.test(href))return;
  const u=new URL(a.href,location.href);if(u.origin!==location.origin||!/\.html?$|\/$/.test(u.pathname))return;
  if(u.pathname===location.pathname)return;
  e.preventDefault();if(typeof setMenu==='function')try{setMenu(false)}catch(_){}
  pt.classList.remove('out');pt.style.transition='none';pt.style.transform='translateY(100%)';void pt.offsetWidth;pt.style.transition='';pt.style.transform='';
  pt.classList.add('in');setTimeout(()=>{location.href=u.href},520);
 });
 addEventListener('pageshow',e=>{if(e.persisted){pt.classList.remove('in');pt.classList.add('out')}});
}
window.site={$,$$,esc,ic,star5,services,openBook,toast,scrollToEl:t=>scrollToEl(t),anim,reduce,hours,fmtH};
}
