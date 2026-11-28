const nav=document.querySelector('.navlinks'), menu=document.querySelector('.menu');
if(menu) menu.addEventListener('click',()=>nav.classList.toggle('open'));
document.querySelectorAll('.navlinks a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));
const observer=new IntersectionObserver(entries=>entries.forEach(e=>e.isIntersecting&&e.target.classList.add('show')),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
const orb=document.querySelector('.orb');
if(orb){window.addEventListener('pointermove',e=>{orb.style.left=e.clientX+'px';orb.style.top=e.clientY+'px'})}
document.querySelectorAll('[data-year]').forEach(el=>el.textContent=new Date().getFullYear());
// Guard FormSubmit's attachment size limit before posting the enquiry.
const enquiryForm=document.querySelector('#enquiry-form');
if(enquiryForm){
 const upload=enquiryForm.querySelector('input[type="file"]');
 const formStatus=enquiryForm.querySelector('#form-status');
 enquiryForm.addEventListener('submit',event=>{
  const total=upload?Array.from(upload.files).reduce((sum,file)=>sum+file.size,0):0;
  if(total>10*1024*1024){
   event.preventDefault();
   if(formStatus){formStatus.textContent='The attachment must be 10 MB or smaller. Please choose a smaller file and submit again.';formStatus.setAttribute('role','alert');}
   upload.focus();
  }
 });
}

// Consistent Previous / Next navigation across the complete website.
(()=>{
 const pages=[
  ['index.html','Home'],
  ['pages/goals-values.html','Our Goals & Values'],
  ['pages/working-policy.html','Project Management & Working Policy'],
  ['pages/why-choose-js-fingineering.html','Why Choose Us?'],
  ['pages/clientele.html','Our Clientele'],
  ['pages/financial.html','Financial Services'],
  ['pages/engineering.html','Engineering Services'],
  ['pages/business-management.html','Business & Management Services'],
  ['pages/multidisciplinary.html','Multidisciplinary Services'],
  ['pages/ai-implementation.html','Artificial Intelligence Implementation'],
  ['pages/skills-training.html','Skills-Growth & Training'],
  ['pages/journeyscape.html','Journeyscape'],
  ['pages/interior-turnkey.html','Interior Design & Turnkey Works'],
  ['pages/valuation.html','Valuation'],
  ['pages/tev.html','TEV & Project Evaluation'],
  ['pages/lie.html','Independent Engineering / LIE'],
  ['pages/due-diligence.html','Due Diligence'],
  ['pages/audit-assurance.html','Audit & Assurance'],
  ['pages/technology-ai.html','Technology & AI'],
  ['pages/careers.html','Careers'],
  ['pages/contact.html','Contact Us']
 ];
 const current=location.pathname.split('/').pop()||'index.html';
 const inPages=location.pathname.includes('/pages/');
 const key=(inPages?'pages/':'')+current;
 let i=pages.findIndex(x=>x[0]===key);
 if(i<0) return;
 const wrap=document.createElement('nav');wrap.className='page-step-nav container';wrap.setAttribute('aria-label','Page navigation');
 const prev=pages[(i-1+pages.length)%pages.length],next=pages[(i+1)%pages.length];
 const prefix=inPages?'../':'';
 const prevHref=inPages?prev[0].replace('pages/',''):prev[0];
 const nextHref=inPages?next[0].replace('pages/',''):next[0];
 wrap.innerHTML='<a href="'+prevHref+'">← Back <span>'+prev[1]+'</span></a><a href="'+nextHref+'">Next <span>'+next[1]+'</span> →</a>';
 const footer=document.querySelector('footer');
 if(footer) footer.parentNode.insertBefore(wrap,footer); else document.body.appendChild(wrap);
})();
