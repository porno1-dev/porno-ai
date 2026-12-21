const gate=document.getElementById('ageGate');
const confirmed=sessionStorage.getItem('pornoia-age-confirmed')==='yes';
if(confirmed) gate?.classList.add('hidden');
document.getElementById('confirmAge')?.addEventListener('click',()=>{sessionStorage.setItem('pornoia-age-confirmed','yes');gate?.classList.add('hidden')});
document.getElementById('leaveSite')?.addEventListener('click',()=>{window.location.href='https://www.google.com/'});
const search=document.getElementById('searchInput');
const cards=[...document.querySelectorAll('.category-card')];
const count=document.getElementById('resultCount');
count.textContent=cards.length+' categorias';
function filter(){const q=(search?.value||'').trim().toLocaleLowerCase('pt-BR');let visible=0;cards.forEach(card=>{const match=card.dataset.category.toLocaleLowerCase('pt-BR').includes(q);card.hidden=!match;if(match)visible++});count.textContent=visible+' categorias'}
search?.addEventListener('input',filter);
search?.addEventListener('keydown',e=>{if(e.key==='Enter'){filter();document.getElementById('categorias')?.scrollIntoView({behavior:'smooth'})}});
cards.forEach(card=>card.addEventListener('click',()=>{search.value=card.dataset.category;filter();document.getElementById('categorias')?.scrollIntoView({behavior:'smooth'})}));
