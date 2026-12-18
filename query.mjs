import {spawn} from 'node:child_process';
import {createInterface} from 'node:readline';
import assert from 'node:assert/strict';
const child=spawn('knolo-mcp',['--config',process.env.HOME+'/mcp.json'],{stdio:['pipe','pipe','inherit']});
const lines=createInterface({input:child.stdout})[Symbol.asyncIterator]();
let id=0;
function send(method,params,request=true){
 child.stdin.write(JSON.stringify({jsonrpc:'2.0',...(request?{id:++id}:{}),method,params})+'\n');
}
async function call(method,params){
 send(method,params);
 for(;;){
  const line=await lines.next();
  assert(!line.done,'server closed');
  const msg=JSON.parse(line.value);
  if(msg.id!==id) continue;
  assert(!msg.error && !msg.result.isError,JSON.stringify(msg));
  return msg.result;
 }
}
const timer=setTimeout(()=>child.kill(),30000);
try {
 await call('initialize',{protocolVersion:'2025-06-18',clientInfo:{name:'clockpack',version:'1.0.0'},capabilities:{}});
 send('notifications/initialized',{},false);
 for(const query of ['halfshift','skipday','fold','weekly','gap','quarter','baseline']){
  const result=await call('tools/call',{name:'knolo_search',arguments:{query,imageIds:['skills']}});
  const {hits,receipts}=result.structuredContent;
  assert(hits[0]?.excerpt.includes('# '+query+' |'),JSON.stringify(hits));
  assert.match(receipts[0].receiptId,/^qr_/);
  console.log(query,receipts[0].receiptId);
 }
} finally {clearTimeout(timer);child.stdin.end();child.kill()}
