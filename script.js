const menuToggle=document.querySelector('.menu-toggle');
const nav=document.querySelector('.main-nav');
if(menuToggle&&nav){menuToggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');menuToggle.setAttribute('aria-expanded',String(open));});}

function formatNumber(value){return new Intl.NumberFormat('en-US').format(value)}
const counters=document.querySelectorAll('.counter');
if(counters.length){const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){const el=entry.target,target=+el.dataset.target,start=performance.now(),duration=1500;function tick(now){const p=Math.min((now-start)/duration,1),ease=1-Math.pow(1-p,3);el.textContent=formatNumber(Math.round(target*ease));if(p<1)requestAnimationFrame(tick)}requestAnimationFrame(tick);observer.unobserve(el)}})},{threshold:.35});counters.forEach(el=>observer.observe(el))}

function toast(message){const el=document.querySelector('.toast');if(!el)return;el.textContent=message;el.classList.add('show');setTimeout(()=>el.classList.remove('show'),3500)}
document.querySelectorAll('[data-newsletter]').forEach(form=>form.addEventListener('submit',e=>{e.preventDefault();const data=new FormData(form);if(!data.get('email')?.toString().includes('@')){toast('Please enter a valid email address.');return}toast('Thank you — you are subscribed to field notes.');form.reset()}));

document.querySelectorAll('.package').forEach(pkg=>pkg.addEventListener('click',()=>{document.querySelectorAll('.package').forEach(p=>p.classList.remove('selected'));pkg.classList.add('selected');pkg.querySelector('input').checked=true;const amount=pkg.dataset.amount;const custom=document.querySelector('[name="customAmount"]');if(custom)custom.value=amount}));

const projectSearch=document.getElementById('projectSearch');
const categoryFilter=document.getElementById('categoryFilter');
const statusFilter=document.getElementById('statusFilter');
function filterProjects(){const cards=[...document.querySelectorAll('.project-card')];if(!cards.length)return;const query=(projectSearch?.value||'').toLowerCase();const category=categoryFilter?.value||'';const status=statusFilter?.value||'';cards.forEach(card=>{const matchesText=card.textContent.toLowerCase().includes(query);const matchesCategory=!category||card.dataset.category===category;const matchesStatus=!status||card.dataset.status===status;card.style.display=matchesText&&matchesCategory&&matchesStatus?'':'none'})}
projectSearch?.addEventListener('input',filterProjects);categoryFilter?.addEventListener('change',filterProjects);statusFilter?.addEventListener('change',filterProjects);
