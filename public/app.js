const $=id=>document.getElementById(id)
const menu=$('menu'),links=$('links'),chat=$('assistant'),log=$('chatlog'),input=$('ask').querySelector('input')
function toggle(open){links.classList.toggle('open',open);menu.setAttribute('aria-expanded',String(open));menu.textContent=open?'×':'☰'}
menu.onclick=()=>toggle(!links.classList.contains('open'))
links.onclick=()=>toggle(false)
function wireframe(view){
 const mobile=view==='mobile'
 for(const button of document.querySelectorAll('[data-view]'))button.setAttribute('aria-pressed',String(button.dataset.view===view))
 $('wire').src=$('full').href=$('save').href=view+'.png'
 $('wire').className=mobile?'mobile':''
 $('wire').alt=mobile?'Four mobile layouts for Home, Projects, AI Assistant and Contact':'Desktop portfolio and chat layout'
 $('fig').href='https://www.figma.com/design/QUPRrrNpaXGm6z3GJco1Ns/?node-id='+(mobile?'34-169':'1-10')
 $('caption').textContent=mobile?'Home, Projects, AI Assistant and Contact · 390 × 844 px each':'One scrolling page · 1280 × 2510 px'
 $('hint').textContent=mobile?'Swipe sideways on smaller screens to see all four layouts.':'Scroll inside the preview to see the full layout. The original drawings include placeholder content.'
 $('canvas').scrollTop=$('canvas').scrollLeft=0
}
for(const b of document.querySelectorAll('[data-view]'))b.onclick=()=>wireframe(b.dataset.view)
$('draft').onsubmit=async e=>{
 e.preventDefault()
 const data=new FormData(e.currentTarget),name=data.get('name').trim(),message=data.get('message').trim()
 const body=message+'\n\n'+name+'\n'+data.get('email')
 if(!name||!message){$('feedback').textContent='Please write your name and message.';return}
 if(e.submitter===$('copy')){
  try{await navigator.clipboard.writeText(body);$('feedback').textContent='Message copied. Send it to sarahmaclsp@gmail.com.'}
  catch{let area=document.createElement('textarea');area.value=body;area.readOnly=true;$('feedback').textContent='Copy the selected text manually.';$('feedback').append(area);area.select()}
 }else{
  $('feedback').textContent='Press Send in your email app. If nothing opens, copy the message into webmail.'
  location.href='mailto:sarahmaclsp@gmail.com?subject='+encodeURIComponent('Portfolio enquiry from '+name)+'&body='+encodeURIComponent(body)
 }
}
let topic='',historyList=[],busy=false,pass='',enabled=false
function add(tag,text,cls=''){const el=document.createElement(tag);el.className=cls;el.textContent=text;log.append(el);return el}
function reset(){
 if(busy)return
 topic='';historyList=[];pass='';log.replaceChildren()
 add('div','Hi! Ask me about Sara’s projects, skills or Figma designs in English or Roman Urdu.','bubble')
 for(const question of ['Which projects has Sara built?','Mobile mein kitni screens hain?','How does this assistant work?'])add('button',question).onclick=()=>ask(question)
 $('mode').textContent='Portfolio search · on this device'
}
function enable(){if(busy)return;
 const key=prompt('Use the private demo code, never an API key. Questions and recent replies will be sent to OpenAI. Reset to stop.')
 if(!key||key.startsWith('sk-'))return
 pass=key;historyList=[];topic='';log.replaceChildren()
 add('div','Ask your question. Reset returns to on-device search.','bubble')
 $('mode').textContent='GPT requested · sends questions to OpenAI'
 input.focus()
}
function openChat(){
 toggle(false)
 if(!chat.open)chat.showModal()
 input.focus()
}
for(const btn of document.querySelectorAll('[data-chat]'))btn.onclick=openChat
$('close').onclick=()=>chat.close()
$('reset').onclick=()=>{reset();input.focus()}
chat.onclick=e=>{if(e.target===chat){const r=chat.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)chat.close()}}
function action(text,url,download=false){
 const a=add('a',text)
 a.href=url
 if(download)a.download='Sara_MacArthur_CV.html'
 else if(url.startsWith('#'))a.onclick=()=>chat.close()
 else{a.target='_blank';a.rel='noopener'}
}
async function ask(q){
 q=q.trim();if(!q||busy)return
 busy=true;input.value='';$('reset').disabled=true;$('ask').querySelector('button').disabled=true
 add('div',q,'bubble mine')
 const reply=add('div','Finding an answer…','bubble')
 log.scrollTop=log.scrollHeight
 try{
  const r=answer(q,topic);topic=r.topic
  if(pass){
   try{
    const response=await fetch('/api/chat',{method:'POST',headers:{'Content-Type':'application/json','X-Demo-Code':pass},body:JSON.stringify({question:q,history:historyList}),signal:AbortSignal.timeout(24500)})
    if(!response.ok)throw Error(response.status===403?'Incorrect code':'GPT unavailable')
    const data=await response.json()
    if(!data.answer)throw Error()
    r.answer=data.answer;r.sources=[];$('mode').textContent='GPT · using portfolio details'
   }catch(e){pass='';$('mode').textContent=(e.message==='Incorrect code'?'Wrong code':'GPT unavailable')+' · on-device answer';add('button','Retry with demo code').onclick=enable}
  }
  reply.textContent=r.answer
  historyList.push({q,a:r.answer});historyList=historyList.slice(-5)
  if(r.actions.includes('contact'))action('Contact Sara →','#contact')
  if(r.actions.includes('cv'))action('Download student CV ↓','Sara_MacArthur_CV.html',true)
  if(['desktop','mobile','first','hifi'].includes(topic)){
   const a=add('a','See wireframes →');a.href='#design';a.onclick=()=>{wireframe(topic==='mobile'?'mobile':'desktop');chat.close()}
  }else if(['projects','compare'].includes(topic))action('Explore the two projects →','#work')
  else if(['style','board','ux','chatui','dashboard','local','figma','pages','chart'].includes(topic))action('View design in Figma ↗','https://www.figma.com/design/QUPRrrNpaXGm6z3GJco1Ns/?node-id='+(board[r.sources[0]-1]?.id||'54:189').replace(':','-'))
 }catch{reply.textContent='I could not read that question. Please try a shorter version.'}
 finally{busy=false;$('reset').disabled=false;$('ask').querySelector('button').disabled=false;log.scrollTop=log.scrollHeight}
}
$('ask').onsubmit=e=>{e.preventDefault();ask(input.value)}
reset()
if(location.protocol==='https:'||location.hostname==='localhost')fetch('/api/chat').then(r=>r.ok?r.json():{}).then(v=>{
 enabled=Boolean(v.enabled)
 if(enabled){const btn=document.createElement('button');btn.textContent='GPT';btn.onclick=enable;btn.title='Use a private demo code';$('reset').before(btn)}
}).catch(()=>{})
