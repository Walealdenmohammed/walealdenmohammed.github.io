(() => {
  const copy = {
    ar: {nav:['الرئيسية','نبذة عني','الخبرات','التعليم','المهارات','تواصل'],about:'نبذة عني',exp:'الخبرات المهنية',edu:'التعليم والشهادات',skills:'المهارات واللغات',contact:'لنتواصل',aboutKicker:'تعرف عليّ',expKicker:'المسار المهني',eduKicker:'التعلم والتطوير',skillsKicker:'مجالات المعرفة',contactKicker:'معلومات التواصل',aboutAside:'محاسب مهتم بالدقة المالية وتطوير العمليات باستخدام التقنية.',aboutTag:'المحاسبة • المالية • أنظمة ERP',download:'تحميل السيرة الذاتية',contactBtn:'تواصل معي',location:'الموقع',refs:'المراجع متاحة عند الطلب',top:'أعلى الصفحة',native:'اللغة الأم',intermediate:'متوسط',online:'عبر الإنترنت'},
    en: {nav:['Home','About','Experience','Education','Skills','Contact'],about:'About Me',exp:'Professional Experience',edu:'Education & Certificates',skills:'Skills & Languages',contact:"Let's Connect",aboutKicker:'A LITTLE ABOUT ME',expKicker:'CAREER JOURNEY',eduKicker:'LEARNING & DEVELOPMENT',skillsKicker:'AREAS OF EXPERTISE',contactKicker:'GET IN TOUCH',aboutAside:'An accounting professional focused on financial accuracy and improving business processes through technology.',aboutTag:'Accounting • Finance • ERP Systems',download:'Download CV',contactBtn:'Contact me',location:'Location',refs:'References available upon request',top:'Back to top',native:'Native',intermediate:'Intermediate',online:'Online'}
  };
  let D=window.SITE_DATA, lang='ar';
  try { const saved=localStorage.getItem('site_data'); if(saved) D=JSON.parse(saved); lang=localStorage.getItem('lg')||'ar'; const theme=localStorage.getItem('th'); if(theme) document.documentElement.dataset.theme=theme; } catch(e) {}
  const $=s=>document.querySelector(s), txt=v=>v&&typeof v==='object'?(v[lang]||v.en||''):(v||'');
  const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const icon=(name)=>({pin:'⌖',mail:'✉',phone:'☎',linkedin:'in',download:'↓',arrow:'↗'}[name]||'•');
  const brandLabel=()=>{const w=String(txt(D.name)||'').trim().split(/\s+/).filter(Boolean);const keep=window.innerWidth<=620?(lang==='ar'?2:1):2;return w.slice(0,keep).join(' ')||'Walealden'};
  function render(){
    const c=copy[lang]; document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';
    document.title=`${txt(D.name)} | ${txt(D.title)}`; $('#brand').textContent=brandLabel();$('#lg').textContent=lang==='ar'?'English':'العربية';$('#top-label').textContent=c.top;
    const ids=['home','about','experience','education','skills','contact'];$('#nav').innerHTML=ids.map((id,i)=>`<a href="#${id}">${c.nav[i]}</a>`).join('');
    const summary=(D.summary||[]).map(txt).filter(Boolean);const intro=summary[0]||txt(D.title);const paragraphs=summary.slice(1);
    const experience=(D.experience||[]).map(x=>`<article class="experience-card reveal"><div class="date-block"><b>${esc(txt(x.period))}</b>${esc(txt(x.place))}</div><div class="entry"><h3>${esc(txt(x.org))}</h3><div class="role">${esc(txt(x.role))}</div>${x.points?.length?`<ul>${x.points.map(p=>`<li>${esc(txt(p))}</li>`).join('')}</ul>`:''}${txt(x.desc)?`<p>${esc(txt(x.desc))}</p>`:''}</div></article>`).join('');
    const education=(D.education||[]).map(x=>`<article class="education-card reveal"><div class="date-block"><b>${esc(txt(x.period))}</b></div><div class="entry"><h3>${esc(txt(x.title))}</h3><div class="role">${esc(txt(x.org))}</div>${txt(x.desc)?`<p>${esc(txt(x.desc))}</p>`:''}</div></article>`).join('');
    const skills=(D.skills||[]).map(x=>`<span class="skill-chip">${esc(txt(x))}</span>`).join('');
    const languages=(D.languages||[]).map(x=>`<div class="language-row"><strong>${esc(txt(x.name))}</strong><span>${esc(txt(x.level))}</span></div>`).join('');
    const contacts=[[D.email,'mail','Email',`mailto:${D.email}`],[D.phone,'phone','Phone',`tel:${D.phone}`],[D.linkedin,'linkedin','LinkedIn',`https://${String(D.linkedin||'').replace(/^https?:\/\//,'')}`]].filter(x=>x[0]);
    $('#app').innerHTML=`
      <section class="hero" id="home"><div class="wrap hero-inner"><div class="hero-copy"><h1>${esc(txt(D.name))}</h1><p class="hero-title">${esc(txt(D.title))}</p><p class="hero-summary">${esc(intro)}</p><div class="hero-meta"><span>${icon('pin')} ${esc(txt(D.location))}</span></div><div class="hero-actions"><a class="btn btn-gold" href="${esc(D.cv||'cv.pdf')}" download>${icon('download')} ${c.download}</a><a class="btn btn-outline" href="#contact">${icon('mail')} ${c.contactBtn}</a></div></div><div class="portrait-wrap"><img class="portrait" src="${esc(D.photo||'profile.jpg')}" alt="${esc(txt(D.name))}"></div></div></section>
      <section class="section" id="about"><div class="wrap"><div class="section-head"><div><p class="section-kicker">${c.aboutKicker}</p><h2 class="section-title">${c.about}</h2></div></div><div class="about-grid"><aside class="about-aside"><strong>${c.aboutAside}</strong><span>${c.aboutTag}</span></aside><div class="about-copy">${paragraphs.map((p,i)=>`<p${i===0?' class="lead-copy"':''}>${esc(p)}</p>`).join('')}</div></div></div></section>
      <section class="section" id="experience"><div class="wrap"><div class="section-head"><div><p class="section-kicker">${c.expKicker}</p><h2 class="section-title">${c.exp}</h2></div></div><div class="timeline">${experience}</div></div></section>
      <section class="section" id="education"><div class="wrap"><div class="section-head"><div><p class="section-kicker">${c.eduKicker}</p><h2 class="section-title">${c.edu}</h2></div></div><div class="education-grid">${education}</div></div></section>
      <section class="section" id="skills"><div class="wrap"><div class="section-head"><div><p class="section-kicker">${c.skillsKicker}</p><h2 class="section-title">${c.skills}</h2></div></div><div class="skills-layout"><div class="skill-panel"><h3 class="panel-title">${lang==='ar'?'المهارات الأساسية':'Core Skills'}</h3><div class="skill-list">${skills}</div></div><div class="language-panel"><h3 class="panel-title">${lang==='ar'?'اللغات':'Languages'}</h3>${languages}</div></div></div></section>
      <section class="section contact-section" id="contact"><div class="wrap"><div class="section-head"><div><p class="section-kicker">${c.contactKicker}</p><h2 class="section-title">${c.contact}</h2></div><p class="section-intro">${lang==='ar'?'يسعدني التواصل بشأن الفرص المهنية والتعاون في مجالات المحاسبة والمالية.':'I welcome conversations about professional opportunities and collaboration in accounting and finance.'}</p></div><div class="contact-grid">${contacts.map(x=>`<a class="contact-card" href="${esc(x[3])}" ${x[1]==='linkedin'?'target="_blank" rel="noopener"':''}><span class="contact-icon">${icon(x[1])}</span><span><small>${x[2]}</small><strong dir="ltr">${esc(x[0])}</strong></span></a>`).join('')}</div><p class="refs">${c.refs}</p></div></section>`;
    $('#ft').textContent=`© ${new Date().getFullYear()} ${txt(D.name)}`;observe();
  }
  let observer;function observe(){if(observer)observer.disconnect();const nodes=document.querySelectorAll('.reveal');if(!('IntersectionObserver'in window)){nodes.forEach(n=>n.classList.add('visible'));return}observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{threshold:.12});nodes.forEach(n=>observer.observe(n));}
  $('#lg').addEventListener('click',()=>{lang=lang==='ar'?'en':'ar';try{localStorage.setItem('lg',lang)}catch(e){}render()});
  $('#th').addEventListener('click',()=>{const next=document.documentElement.dataset.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=next;try{localStorage.setItem('th',next)}catch(e){}});
  const menuBtn=$('#menu'),nav=$('#nav');const setMenu=open=>{nav.classList.toggle('open',open);menuBtn.classList.toggle('on',open);menuBtn.setAttribute('aria-expanded',open?'true':'false')};
  menuBtn.setAttribute('aria-expanded','false');menuBtn.setAttribute('aria-controls','nav');
  menuBtn.addEventListener('click',e=>{e.stopPropagation();setMenu(!nav.classList.contains('open'))});
  nav.addEventListener('click',e=>{if(e.target.closest('a'))setMenu(false)});
  document.addEventListener('click',e=>{if(nav.classList.contains('open')&&!e.target.closest('.site-header'))setMenu(false)});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open'))setMenu(false)});
  let brandTimer;window.addEventListener('resize',()=>{clearTimeout(brandTimer);brandTimer=setTimeout(()=>{$('#brand').textContent=brandLabel()},150)},{passive:true});
  render();
})();

