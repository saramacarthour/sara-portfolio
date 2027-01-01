// Exercise browser handlers with a minimal DOM stand-in. No browser or packages needed.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const read=f=>fs.readFileSync(__dirname+'/../public/'+f,'utf8')
class El{
 constructor(){this.children=[];this.dataset={};this.classList={toggle(){},contains(){return false}}}
 setAttribute(k,v){this[k]=v}
 querySelector(k){return this[k]??=new El()}
 append(e){this.children.push(e)}
 replaceChildren(){this.children=[]}
 focus(){}
 close(){this.open=false}
 showModal(){this.open=true}
}
const elements={},tabs=['desktop','mobile'].map(view=>Object.assign(new El(),{dataset:{view}})),launch=new El()
for(const [,id] of read('index.html').matchAll(/ id="([^"]+)"/g))elements[id]=new El()
const document={createElement:()=>new El(),getElementById:k=>elements[k],querySelectorAll:k=>k==='[data-view]'?tabs:[launch]}
const sandbox={document,location:{protocol:'file:'},FormData:class{get(k){return {name:'Sir',message:'Can we meet?',email:'demo@example.org'}[k]}},navigator:{clipboard:{writeText:async s=>{sandbox.copied=s}}}}
vm.runInNewContext(read('knowledge.js')+'\n'+read('app.js'),sandbox)
async function test(){
 tabs[1].onclick();assert.equal(elements.wire.src,'mobile.png');assert.equal(elements.save.href,'mobile.png')
 tabs[0].onclick();assert.equal(elements.wire.src,'desktop.png')
 launch.onclick();assert(elements.assistant.open)
 await sandbox.ask('Which projects has Sara built?')
 await sandbox.ask('What it does?')
 assert(elements.chatlog.children.some(e=>e.textContent.includes('website lets visitors')))
 await sandbox.ask('Can I download a CV?')
 assert.equal(elements.chatlog.children.at(-1).href,'Sara_MacArthur_CV.html')
 await sandbox.ask('What is her email address?')
 assert.equal(elements.chatlog.children.at(-1).href,'#contact')
 elements.reset.onclick();assert.equal(elements.chatlog.children.length,4)
 elements.close.onclick();assert(!elements.assistant.open)
 await elements.draft.onsubmit({preventDefault(){},submitter:elements.email})
 assert(sandbox.location.href.startsWith('mailto:sarahmaclsp@gmail.com?'));assert(sandbox.location.href.includes('Can%20we%20meet'))
 await elements.draft.onsubmit({preventDefault(){},submitter:elements.copy})
 assert(sandbox.copied.includes('Can we meet?'))
 console.log('Interface logic passed')
}
test().catch(e=>{console.error(e);process.exitCode=1})
