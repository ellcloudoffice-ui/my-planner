(() => {
 const $=id=>document.getElementById(id);
 async function check(){for(const id of ['portal','retry','logout'])$(id).hidden=true;$('status').textContent='Menyemak sesi guru…';try{
 const r=await fetch('./api/teacher-session',{cache:'no-store',credentials:'same-origin'});const d=await r.json();
 if(d.authenticated===true&&d.role==='guru'&&typeof d.email==='string'){$('status').textContent='Guru disahkan: '+d.email;$('portal').hidden=false;$('logout').hidden=false}
 else if(d.configured===false){$('status').textContent='Log masuk guru belum diaktifkan oleh pentadbir. Portal masih dalam mod akses biasa.';$('portal').textContent='Buka portal sementara';$('portal').hidden=false;$('retry').hidden=false}
 else{$('status').textContent='Sesi belum disahkan. Log masuk melalui Cloudflare Access, kemudian buka aplikasi semula.';$('retry').hidden=false}
 }catch{$('status').textContent='Sesi tidak dapat disemak. Pastikan sambungan internet dan log masuk Access tersedia.';$('retry').hidden=false}}
 $('retry').addEventListener('click',()=>location.reload());check();
})();