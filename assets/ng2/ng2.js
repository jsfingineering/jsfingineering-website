const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
function view(){$$('.view').forEach(v=>v.classList.toggle('on',v.id===location.hash.slice(1)))}addEventListener('hashchange',view);view();
document.addEventListener('click',e=>{const c=e.target.closest('[data-find]');if(c)sessionStorage.setItem('find',c.dataset.find);
const b=e.target.closest('.dd button');if(b)b.parentNode.classList.toggle('open');if(e.target.id==='burger')$('#nav').classList.toggle('open');
const a=e.target.closest('[data-scroll]');if(!a)return;e.preventDefault();const id=a.dataset.scroll,t=id==='svc'?$('.cards'):document.getElementById(id)||$$('.pg h3')[+((id.match(/\d+$/)||[1])[0])-1];if(t)t.scrollIntoView({behavior:'smooth'})});
$$('.dl').forEach(a=>{const i=$('#vi'+a.dataset.n);if(i)a.href=i.getAttribute('src')});
const f=sessionStorage.getItem('find');if(f){const l=$$('.pg li').find(x=>x.textContent.includes(f));if(l){sessionStorage.removeItem('find');l.classList.add('hit');l.scrollIntoView({block:'center'})}}
