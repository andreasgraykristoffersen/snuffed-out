// Same-Wi-Fi server for Snuffed Out. Run: node play.js   (add "local" to keep it on this computer only)
const http=require('http'),fs=require('fs'),os=require('os'),path=require('path');
const PORT=8123,LOCAL=process.argv.includes('local'),people=new Map();
const all=(m,not)=>{for(const[id,p]of people)if(id!==not)p.res.write('data: '+JSON.stringify(m)+'\n\n')};
http.createServer((q,r)=>{
  const u=new URL(q.url,'http://x'),id=(u.searchParams.get('id')||'').replace(/[^a-z0-9]/g,'').slice(0,16);
  if(u.pathname==='/ev'&&id&&!people.has(id)&&people.size<40){
    r.writeHead(200,{'content-type':'text/event-stream','cache-control':'no-store'});r.write(':ok\n\n');
    for(const[i,p]of people)r.write('data: '+JSON.stringify({id:i,p:p.data})+'\n\n');
    people.set(id,{res:r,data:{}});q.on('close',()=>{people.delete(id);all({id})});return}
  if(u.pathname==='/set'&&q.method==='POST'&&people.has(id)){
    let b='';q.on('data',d=>{b+=d;if(b.length>9000)q.destroy()});
    q.on('end',()=>{try{const p=people.get(id);if(p){p.data=JSON.parse(b);all({id,p:p.data},id)}}catch{}r.writeHead(204);r.end()});return}
  if(u.pathname!=='/'){r.writeHead(404);return r.end()}
  fs.readFile(path.join(__dirname,'index.html'),'utf8',(e,d)=>{r.writeHead(e?500:200,{'content-type':'text/html; charset=utf-8','cache-control':'no-store'});r.end(e?'index.html is missing':d.replace('<head>','<head><script>window.LAN_PLAY=1<\/script>'))});
}).listen(PORT,LOCAL?'127.0.0.1':'0.0.0.0',()=>{console.log('Snuffed Out is running. Open one of these:');console.log('  http://localhost:'+PORT);if(!LOCAL)for(const a of Object.values(os.networkInterfaces()).flat())if(a.family==='IPv4'&&!a.internal)console.log('  http://'+a.address+':'+PORT+'   (friends on your Wi-Fi)')});
