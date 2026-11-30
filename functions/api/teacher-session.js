import {configured,configurationStatus,json,authenticated,passwordMatches,issue,clear,sameOrigin} from '../_lib/teacher-auth.js';
// Best-effort per-isolate throttling; not a distributed rate limit.
const attempts=new Map(),WINDOW=5*60*1000,LIMIT=8;
function bucket(request){const now=Date.now(),ip=request.headers.get('CF-Connecting-IP')||'unknown';for(const [k,v] of attempts)if(v.until<=now)attempts.delete(k);let b=attempts.get(ip);if(!b){if(attempts.size>=2000)return null;b={n:0,until:now+WINDOW};attempts.set(ip,b)}return b}
export async function onRequestGet({request,env}){return json({configured:configured(env),configuration:configurationStatus(env),authenticated:await authenticated(request,env),role:'guru'})}
export async function onRequestPost({request,env}){
 if(!sameOrigin(request))return json({error:'Permintaan tidak dibenarkan.'},403);
 if(!configured(env))return json({error:'Admin belum menetapkan kata laluan.'},503);
 if(!request.headers.get('Content-Type')?.startsWith('application/json'))return json({error:'Format permintaan tidak sah.'},415);
 const size=Number(request.headers.get('Content-Length')||0);if(size>2048)return json({error:'Permintaan terlalu panjang.'},413);
 const reader=request.body?.getReader();if(!reader)return json({error:'Permintaan tidak sah.'},400);let chunks=[],total=0;try{while(true){const {done,value}=await reader.read();if(done)break;total+=value.length;if(total>2048){await reader.cancel();return json({error:'Permintaan terlalu panjang.'},413)}chunks.push(value)}}catch{return json({error:'Permintaan tidak sah.'},400)}
 const bytes=new Uint8Array(total);let offset=0;for(const c of chunks){bytes.set(c,offset);offset+=c.length}
 let data;try{data=JSON.parse(new TextDecoder().decode(bytes))}catch{return json({error:'Permintaan tidak sah.'},400)}
 const b=bucket(request);if(!b||b.n>=LIMIT)return json({error:'Terlalu banyak percubaan. Cuba sebentar lagi.'},429,{'Retry-After':'300'});
 b.n++;if(!await passwordMatches(data?.password,env))return json({error:'Kata laluan tidak tepat.'},401);
 b.n=0;return json({authenticated:true,role:'guru'},200,{'Set-Cookie':await issue(env)});
}
export async function onRequestDelete({request}){if(!sameOrigin(request))return json({error:'Permintaan tidak dibenarkan.'},403);return json({authenticated:false},200,{'Set-Cookie':clear()})}
