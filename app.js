const $=s=>document.querySelector(s)
document.querySelectorAll('[data-icon]').forEach(el=>el.insertAdjacentHTML('afterbegin',icon(el.dataset.icon)))
$('#networks').innerHTML=socialLinks('header')
$('.follow .social').innerHTML=socialLinks('follow')
$('#footerSocial').innerHTML=socialLinks('footer')
const panel=$('#panel'),inside=$('#inside'),byId=id=>stairs.find(s=>s.id===id)
let cityFilter='',kind=''
try{saved=JSON.parse(localStorage.ced||'[]')}catch{}
function initHighlights(){
 const hero=$('#hero'),content=$('#slide'),rotation=$('#rotation')
 const order=featured.slice()
 for(let i=order.length-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1))
  ;[order[i],order[j]]=[order[j],order[i]]
 }
 try{
  if(order.length>1&&localStorage.cedOpening===order[0].id)order.push(order.shift())
  if(!$('#home').hidden)localStorage.cedOpening=order[0].id
 }catch{}
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 let slide=0,paused=reduced.matches,visible=false,hover=false,start,timer,request=0,target=0
 const canRotate=()=>order.length>1&&!paused&&visible&&!document.hidden&&!panel.open&&!hover&&!start&&!hero.querySelector('a:focus')
 const image=s=>'assets/'+(s.hero||s.photo)+'.webp'
 function schedule(){
  clearTimeout(timer)
  content.setAttribute('aria-live',canRotate()?'off':'polite')
  if(canRotate()){
   const next=new Image()
   next.src=image(order[(slide+1)%order.length])
   timer=setTimeout(()=>advance(1,true),8000)
  }
 }
 function paint(){
  const s=order[slide]
  hero.dataset.escada=s.id
  $('#heroCredit').innerHTML=credito(s.hero||s.photo,true)
  hero.style.backgroundImage='url('+image(s)+')'
  content.innerHTML=`<div class="label">Em destaque</div><h1>${s.name.replace(/^Escadaria (da Rua |do )?/,(_,prep)=>'Escadaria'+(prep?' '+prep.trim():'')+'<br>')}</h1>${locationText(s)}
  <div class="actions">${watch(s)}<a class="secondary" href="${stairLink(s)}">${icon('book')}Ver história</a></div>`
  $('#counter').innerHTML=`${String(slide+1).padStart(2,"0")}<i style="--pct:${100*(slide+1)/order.length}%"></i>${String(order.length).padStart(2,"0")}`
 }
 async function advance(delta,automatic=false){
  clearTimeout(timer)
  const id=++request
  target=(target+delta+order.length)%order.length
  const img=new Image()
  img.src=image(order[target])
  try{await img.decode()}catch{
   if(id===request){target=slide;schedule()}
   return
  }
  if(id!==request)return
  if(target===slide||(automatic&&!canRotate())){target=slide;schedule();return}
  if(!reduced.matches){
   const fade=content.animate([{opacity:1},{opacity:0}],{duration:170,fill:'forwards'})
   await fade.finished
   fade.cancel()
   if(id!==request)return
   if(automatic&&!canRotate()){target=slide;schedule();return}
   // A camada anterior mantém o enquadramento e o degradê próprios da foto.
   hero.querySelector('.previous')?.remove()
   const old=hero.cloneNode(false)
   old.removeAttribute('id')
   old.setAttribute('aria-hidden','true')
   old.classList.add('previous')
   hero.prepend(old)
   old.animate([{opacity:1},{opacity:0}],{duration:850,easing:'ease-in-out',fill:'forwards'}).onfinish=()=>old.remove()
   content.animate([{opacity:0,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:550,delay:100,fill:'backwards',easing:'ease-out'})
  }
  slide=target
  paint()
  schedule()
 }
 function setPaused(value){
  paused=value
  rotation.innerHTML=icon(paused?'play':'pause')
  rotation.setAttribute('aria-label',paused?'Iniciar destaques automáticos':'Pausar destaques')
  schedule()
 }
 paint()
 if(order.length<2){hero.querySelector('.controls').hidden=true;return}
 rotation.hidden=false
 setPaused(paused)
 rotation.onclick=()=>setPaused(!paused)
 reduced.onchange=e=>setPaused(e.matches)
 $('[data-icon=left]').onclick=()=>advance(-1)
 $('[data-icon=right]').onclick=()=>advance(1)
 hero.onpointerenter=e=>{if(e.pointerType==='mouse'){hover=true;schedule()}}
 hero.onpointerleave=()=>{hover=false;schedule()}
 hero.onfocusin=schedule
 hero.onfocusout=()=>queueMicrotask(schedule)
 hero.ontouchstart=e=>{start=e.touches[0];schedule()}
 hero.ontouchcancel=()=>{start=null;schedule()}
 hero.ontouchend=e=>{
  if(!start)return
  const end=e.changedTouches[0],dx=start.clientX-end.clientX,dy=start.clientY-end.clientY
  start=null
  if(Math.abs(dx)>65&&Math.abs(dx)>Math.abs(dy))advance(Math.sign(dx))
  else schedule()
 }
 document.addEventListener('visibilitychange',schedule)
 new MutationObserver(schedule).observe(panel,{attributes:true,attributeFilter:['open']})
 new IntersectionObserver(([entry])=>{
  visible=entry.intersectionRatio>=.5
  schedule()
 },{threshold:.5}).observe(hero)
}
initHighlights()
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
   $('meta[name="twitter:card"]').content=meta.card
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
