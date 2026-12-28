const suggestButton=document.querySelector('#suggest')
const states='AC AL AP AM BA CE DF ES GO MA MT MS MG PA PB PR PE PI RJ RN RS RO RR SC SP SE TO'.split(' ')
let draft={}
function suggestion(){
 metrics.event('suggestion_open')
 const url=window.cedInbox
 openPanel(`<div class="label">Comunidade</div><h2>Indique uma escada</h2>
 <p>Qual passagem da sua cidade merece uma caminhada?</p>
 <form id="idea">
 <label>Nome da escada ou apelido <span>(opcional)</span><input name="stair" maxlength="100" placeholder="Como é conhecida no bairro?"></label>
 <div class="locationFields"><label>Cidade<input name="city" maxlength="80" required minlength="2" autocomplete="address-level2"></label>
 <label>Estado<select name="uf" required><option value="">UF</option>${states.map(x=>'<option>'+x+'</option>').join('')}</select></label></div>
 <label>Como chegar<input name="place" required minlength="4" maxlength="240" placeholder="Rua, ponto de referência ou link do mapa"></label>
 <label>Por que filmar aqui? <span>(opcional)</span><textarea name="why" rows="3" maxlength="700" placeholder="Conte uma lembrança ou um detalhe que vale a visita."></textarea></label>
 <input name="website" type="text" tabindex="-1" autocomplete="off" aria-hidden="true" hidden>
 <small>${url?'A equipe recebe a indicação para revisão.':'Copie sua sugestão e envie por mensagem ao perfil @escadasporai no TikTok. O site não envia nada por conta própria.'} Evite dados pessoais.</small>
 <button class="cta">${url?'Enviar indicação':'Copiar indicação'} ${icon('right')}</button>
 <div role="status" id="result"></div>
 </form>`,'suggestion')
 const form=$('#idea'),out=$('#result'),button=form.querySelector('.cta')
 for(const [name,value] of Object.entries(draft))form.elements.namedItem(name).value=value
 form.oninput=()=>{draft=Object.fromEntries(new FormData(form))}
 form.onsubmit=async e=>{
  e.preventDefault()
  const data=Object.fromEntries([...new FormData(form)].map(([k,v])=>[k,v.trim()]))
  if(data.city.length<2||data.place.length<4){out.textContent='Confira a cidade e o ponto de referência.';return}
  const copyMessage=async()=>{
   const message=[data.stair,data.city+' – '+data.uf,data.place,data.why].filter(Boolean).join('\n')
   try{
    await navigator.clipboard.writeText(message)
    metrics.event('suggestion_copy')
    out.textContent='Texto copiado. Cole na conversa com '
   }catch{
    const box=document.createElement('textarea')
    box.value=message
    box.readOnly=true
    box.setAttribute('aria-label','Indicação para copiar')
    out.replaceChildren(box,'Copie o texto e envie para ')
    box.select()
   }
   const a=document.createElement('a')
   a.href=tiktokProfile
   a.textContent='@escadasporai ↗'
   a.target='_blank'
   a.rel='noopener'
   a.className='source'
   out.append(a)
   out.scrollIntoView({block:'nearest'})
  }
  if(!url)return copyMessage()
  const saveCopy=()=>{
   out.textContent='Não foi possível confirmar o envio. Seus dados continuam neste formulário. '
   const copy=document.createElement('button')
   copy.type='button'
   copy.className='more'
   copy.textContent='Copiar para enviar pelo TikTok'
   copy.onclick=copyMessage
   out.append(copy)
  }
  button.disabled=true;out.textContent='Enviando…'
  try{
   const response=await fetch(url,{method:'POST',body:JSON.stringify(data),
    headers:{'Content-Type':'text/plain;charset=UTF-8'},credentials:'same-origin',signal:AbortSignal.timeout(20000)})
   if(!response.ok||!(await response.json()).ok)throw Error()
   metrics.event('suggestion_sent')
   draft={}
   if(!form.isConnected)return
   openPanel(`<div class="label">Comunidade</div><h2>Indicação recebida</h2><p>Obrigado por mostrar esse caminho. A equipe vai avaliar a escadaria para uma próxima caminhada.</p><button class="cta" id="done">Voltar ao site</button>`,'suggestion')
   $('#done').onclick=()=>panel.close()
  }catch{button.disabled=false;saveCopy()}
 }
}
suggestButton.onclick=suggestion
document.querySelectorAll('[data-suggest]').forEach(b=>b.onclick=suggestion)
