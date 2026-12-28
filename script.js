(() => {
  const copy = {
    ar: {nav:['الرئيسية','نبذة عني','الخدمات','الخبرات','التعليم','المهارات','تواصل'],about:'نبذة عني',services:'الخدمات',servicesKicker:'ما أقدمه',servicesIntro:'خدمات تساعد الأنشطة التجارية على ترتيب عملها المحاسبي والتشغيلي، من نقطة البيع إلى التقارير.',workKicker:'معرض أعمال',workPrev:'الشريحة السابقة',workNext:'الشريحة التالية',workCta:'اطلب الخدمة',workCtaMsg:'السلام عليكم، شفت معرض الأعمال في موقعك وأرغب أطلب خدمة. ممكن نتواصل؟',exp:'الخبرات المهنية',edu:'التعليم والشهادات',skills:'المهارات واللغات',contact:'لنتواصل',aboutKicker:'تعرف عليّ',expKicker:'المسار المهني',eduKicker:'التعلم والتطوير',skillsKicker:'مجالات المعرفة',contactKicker:'معلومات التواصل',aboutAside:'محاسب مهتم بالدقة المالية وتطوير العمليات باستخدام التقنية.',aboutTag:'المحاسبة • المالية • أنظمة ERP',download:'تحميل السيرة الذاتية',contactBtn:'تواصل معي',location:'الموقع',refs:'المراجع متاحة عند الطلب',top:'أعلى الصفحة',native:'اللغة الأم',intermediate:'متوسط',online:'عبر الإنترنت',themeDark:'التبديل إلى الوضع الليلي',themeLight:'التبديل إلى الوضع النهاري'},
    en: {nav:['Home','About','Services','Experience','Education','Skills','Contact'],about:'About Me',services:'Services',servicesKicker:'WHAT I OFFER',servicesIntro:'Services that help businesses keep their accounting and operations in order, from the point of sale to the reports.',workKicker:'SELECTED WORK',workPrev:'Previous slide',workNext:'Next slide',workCta:'Request this service',workCtaMsg:'السلام عليكم، شفت معرض الأعمال في موقعك وأرغب أطلب خدمة. ممكن نتواصل؟',exp:'Professional Experience',edu:'Education & Certificates',skills:'Skills & Languages',contact:"Let's Connect",aboutKicker:'A LITTLE ABOUT ME',expKicker:'CAREER JOURNEY',eduKicker:'LEARNING & DEVELOPMENT',skillsKicker:'AREAS OF EXPERTISE',contactKicker:'GET IN TOUCH',aboutAside:'An accounting professional focused on financial accuracy and improving business processes through technology.',aboutTag:'Accounting • Finance • ERP Systems',download:'Download CV',contactBtn:'Contact me',location:'Location',refs:'References available upon request',top:'Back to top',native:'Native',intermediate:'Intermediate',online:'Online',themeDark:'Switch to dark mode',themeLight:'Switch to light mode'}
  };
  let D=window.SITE_DATA, lang='ar';
  try { const saved=localStorage.getItem('site_data'); if(saved) D=JSON.parse(saved); lang=localStorage.getItem('lg')||'ar'; const theme=localStorage.getItem('th'); if(theme) document.documentElement.dataset.theme=theme; } catch(e) {}
  const $=s=>document.querySelector(s), txt=v=>v&&typeof v==='object'?(v[lang]||v.en||''):(v||'');
  const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const icon=(name)=>({pin:'⌖',mail:'✉',phone:'☎',linkedin:'in',download:'↓',arrow:'↗'}[name]||'•');
  const svgIco=(name)=>({
    pos:'<path d="M3 9.5h18v7.5a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 17V9.5Z"/><path d="M7.5 9.5V6.2h9v3.3"/><path d="M7.5 13.6h4.2"/>',
    erp:'<ellipse cx="12" cy="6" rx="7" ry="2.6"/><path d="M5 6v6c0 1.44 3.13 2.6 7 2.6s7-1.16 7-2.6V6"/><path d="M5 12v6c0 1.44 3.13 2.6 7 2.6s7-1.16 7-2.6v-6"/>',
    excel:'<rect x="3.5" y="4.5" width="17" height="15" rx="2.5"/><path d="M3.5 9.6h17M3.5 14.7h17M9.6 9.6v9.9"/>'
  }[name]||'<circle cx="12" cy="12" r="7"/>');
  const brandLabel=()=>{const w=String(txt(D.name)||'').trim().split(/\s+/).filter(Boolean);const keep=window.innerWidth<=620?(lang==='ar'?2:1):2;return w.slice(0,keep).join(' ')||'Walealden'};
  function render(){
    const c=copy[lang]; document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';
    document.title=`${txt(D.name)} | ${txt(D.title)}`; $('#brand').textContent=brandLabel();$('#lg').textContent=lang==='ar'?'English':'العربية';$('#top-label').textContent=c.top;
    const ids=['home','about','services','experience','education','skills','contact'];$('#nav').innerHTML=ids.map((id,i)=>`<a href="#${id}">${c.nav[i]}</a>`).join('');
    const summary=(D.summary||[]).map(txt).filter(Boolean);const intro=summary[0]||txt(D.title);const paragraphs=summary.slice(1);
    const experience=(D.experience||[]).map(x=>`<article class="experience-card reveal"><div class="date-block"><b>${esc(txt(x.period))}</b>${esc(txt(x.place))}</div><div class="entry"><h3>${esc(txt(x.org))}</h3><div class="role">${esc(txt(x.role))}</div>${x.points?.length?`<ul>${x.points.map(p=>`<li>${esc(txt(p))}</li>`).join('')}</ul>`:''}${txt(x.desc)?`<p>${esc(txt(x.desc))}</p>`:''}</div></article>`).join('');
    const education=(D.education||[]).map(x=>`<article class="education-card reveal"><div class="date-block"><b>${esc(txt(x.period))}</b></div><div class="entry"><h3>${esc(txt(x.title))}</h3><div class="role">${esc(txt(x.org))}</div>${txt(x.desc)?`<p>${esc(txt(x.desc))}</p>`:''}</div></article>`).join('');
    const skills=(D.skills||[]).map(x=>`<span class="skill-chip">${esc(txt(x))}</span>`).join('');
    const services=(D.services||[]).map(x=>`<article class="service-card reveal"><span class="service-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${svgIco(x.icon)}</svg></span><h3>${esc(txt(x.title))}</h3><p>${esc(txt(x.desc))}</p></article>`).join('');
    const workData=(D.work&&typeof D.work==='object'&&!Array.isArray(D.work))?D.work:{};
    const workSlidesData=Array.isArray(workData.slides)?workData.slides:[];
    const chev=dir=>`<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="${dir==='prev'?'M15 5l-7 7 7 7':'M9 5l7 7-7 7'}"/></svg>`;
    const workSlides=workSlidesData.map(x=>`<li class="work-slide"><div class="work-shot"><img src="${esc(x.img)}" alt="${esc(txt(x.alt)||txt(x.tag))}" loading="lazy" decoding="async"></div><div class="work-cap"><b>${esc(txt(x.tag))}</b><span>${esc(txt(x.desc))}</span></div></li>`).join('');
    const waHref=`https://wa.me/${String(D.phone||'').replace(/[^0-9]/g,'')}?text=${encodeURIComponent(c.workCtaMsg)}`;
    const workDots=workSlidesData.map((x,i)=>`<button class="work-dot${i?'':' on'}" type="button" aria-label="${esc(txt(x.tag))}" aria-current="${i?'false':'true'}"></button>`).join('');
    const workBlock=workSlidesData.length?`<div class="work-block reveal"><div class="work-head"><p class="section-kicker">${esc(c.workKicker)}</p><h3 class="work-title">${esc(txt(workData.title))}</h3><p class="work-intro">${esc(txt(workData.desc))}</p></div><ul class="work-strip" tabindex="0" aria-label="${esc(txt(workData.title))}">${workSlides}</ul><div class="work-foot"><div class="work-nav"><div class="work-dots">${workDots}</div><div class="work-arrows"><button class="work-arrow work-prev" type="button" aria-label="${esc(c.workPrev)}">${chev('prev')}</button><button class="work-arrow work-next" type="button" aria-label="${esc(c.workNext)}">${chev('next')}</button></div></div><a class="btn btn-gold work-cta" href="${esc(waHref)}" target="_blank" rel="noopener">${esc(c.workCta)}</a></div></div>`:'';
    const languages=(D.languages||[]).map(x=>`<div class="language-row"><strong>${esc(txt(x.name))}</strong><span>${esc(txt(x.level))}</span></div>`).join('');
    const contacts=[[D.email,'mail','Email',`mailto:${D.email}`],[D.phone,'phone','Phone',`tel:${D.phone}`],[D.linkedin,'linkedin','LinkedIn',`https://${String(D.linkedin||'').replace(/^https?:\/\//,'')}`]].filter(x=>x[0]);
    $('#app').innerHTML=`
      <section class="hero" id="home"><div class="wrap hero-inner"><div class="hero-copy"><h1>${esc(txt(D.name))}</h1><p class="hero-title">${esc(txt(D.title))}</p><p class="hero-summary">${esc(intro)}</p><div class="hero-meta"><span>${icon('pin')} ${esc(txt(D.location))}</span></div><div class="hero-actions"><a class="btn btn-gold" href="${esc(D.cv||'cv.pdf')}" download>${icon('download')} ${c.download}</a><a class="btn btn-outline" href="#contact">${icon('mail')} ${c.contactBtn}</a></div></div><div class="portrait-wrap"><img class="portrait" src="${esc(D.photo||'profile.jpg')}" alt="${esc(txt(D.name))}"></div></div></section>
      <section class="section" id="about"><div class="wrap"><div class="section-head"><div><p class="section-kicker">${c.aboutKicker}</p><h2 class="section-title">${c.about}</h2></div></div><div class="about-grid"><aside class="about-aside"><strong>${c.aboutAside}</strong><span>${c.aboutTag}</span></aside><div class="about-copy">${paragraphs.map((p,i)=>`<p${i===0?' class="lead-copy"':''}>${esc(p)}</p>`).join('')}</div></div></div></section>
      <section class="section" id="services"><div class="wrap"><div class="section-head"><div><p class="section-kicker">${c.servicesKicker}</p><h2 class="section-title">${c.services}</h2></div><p class="section-intro">${c.servicesIntro}</p></div><div class="services-grid">${services}</div>${workBlock}</div></section>
      <section class="section" id="experience"><div class="wrap"><div class="section-head"><div><p class="section-kicker">${c.expKicker}</p><h2 class="section-title">${c.exp}</h2></div></div><div class="timeline">${experience}</div></div></section>
      <section class="section" id="education"><div class="wrap"><div class="section-head"><div><p class="section-kicker">${c.eduKicker}</p><h2 class="section-title">${c.edu}</h2></div></div><div class="education-grid">${education}</div></div></section>
      <section class="section" id="skills"><div class="wrap"><div class="section-head"><div><p class="section-kicker">${c.skillsKicker}</p><h2 class="section-title">${c.skills}</h2></div></div><div class="skills-layout"><div class="skill-panel"><h3 class="panel-title">${lang==='ar'?'المهارات الأساسية':'Core Skills'}</h3><div class="skill-list">${skills}</div></div><div class="language-panel"><h3 class="panel-title">${lang==='ar'?'اللغات':'Languages'}</h3>${languages}</div></div></div></section>
      <section class="section contact-section" id="contact"><div class="wrap"><div class="section-head"><div><p class="section-kicker">${c.contactKicker}</p><h2 class="section-title">${c.contact}</h2></div><p class="section-intro">${lang==='ar'?'يسعدني التواصل بشأن الفرص المهنية والتعاون في مجالات المحاسبة والمالية.':'I welcome conversations about professional opportunities and collaboration in accounting and finance.'}</p></div><div class="contact-grid">${contacts.map(x=>`<a class="contact-card" href="${esc(x[3])}" ${x[1]==='linkedin'?'target="_blank" rel="noopener"':''}><span class="contact-icon">${icon(x[1])}</span><span><small>${x[2]}</small><strong dir="ltr">${esc(x[0])}</strong></span></a>`).join('')}</div><p class="refs">${c.refs}</p></div></section>`;
    $('#ft').textContent=`© ${new Date().getFullYear()} ${txt(D.name)}`;syncTheme();observe();initWork();
  }
  function initWork(){
  const strip=$('.work-strip'); if(!strip) return;
  const slides=[...strip.querySelectorAll('.work-slide')]; if(!slides.length) return;
  const dots=[...document.querySelectorAll('.work-dot')],prev=$('.work-prev'),next=$('.work-next');
  let cur=0;
  const setCur=i=>{cur=i;dots.forEach((d,k)=>{const on=k===i;d.classList.toggle('on',on);d.setAttribute('aria-current',on?'true':'false')});if(prev)prev.disabled=i<=0;if(next)next.disabled=i>=slides.length-1};
  const go=i=>{i=Math.max(0,Math.min(slides.length-1,i));setCur(i);slides[i].scrollIntoView({behavior:'smooth',block:'nearest',inline:'center'})};
  dots.forEach((d,i)=>d.addEventListener('click',()=>go(i)));
  if(prev)prev.addEventListener('click',()=>go(cur-1));
  if(next)next.addEventListener('click',()=>go(cur+1));
  const sync=()=>{const sr=strip.getBoundingClientRect(),mid=sr.left+sr.width/2;let best=0,bd=Infinity;slides.forEach((s,i)=>{const r=s.getBoundingClientRect(),d=Math.abs(r.left+r.width/2-mid);if(d<bd){bd=d;best=i}});if(best!==cur)setCur(best)};
  strip.addEventListener('scroll',sync,{passive:true});
  window.addEventListener('resize',sync,{passive:true});
  strip.addEventListener('keydown',e=>{const rtl=document.documentElement.dir==='rtl';if(e.key==='ArrowLeft'){e.preventDefault();go(cur+(rtl?1:-1))}else if(e.key==='ArrowRight'){e.preventDefault();go(cur+(rtl?-1:1))}});
  setCur(0);
 }
 let observer;function observe(){if(observer)observer.disconnect();const nodes=document.querySelectorAll('.reveal');if(!('IntersectionObserver'in window)){nodes.forEach(n=>n.classList.add('visible'));return}observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{threshold:.12});nodes.forEach(n=>observer.observe(n));}
  $('#lg').addEventListener('click',()=>{lang=lang==='ar'?'en':'ar';try{localStorage.setItem('lg',lang)}catch(e){}render()});
  const themeBtn=$('#th');const syncTheme=()=>{const dark=document.documentElement.dataset.theme==='dark';const label=dark?copy[lang].themeLight:copy[lang].themeDark;themeBtn.setAttribute('aria-label',label);themeBtn.setAttribute('title',label);themeBtn.setAttribute('aria-pressed',dark?'true':'false')};
  themeBtn.addEventListener('click',()=>{const next=document.documentElement.dataset.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=next;try{localStorage.setItem('th',next)}catch(e){}syncTheme()});
  const menuBtn=$('#menu'),nav=$('#nav');const setMenu=open=>{nav.classList.toggle('open',open);menuBtn.classList.toggle('on',open);menuBtn.setAttribute('aria-expanded',open?'true':'false')};
  menuBtn.setAttribute('aria-expanded','false');menuBtn.setAttribute('aria-controls','nav');
  menuBtn.addEventListener('click',e=>{e.stopPropagation();setMenu(!nav.classList.contains('open'))});
  nav.addEventListener('click',e=>{if(e.target.closest('a'))setMenu(false)});
  document.addEventListener('click',e=>{if(nav.classList.contains('open')&&!e.target.closest('.site-header'))setMenu(false)});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open'))setMenu(false)});
  let brandTimer;window.addEventListener('resize',()=>{clearTimeout(brandTimer);brandTimer=setTimeout(()=>{$('#brand').textContent=brandLabel()},150)},{passive:true});
  render();
})();
