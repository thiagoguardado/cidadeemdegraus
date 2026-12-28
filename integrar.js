// A pesquisa manual é a fonte prioritária. O feed só completa lacunas.
function integrar(posts, stairs, publications){
 const norm=t=>t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim()
 const key=t=>norm(t).replace(/^(?:escadas?|escadarias?) (?:da rua |do |das |da |de |dos )?/,'').replace(/ (?:caminhada|antes e depois|como era).*$/,'')
 const safe=t=>typeof t==='string'?t.replace(/[^\p{L}\p{M}\p{N} .,?!:()/ºª–—-]/gu,'').trim().slice(0,98):''
 const used=new Set(stairs.flatMap(s=>[s.youtube,s.tiktok,publications[s.id]?.short,publications[s.id]?.storyTikTok]).filter(Boolean))
 for(const post of posts){
  const {id,platform}=post
  if(used.has(id)||typeof id!=='string'||!['youtube','short','tiktok'].includes(platform))continue
  if(!(platform==='tiktok'?/^\d{17,20}$/:/^[A-Za-z0-9_-]{11}$/).test(id))continue
  used.add(id)
  const name=safe(post.name).replace(/^(?:você (?:conhece|lembra d[ao]) |como (?:era |é )?|a história d[ao] )/i,"").replace(/^(?:a|as) (?=escad)/i,""),city=safe(post.city),uf=/^[A-Z]{2}$/.test(post.uf)?post.uf:''
  if(!name)continue
  const phrase=' '+norm(name)+' '
  const matches=stairs.filter(s=>{
   if(city&&s.city&&norm(city)!==norm(s.city))return false
   if(uf&&s.uf&&s.uf!==uf)return false
   const target=key(s.name)
   return target===key(name)||(target.length>=5&&phrase.includes(' '+target+' '))
  })
  let s=matches.length===1?matches[0]:null
  if(!s){
   const slug=(key(name)||'video').replaceAll(' ','-').slice(0,55)
   s={id:slug+'-'+id,name,city,uf,photo:'',intro:'',auto:true}
   stairs.unshift(s)
   publications[s.id]={}
  }
  if(!s.city&&city){s.city=city;s.uf=uf}
  if(!s.xy&&city&&Array.isArray(post.xy)&&post.xy.length===2&&post.xy.every(x=>Number.isFinite(x)&&Math.abs(x)<180))s.xy=post.xy
  const info=publications[s.id]
  const duration=/^\d{1,3}:\d\d(?::\d\d)?$/.test(post.duration)?post.duration:''
  const history=platform==="short"||platform==="tiktok"&&(post.kind==="story"||(!post.kind&&/antes|historia|voce conhece|voce lembra/.test(norm(post.name))))
  if(platform==='youtube'&&!s.youtube){
   s.youtube=id
   if(duration)info.duration=duration
  }else if(platform==='short'&&!info.short){
   info.short=id
  }else if(platform==='tiktok'&&!history&&!s.tiktok){
   s.tiktok=id
  }else if(platform==='tiktok'&&history&&!info.storyTikTok){
   info.storyTikTok=id
  }else{
   const href=platform==='tiktok'?'https://www.tiktok.com/@escadasporai/video/'+id:
     platform==='short'?'https://www.youtube.com/shorts/'+id:'https://www.youtube.com/watch?v='+id
   ;(info.extra??=[]).unshift({type:platform,history,duration,href,direct:true})
  }
 }
}
integrar(window.publicacoes||[],stairs,publications)
