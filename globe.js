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
 let lon=-51,lat=-25,zoom=1,texture,width,height,frame,drag,selection=-1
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
  if(s)focus(s.xy[0],s.xy[1],2.4)
  else focus(-51,-25,1)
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
    let pos=(Math.min(height-1,Math.floor(v*height))*width+Math.floor((u-Math.floor(u))*width))*4
    let k=(j*n+i)*4,light=.52+.52*z-.21*x+.19*y,edge=(1-z)**4*26
    for(let m=0;m<3;m++)out[k+m]=texture[pos+m]*light+edge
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
 controls[0].onclick=()=>focus(lon,lat,Math.min(zoom*1.55,4))
 controls[1].onclick=()=>focus(lon,lat,Math.max(1,zoom/1.55))
 controls[2].onclick=()=>select(-1)
 canvas.onpointerdown=e=>{
  cancelAnimationFrame(frame)
  canvas.setPointerCapture(e.pointerId)
  drag=[e.clientX,e.clientY,lon,lat]
 }
 canvas.onpointermove=e=>{
  if(!drag)return
  const scale=135/(sphere.clientWidth*zoom)
  lon=drag[2]+(drag[0]-e.clientX)*scale
  lat=clamp(drag[3]+(e.clientY-drag[1])*scale,-88,88)
  cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>draw(true))
 }
 canvas.onlostpointercapture=()=>{drag=null;cancelAnimationFrame(frame);draw()}
 canvas.onkeydown=e=>{
  if(!e.key.startsWith('Arrow'))return
  e.preventDefault()
  focus(lon+({ArrowLeft:-12,ArrowRight:12}[e.key]||0),clamp(lat+({ArrowUp:10,ArrowDown:-10}[e.key]||0),-88,88),zoom)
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
