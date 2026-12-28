// Consentimento básico. Só carregamos o GA no site publicado e após a escolha.
const metrics=(()=>{
 const id='G-743NGYH3VP',key='ced.analytics.v1',days=180
 const banner=document.querySelector('#consent'),privacy=document.querySelector('#privacy')
 const live=location.href.startsWith(siteURL)
 let active=false,current=null,previous='',loaded=false
 const seconds=days*86400
 function read(){
  try{
   const data=JSON.parse(localStorage.getItem(key))
   if(data?.until>Date.now()&&typeof data.allow==='boolean')return data.allow
  }catch{}
  return null
 }
 function show(open){
  banner.hidden=!open
  privacy.setAttribute('aria-expanded',String(open))
  if(open){
   const state=banner.querySelector('#preference')
   state.hidden=choice===null
   state.textContent=choice?'Estatísticas ativadas.':'Estatísticas desativadas.'
  }
 }
 function tag(){window.dataLayer.push(arguments)}
 function clearCookies(){
  const stream='_ga_'+id.slice(2)
  for(const pair of cookies()){
   const name=pair.split('=')[0].trim()
   if(!['ced_ga','ced'+stream,stream,'_ga'].includes(name))continue
   if(name==='_ga'&&keepShared)continue
   for(const path of ['/cidadeemdegraus/','/']){
    for(const domain of ['', ';Domain='+location.hostname])
     document.cookie=name+'=;Max-Age=0;Path='+path+domain+';Secure;SameSite=Lax'
   }
  }
 }
 function activate(){
  if(active||!live)return
  if(!loaded){
   keepShared=cookies().some(c=>c.trim().startsWith('_ga='))
   try{
    if(localStorage.getItem(key+'.owns')==='yes')keepShared=false
    else if(!keepShared)localStorage.setItem(key+'.owns','yes')
   }catch{}
  }
  active=true
  window['ga-disable-'+id]=false
  window.dataLayer=window.dataLayer||[]
  window.gtag=tag
  if(!loaded){
   loaded=true
   tag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'})
   tag('js',new Date())
   const config={send_page_view:true,allow_google_signals:false,allow_ad_personalization_signals:false,
    cookie_prefix:'ced',cookie_domain:'none',cookie_path:'/cidadeemdegraus/',cookie_expires:seconds,cookie_update:false,
    page_location:metadata(current).url}
   tag('config',id,config)
   const script=document.createElement('script')
   script.async=true
   script.src='https://www.googletagmanager.com/gtag/js?id='+id
   document.head.append(script)
  }else tag('consent','update',{analytics_storage:'granted'})
  page(current)
 }
 function choose(allow,store=true){
  choice=allow
  if(store)try{localStorage.setItem(key,JSON.stringify({allow,until:Date.now()+seconds*1000}))}catch{}
  show(allow===null)
  if(allow)activate()
  else{
   active=false
   previous=''
   window['ga-disable-'+id]=true
   if(loaded)tag('consent','update',{analytics_storage:'denied'})
   if(live){
    clearCookies()
    try{localStorage.removeItem(key+'.owns')}catch{}
    keepShared=true
   }
  }
 }
 function event(name,params={},stair=current){
  if(!active)return
  tag('event',name,{send_to:id,page_location:metadata(current).url,page_title:document.title,
   ...(stair?{stair_id:stair.id,stair_name:stair.name}:{}),...params})
 }
 function page(stair){
  current=stair
  if(!active)return
  const url=metadata(stair).url
  if(previous===url)return
  let ref=previous
  if(!ref&&document.referrer)try{ref=new URL(document.referrer).origin}catch{}
  previous=url
  tag('set',{page_location:url,page_title:document.title})
  // A medição otimizada do GA4 envia page_view na navegação por histórico.
  event('catalog_view',{page_referrer:ref})
 }
 function videoData(v){
  return {video_platform:v.type==='tiktok'?'tiktok':'youtube',video_type:v.history?'story':'walk',
   video_id:v.href.split(/[=/]/).pop(),video_format:v.type}
 }
 function click(e){
  if(!active)return
  const el=e.target.closest('a,button')
  if(!el)return
  if(el.matches('.publication,.poster')&&current){
   const v=videosFor(current).find(v=>v.href===el.href)
   if(v){
    const embed=el.matches('.poster.youtube')&&!e.ctrlKey&&!e.metaKey
    event(embed?'player_click':'video_click',{...videoData(v),placement:el.matches('.poster')?'poster':'list'})
   }
  }else if(el.dataset.video){
   const s=stairs.find(x=>x.id===el.dataset.video)
   if(!s)return
   const links=videosFor(s)
   const action=s.youtube?'player_click':links.length===1?'video_click':'video_list_open'
   event(action,{...(links.length===1||s.youtube?videoData(links[0]):{}),placement:el.closest('#hero')?'hero':el.closest('#detail')?'detail':'catalog'},s)
  }else if(el.matches('.ytLink,.ttLink')){
   event('channel_click',{video_platform:el.matches('.ytLink')?'youtube':'tiktok',placement:el.closest('header')?'header':el.closest('footer')?'footer':current?'detail':'home'})
  }else if(el.dataset.save){
   event(el.ariaPressed==='true'?'favorite_remove':'favorite_add',{},stairs.find(s=>s.id===el.dataset.save))
  }else if(el.matches('.expand')){
   event('photo_open',{photo_id:el.querySelector('img').getAttribute('src').replace(/^assets\//,'').replace(/\.webp$/,'')})
  }else if(el.dataset.jump)event('section_click',{section_name:el.dataset.jump})
 }
 let api
 function player(frame,videoId){
  if(!active)return
  // Os estados do player confirmam início e fim, mesmo se o autoplay for bloqueado.
  if(!api)api=new Promise(resolve=>{
   if(window.YT?.Player)return resolve()
   window.onYouTubeIframeAPIReady=()=>resolve()
   const script=document.createElement('script')
   script.src='https://www.youtube.com/iframe_api'
   document.head.append(script)
  })
  api.then(()=>{
   if(!frame.isConnected||!active)return
   let started=false
   new window.YT.Player(frame,{events:{onStateChange:({data})=>{
    if(!frame.isConnected||!active)return
    const info={video_platform:'youtube',video_type:'walk',video_id:videoId}
    if(data===1&&!started){started=true;event('player_start',info)}
    if(data===0&&started){started=false;event('player_complete',info)}
   }}})
  })
 }
 function cookies(){
  try{return document.cookie.split(';')}catch{return []}
 }
 let keepShared=cookies().some(c=>c.trim().startsWith('_ga='))
 try{if(localStorage.getItem(key+'.owns')==='yes')keepShared=false}catch{}
 let choice=read()
 privacy.onclick=()=>{show(banner.hidden);if(!banner.hidden)banner.focus()}
 banner.querySelector('#accept').onclick=()=>choose(true)
 banner.querySelector('#decline').onclick=()=>choose(false)
 document.addEventListener('click',click,true)
 window.addEventListener('storage',e=>{if(e.key===key||e.key===null)choose(read(),false)})
 // A primeira rota define o título e a escadaria antes da primeira visualização.
 show(choice===null)
 return {event,player,playerOptions:()=>active?'&enablejsapi=1&origin='+encodeURIComponent(location.origin):'',
  page(stair){current=stair;if(choice&&!active)activate();else page(stair)}}
})()
