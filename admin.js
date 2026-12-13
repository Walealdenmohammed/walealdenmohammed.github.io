const LB={name:'الاسم',title:'المسمى / العنوان',location:'الموقع',email:'البريد',phone:'الهاتف',linkedin:'LinkedIn',cv:'رابط ملف السيرة (cv.pdf)',summary:'فقرات النبذة',skills:'المهارات',experience:'الخبرات',education:'التعليم والدورات',languages:'اللغات',period:'الفترة',place:'المكان',org:'الجهة',role:'المسمى الوظيفي',points:'المهام',desc:'الوصف',level:'المستوى'};
const TABS=[['profile','البيانات الشخصية',['name','title','location','email','phone','linkedin','cv']],['summary','النبذة',['summary']],['experience','الخبرات',['experience']],['education','التعليم',['education']],['skills','المهارات واللغات',['skills','languages']]];
let D=JSON.parse(JSON.stringify(window.SITE_DATA)),cur='profile';
try{const s=localStorage.getItem('site_data');if(s)D=JSON.parse(s)}catch(x){}
const $=s=>document.querySelector(s),isB=o=>o&&typeof o=='object'&&!Array.isArray(o)&&'ar' in o;
const blank=x=>Array.isArray(x)?[]:x&&typeof x=='object'?Object.fromEntries(Object.entries(x).map(([k,v])=>[k,blank(v)])):'';
const toast=m=>{const t=$('#ts');t.textContent=m;t.style.display='block';setTimeout(()=>t.style.display='none',1600)};
function inp(o,k,tag){const i=document.createElement(tag||'input');i.value=o[k]||'';i.oninput=()=>o[k]=i.value;return i}
function fld(o,k,lab){const v=o[k],w=document.createElement('div');
 if(Array.isArray(v)){w.innerHTML=`<h4>${lab}</h4>`;const box=document.createElement('div'),tpl=blank(v[0]||{ar:'',en:''});w.append(box);
  const draw=()=>{box.innerHTML='';v.forEach((it,i)=>{const c=document.createElement('div');c.className='c';
   if(isB(it)||typeof it=='string')c.append(fld(v,i,'#'+(i+1)));else Object.keys(it).forEach(kk=>c.append(fld(it,kk,LB[kk]||kk)));
   const d=document.createElement('button');d.textContent='حذف';d.onclick=()=>{v.splice(i,1);draw()};c.append(d);box.append(c)})};
  draw();const a=document.createElement('button');a.textContent='+ إضافة';a.onclick=()=>{v.push(JSON.parse(JSON.stringify(tpl)));draw()};w.append(a)}
 else if(isB(v)){w.innerHTML=`<label>${lab}</label><div class="r"></div>`;const r=w.querySelector('.r');
  ['ar','en'].forEach(l=>{const i=inp(v,l,String(v[l]||'').length>60?'textarea':'input');i.placeholder=l=='ar'?'العربية':'English';if(l=='ar')i.dir='rtl';else i.dir='ltr';r.append(i)})}
 else{const l=document.createElement('label');l.textContent=lab;w.append(l,inp(o,k))}
 return w}
function show(){$('#tabs').innerHTML=TABS.map(t=>`<button class="${t[0]==cur?'on':''}" data-t="${t[0]}">${t[1]}</button>`).join('');
 document.querySelectorAll('#tabs button').forEach(b=>b.onclick=()=>{cur=b.dataset.t;show()});
 const p=$('#pane');p.innerHTML='';const T=TABS.find(t=>t[0]==cur);
 if(cur=='profile'){const w=document.createElement('div');w.innerHTML=`<label>الصورة الشخصية</label><img id="ph" src="${D.photo}"><br><input type="file" accept="image/*" id="pf">`;p.append(w);
  w.querySelector('#pf').onchange=ev=>{const f=ev.target.files[0];if(!f)return;const im=new Image();im.onload=()=>{const c=document.createElement('canvas'),s=Math.min(1,700/im.width);c.width=im.width*s;c.height=im.height*s;c.getContext('2d').drawImage(im,0,0,c.width,c.height);D.photo=c.toDataURL('image/jpeg',.85);w.querySelector('#ph').src=D.photo;toast('تم تحديث الصورة (اضغط حفظ)')};im.src=URL.createObjectURL(f)}}
 T[2].forEach(k=>p.append(fld(D,k,LB[k]||k)))}
$('#sv').onclick=()=>{try{localStorage.setItem('site_data',JSON.stringify(D));toast('تم الحفظ')}catch(x){toast('تعذر الحفظ: الصورة كبيرة')}};
$('#ex').onclick=()=>{const s='window.SITE_DATA = '+JSON.stringify(D,null,2)+';';try{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([s],{type:'text/javascript'}));a.download='data.js';a.click()}catch(x){}const o=$('#out');o.value=s;o.style.display='block';o.select();toast('انسخ المحتوى من المربع أسفل الصفحة واحفظه باسم data.js')};
$('#rs').onclick=()=>{if(!$('#rs').dataset.c){$('#rs').dataset.c=1;$('#rs').textContent='اضغط للتأكيد';return}try{localStorage.removeItem('site_data')}catch(x){}location.reload()};
show();
