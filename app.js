const pages=[...document.querySelectorAll('.page')];
function showPage(id){pages.forEach(p=>p.classList.toggle('active',p.id===id));document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('active',a.dataset.page===id));window.scrollTo({top:0,behavior:'smooth'});}
document.querySelectorAll('[data-page]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();showPage(a.dataset.page)}));
document.querySelectorAll('[data-go]').forEach(b=>b.addEventListener('click',()=>showPage(b.dataset.go)));
const search=document.getElementById('search'), card=document.querySelector('.app-card'), empty=document.getElementById('empty');
search?.addEventListener('input',()=>{const found='langeditorzl редактор stalcraft'.includes(search.value.toLowerCase().trim())||search.value.trim()==='';card.style.display=found?'':'none';empty.hidden=found;});
const modal=document.getElementById('loginModal');
document.getElementById('loginBtn').onclick=()=>modal.classList.add('open');
document.getElementById('closeModal').onclick=()=>modal.classList.remove('open');
modal.addEventListener('click',e=>{if(e.target===modal)modal.classList.remove('open')});
document.getElementById('demoLogin').onclick=()=>{modal.classList.remove('open');toast('Демонстрационный режим — вход не требуется');};
const toastEl=document.getElementById('toast');let toastTimer;
function toast(message){toastEl.textContent=message;toastEl.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toastEl.classList.remove('show'),2600);}
const snow=document.querySelector('.snow'),snowBtn=document.getElementById('snowToggle');
snowBtn.onclick=()=>{snow.classList.toggle('off');snowBtn.textContent=snow.classList.contains('off')?'❄ Снег: выкл.':'❄ Снег: вкл.';};
