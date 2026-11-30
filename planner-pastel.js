(() => {
'use strict';
const byId=id=>document.getElementById(id);
const make=(tag,cls,txt)=>{const x=document.createElement(tag);if(cls)x.className=cls;if(txt!==undefined)x.textContent=txt;return x};
const hero=document.querySelector('.pro-hero'),nav=document.querySelector('.pro-nav'),summary=document.querySelector('.pro-summary'),form=byId('plannerForm');
if(!hero||!nav||!summary||!form)return;
const date=new Date(),dateLabel=new Intl.DateTimeFormat('ms-MY',{weekday:'long',day:'numeric',month:'long',year:'numeric'}).format(date);
byId('mpToday').textContent=dateLabel;
const settings=hero.querySelector('button');
settings.className='mp-settings';settings.textContent='Tetapan';document.querySelector('.mp-header-tools').append(settings);
const copy=hero.firstElementChild;copy.className='mp-hero-copy';copy.replaceChildren(make('div','mp-kicker','✦  RUANG KERJA DIGITAL GURU'),make('h2','mp-title','My Planner'),make('p','mp-tagline','Rancang dengan yakin. Mengajar dengan inspirasi.'),make('p','mp-description','Studio pengajaran terbeza, sumber PdP dan bantuan AI dalam satu ruang.'));
const tags=make('div','mp-tags');for(const t of ['Rancang','Jana AI','Urus','Cetak'])tags.append(make('span','', '✓ '+t));copy.append(tags);
const art=make('div','mp-art');art.setAttribute('aria-hidden','true');art.innerHTML='<div class="mp-orbit mp-orbit-one"></div><div class="mp-orbit mp-orbit-two"></div><div class="mp-spark mp-spark-one">✦</div><div class="mp-spark mp-spark-two">✧</div><div class="mp-spark mp-spark-three">✦</div><div class="mp-float mp-float-check"><span>✓</span><i></i><i></i><i></i></div><div class="mp-float mp-float-chart"><i></i><i></i><i></i><i></i></div><div class="mp-calendar"><div class="mp-rings"><i></i><i></i><i></i></div><div class="mp-cal-top">Rancangan PdP <b>✦</b></div><div class="mp-cal-grid"><i></i><i>✓</i><i></i><i></i><i>✓</i><i></i><i></i><i>✓</i><i></i><i></i><i></i><i>✓</i></div><div class="mp-cal-footer"><i></i><i></i></div></div><div class="mp-float mp-float-ai">✦<strong>AI</strong></div><div class="mp-paperplane">➤</div>';hero.append(art);
const navButtons=[...nav.querySelectorAll('button')];const jump=i=>navButtons[i]?.click();
const actions=make('section','mp-dashboard');const heading=make('div','mp-section-title');heading.append(make('h2','','Dashboard'),make('span','small','Akses pantas'));actions.append(heading);
const grid=make('div','mp-quick-grid');
const items=[[1,'Planner RPH','Satu topik · 5 hari PdP','pink'],[2,'Studio AI','RPH, diagnostik & latihan','lilac'],[4,'Simpanan','Semua rekod RPH','peach'],[5,'Pratonton & cetak','Format A4 / PDF','blue'],[3,'Muat naik sumber','DSKP, RPT dan nota','mint']];
for(const [idx,name,desc,color] of items){const b=make('button','mp-quick '+color);b.type='button';const icon=navButtons[idx]?.querySelector('svg')?.cloneNode(true);if(icon){const holder=make('span','mp-quick-icon');holder.append(icon);b.append(holder)}const text=make('span','mp-quick-text');text.append(make('strong','',name),make('small','',desc));b.append(text,make('span','mp-chevron','›'));b.addEventListener('click',()=>jump(idx));grid.append(b)}
actions.append(grid);summary.after(actions);
const agenda=make('section','mp-agenda');const agTitle=make('div','mp-section-title');agTitle.append(make('h2','','Rancangan terkini'),make('span','small','Kemajuan DI'));const agList=make('div','mp-agenda-list');agenda.append(agTitle,agList);actions.after(agenda);
function renderAgenda(){const data=window.plannerDI?.recent?.()||[];agList.replaceChildren();if(!data.length){agList.append(make('p','small','Belum ada RPH DI. Tekan + RPH baharu untuk bermula.'));return}for(const p of data){const item=make('button','mp-agenda-item');item.type='button';item.append(make('span','mp-agenda-dot'),make('span','',String(p.topic||'Tanpa tajuk')),make('small','',[p.subject,p.className,(p.done||[]).filter(Boolean).length+'/5 hari'].filter(Boolean).join(' · ')));item.addEventListener('click',()=>window.plannerDI?.openId(p.id));agList.append(item)}}
renderAgenda();window.addEventListener('planner-di-change',renderAgenda);window.addEventListener('storage',renderAgenda);
const sideTitle=make('div','mp-side-title');const sideLogo=make('img');sideLogo.src='./planner-logo.svg';sideLogo.alt='';sideTitle.append(sideLogo,make('span','','My Planner'));nav.prepend(sideTitle);
const sideBottom=make('div','mp-side-footer','MY PLANNER DI');sideBottom.append(make('small','','Ruang kerja guru Malaysia'));nav.append(sideBottom);
const editSection=document.querySelector('.layout>.card');if(editSection){const top=make('div','mp-editor-head');top.append(make('span','mp-editor-tag','✎  EDITOR RPH'));editSection.prepend(top);}
for(const [i,b] of navButtons.entries()){b.addEventListener('click',()=>{for(const x of navButtons)x.classList.remove('active');b.classList.add('active')});b.setAttribute('aria-label',items.find(x=>x[0]===i)?.[1]||'Dashboard')}
document.body.classList.add('mp-ready');
})();