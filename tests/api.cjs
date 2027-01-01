const assert=require('node:assert/strict'),handler=require('../api/chat.js')
const call=async(method='POST',code='',question='Who is Sara?')=>{
 const out={setHeader(){},status(n){this.code=n;return this},json(data){this.body=data}}
 await handler({method,headers:{'x-demo-code':code},body:{question}},out);return out
}
async function test(){
 delete process.env.OPENAI_API_KEY
 assert.equal((await call()).code,503)
 process.env.OPENAI_API_KEY='dummy'
 process.env.CHAT_ACCESS_CODE='temporary_test_value'
 const k=process.env.CHAT_ACCESS_CODE
 assert((await call('GET')).body.enabled)
 assert.equal((await call()).code,403)
 assert.equal((await call('POST',k,'   ')).code,400)
 global.fetch=async(url,opts)=>{assert(JSON.parse(opts.body).instructions.includes('sarahmaclsp@gmail.com'));return {ok:true,json:async()=>({output:[{type:'message',content:[{type:'output_text',text:'demo'}]}]})}}
 assert.equal((await call('POST',k)).body.answer,'demo')
 global.fetch=async()=>({ok:false})
 assert.equal((await call('POST',k)).code,502)
 console.log('GPT access, simulated provider and fallback tests passed')
}
test().catch(e=>{console.error(e);process.exitCode=1})
