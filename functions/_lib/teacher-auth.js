const COOKIE='__Host-mp_teacher';
const TTL=12*60*60;
const enc=new TextEncoder();
export const configurationStatus=env=>typeof env.TEACHER_PASSWORD!=='string'||!env.TEACHER_PASSWORD.length?'missing':env.TEACHER_PASSWORD.trim().length<16?'too_short':env.TEACHER_PASSWORD.length>256?'too_long':'ready';
export const configured=env=>configurationStatus(env)==='ready';
export const json=(body,status=200,headers={})=>Response.json(body,{status,headers:{'Cache-Control':'no-store, private',...headers}});
const b64=bytes=>btoa(String.fromCharCode(...bytes)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const unb64=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/').padEnd(Math.ceil(s.length/4)*4,'=')),c=>c.charCodeAt(0));
const key=env=>crypto.subtle.importKey('raw',enc.encode('my-planner-session-v1\0'+env.TEACHER_PASSWORD+'\0'+(env.TEACHER_SESSION_KEY||'')),{name:'HMAC',hash:'SHA-256'},false,['sign','verify']);
export async function passwordMatches(password,env){if(!configured(env)||typeof password!=='string'||password.length>256)return false;const a=new Uint8Array(await crypto.subtle.digest('SHA-256',enc.encode(password))),b=new Uint8Array(await crypto.subtle.digest('SHA-256',enc.encode(env.TEACHER_PASSWORD)));let diff=0;for(let i=0;i<a.length;i++)diff|=a[i]^b[i];return diff===0}
export async function issue(env){const payload=b64(enc.encode(JSON.stringify({v:1,exp:Math.floor(Date.now()/1000)+TTL,nonce:b64(crypto.getRandomValues(new Uint8Array(24)))})));const signature=b64(new Uint8Array(await crypto.subtle.sign('HMAC',await key(env),enc.encode(payload))));return COOKIE+'='+payload+'.'+signature+'; Path=/; Max-Age='+TTL+'; Secure; HttpOnly; SameSite=Strict'}
export const clear=()=>COOKIE+'=; Path=/; Max-Age=0; Secure; HttpOnly; SameSite=Strict';
export async function authenticated(request,env){if(!configured(env))return false;try{const value=(request.headers.get('cookie')||'').split(';').map(s=>s.trim()).find(s=>s.startsWith(COOKIE+'='))?.slice(COOKIE.length+1);if(!value||value.length>1024||!/^[\w-]+\.[\w-]+$/.test(value))return false;const [p,s]=value.split('.');if(!await crypto.subtle.verify('HMAC',await key(env),unb64(s),enc.encode(p)))return false;const claims=JSON.parse(new TextDecoder().decode(unb64(p))),now=Math.floor(Date.now()/1000);return claims.v===1&&Number.isInteger(claims.exp)&&claims.exp>now&&claims.exp<=now+TTL&&typeof claims.nonce==='string'}catch{return false}}
export function sameOrigin(request){return request.headers.get('Origin')===new URL(request.url).origin}
