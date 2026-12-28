const $=s=>document.querySelector(s)
const paths={
 center:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 1v5m0 12v5M1 12h5m12 0h5M14 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
 rotate:'M3 12c0-6 18-6 18 0S3 18 3 12m4-4-5 3 4 4',
 share:'M12 15V2m-5 5 5-5 5 5M5 11H3v10h18V11h-2',
 search:'M17 17l5 5 M19 10.5a8.5 8.5 0 1 1-17 0 8.5 8.5 0 1 1 17 0',
 save:'M5 21V4q0-2 2-2h10q2 0 2 2v17l-7-5Z',menu:'M2 6h20M2 12h20M2 18h20',
 pin:'M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 0 1 16 0 M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
 play:'M6 4v16l14-8Z',left:'M21 12H3m8-8-8 8 8 8',right:'M3 12h18m-8-8 8 8-8 8',
 book:'M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5Q17 3 12 6v15',
 filters:'M2 7h4m4 0h12M2 17h12m4 0h4M10 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0M18 17a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
 grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
 map:'M2 5l7-3 6 3 7-3v17l-7 3-6-3-7 3zM9 2v17M15 5v17',close:'M5 5l14 14M19 5 5 19'
}
function icon(k){return `<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${paths[k]}" fill="${k==='play'?'currentColor':'none'}"/></svg>`}
document.querySelectorAll('[data-icon]').forEach(el=>el.insertAdjacentHTML('afterbegin',icon(el.dataset.icon)))
const youtubeChannel='https://www.youtube.com/@cidadeemdegraus'
const tiktokProfile='https://www.tiktok.com/@escadasporai'
function socialLinks(placement,videoId,postId){
 const youtubeLogo='<svg aria-hidden="true" viewBox="0 0 24 24"><path fill-rule="evenodd" d="M23.5 6.8a3 3 0 0 0-2.1-2.2C19.5 4 12 4 12 4s-7.5 0-9.4.6A3 3 0 0 0 .5 6.8 32 32 0 0 0 0 12a32 32 0 0 0 .5 5.2 3 3 0 0 0 2.1 2.2C4.5 20 12 20 12 20s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.2A32 32 0 0 0 24 12a32 32 0 0 0-.5-5.2ZM9.6 8.4v7.2l6.3-3.6Z"/></svg>'
 const tiktokLogo='<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M13 1.5h4A5.7 5.7 0 0 0 22.5 7v4A9.8 9.8 0 0 1 17 9.3v6.4a7.3 7.3 0 1 1-8-7.2V13a3 3 0 1 0 4 2.8Z"/></svg>'
 const subscribe=placement==='follow'||(placement==='movie'&&!videoId)
 const url=videoId?'https://www.youtube.com/watch?v='+encodeURIComponent(videoId):youtubeChannel+(subscribe?'?sub_confirmation=1':'')
 const label=videoId?'Ver no YouTube':subscribe?'Inscreva-se no YouTube':'YouTube'
 return `<a class="ytLink" href="${url}" aria-label="${label} · Cidade em Degraus" target="_blank" rel="noopener noreferrer">${youtubeLogo}<span>${label}</span></a>
 <a class="ttLink" href="${tiktokProfile}${postId?'/video/'+postId:''}" aria-label="TikTok · @escadasporai" target="_blank" rel="noopener noreferrer">${tiktokLogo}<span>${postId?'Ver no TikTok':'TikTok'}</span></a>`
}
$('#networks').innerHTML=socialLinks('header')
$('.follow .social').innerHTML=socialLinks('follow')
$('#footerSocial').innerHTML=socialLinks('footer')
const panel=$('#panel'),inside=$('#inside'),byId=id=>stairs.find(s=>s.id===id)
const locationText=s=>!s.city?'':`<span class="location">${icon('pin')}${[s.city,s.uf].filter(Boolean).join(', ')}</span>`
const featured=stairs.filter(s=>s.story&&!s.illustration).sort((a,b)=>Number(b.id==='amor')-Number(a.id==='amor'))
let slide=0,cityFilter='',kind='',saved=[]
try{saved=JSON.parse(localStorage.ced||'[]')}catch{}
function watch(s){
 return `<button class="cta" data-video="${s.id}">${icon('play')}${s.youtube?'Assistir vídeo':'Ver vídeos'}</button>`
}
function showSlide(delta=0){
 slide=(slide+delta+featured.length)%featured.length
 if(delta&&motion())$('#slide').animate([{opacity:.35,transform:'translateX('+delta*16+'px)'},{opacity:1,transform:'none'}],{duration:350,easing:'ease-out'})
 const s=featured[slide]
 $('#hero').dataset.escada=s.id
 $('#heroCredit').innerHTML=credito(s.hero||s.photo,true)
 $('#hero').style.backgroundImage='url(assets/'+(s.hero??s.photo)+'.webp)'
 $('#slide').innerHTML=`<div class="label">Em destaque</div><h1>${s.name.replace(/^Escadaria (da Rua |do )?/,(_,prep)=>'Escadaria'+(prep?' '+prep.trim():'')+'<br>')}</h1>${locationText(s)}
 <div class="actions">${watch(s)}<a class="secondary" href="#escada/${s.id}">${icon('book')}Ver história</a></div>`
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
function credito(src,link=false){
 const photo=fotos[src]
 if(!photo)return ''
 const [author,id]=photo
 return link?`<a class="photoBy" href="${banco+id}" target="_blank" rel="noopener noreferrer">${author} / PMPA ↗</a>`:`<small class="byline">${author} / PMPA</small>`
}
function picture(s){
 return s.photo&&s.photo!=='capa'?'assets/'+s.photo+'.webp':'assets/capa.svg'
}
function cover(s){
 const url=picture(s)
 return `<img loading="lazy" src="${url}" alt="${s.illustration?'Ilustração do Cidade em Degraus':''}" referrerpolicy="no-referrer">`
}
document.addEventListener('error',e=>{
 if(e.target.matches?.('img')&&!e.target.src.endsWith('/marca.jpg'))e.target.src='assets/marca.jpg'
},true)
function save(s){
 return `<button class="save" data-save="${s.id}" aria-pressed="${saved.includes(s.id)}" aria-label="Salvar ${s.name}">${icon('save')}</button>`
}
function card(s){
 return `<article><a href="#escada/${s.id}">
 <div class="thumb">${cover(s)}${s.story?`<span class="tag">${icon('book')}Com história</span>`:''}</div>
 <h3>${s.name}</h3>${locationText(s)}</a>${credito(s.photo,true)}
 ${save(s)}<button class="play" aria-label="Vídeos de ${s.name}" data-video="${s.id}">${icon(s.youtube||s.tiktok||publications[s.id].short?'play':'search')}</button></article>`
}
function rows(items){
 return items.map(s=>`<div class="row"><a href="#escada/${s.id}">${cover(s)}<div>${s.name}${locationText(s)}${credito(s.photo)}</div></a>${save(s)}</div>`).join('')
}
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
function videosFor(s){
 const info=publications[s.id]
 const name=s.id==='camerino'?'Escadarias da Rua Camerino':s.name
 const list=[]
 if(!s.auto||s.youtube)list.push({type:'youtube',label:'Caminhada completa',duration:info.duration,
  direct:!!s.youtube,href:s.youtube?'https://www.youtube.com/watch?v='+s.youtube:youtubeChannel+'/search?query='+encodeURIComponent(name)})
 if('short' in info)list.push({type:'short',label:info.shortTitle||(s.id==='camerino'?'A história da Camerino':'Como a escadaria ganhou cor'),href:info.short?'https://www.youtube.com/shorts/'+info.short:youtubeChannel+'/shorts',direct:!!info.short})
 const post=(id,label)=>({type:'tiktok',label,href:id?tiktokProfile+'/video/'+id:tiktokProfile,direct:!!id})
 if('walk' in info)list.push(post(info.walk,'Caminhada'))
 if(!s.auto||s.tiktok)list.push(post(s.tiktok,'walk' in info?'Antes e agora':s.auto?'Vídeo no TikTok':'Caminhada'))
 return list.concat(info.extra||[])
}
function mediaSection(s){
 const videos=videosFor(s)
 const primary=videos.find(v=>v.direct)||videos[0]
 const platform=v=>({youtube:'YouTube',short:'YouTube Shorts',tiktok:'TikTok'})[v.type]
 const badge=v=>v.direct?platform(v):v.type==='youtube'?'Buscar no YouTube':v.type==='short'?'Abrir Shorts':'Abrir perfil'
 const poster=`<a class="poster ${primary.type}" href="${primary.href}" target="_blank" rel="noopener" aria-label="${badge(primary)} · ${s.name}">${cover(s)}<span>${icon(primary.direct?'play':'search')}</span><b>${badge(primary)} ↗</b></a>`
 return `<section id="film">${s.story?'<h2>Vídeos</h2>':''}${poster}${credito(s.photo,true)}
 <div class="videoList">${videos.map(v=>`<a href="${v.href}" target="_blank" rel="noopener" class="publication ${v.type}" aria-label="${platform(v)} · ${v.label} · ${badge(v)}">
 <div><small>${platform(v)}${v.duration?' · '+v.duration:''}</small>${v.label}</div><span>${v.direct?'Assistir':v.type==='youtube'?'Buscar no canal':v.type==='short'?'Abrir Shorts':'Abrir perfil'} ↗</span></a>`).join('')}</div>
 ${s.creditUrl?`<small>Informações • <a class="source" href="${s.creditUrl}" target="_blank" rel="noopener">Turismo Nova Petrópolis ↗</a></small>`:''}
 <div class="social filmLinks">${socialLinks('follow')}</div></section>`
}
function archiveImage(src){
 if(src.endsWith('-caminhada')){
  const s=stairs.find(stair=>stair.articlePhoto===src)
  return `<figure><button class="expand" aria-label="Ampliar imagem"><img loading="lazy" src="assets/${src}.webp" alt="${s.name} durante a caminhada"><span>${icon('search')}</span></button><figcaption>Imagem da caminhada · <a class="source" href="https://www.youtube.com/watch?v=${s.youtube}" target="_blank" rel="noopener">Cidade em Degraus ↗</a></figcaption></figure>`
 }
 if(!fotos[src])return ''
 const [,,alt,width,height]=fotos[src]
 return `<figure><button class="expand" aria-label="Ampliar foto — ${alt}"><img loading="lazy" width="${width}" height="${height}" src="assets/${src}.webp" alt="${alt}"><span>${icon('search')}</span></button><figcaption>${alt} · ${credito(src,true)}</figcaption></figure>`
}
function citation([label,url],n){
 const name=(n?n+'. ':'')+label
 return url?`<a class="source" href="${url}" target="_blank" rel="noopener noreferrer">${name} ↗</a>`:`<p>${name}</p>`
}
function timeline(s){
 return `<section id="history"><h2>Linha do tempo</h2><ol>${s.timeline.map(([year,title,body,ids,picture])=>
  `<li><time>${year}</time><div><h3>${title}</h3><p>${body}</p>${picture?archiveImage(picture):''}
  <details><summary>${ids.length===1?'Fonte':'Fontes deste período'}</summary>${ids.map(i=>citation(s.refs[i],i+1)).join('')}</details></div></li>`
 ).join('')}</ol></section>`
}
function credits(){
 const photos=Object.keys(fotos).map(src=>`<p>${fotos[src][2]}<br>${credito(src,true)}</p>`).join('')
 openPanel(`<h2>Créditos e fontes</h2>
 <p>Caminhadas e filmagens de Thiago Guardado para o Cidade em Degraus. As capas desenhadas são ilustrações do projeto. Cada história traz os documentos usados na pesquisa, por período.</p>
 <h3>Fotografias</h3><p>Agência Porto Alegre. Cada ficha do Banco de Imagens indica a autoria e as condições de uso.</p>${photos}
 <h3>Mapa</h3><p>Limites e relevo de <a href="https://www.naturalearthdata.com/about/terms-of-use/" target="_blank" rel="noopener">Natural Earth ↗</a>. Coordenadas municipais de <a href="https://github.com/kelvins/municipios-brasileiros" target="_blank" rel="noopener">Kelvin S. do Prado ↗</a> · <a href="assets/municipios.txt" target="_blank">Licença MIT</a>.</p>
 <h3>Tipografia</h3><p><a href="https://github.com/productiontype/Newsreader" target="_blank" rel="noopener">Newsreader ↗</a> · <a href="assets/newsreader.txt" target="_blank">Licença OFL</a><br><a href="https://github.com/googlefonts/dm-fonts" target="_blank" rel="noopener">DM Sans ↗</a> · <a href="assets/dmsans.txt" target="_blank">Licença OFL</a></p>
 <p>YouTube e TikTok são marcas de seus respectivos titulares.</p>`,'about credits')
}
const motion=()=>!matchMedia('(prefers-reduced-motion: reduce)').matches
const moveTo=el=>el.scrollIntoView({behavior:motion()?'smooth':'instant',block:'start'})
let originSection='#acervo',returnY=null,sectionObserver
function showDetail(s){
 const next=stairs[(stairs.indexOf(s)+1)%stairs.length]
 const sections=[['text','História'],['history','Cronologia'],['film','Vídeos'],['refs','Referências']]
 document.title=s.name+' • Cidade em Degraus'
 const utilities=`<div class="utilities"><a id="return" href="${originSection}">${icon('left')}Voltar</a><div>${save(s)}<button id="share" aria-label="Compartilhar">${icon('share')}</button></div></div>`
 const movie=mediaSection(s)
 $('#detail').innerHTML=(s.story?`
 <div class="feature" data-escada="${s.id}" style="--image:url(${s.hero?'assets/'+s.hero+'.webp':picture(s)})">
 <div class="wrap">${utilities}<div><div class="label">Escadarias do Brasil</div>
 <h1>${s.name}</h1>${locationText(s)}<div class="actions">${watch(s)}</div></div></div><div class="featureCredit">${credito(s.hero||s.photo,true)|| (s.illustration?'Ilustração · Cidade em Degraus':'')}</div></div>
 <div class="jump">${sections.map(([id,label])=>`<button data-jump="${id}">${label}</button>`).join('')}</div>
 <div class="wrap editorial">
 <section id="text" class="${s.illustration?'prose':''}"><div><div class="label">${s.district}</div><h2>${s.heading}</h2>${s.story.split('\n\n').map(t=>'<p>'+t+'</p>').join('')}</div>
 ${archiveImage(s.articlePhoto||s.photo)}</section>
 ${timeline(s)}
 ${movie}
 <section id="refs"><h2>Referências</h2>${s.refs.map((r,i)=>citation(r,i+1)).join('')}</section>
 </div>`:`<div class="wrap solo">${utilities}<h1>${s.name}</h1>${locationText(s)}<p>${s.intro}</p>${movie}</div>`)+
 `<a class="next wrap" href="#escada/${next.id}">${cover(next)}<div><div class="label">Próxima escadaria</div><h3>${next.name}</h3>${locationText(next)}${credito(next.photo)}</div>${icon('right')}</a>`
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
  const url=location.href.split('#')[0]+'#escada/'+s.id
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
 frame.src='https://www.youtube-nocookie.com/embed/'+videoId+'?autoplay=1'
 poster.replaceWith(frame)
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
  else if(!byId(vid).youtube&&byId(vid).tiktok)window.open(tiktokProfile+'/video/'+byId(vid).tiktok,'_blank','noopener')
  else if(!byId(vid).youtube&&publications[vid].short)window.open('https://www.youtube.com/shorts/'+publications[vid].short,'_blank','noopener')
  else location.hash='escada/'+vid+'/video'
 }
 if(target.hash&&target.origin===location.origin&&target.pathname===location.pathname&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey){
  e.preventDefault()
  if(target.hash!==location.hash){
   prior=location.href
   history.pushState(null,'',target.hash)
  }
  route()
 }
})
function route(initial=false){
 const hash=location.hash||'#inicio',s=byId(hash.split('/')[1])
 if(hash==='#creditos'){credits();return}
 if(hash==='#projeto'){
  openPanel('<h2>O projeto</h2><p>Uma escada pode ser um atalho para casa, uma arquibancada na festa do bairro ou um caminho de peregrinação.</p><p>O Cidade em Degraus registra em vídeo as escadarias brasileiras. Em algumas delas, voltamos no tempo para descobrir como surgiram e quem as transformou.</p><small>Um projeto de @thiagoguardado • YouTube @cidadeemdegraus e TikTok @escadasporai.</small>','about')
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
  home.hidden=!!s;detail.hidden=!s
  document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('current',a.hash===(s?'#acervo':hash)))
  if(s){
   showDetail(s)
   window.scrollTo(0,0)
   if(hash.endsWith('/video')){
    $('#film').scrollIntoView()
    if(s.youtube)playHere()
   }
  }else{
   document.title='Cidade em Degraus'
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
window.onhashchange=e=>{prior=e.oldURL;route()}
history.scrollRestoration='manual'
render();buildGlobe();route(true)
