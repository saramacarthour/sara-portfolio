// Optional developer tests. Runtime needs only a modern browser.
const fs=require('fs'),vm=require('vm'),assert=require('assert')
const code=fs.readFileSync(__dirname+'/../public/knowledge.js','utf8')
new vm.Script(code)
const reply=vm.runInNewContext(code+';answer')
const cases={
'Which projects has Sara built?':'projects','What it does?':'projects','Who is Sara?':'profile','How did you make this project?':'tools','What is your project?':'overview','What is the main objective of this project?':'overview','Which software did you use to design this website?':'figma','What is figma used for?':'figma','Is website me kya kya use kiya hai?':'tools','How does the AI assistant work?':'logic','How many screens are in mobile?':'mobile','what are the colors used in figma':'style','what is the user flow?':'ux','why have you used blue?':'style','Dashboard pe kitne visits hain?':'dashboard','how many visitors downloaded the CV?':'dashboard','which APIs were used?':'api','How many projects are there in the wireframe?':'projects','What is the difference between UI and UX?':'ux','where does sara live?':'unknown','how can I download the CV?':'cv','how many screens in figma':'board','how can i contact sara':'contact','What projects can I explore?':'projects','Sara ki skills kya hain?':'skills','project mein kya kya use hua hai':'tools','what are the features of the AI agent':'second','why did you make it':'overview','how many buttons are there':'desktop','what is the main feature':'overview','what is a wireframe':'desktop','what is your name':'second','what is sdlc':'course','what are the challenges':'limits','how many visits':'dashboard','what does it do':'projects','iska kya kaam hai':'projects','What does the dashboard do?':'dashboard','How did she use HTML?':'tools','What is the high fidelity design?':'hifi','Which page was most visited?':'pages','Which university?':'education','Third project?':'third','How does the chat interface look?':'chatui','What is section 07?':'local','What graph is shown?':'chart','Which database was used?':'db'}
for(const [q,id] of Object.entries(cases)){let a=reply(q,'projects');assert.equal(a.topic,id,q+' -> '+a.topic)}
const x=reply('Which projects has Sara built?'),y=reply('What it does?',x.topic)
assert(y.answer.includes('website')&&y.answer.includes('assistant'))
assert(reply('What it does?','second').answer.includes('Offline'))
assert(reply('What it does?','first').answer.includes('desktop'))
console.log(Object.keys(cases).length,'topic tests and 3 contextual checks passed')
