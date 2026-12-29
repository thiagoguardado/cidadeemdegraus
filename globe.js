// Orthographic sphere. Sample an equirectangular relief texture in the reverse
// direction so that the city anchors and coastlines use the same projection.
function buildGlobe(){
 const sphere=$('#sphere'), canvas=$('#earth'), context=canvas.getContext('2d')
 const cities=[...new Set(stairs.filter(s=>s.city&&s.xy).map(s=>s.city))].sort((a,b)=>a.localeCompare(b,'pt-BR'))
 const places=cities.map(city=>stairs.filter(s=>s.city===city).sort((a,b)=>Number(!a.xy)-Number(!b.xy)))
 const offsets={'Bento Gonçalves':[1,-.32],'Santa Tereza':[-1,-.32],'Porto Alegre':[-1,.28],'Novo Hamburgo':[1,.37],'Nova Petrópolis':[1,.02]}
 cities.filter(c=>!offsets[c]).forEach((city,i)=>{
  offsets[city]=[i%2?1:-1,[-.61,-.61,.62,.62,-.02][i%5]]
 })
 const rad=Math.PI/180,clamp=(x,min,max)=>Math.max(min,Math.min(max,x))
 const maxZoom=24,homeLon=-51.3,homeLat=-29.6
 let lon=homeLon,lat=homeLat,zoom=1,texture,width,height,frame,selection=-1
 const anchors=places.map(([s],i)=>{
  const b=document.createElement('button')
  b.className='cityName'
  b.textContent=s.city
  b.onclick=()=>select(i,true)
  $('#points').append(b)
  return b
 })
 function select(i,fromMap=false){
  selection=i
  const s=places[i]?.[0]
  if(s)metrics.event('map_city',{map_city:s.city,region:s.uf,placement:fromMap?'globe':'list'})
  $('#places').innerHTML=s?
   `<button class="backCities">${icon('left')}Todas as cidades</button><h3>${s.city}, ${s.uf}</h3>${rows(places[i])}`:
   places.map(([s,...others],i)=>`<button class="city" data-place="${i}">${cover(s)}<span>${s.city}<small>${s.uf}</small></span><em>${others.length+1} ${others.length?'escadarias':'escadaria'}</em>${icon('right')}</button>`).join('')
  document.querySelectorAll('.city').forEach(b=>b.onclick=()=>select(+b.dataset.place))
  if(s) $('.backCities').onclick=()=>select(-1)
  anchors.forEach((b,j)=>b.setAttribute('aria-pressed',j===i))
  if(s)focus(s.xy[0],s.xy[1],Math.max(2.4,zoom))
  else focus(homeLon,homeLat,1)
  if(fromMap&&matchMedia('(max-width:799px)').matches)$('#places').scrollIntoView({block:'start',behavior:motion()?'smooth':'instant'})
 }
 function markers(){
  let size=sphere.clientWidth,r=size*.5*zoom,lines=''
  if(!size)return
  const pitch=lat*rad
  anchors.forEach((b,i)=>{
   const s=places[i][0],[l,p]=s.xy,dl=(l-lon)*rad
   const z=Math.cos(p*rad)*Math.cos(dl)
   const x=size/2+r*Math.cos(p*rad)*Math.sin(dl)
   const y=size/2-r*(Math.sin(p*rad)*Math.cos(pitch)-z*Math.sin(pitch))
   const hidden=(selection>=0&&selection!==i)||z*Math.cos(pitch)+Math.sin(p*rad)*Math.sin(pitch)<.05||x<0||x>size||y<0||y>size
   b.hidden=hidden
   if(hidden)return
   const [dir,dy]=offsets[s.city]||[1,0]
   let bx=clamp(x+dir*(size*.15+b.offsetWidth/2),b.offsetWidth/2,size-b.offsetWidth/2)
   let by=clamp(y+dy*size*.5,18,size-18)
   b.style.transform='translate('+bx+'px,'+by+'px) translate(-50%,-50%)'
   let color=i===selection?'#8c2c13':'#c24d26'
   lines+=`<path d="M${x} ${y} L${bx} ${by}" stroke="#73311c" stroke-width="1.3"/><circle cx="${x}" cy="${y}" r="${i===selection?7:4.3}" fill="${color}" stroke="white" stroke-width="1.5" data-place="${i}"/>`
  })
  $('#leaders').innerHTML=lines
 }
 $('#leaders').onclick=e=>{if(e.target.dataset.place)select(+e.target.dataset.place,true)}
 function draw(quick=false){
  markers()
  if(!texture||!sphere.clientWidth)return

  const n=quick?320:Math.min(1120,Math.round(sphere.clientWidth*Math.max(1.6,devicePixelRatio)))
  if(canvas.width!==n)canvas.width=canvas.height=n
  const buf=context.createImageData(n,n),out=buf.data,r=n/2*zoom
  const c=Math.cos(lat*rad),s=Math.sin(lat*rad),shift=.5+lon/360
  for(let j=0;j<n;j++){
   let y=(n/2-j-.5)/r
   for(let i=0;i<n;i++){
    let x=(i+.5-n/2)/r,q=1-x*x-y*y
    if(q<=0)continue
    let z=Math.sqrt(q),u=shift+Math.atan2(x,z*c-y*s)/(2*Math.PI)
    let v=.5-Math.asin(clamp(y*c+z*s,-1,1))/Math.PI
    // Interpolação bilinear para suavizar os pixels do relevo ao ampliar.
    const tx=(u-Math.floor(u))*width,ty=Math.min(height-1,v*height)
    const ix=Math.floor(tx),iy=Math.floor(ty),fx=tx-ix,fy=ty-iy
    const pos=(iy*width+ix)*4,right=ix+1===width?pos-ix*4:pos+4
    const row=iy+1===height?0:width*4
    let k=(j*n+i)*4,light=.52+.52*z-.21*x+.19*y,edge=(1-z)**4*26
    for(let m=0;m<3;m++){
     const top=texture[pos+m]*(1-fx)+texture[right+m]*fx
     const bottom=texture[pos+row+m]*(1-fx)+texture[right+row+m]*fx
     out[k+m]=(top*(1-fy)+bottom*fy)*light+edge
    }
    out[k+3]=Math.min(255,q*r*150)
   }
  }
  context.putImageData(buf,0,0)
 }
 function focus(l,p,m){
  cancelAnimationFrame(frame)
  const a=lon,b=lat,d=zoom,t0=performance.now(),delta=((l-a)%360+540)%360-180
  function step(t){
   const f=motion()?clamp((t-t0)/450,0,1):1,k=1-(1-f)**3
   lon=a+delta*k;lat=b+(p-b)*k;zoom=d+(m-d)*k
   draw(f<1)
   if(f<1)frame=requestAnimationFrame(step)
  }
  if(a===l&&b===p&&d===m){markers();return}
  frame=requestAnimationFrame(step)
 }
 const controls=$('#zoom').children
 controls[0].onclick=()=>focus(lon,lat,Math.min(zoom*1.55,maxZoom))
 controls[1].onclick=()=>focus(lon,lat,Math.max(1,zoom/1.55))
 controls[2].onclick=()=>select(-1)
 // O globo, os pontos e os nomes das cidades compartilham os gestos.
 const pointers=new Map()
 let origin,moved=false
 function gesture(){
  const [a,b=a]=pointers.values()
  return {x:(a.clientX+b.clientX)/2,y:(a.clientY+b.clientY)/2,
   distance:Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY)}
 }
 function baseline(){
  const rect=sphere.getBoundingClientRect()
  origin={...gesture(),lon,lat,zoom,cx:rect.left+rect.width/2,cy:rect.top+rect.height/2,width:rect.width}
 }
 sphere.onpointerdown=e=>{
  if(e.button!==0||sphere.classList.contains('offline'))return
  cancelAnimationFrame(frame)
  pointers.set(e.pointerId,e)
  moved=pointers.size>1
  baseline()
  if(moved)for(const id of pointers.keys())sphere.setPointerCapture(id)
 }
 sphere.onpointermove=e=>{
  if(!pointers.has(e.pointerId))return
  pointers.set(e.pointerId,e)
  const g=gesture()
  if(!moved&&Math.hypot(g.x-origin.x,g.y-origin.y)<5)return
  if(!moved)sphere.setPointerCapture(e.pointerId)
  moved=true
  if(origin.distance)zoom=clamp(origin.zoom*g.distance/origin.distance,1,maxZoom)
  // Compensa o deslocamento do centro da pinça ao mudar a escala.
  const scale=135/origin.width
  const dx=(origin.x-origin.cx)/origin.zoom-(g.x-origin.cx)/zoom
  const dy=(origin.y-origin.cy)/origin.zoom-(g.y-origin.cy)/zoom
  lon=origin.lon+dx*scale
  lat=clamp(origin.lat-dy*scale,-88,88)
  cancelAnimationFrame(frame)
  frame=requestAnimationFrame(()=>draw(true))
 }
 function release(e){
  if(!pointers.delete(e.pointerId))return
  if(pointers.size){baseline();return}
  if(moved){cancelAnimationFrame(frame);draw()}
 }
 sphere.onpointerup=sphere.onpointercancel=release
 sphere.onlostpointercapture=e=>{if(e.target===sphere)release(e)}
 sphere.addEventListener('click',e=>{
  if(moved&&e.detail){e.preventDefault();e.stopPropagation()}
 },true)
 canvas.onkeydown=e=>{
  if(!e.key.startsWith('Arrow'))return
  e.preventDefault()
  focus(lon+({ArrowLeft:-12,ArrowRight:12}[e.key]||0)/zoom,clamp(lat+({ArrowUp:10,ArrowDown:-10}[e.key]||0)/zoom,-88,88),zoom)
 }
 select(-1)
 new ResizeObserver(()=>draw()).observe(sphere)
 const img=new Image()
 img.onload=()=>{
  const temp=document.createElement('canvas')
  width=temp.width=img.width;height=temp.height=img.height
  const g=temp.getContext('2d');g.drawImage(img,0,0)
  try{texture=g.getImageData(0,0,width,height).data;draw()}
  catch{sphere.classList.add('offline');canvas.hidden=true;$('#zoom').hidden=true;$('.hint').hidden=true;$('#leaders').hidden=true;$('#points').hidden=true}
 }
 img.src='assets/atlas.webp'
}
