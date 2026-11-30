import {configured,authenticated,json} from './_lib/teacher-auth.js';
const publicPaths=new Set(['/teacher','/teacher.html','/teacher-login.js','/ui-language.js','/ui-language.css','/api/teacher-session','/planner-logo.svg','/sw.js','/manifest.webmanifest','/icons/icon-192.png','/icons/icon-512.png','/icons/icon-maskable-512.png','/icon-192.png','/icon-512.png','/icon-maskable-512.png']);
export async function onRequest({request,env,next}){
 const url=new URL(request.url),path=url.pathname.replace(/\/+$/,'')||'/';
 if(!publicPaths.has(path)&&!await authenticated(request,env)){
   if(path.startsWith('/api/')||!['GET','HEAD'].includes(request.method))return json({error:configured(env)?'Log masuk guru diperlukan.':'Admin belum menetapkan kata laluan.'},configured(env)?401:503);
   return new Response(null,{status:302,headers:{Location:'/teacher','Cache-Control':'no-store, private'}});
 }
 const r=await next();const h=new Headers(r.headers);h.set('Cache-Control','no-store, private');h.set('X-Content-Type-Options','nosniff');h.set('Referrer-Policy','same-origin');return new Response(r.body,{status:r.status,statusText:r.statusText,headers:h});
}
