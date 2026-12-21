const gate=document.getElementById('ageGate');
const confirmed=sessionStorage.getItem('pornoia-age-confirmed')==='yes';
if(confirmed) gate?.classList.add('hidden');
document.getElementById('confirmAge')?.addEventListener('click',()=>{sessionStorage.setItem('pornoia-age-confirmed','yes');gate?.classList.add('hidden')});
document.getElementById('leaveSite')?.addEventListener('click',()=>{window.location.href='https://www.google.com/'});

const search=document.getElementById('searchInput');
const cards=[...document.querySelectorAll('.category-card')];
const count=document.getElementById('resultCount');
if(count) count.textContent=cards.length+' categorias';
function filterCategories(){const q=(search?.value||'').trim().toLocaleLowerCase('pt-BR');let visible=0;cards.forEach(card=>{const match=card.dataset.category.toLocaleLowerCase('pt-BR').includes(q);card.hidden=!match;if(match)visible++});if(count)count.textContent=visible+' categorias'}
cards.forEach(card=>card.addEventListener('click',()=>{if(search)search.value=card.dataset.category;filterCategories();document.getElementById('colecoes')?.scrollIntoView({behavior:'smooth'})}));

const grid=document.getElementById('catalogGrid');
const statusEl=document.getElementById('catalogStatus');
const catalogCount=document.getElementById('catalogCount');
const loadMore=document.getElementById('loadMoreCatalog');
const pageInfo=document.getElementById('catalogPageInfo');
const endpoint='https://jcalcytbijsofgxpfgtt.supabase.co/functions/v1/public-catalog';
let catalogPage=0, catalogQuery='', catalogBusy=false, catalogTotal=0;
function message(text){if(grid)grid.innerHTML='<div class="catalog-message">'+text+'</div>'}
function makeCard(item){
  const card=document.createElement('article');card.className='catalog-card';
  const media=item.media_type==='video'?document.createElement('video'):document.createElement('img');
  media.src=item.media_url||'';media.loading='lazy';media.alt=item.title||'Conteúdo do catálogo';
  if(item.media_type==='video'){media.controls=true;media.preload='metadata';}
  if(!item.media_url){media.removeAttribute('src');media.alt='Prévia indisponível';}
  card.append(media);
  const body=document.createElement('div');body.className='catalog-card-body';
  const title=document.createElement('h3');title.textContent=item.title||'Sem título';
  const meta=document.createElement('p');meta.textContent=(item.media_type||'mídia')+' · '+new Date(item.created_at).toLocaleDateString('pt-BR');
  body.append(title,meta);
  if(Array.isArray(item.tags)&&item.tags.length){const tags=document.createElement('div');tags.className='catalog-tags';item.tags.slice(0,5).forEach(tag=>{const t=document.createElement('span');t.textContent=tag;tags.append(t)});body.append(tags)}
  if(item.source_url){const a=document.createElement('a');a.className='catalog-source';a.href=item.source_url;a.target='_blank';a.rel='noopener noreferrer';a.textContent='Abrir fonte original ↗';body.append(a)}
  card.append(body);return card;
}
async function loadCatalog(reset=false){
  if(!grid||catalogBusy)return;
  if(reset){catalogPage=0;catalogTotal=0;grid.innerHTML='';}
  catalogBusy=true;if(statusEl)statusEl.textContent='Carregando conteúdos aprovados…';
  if(loadMore)loadMore.disabled=true;
  try{
    const params=new URLSearchParams({page:String(catalogPage),limit:'36'});
    if(catalogQuery)params.set('q',catalogQuery);
    const response=await fetch(endpoint+'?'+params.toString(),{headers:{'Accept':'application/json'}});
    if(!response.ok)throw new Error('A biblioteca não respondeu ('+response.status+').');
    const payload=await response.json();const items=payload.items||[];
    if(reset&&items.length===0){message('Nenhum conteúdo aprovado encontrado.');}
    else if(items.length===0&&catalogPage===0){message('Nenhum conteúdo aprovado encontrado.');}
    else items.forEach(item=>grid.append(makeCard(item)));
    catalogTotal+=items.length;
    if(statusEl)statusEl.textContent=catalogTotal+' conteúdo(s) carregado(s)';
    if(catalogCount)catalogCount.textContent=catalogTotal+' itens exibidos';
    if(pageInfo)pageInfo.textContent=items.length?'Página '+(catalogPage+1):'';
    catalogPage++;
    if(loadMore)loadMore.hidden=items.length<36;
  }catch(error){
    if(statusEl)statusEl.textContent='Não foi possível carregar o acervo.';
    if(reset)message('Erro ao carregar a biblioteca. Atualize a página em instantes.');
    console.error('PORNO.IA catalog:',error);
  }finally{catalogBusy=false;if(loadMore)loadMore.disabled=false;}
}
loadMore?.addEventListener('click',()=>loadCatalog(false));
let searchTimer;
search?.addEventListener('input',()=>{clearTimeout(searchTimer);searchTimer=setTimeout(()=>{catalogQuery=search.value.trim();loadCatalog(true);},350)});
search?.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();catalogQuery=search.value.trim();loadCatalog(true);document.getElementById('colecoes')?.scrollIntoView({behavior:'smooth'});}});
loadCatalog(true);