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

// Add visible Back and Next buttons throughout the website.
(()=>{
 const pages=[
  ['index.html','Home'],
  ['pages/goals-values.html','Our Goals & Values'],
  ['pages/working-policy.html','Project Management & Working Policy'],
  ['pages/why-choose-js-fingineering.html','Why Choose Us?'],
  ['pages/our-journey.html','Our Journey'],
  ['pages/clientele.html','Our Clientele'],
  ['pages/financial.html','Financial Services'],
  ['pages/engineering.html','Engineering Services'],
  ['pages/business-management.html','Business & Management Services'],
  ['pages/multidisciplinary.html','Multidisciplinary Services'],
  ['pages/ai-implementation.html','Artificial Intelligence Implementation'],
  ['pages/skills-training.html','Skills-Growth & Training'],
  ['pages/journeyscape.html','Journey | Scape'],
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
 const segments=location.pathname.split('/').filter(Boolean);
 const inPages=segments.includes('pages');
 let route=segments.length?segments[segments.length-1]:'index.html';
 if(!route.toLowerCase().endsWith('.html')) route+='.html';
 const key=(inPages?'pages/':'')+route;
 const confirmation=key==='pages/enquiry-received.html';
 const index=pages.findIndex(page=>page[0]===key);
 if(index<0&&!confirmation) return;
 const prev=confirmation?pages[pages.length-1]:pages[(index-1+pages.length)%pages.length];
 const next=confirmation?pages[0]:pages[(index+1)%pages.length];
 const href=page=>inPages?page[0].replace(/^pages\//,''):page[0];
 const wrap=document.createElement('nav');
 wrap.className='page-step-nav container';
 wrap.setAttribute('aria-label','Page navigation');
 wrap.innerHTML='<a href="'+href(prev)+'" aria-label="Back to '+prev[1]+'">← Back <span>'+prev[1]+'</span></a><a href="'+href(next)+'" aria-label="Next: '+next[1]+'">Next <span>'+next[1]+'</span> →</a>';
 const footer=document.querySelector('footer');
 if(footer) footer.parentNode.insertBefore(wrap,footer); else document.body.appendChild(wrap);
})();
