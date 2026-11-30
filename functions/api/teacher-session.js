const json=(body,status=200)=>Response.json(body,{status,headers:{'Cache-Control':'no-store, private'}});
const decode=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/').padEnd(Math.ceil(s.length/4)*4,'=')),c=>c.charCodeAt(0));
const parse=s=>JSON.parse(new TextDecoder().decode(decode(s)));
export async function onRequestGet({request,env}){
 const team=String(env.TEACHER_ACCESS_TEAM||'').trim().toLowerCase(),aud=String(env.TEACHER_ACCESS_AUD||'').trim();
 if(!/^[a-z0-9][a-z0-9-]*$/.test(team)||!aud)return json({configured:false,authenticated:false},503);
 const token=request.headers.get('Cf-Access-Jwt-Assertion');if(!token)return json({configured:true,authenticated:false},401);
 try{
 const [h,p,s,...extra]=token.split('.');if(extra.length||!h||!p||!s||token.length>16000)throw Error();
 const header=parse(h),claims=parse(p),iss='https://'+team+'.cloudflareaccess.com',now=Math.floor(Date.now()/1000);
 if(header.alg!=='RS256'||typeof header.kid!=='string'||claims.iss!==iss||!Array.isArray(claims.aud)||!claims.aud.includes(aud)||!Number.isFinite(claims.exp)||claims.exp<=now||!Number.isFinite(claims.iat)||claims.iat>now+60||(claims.nbf!==undefined&&(!Number.isFinite(claims.nbf)||claims.nbf>now+60))||typeof claims.email!=='string'||!claims.email.includes('@')||claims.type!=='app')throw Error();
 const r=await fetch(iss+'/cdn-cgi/access/certs',{cf:{cacheTtl:300,cacheEverything:true}});if(!r.ok)throw Error();
 const certs=await r.json(),jwk=certs.keys?.find(k=>k.kid===header.kid&&k.kty==='RSA');if(!jwk)throw Error();
 const key=await crypto.subtle.importKey('jwk',jwk,{name:'RSASSA-PKCS1-v1_5',hash:'SHA-256'},false,['verify']);
 if(!await crypto.subtle.verify('RSASSA-PKCS1-v1_5',key,decode(s),new TextEncoder().encode(h+'.'+p)))throw Error();
 return json({configured:true,authenticated:true,email:claims.email,role:'guru'});
 }catch{return json({configured:true,authenticated:false},401)}
}