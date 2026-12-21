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


const viewerStyle=document.createElement('style');
viewerStyle.textContent=`.media-viewer{position:fixed;inset:0;z-index:9999;background:rgba(5,5,9,.96);display:none;flex-direction:column;color:#fff}.media-viewer.open{display:flex}.viewer-top{display:flex;align-items:center;justify-content:space-between;padding:14px 20px;border-bottom:1px solid #30303d}.viewer-title{font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.viewer-close,.viewer-nav{border:1px solid #555568;background:#20202b;color:white;border-radius:10px;padding:10px 15px;cursor:pointer;font:inherit}.viewer-stage{flex:1;min-height:0;display:flex;align-items:center;justify-content:center;gap:16px;padding:16px}.viewer-stage img,.viewer-stage video{max-width:min(78vw,1200px);max-height:78vh;object-fit:contain}.viewer-bottom{padding:12px 20px;text-align:center;color:#bbb;font-size:13px}.viewer-nav:disabled{opacity:.25;cursor:not-allowed}@media(max-width:600px){.viewer-stage{gap:6px;padding:8px}.viewer-stage img,.viewer-stage video{max-width:calc(100vw - 92px);max-height:72vh}.viewer-nav{padding:9px;font-size:13px}}`;
document.head.append(viewerStyle);
const viewer=document.createElement('section');viewer.className='media-viewer';viewer.setAttribute('role','dialog');viewer.setAttribute('aria-modal','true');viewer.setAttribute('aria-label','Visualizador da biblioteca');
viewer.innerHTML='<div class="viewer-top"><strong class="viewer-title"></strong><button class="viewer-close" type="button">Fechar ✕</button></div><div class="viewer-stage"><button class="viewer-nav viewer-prev" type="button" aria-label="Imagem anterior">← Anterior</button><div class="viewer-media"></div><button class="viewer-nav viewer-next" type="button" aria-label="Próxima imagem">Próxima →</button></div><div class="viewer-bottom"></div>';
document.body.append(viewer);
let viewerItems=[],viewerIndex=0;
const viewerMedia=viewer.querySelector('.viewer-media');
function renderViewer(){const item=viewerItems[viewerIndex];if(!item)return;viewer.querySelector('.viewer-title').textContent=item.title||'Conteúdo';viewer.querySelector('.viewer-bottom').textContent=(viewerIndex+1)+' de '+viewerItems.length+(item.tags?.length?' · '+item.tags.join(', '):'');viewerMedia.replaceChildren();const el=document.createElement(item.media_type==='video'?'video':'img');el.src=item.media_url||'';if(el.tagName==='VIDEO'){el.controls=true;el.autoplay=true;el.playsInline=true}else{el.alt=item.title||'Conteúdo da biblioteca'}viewerMedia.append(el);viewer.querySelector('.viewer-prev').disabled=viewerIndex===0;viewer.querySelector('.viewer-next').disabled=viewerIndex===viewerItems.length-1}
function openViewer(index){viewerItems=window.__pornoCatalogItems||[];viewerIndex=index;renderViewer();viewer.classList.add('open');document.body.style.overflow='hidden'}
function closeViewer(){viewer.classList.remove('open');viewerMedia.replaceChildren();document.body.style.overflow=''}
viewer.querySelector('.viewer-close').onclick=closeViewer;
viewer.querySelector('.viewer-prev').onclick=()=>{if(viewerIndex>0){viewerIndex--;renderViewer()}};
viewer.querySelector('.viewer-next').onclick=()=>{if(viewerIndex<viewerItems.length-1){viewerIndex++;renderViewer()}};
viewer.addEventListener('click',e=>{if(e.target===viewer)closeViewer()});
document.addEventListener('keydown',e=>{if(!viewer.classList.contains('open'))return;if(e.key==='Escape')closeViewer();if(e.key==='ArrowLeft')viewer.querySelector('.viewer-prev').click();if(e.key==='ArrowRight')viewer.querySelector('.viewer-next').click()});

const grid=document.getElementById('catalogGrid');
const statusEl=document.getElementById('catalogStatus');
const catalogCount=document.getElementById('catalogCount');
const loadMore=document.getElementById('loadMoreCatalog');
const pageInfo=document.getElementById('catalogPageInfo');
const endpoint='https://jcalcytbijsofgxpfgtt.supabase.co/functions/v1/public-catalog';
let catalogPage=0, catalogQuery='', catalogBusy=false, catalogTotal=0;
function message(text){if(grid)grid.innerHTML='<div class="catalog-message">'+text+'</div>'}
function makeCard(item,index){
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
  card.append(body);card.tabIndex=0;card.setAttribute('role','button');card.setAttribute('aria-label','Abrir '+(item.title||'conteúdo'));card.style.cursor='pointer';card.addEventListener('click',()=>openViewer(index));card.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openViewer(index)}});return card;
}
async function loadCatalog(reset=false){
  if(!grid||catalogBusy)return;
  if(reset){catalogPage=0;catalogTotal=0;window.__pornoCatalogItems=[];grid.innerHTML='';}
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
    else {const current=window.__pornoCatalogItems||[];const offset=current.length;window.__pornoCatalogItems=reset?items:[...current,...items];items.forEach((item,i)=>grid.append(makeCard(item,offset+i)));}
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