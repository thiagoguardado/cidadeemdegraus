// Preferência exclusiva do Cidade em Degraus. Recusas anteriores continuam válidas.
;(()=>{
 const key='ced.analytics.cloudflare.v1',legacy='ced.analytics.v1'
 const privacy=document.querySelector('#privacy'),section=document.querySelector('#consent')
 const blocked=navigator.globalPrivacyControl===true||navigator.doNotTrack==='1'
 const live=location.href.startsWith(siteURL)
 let loaded=false
 function read(k){
  try{
   const data=JSON.parse(localStorage.getItem(k))
   if(data?.until>Date.now()&&typeof data.allow==='boolean')return data.allow
  }catch{}
  return null
 }
 function preference(){
  return read(key)??(read(legacy)===false?false:null)
 }
 function show(open){
  section.hidden=!open
  privacy.setAttribute('aria-expanded',String(open))
  const status=section.querySelector('#preference')
  status.hidden=false
  status.textContent=blocked?'Seu navegador bloqueia as estatísticas.':
   choice?'Estatísticas ativadas.':'Estatísticas desativadas.'
 }
 function apply(allow){
  choice=allow
  show(!section.hidden)
  if(!live||blocked)return
  if(!allow){
   // Descarrega o módulo e seus observadores de navegação ao revogar.
   if(loaded)location.reload()
   return
  }
  if(loaded)return
  loaded=true
  const script=document.createElement('script')
  script.type='module'
  script.src='https://static.cloudflareinsights.com/beacon.min.js'
  script.dataset.cfBeacon=JSON.stringify({token:'5e3b900a6f134a0d8dfa13423d480fe4',spa:true})
  script.referrerPolicy='no-referrer'
  document.head.append(script)
 }
 function choose(allow){
  try{
   localStorage.setItem(key,JSON.stringify({allow,until:Date.now()+180*86400000}))
   localStorage.removeItem(legacy)
  }catch{}
  apply(allow)
 }
 let choice=preference()
 privacy.onclick=()=>{
  show(section.hidden)
  if(!section.hidden){section.focus();section.scrollIntoView({block:'nearest'})}
 }
 const accept=section.querySelector('#accept'),decline=section.querySelector('#decline')
 accept.hidden=blocked
 if(blocked)decline.textContent='Fechar'
 accept.onclick=()=>choose(true)
 decline.onclick=()=>blocked?show(false):choose(false)
 window.addEventListener('storage',e=>{
  if(e.key===key||e.key===null)apply(preference())
 })
 show(false)
 apply(choice)
})()
