const http=require('node:http'),fs=require('node:fs'),chat=require('./api/chat')
http.createServer(async(req,res)=>{
 const file=req.url.split('?')[0].slice(1)||'index.html'
 if(file==='api/chat'){
  res.status=n=>{res.statusCode=n;return res}
  res.json=o=>{res.setHeader('Content-Type','application/json');res.end(JSON.stringify(o))}
  let raw=''
  for await(const chunk of req){raw+=chunk;if(raw.length>15000)return res.status(413).json({})}
  try{req.body=JSON.parse(raw||'{}')}catch{return res.status(400).json({})}
  return chat(req,res)
 }
 const type={css:'text/css',html:'text/html',png:'image/png',js:'text/javascript'}[file.split('.').pop()]
 if(!type||!fs.readdirSync(__dirname+'/public').includes(file)){res.writeHead(404);return res.end()}
 res.setHeader('Content-Type',type);res.end(fs.readFileSync(__dirname+'/public/'+file))
}).listen(8000,'127.0.0.1',()=>console.log('http://localhost:8000'))
