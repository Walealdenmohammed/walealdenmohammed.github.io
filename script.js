const L={ar:{about:'نبذة',exp:'الخبرات المهنية',edu:'التعليم والدورات',skills:'المهارات',lang:'اللغات',contact:'تواصل',cv:'تحميل السيرة الذاتية',refs:'المراجع متاحة عند الطلب',sw:'English',n:['نبذة','الخبرات','التعليم','المهارات','تواصل']},
en:{about:'About',exp:'Professional Experience',edu:'Education & Courses',skills:'Skills',lang:'Languages',contact:'Contact',cv:'Download CV',refs:'References available upon request',sw:'العربية',n:['About','Experience','Education','Skills','Contact']}};
let D=window.SITE_DATA,lg='ar';
try{const s=localStorage.getItem('site_data');if(s)D=JSON.parse(s);lg=localStorage.getItem('lg')||'ar';const th=localStorage.getItem('th');if(th)document.documentElement.dataset.theme=th}catch(e){}
const t=o=>o&&typeof o=='object'?(o[lg]||o.en||''):(o||'');
const e=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const I={user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-7 8-7s8 3 8 7"/>',job:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 012-2h2a2 2 0 012 2v2M3 13h18"/>',cap:'<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c0 1.5 3 3 6 3s6-1.5 6-3v-5"/>',bolt:'<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',phone:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z"/>',pin:'<path d="M12 21s7-6 7-11a7 7 0 10-14 0c0 5 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>',in:'<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 11v6M8 8v.01M12 17v-6M12 13c0-3 5-3 5 0v4"/>',dl:'<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>',chart:'<path d="M4 20V4M4 20h16M8 16v-4M12 16V8M16 16v-6"/>',calc:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 12h.01M12 12h.01M16 12h.01M8 16h.01M12 16h.01M16 16h.01"/>',coin:'<circle cx="12" cy="12" r="9"/><path d="M12 7v10M9.5 9.5c0-1.5 5-1.5 5 0s-5 1.5-5 3 5 1.5 5 0"/>',doc:'<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>'};
const ic=n=>`<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[n]}</svg>`;
let seen=false;
function obs(){const els=document.querySelectorAll('.rv');if(seen||!('IntersectionObserver' in window)){els.forEach(x=>x.classList.add('in'));return}seen=true;
const o=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');o.unobserve(x.target)}}),{threshold:.12});els.forEach(x=>o.observe(x))}
const lv=x=>/native|الأم/i.test(t(x))?100:/inter|متوسط/i.test(t(x))?60:80;
function render(){
  const l=L[lg];document.documentElement.lang=lg;document.documentElement.dir=lg=='ar'?'rtl':'ltr';
  document.title=t(D.name)+' | '+t(D.title);
  document.getElementById('brand').textContent=t(D.name).split(' ').slice(0,2).join(' ');
  document.getElementById('lg').innerHTML=ic('globe')+' '+l.sw;
  const ids=['about','exp','edu','skills','contact'];document.getElementById('nav').innerHTML=ids.map((k,i)=>`<a href="#${k}">${l.n[i]}</a>`).join('');
  const sec=(id,h,ico,b)=>b?`<section class="sec rv" id="${id}"><h2><span class="hi">${ic(ico)}</span>${h}</h2>${b}</section>`:'';
  const tl=(a,f,ico)=>`<div class="tl">${a.map((x,i)=>`<article class="it rv" style="--d:${i*.1}s"><span class="dot">${ic(ico)}</span><div class="card"><span class="pd">${e(t(x.period))}${t(x.place)?' · '+e(t(x.place)):''}</span><h3>${e(t(x.org))}</h3><p class="sb">${e(t(x[f]))}</p>${x.points?`<ul>${x.points.map(p=>`<li>${e(t(p))}</li>`).join('')}</ul>`:''}${x.desc&&t(x.desc)?`<p>${e(t(x.desc))}</p>`:''}</div></article>`).join('')}</div>`;
  const edu=D.education.map(x=>({...x,role:x.title}));
  const ct=[[D.email,'mail','mailto:'+D.email],[D.phone,'phone','tel:'+D.phone],[D.linkedin,'in','https://'+D.linkedin]].filter(x=>x[0]);
  document.getElementById('app').innerHTML=`
  <section class="hero"><div class="bl b1"></div><div class="bl b2"></div><span class="fl f1">${ic('chart')}</span><span class="fl f2">${ic('calc')}</span><span class="fl f3">${ic('coin')}</span>
  <div class="wrap hg"><div class="ph rv"><img src="${e(D.photo)}" alt="${e(t(D.name))}"></div><div><h1 class="rv" style="--d:.1s">${e(t(D.name))}</h1><p class="tt rv" style="--d:.2s">${e(t(D.title))}</p>
  <div class="qi rv" style="--d:.3s"><span>${ic('pin')}${e(t(D.location))}</span></div>
  <div class="ac rv" style="--d:.4s"><a class="btn" href="#contact">${ic('mail')}${l.contact}</a>${D.cv?`<a class="btn o" href="${e(D.cv)}" download>${ic('dl')}${l.cv}</a>`:''}</div></div></div></section>
  <div class="wrap">
  ${sec('about',l.n[0],'user',D.summary.map((p,i)=>`<p class="${i?'':'lead'}">${e(t(p))}</p>`).join(''))}
  ${sec('exp',l.exp,'job',tl(D.experience,'role','job'))}${sec('edu',l.edu,'cap',tl(edu,'role','cap'))}
  ${sec('skills',l.skills,'bolt',`<div class="ch">${D.skills.map((s,i)=>`<span class="rv" style="--h:${(i*47+150)%360};--d:${i*.05}s">${ic('bolt')}${e(t(s))}</span>`).join('')}</div>`)}
  ${sec('lang',l.lang,'globe',D.languages.map(s=>`<div class="lb rv" style="--w:${lv(s.level)}%"><div><b>${e(t(s.name))}</b><span>${e(t(s.level))}</span></div><i></i></div>`).join(''))}
  ${sec('contact',l.contact,'mail',`<div class="cg">${ct.map(c=>`<a class="cc rv" href="${e(c[2])}" ${c[1]=='in'?'target="_blank" rel="noopener"':''}>${ic(c[1])}<span dir="ltr">${e(c[0])}</span></a>`).join('')}</div><p class="mu">${l.refs}</p>`)}
  </div>`;
  document.getElementById('ft').textContent='© '+new Date().getFullYear()+' '+t(D.name);obs();
}
document.getElementById('lg').onclick=()=>{lg=lg=='ar'?'en':'ar';try{localStorage.setItem('lg',lg)}catch(x){}render()};
document.getElementById('th').onclick=()=>{const r=document.documentElement,d=(r.dataset.theme||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light'))=='dark'?'light':'dark';r.dataset.theme=d;try{localStorage.setItem('th',d)}catch(x){}};
addEventListener('scroll',()=>document.querySelector('.bar').classList.toggle('sc',scrollY>20),{passive:true});
render();
