// As mesmas funções geram o HTML publicado e a navegação no navegador.
let saved=[],originSection='#acervo'
const staticSite=typeof document==='undefined'||!!document.querySelector('base')
function stairLink(s){return staticSite?'escadas/'+s.id+'/':'#escada/'+s.id}
const paths={
 center:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 1v5m0 12v5M1 12h5m12 0h5M14 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
 rotate:'M3 12c0-6 18-6 18 0S3 18 3 12m4-4-5 3 4 4',
 share:'M12 15V2m-5 5 5-5 5 5M5 11H3v10h18V11h-2',
 search:'M17 17l5 5 M19 10.5a8.5 8.5 0 1 1-17 0 8.5 8.5 0 1 1 17 0',
 save:'M5 21V4q0-2 2-2h10q2 0 2 2v17l-7-5Z',menu:'M2 6h20M2 12h20M2 18h20',
 pin:'M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 0 1 16 0 M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
 pause:'M8 5v14M16 5v14',play:'M6 4v16l14-8Z',left:'M21 12H3m8-8-8 8 8 8',right:'M3 12h18m-8-8 8 8-8 8',
 book:'M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5Q17 3 12 6v15',
 filters:'M2 7h4m4 0h12M2 17h12m4 0h4M10 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0M18 17a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
 grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
 map:'M2 5l7-3 6 3 7-3v17l-7 3-6-3-7 3zM9 2v17M15 5v17',close:'M5 5l14 14M19 5 5 19'
}
function icon(k){return `<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${paths[k]}" fill="${k==='play'?'currentColor':'none'}"/></svg>`}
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
const locationText=s=>!s.city?'':`<span class="location">${icon('pin')}${[s.city,s.uf].filter(Boolean).join(', ')}</span>`
const featured=stairs.filter(s=>s.story&&!s.illustration).sort((a,b)=>Number(b.id==='amor')-Number(a.id==='amor'))
function watch(s){
 return `<button class="cta" data-video="${s.id}">${icon('play')}${s.youtube?'Assistir vídeo':'Ver vídeos'}</button>`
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
 return `<img data-cover="${s.id}" loading="lazy" src="${url}" alt="${s.photo?[s.name,s.city].filter(Boolean).join(', '):''}" referrerpolicy="no-referrer">`
}
function save(s){
 return `<button class="save" data-save="${s.id}" aria-pressed="${saved.includes(s.id)}" aria-label="Salvar ${s.name}">${icon('save')}</button>`
}
function card(s){
 return `<article><a href="${stairLink(s)}">
 <div class="thumb">${cover(s)}${s.story?`<span class="tag">${icon('book')}Com história</span>`:''}</div>
 <h3>${s.name}</h3>${locationText(s)}</a>${credito(s.photo,true)}
 ${save(s)}<button class="play" aria-label="Vídeos de ${s.name}" data-video="${s.id}">${icon('play')}</button></article>`
}
function rows(items){
 return items.map(s=>`<div class="row"><a href="${stairLink(s)}">${cover(s)}<div>${s.name}${locationText(s)}${credito(s.photo)}</div></a>${save(s)}</div>`).join('')
}
function videosFor(s){
 const info=publications[s.id]
 const list=[]
 const add=(type,id,history,duration)=>{
  if(!id)return
  const base={youtube:'https://www.youtube.com/watch?v=',short:'https://www.youtube.com/shorts/',tiktok:tiktokProfile+'/video/'}
  list.push({type,href:base[type]+id,history,duration})
 }
 add('youtube',s.youtube,false,info.duration)
 add('tiktok',s.tiktok,false)
 add('short',info.short,true)
 add('tiktok',info.storyTikTok,true)
 return list.concat(info.extra||[]).map(v=>({...v,direct:true,label:v.history?'História da escadaria':'Caminhada completa'}))
}
function mediaSection(s){
 const videos=videosFor(s)
 const primary=videos[0]
 if(!primary)return ''
 const platform=v=>({youtube:'YouTube',short:'YouTube Shorts',tiktok:'TikTok'})[v.type]
 const groups=[...new Set(videos.map(v=>v.label))]
 const rows=groups.map(label=>{
  const links=videos.filter(v=>v.label===label)
  return `<div class="videoGroup"><h3>${label}</h3><div>${links.map((v,i)=>{
   const number=links.slice(0,i).filter(other=>other.type===v.type).length+1
   const title=platform(v)+(number>1?' '+number:'')+(v.duration?' · '+v.duration:'')
   return `<a href="${v.href}" target="_blank" rel="noopener" class="publication ${v.type}" aria-label="${label} · ${title}">${title} ↗</a>`
  }).join('')}</div></div>`
 }).join('')
 const poster=`<a class="poster ${primary.type}" href="${primary.href}" target="_blank" rel="noopener" aria-label="${platform(primary)} · ${s.name}">${cover(s)}<span>${icon('play')}</span><b>${platform(primary)} ↗</b></a>`
 return `<section id="film">${s.story?'<h2>Vídeos</h2>':''}${poster}${credito(s.photo,true)}
 <div class="videoList">${rows}</div>
 ${s.creditUrl?`<small>Informações • <a class="source" href="${s.creditUrl}" target="_blank" rel="noopener">Turismo Nova Petrópolis ↗</a></small>`:''}
 <div class="social filmLinks">${socialLinks('follow')}</div></section>`
}
function framedPhoto(src,alt,credit){
 return `<figure><button class="expand" aria-label="Ampliar foto — ${alt}"><img loading="lazy" src="assets/${src}.webp" alt="${alt}"><span>${icon('search')}</span></button><figcaption>${alt} · ${credit}</figcaption></figure>`
}
function archiveCredit(src){
 const [,author,url]=arquivo[src]
 const by=url?citation([author,url]):author
 return src==='obras'?by+' · '+citation(['CC BY-SA 3.0','https://creativecommons.org/licenses/by-sa/3.0/']):by
}
function walkImage(s,[src,caption]){
 return framedPhoto(src,caption,citation(['Cidade em Degraus','https://www.youtube.com/watch?v='+s.youtube]))
}
function gallery(s){
 const frames=caminhadas[s.id]?.filter(([src])=>src!==s.articlePhoto&&src!==s.photo)
 if(!frames?.length)return ''
 return `<section class="walkPhotos"><h2>Ao longo da caminhada</h2><div>${frames.map(frame=>walkImage(s,frame)).join('')}</div></section>`
}
function archiveImage(src){
 if(Array.isArray(src))return src.map(archiveImage).join('')
 if(arquivo[src])return framedPhoto('acervo/'+src,arquivo[src][0],archiveCredit(src))
 if(src.startsWith('acervo/')){
  const s=stairs.find(stair=>stair.articlePhoto===src)
  return walkImage(s,caminhadas[s.id].find(([id])=>id===src))
 }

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
function originalPhoto(s,year){
 const photo={
  'getulio-12 de fevereiro de 1940':[0,'Cidade Alta vista do céu no fim dos anos 1940 · Museu do Imigrante, foto A-028, anexo IV'],
  'camerino-2008':[0,'A paineira e os degraus em 2008 · Inês Lersch, figura 7, vista 9'],
  '24-de-maio-1937':[0,'Belvedere em 1937 · Arquivo Adriana Bednarz, BIEV/UFRGS, pp. 152–153'],
  'amor-1928–1929':[0,'Duas vistas de 1929 · Taísa Festugato, figuras 22 e 24, pp. 43 e 45'],
  'ricaldone-Década de 1940':[3,'A escadaria na inauguração · Relatório DW, p. 5']
 }[s.id+'-'+year]
 if(!photo)return ''
 const [i,title]=photo
 return `<a class="archiveLink" href="${s.refs[i][1]}" target="_blank" rel="noopener"><strong>Ver no acervo original ↗</strong>${title}</a>`
}
function timeline(s){
 return `<section id="history"><h2>Linha do tempo</h2><ol>${s.timeline.map(([year,title,body,ids,picture])=>
  `<li><time>${year}</time><div><h3>${title}</h3><p>${body}</p>${picture?archiveImage(picture):''}${originalPhoto(s,year)}
  <details><summary>${ids.length===1?'Fonte':'Fontes deste período'}</summary>${ids.map(i=>citation(s.refs[i],i+1)).join('')}</details></div></li>`
 ).join('')}</ol></section>`
}
function detailHTML(s){
 const next=stairs[(stairs.indexOf(s)+1)%stairs.length]
 const sections=[['text','História'],['history','Cronologia'],['film','Vídeos'],['refs','Referências']]
 const utilities=`<div class="utilities"><a id="return" href="${originSection}">${icon('left')}Voltar</a><div>${save(s)}<button id="share" aria-label="Compartilhar">${icon('share')}</button></div></div>`
 const movie=mediaSection(s)
 return (s.story?`
 <div class="feature" data-escada="${s.id}" style="--image:url(${s.hero?'assets/'+s.hero+'.webp':picture(s)})">
 <div class="wrap">${utilities}<div><div class="label">História da escadaria</div>
 <h1>${s.name}</h1>${locationText(s)}<div class="actions">${watch(s)}</div></div></div><div class="featureCredit">${credito(s.hero||s.photo,true)|| (s.illustration?'Ilustração · Cidade em Degraus':'')}</div></div>
 <div class="jump">${sections.map(([id,label])=>`<button data-jump="${id}">${label}</button>`).join('')}</div>
 <div class="wrap editorial">
 <section id="text" class="${s.illustration?'prose':''}"><div><div class="label">${s.district}</div><h2>${s.heading}</h2>${s.story.split('\n\n').map(t=>'<p>'+t+'</p>').join('')}</div>
 ${archiveImage(s.articlePhoto||s.photo)}</section>
 ${timeline(s)}
 ${gallery(s)}
 ${movie}
 <section id="refs"><h2>Referências</h2>${s.refs.map((r,i)=>citation(r,i+1)).join('')}</section>
 </div>`:`<div class="wrap solo">${utilities}<h1>${s.name}</h1>${locationText(s)}<p>${s.intro}</p>${movie}</div>`)+
 `<a class="next wrap" href="${stairLink(next)}">${cover(next)}<div><div class="label">Próxima escadaria</div><h3>${next.name}</h3>${locationText(next)}${credito(next.photo)}</div>${icon('right')}</a>`
}

const siteURL='https://thiagoguardado.github.io/cidadeemdegraus/'
const summaries={
 camerino:'Suba os degraus de pedra da Rua Camerino, em Petrópolis, Porto Alegre. Conheça a paineira protegida e a ligação da escada com a Casa da Estrela.',
 '24-de-maio':'Como a Escadaria 24 de Maio ganhou seus azulejos? Veja o percurso no Centro Histórico de Porto Alegre e a história dos moradores que ajudaram a preservá-la.',
 ricaldone:'Percorra a Escadaria do Ricaldone em Porto Alegre, da Marquês do Pombal à Santo Inácio. Veja o projeto art déco, fotografias e o vídeo da caminhada.',
 amor:'Conheça a Escadaria do Amor, na Rua General João Manoel, em Porto Alegre. Veja o belvedere, os degraus coloridos e o projeto de túnel que ameaçou a passagem.',
 'por-do-sol':'Veja a Escadaria Pôr do Sol junto à Fundação Iberê Camargo, em Porto Alegre. Acompanhe a subida e descubra como as cores da orla chegaram aos degraus.',
 esperanca:'Caminhe pela Escadaria da Esperança em Nova Petrópolis e conheça os mutirões de moradores que transformaram o atalho do bairro Pousada da Neve.',
 kalfelz:'Veja a subida da Escadaria João Alfredo Kalfelz no Centro de Novo Hamburgo e conheça as mudanças no traçado dos lances desde os anos 1960.',
 ponte:'Veja como as escadas da Ponte Metálica de Santa Tereza, no Rio Grande do Sul, levam à travessia do Arroio Marrecão. Conheça a estrutura e sua história.',
 miolo:'Percorra os degraus de pedra da Vinícola Miolo, no Vale dos Vinhedos, em Bento Gonçalves. Descubra a história do Lote 43 e veja o jardim em vídeo.',
 centenario:'Conheça as escadas da Praça Centenário em Bento Gonçalves. Veja a caminhada e descubra como os degraus se tornaram lugar de leitura e aprendizado.',
 getulio:'Conheça a Escadaria Getúlio Vargas em Bento Gonçalves. Acompanhe em vídeo o antigo atalho para a estação e veja como a ferrovia mudou a Cidade Alta.',
 viaduto:'Explore as escadarias do Viaduto Otávio Rocha no Centro Histórico de Porto Alegre. Compare fotos antigas da Borges de Medeiros com a caminhada em vídeo.'
}
function metadata(s){
 const place=s&&[s.city,s.uf].filter(Boolean).join(', ')
 const title=s?[s.name,place].filter(Boolean).join(' em ')+' | Cidade em Degraus':'Cidade em Degraus | Escadarias em vídeos e fotos'
 const description=s?summaries[s.id]||('Conheça '+s.name+(place?' em '+place:'')+'. Veja os vídeos do Cidade em Degraus e explore outras escadarias no mapa.'):'Explore as escadarias no mapa, acompanhe as caminhadas em vídeo e conheça a história dos lugares por meio de fotos antigas.'
 const url=siteURL+(s?stairLink(s):'')
 const image=siteURL+(s?.photo?picture(s):'assets/marca.jpg')
 const card=s?.photo?'summary_large_image':'summary'
 const social={
  title:s?title:'Cidade em Degraus',
  description:s?description:'Explore o mapa e descubra as histórias das escadarias em vídeos e fotos.',
  url,image,'image:alt':s?.photo?s.name:'Logotipo do Cidade em Degraus',type:s?.story?'article':'website'
 }
 const project={'@type':'WebSite',name:'Cidade em Degraus',url:siteURL,inLanguage:'pt-BR'}
 const schema={'@context':'https://schema.org','@type':s?(s.story?'Article':'WebPage'):'CollectionPage',
  name:title,url,description,image,inLanguage:'pt-BR',isPartOf:project}
 if(!s){
  schema.mainEntity={'@type':'ItemList',itemListElement:stairs.map((item,i)=>({
   '@type':'ListItem',position:i+1,name:item.name,url:siteURL+stairLink(item)
  }))}
 }else{
  schema.about={'@type':'Place',name:s.name}
  if(s.city)schema.about.address={'@type':'PostalAddress',addressLocality:s.city,addressRegion:s.uf,addressCountry:'BR'}
  if(s.story){
   schema.headline=s.name
   schema.author={'@type':'Organization',name:project.name,url:siteURL}
   schema.citation=s.refs.map(([label,link])=>link||label)
  }
  schema.associatedMedia=videosFor(s).map(v=>({
   '@type':'MediaObject',name:v.label+' · '+s.name,url:v.href
  }))
 }
 return {title,description,url,social,schema,card}
}
