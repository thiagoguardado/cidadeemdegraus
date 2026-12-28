const $=s=>document.querySelector(s)
document.querySelectorAll('[data-icon]').forEach(el=>el.insertAdjacentHTML('afterbegin',icon(el.dataset.icon)))
$('#networks').innerHTML=socialLinks('header')
$('.follow .social').innerHTML=socialLinks('follow')
$('#footerSocial').innerHTML=socialLinks('footer')
const panel=$('#panel'),inside=$('#inside'),byId=id=>stairs.find(s=>s.id===id)
let slide=0,cityFilter='',kind=''
try{saved=JSON.parse(localStorage.ced||'[]')}catch{}
function showSlide(delta=0){
 slide=(slide+delta+featured.length)%featured.length
 if(delta&&motion())$('#slide').animate([{opacity:.35,transform:'translateX('+delta*16+'px)'},{opacity:1,transform:'none'}],{duration:350,easing:'ease-out'})
 const s=featured[slide]
 $('#hero').dataset.escada=s.id
 $('#heroCredit').innerHTML=credito(s.hero||s.photo,true)
 $('#hero').style.backgroundImage='url(assets/'+(s.hero??s.photo)+'.webp)'
 $('#slide').innerHTML=`<div class="label">Em destaque</div><h1>${s.name.replace(/^Escadaria (da Rua |do )?/,(_,prep)=>'Escadaria'+(prep?' '+prep.trim():'')+'<br>')}</h1>${locationText(s)}
 <div class="actions">${watch(s)}<a class="secondary" href="${stairLink(s)}">${icon('book')}Ver história</a></div>`
 $('#counter').innerHTML=`${String(slide+1).padStart(2,"0")}<i style="--pct:${100*(slide+1)/featured.length}%"></i>${String(featured.length).padStart(2,"0")}`
}
showSlide()
$('[data-icon=left]').onclick=()=>showSlide(-1)
$('[data-icon=right]').onclick=()=>showSlide(1)
let start
$('#hero').ontouchstart=e=>start=e.touches[0].clientX
$('#hero').ontouchend=e=>{
 const d=start-e.changedTouches[0].clientX
 if(Math.abs(d)>65)showSlide(Math.sign(d))
}
document.addEventListener('error',e=>{
 if(e.target.matches?.('img')&&!e.target.src.endsWith('/marca.jpg'))e.target.src='assets/marca.jpg'
},true)
function render(){
 const items=stairs.filter(s=>(!cityFilter||s.city===cityFilter)&&(!kind||(kind==='historia')===!!s.story))

 $('#active').innerHTML=cityFilter||kind?`<button id="clear">${[cityFilter,kind&&(kind==='historia'?'Com história':'Só vídeo')].filter(Boolean).join(' • ')} ${icon('close')}</button>`:''
 if($('#clear'))$('#clear').onclick=()=>{cityFilter=kind='';render()}
 const results=$('#results')
 if(!items.length){results.innerHTML='<p>Nenhuma escadaria com esses filtros.</p>';return}
 results.innerHTML='<div class="cards">'+items.map(card).join('')+'</div>'
}
function openPanel(html,type=''){
 panel.className=type;inside.innerHTML=html
 if(!panel.open)panel.showModal()
 panel.scrollTop=0
}
function credits(){
 const photos=Object.keys(fotos).map(src=>`<p>${fotos[src][2]}<br>${credito(src,true)}</p>`).join('')
 openPanel(`<h2>Créditos e fontes</h2>
 <p>Caminhadas e filmagens de Thiago Guardado para o Cidade em Degraus. Cada história traz os documentos usados na pesquisa, por período.</p>
 <h3>Fotografias</h3><p>Agência Porto Alegre. Cada ficha do Banco de Imagens indica a autoria e as condições de uso.</p>${photos}
 <h3>Registros históricos</h3>${Object.keys(arquivo).map(key=>`<p>${arquivo[key][0]}<br>${archiveCredit(key)}</p>`).join('')}
 <h3>Mapa</h3><p>Limites e relevo de <a href="https://www.naturalearthdata.com/about/terms-of-use/" target="_blank" rel="noopener">Natural Earth ↗</a>. Coordenadas municipais de <a href="https://github.com/kelvins/municipios-brasileiros" target="_blank" rel="noopener">Kelvin S. do Prado ↗</a> · <a href="assets/municipios.txt" target="_blank">Licença MIT</a>.</p>
 <h3>Tipografia</h3><p><a href="https://github.com/productiontype/Newsreader" target="_blank" rel="noopener">Newsreader ↗</a> · <a href="assets/newsreader.txt" target="_blank">Licença OFL</a><br><a href="https://github.com/googlefonts/dm-fonts" target="_blank" rel="noopener">DM Sans ↗</a> · <a href="assets/dmsans.txt" target="_blank">Licença OFL</a></p>
 <p>YouTube e TikTok são marcas de seus respectivos titulares.</p>`,'about credits')
}
const motion=()=>!matchMedia('(prefers-reduced-motion: reduce)').matches
const moveTo=el=>el.scrollIntoView({behavior:motion()?'smooth':'instant',block:'start'})
let returnY=null,sectionObserver
function showDetail(s){
 $('#detail').innerHTML=detailHTML(s)
 document.querySelectorAll('.expand').forEach(btn=>btn.onclick=()=>{
  const img=btn.querySelector('img')
  openPanel(`<img src="${img.src}" alt="${img.alt}"><p>${btn.nextElementSibling.innerHTML}</p>`,'photoView')
 })
 const mainVideo=$('#film .poster.youtube')
  if(s.youtube&&mainVideo)mainVideo.onclick=e=>{if(!e.ctrlKey&&!e.metaKey){e.preventDefault();playHere()}}
 if(s.story){
  const tabs=[...document.querySelectorAll('[data-jump]')]
  const update=()=>{
   const current=scrollY+innerHeight>=document.documentElement.scrollHeight-2?tabs.at(-1):tabs.filter(b=>$('#'+b.dataset.jump).getBoundingClientRect().top<innerHeight*.42).pop()||tabs[0]
   tabs.forEach(b=>b.classList.toggle('chosen',b===current))
  }
  sectionObserver=new IntersectionObserver(update,{rootMargin:'-15% 0% -60%'})
  tabs.forEach(b=>{
   const el=$('#'+b.dataset.jump)
   b.onclick=()=>moveTo(el)
   sectionObserver.observe(el)
  })
  update()
 }
 $('#share').onclick=async()=>{
  const url=new URL(stairLink(s),document.baseURI).href
  try{
   if(navigator.share)await navigator.share({title:s.name,url})
   else{
    await navigator.clipboard.writeText(url)
    $('#share').innerHTML='✓'
    $('#share').ariaLabel='Link copiado'
   }
  }catch(err){if(err.name!=='AbortError')openPanel(`<h2>Compartilhar</h2><input aria-label="Link da página" readonly value="${url}">`)}
 }
}
function playHere(){
 const poster=$('#film .poster')
 if(!poster)return
 const videoId=new URL(poster.href).searchParams.get('v')
 if(!videoId)return
 const frame=document.createElement('iframe')
 frame.title=poster.ariaLabel
 frame.className='youtube'
 frame.allow='autoplay; fullscreen; picture-in-picture'
 frame.allowFullscreen=true
 frame.src='https://www.youtube-nocookie.com/embed/'+videoId+'?autoplay=1'+metrics.playerOptions()
 poster.replaceWith(frame)
 metrics.player(frame,videoId)
}
$('#filter').onclick=()=>{
 openPanel(`<h2>Filtros</h2><form><label>Cidade<select id="uf"><option value="">Todas as cidades</option>${[...new Set(stairs.map(s=>s.city).filter(Boolean))].sort().map(u=>'<option>'+u+'</option>').join('')}</select></label>
 <label ${stairs.every(s=>s.story)?'hidden':''}>Conteúdo<select id="kind"><option value="">Todos</option><option value="historia">Com história</option>${stairs.some(s=>!s.story)?'<option value="video">Só vídeo</option>':''}</select></label><button class="cta">Aplicar filtros</button></form>`)
 $('#uf').value=cityFilter;$('#kind').value=kind
 $('form').onsubmit=e=>{e.preventDefault();cityFilter=$('#uf').value;kind=$('#kind').value;panel.close();render()}
}
$('#find').onclick=()=>{
 openPanel('<h2>Buscar</h2><input id="query" type="search" placeholder="Escadaria, cidade ou estado" aria-label="Buscar no acervo"><div id="matches"></div>')
 const norm=t=>t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')
 const q=$('#query')
 q.oninput=()=>$('#matches').innerHTML=rows(stairs.filter(s=>norm(s.name+' '+s.city+' '+s.uf+' '+(s.district||'')).includes(norm(q.value.trim()))))||'<p>Nenhuma escadaria encontrada.</p>'
 q.oninput();q.focus()
}
function favorites(){openPanel('<h2>Salvos</h2>'+(rows(stairs.filter(s=>saved.includes(s.id)))||'<p>Toque no marcador de uma escadaria para guardá-la neste dispositivo.</p>'),'favorites')}
$('#saved').onclick=favorites
$('#mobileSaved').onclick=favorites
$('#mobileFind').onclick=$('#find').onclick
function menu(open){$('#menu').ariaExpanded=open;$('#nav').classList.toggle('shown',open)}
document.addEventListener('click',e=>{
 const target=e.target.closest('button,a')
 menu(target===$('#menu')&&$('#menu').ariaExpanded!=='true')
 if(!target)return
 const {save:id,video:vid}=target.dataset
 if(id){
  saved=saved.includes(id)?saved.filter(k=>k!==id):[...saved,id]
  try{localStorage.ced=JSON.stringify(saved)}catch{}
  document.querySelectorAll('[data-save="'+id+'"]').forEach(b=>b.ariaPressed=saved.includes(id))
  if(panel.open&&panel.className==='favorites')favorites()
 }
 if(vid){
  if(target.closest('#detail')){moveTo($('#film'));playHere()}
  else if(!byId(vid).youtube&&videosFor(byId(vid)).length===1)window.open(videosFor(byId(vid))[0].href,'_blank','noopener')
  else navigate(stairLink(byId(vid))+(staticSite?'#video':'/video'))
 }
 if(target.tagName==='A'&&!target.target&&target.origin===location.origin&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey){
  if(target.hash||target.pathname.startsWith(new URL('escadas/',document.baseURI).pathname)){
   e.preventDefault()
   navigate(target.href)
  }
 }
})
function navigate(url){
 const dest=new URL(url,document.baseURI)
 if(dest.hash==='#creditos'||dest.hash==='#projeto')dest.pathname=location.pathname
 if(dest.href!==location.href){
  prior=location.href
  history.pushState(null,'',dest)
 }
 route()
}
function route(initial=false){
 let hash=location.hash||'#inicio'
 const legacy=hash.match(/^#escada\/([^/]+)(\/video)?$/)
 const pathID=location.pathname.match(/\/escadas\/([^/]+)\/(?:index.html)?$/)?.[1]
 const s=byId(legacy?legacy[1]:pathID)
 if(staticSite&&legacy&&s){
  hash=legacy[2]?'#video':''
  history.replaceState(null,'',new URL(stairLink(s)+location.search+hash,document.baseURI))
 }
 if(hash==='#creditos'){credits();return}
 if(hash==='#projeto'){
  openPanel('<h2>O projeto</h2><p>Uma escada pode ser um atalho para casa, uma arquibancada na festa do bairro ou um caminho de peregrinação.</p><p>O Cidade em Degraus registra em vídeo as escadarias que fazem parte da vida das cidades. Em algumas delas, voltamos no tempo para descobrir como surgiram e quem as transformou.</p><small>Um projeto de @thiagoguardado • YouTube @cidadeemdegraus e TikTok @escadasporai.</small>','about')
  return
 }
 const home=$('#home'),detail=$('#detail'),wasHome=!home.hidden
 panel.close()
 sectionObserver?.disconnect()
 function change(){
  if(s&&wasHome&&!initial){
   returnY=scrollY
   originSection=['#acervo','#mapa','#inicio'].find(id=>$(id).getBoundingClientRect().top<=innerHeight*.36)||'#inicio'
  }
  if(staticSite){
   const meta=metadata(s)
   document.title=meta.title
   $('link[rel=canonical]').href=meta.url
   $('meta[name=description]').content=meta.description
   for(const [key,value] of Object.entries(meta.social))$('meta[property="og:'+key+'"]').content=value
   $('#schema').textContent=JSON.stringify(meta.schema)
  }else document.title=s?s.name+' • Cidade em Degraus':'Cidade em Degraus'
  metrics.page(s)
  home.hidden=!!s;detail.hidden=!s
  document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('current',a.hash===(s?'#acervo':hash)))
  if(s){
   showDetail(s)
   window.scrollTo(0,0)
   if(hash==='#video'||hash.endsWith('/video')){
    $('#film').scrollIntoView()
    if(s.youtube)playHere()
   }
  }else{
   detail.replaceChildren()
   const destination=['#acervo','#mapa','#comunidade'].includes(hash)?$(hash):document.body
   if(!wasHome&&hash===originSection&&returnY!==null)window.scrollTo(0,returnY)
   else if(initial||!wasHome)destination.scrollIntoView()
   else moveTo(destination)
   returnY=null
  }
 }
 if(!initial&&motion()&&(s||!wasHome)&&document.startViewTransition)document.startViewTransition(change)
 else change()
}
$('#close').onclick=()=>panel.close()
panel.onclick=e=>{if(e.target===panel)panel.close()}
panel.onclose=()=>{
 if(panel.open)return
 inside.innerHTML=''
 if(['#projeto','#creditos'].includes(location.hash))history.replaceState(null,'',prior)
}
let prior=['#projeto','#creditos'].includes(location.hash)?'#inicio':location.href
window.onpopstate=()=>route()
history.scrollRestoration='manual'
if(staticSite)$('base').href=document.baseURI
render();buildGlobe();route(true)
