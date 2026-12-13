{
/* ---------- basics ---------- */
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rs=n=>'Rs '+Math.round(+n||0).toLocaleString('en-PK');
const num=n=>(+n||0).toLocaleString('en-PK',{maximumFractionDigits:3});
const pad=n=>String(n).padStart(2,'0');
const ymd=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const T=ymd(new Date());
const fd=s=>{if(!s)return'';const [y,m,d]=String(s).slice(0,10).split('-').map(Number);return new Date(y,m-1,d).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:y!==new Date().getFullYear()?'numeric':undefined})};
const sum=(a,f)=>a.reduce((s,x)=>s+(+f(x)||0),0);
const ini=n=>String(n||'').split(' ').filter(Boolean).slice(0,2).map(w=>w[0].toUpperCase()).join('');
const key=s=>String(s||'').trim().toLowerCase().replace(/\s+/g,' ');
const toast=m=>{const d=document.createElement('div');d.textContent=m;$('#toast').append(d);setTimeout(()=>d.remove(),3400)};
const P={pdf:'M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h4',calc:'M7 3h10a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM8 7h8M8 12h.01M12 12h.01M16 12h.01M8 16h.01M12 16h.01M16 16h.01',pin:'M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5',moon:'M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10z',sun:'M12 3v1.5M12 19.5V21M3 12h1.5M19.5 12H21M5.6 5.6l1 1M17.4 17.4l1 1M5.6 18.4l1-1M17.4 6.6l1-1M12 16.5a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9',home:'M4 21V5l8-3 8 3v16M2 21h20M9 21v-4h6v4M8 8h2M14 8h2M8 12h2M14 12h2',team:'M16 20v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 10a4 4 0 1 0 0-8 4 4 0 0 0 0 8M22 20v-2a4 4 0 0 0-3-3.9M16 2.1a4 4 0 0 1 0 7.8',user:'M20 21a8 8 0 0 0-16 0M12 13a5 5 0 1 0 0-10 5 5 0 0 0 0 10',plus:'M12 5v14M5 12h14',x:'M6 6l12 12M18 6L6 18',back:'M15 6l-6 6 6 6',chev:'M9 6l6 6-6 6',camera:'M4 7h3l2-3h6l2 3h3a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1zM12 17a4 4 0 1 0 0-8 4 4 0 0 0 0 8',photo:'M4 4h16v16H4zM4 16l5-5 4 4 3-3 4 4M15 9.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3',road:'M8 3L4 21M16 3l4 18M12 4v3M12 10v4M12 17v3',box:'M3 8l9-5 9 5-9 5zM3 8v8l9 5 9-5V8M12 13v8',edit:'M4 20h4L19 9l-4-4L4 16zM14 6l4 4',trash:'M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3',print:'M7 9V3h10v6M7 17H4v-7h16v7h-3M7 14h10v7H7z',doc:'M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9zM14 3v6h6',chat:'M21 12a8.5 8.5 0 0 1-12.6 7.4L3 21l1.6-5.2A8.5 8.5 0 1 1 21 12z',out:'M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9',copy:'M8 8h12v12H8zM4 16V4h12'};
$('#icons').innerHTML=Object.entries(P).map(([k,d])=>`<symbol id="i-${k}" viewBox="0 0 24 24"><path d="${d}"/></symbol>`).join('');
const I=n=>`<svg class="ico"><use href="#i-${n}"/></svg>`;
const KINDS=['Land development','Road','Pipeline','Sewerage / drainage','Electrification','Other'];
const UNITS=[['rft','running feet'],['sft','square feet'],['cft','cubic feet'],['cum','cubic meter'],['m','meter'],['sq m','square meter'],['km','kilometer'],['ton','ton'],['kg','kilogram'],['bag','bag'],['nos','number of pieces'],['ltr','litre'],['trip','trip / trolley / tanker'],['hour','hour'],['day','day'],['job','lump sum']].map(([v,s])=>({v,s}));
const STAGES=['Excavation','Dressing','Lean','Bed','Wall right','Wall left','Top slab','Bitumen','Backfill'];
const WORKS=[...STAGES.map((v,i)=>({v,s:'Stage '+(i+1),g:'Drain / culvert stages, in order'})),...['Survey and layout','Clearing and grubbing','Earth filling','Compaction','Sub-grade preparation','Sub-base laying','Base course laying','Prime coat','Tack coat','Asphalt base course','Asphalt wearing course','Slab pouring','Steel fixing','Shuttering','Kerb stone laying','Footpath / tuff tiles','Sewerage line laying','Manhole construction','Storm water drain','Culvert','Water supply line','Electric line / street lights','Boundary wall','Brick masonry','Plaster','Curing','Road marking','Demolition','Cleaning'].map(v=>({v,g:'Other work'}))];
const isStage=t=>STAGES.some(x=>key(x)===key(t));
/* unit conversion for totals: weight to ton, volume to cubic meter */
const CFT=35.3147;
const nv=v=>+String(v).replace(/[,\s]/g,'')||0;
const conv=(q,f,t)=>{q=+q||0;f=(f||'').toLowerCase().trim();t=(t||'').toLowerCase().trim();if(f===t)return q;const k=f+'>'+t;return({'kg>ton':q/1000,'ton>kg':q*1000,'cft>cum':q/CFT,'cum>cft':q*CFT,'m>rft':q*3.28084,'rft>m':q/3.28084,'km>rft':q*3280.84,'sq m>sft':q*10.7639,'sft>sq m':q/10.7639})[k]??null};
const toFt=(q,u)=>{for(const ft of['rft','sft','cft']){const v=conv(q,u,ft);if(v!=null)return[v,ft]}return[+q||0,u]};
const isConc=n=>/^concrete|ready.?mix/i.test(n),isSteel=n=>/^steel bar/i.test(n);
/* concrete (cum), steel (ton) and cost for a group of site tasks */
function mix(tk){let cum=0,ton=0,cost=0;tk.forEach(t=>{cost+=t.cost;t.mats.forEach(m=>{if(isConc(m.name)){const v=conv(m.qty,m.unit,'cum');if(v!=null)cum+=v}if(isSteel(m.name)){const v=conv(m.qty,m.unit,'ton');if(v!=null)ton+=v}})});return{cum,ton,cost}}
const d2=n=>(+n||0).toLocaleString('en-PK',{maximumFractionDigits:2});
const MATS=[['Concrete',[['Concrete 1500 psi (lean)','cum'],['Concrete 2000 psi','cum'],['Concrete 2500 psi','cum'],['Concrete 3000 psi','cum'],['Concrete 3500 psi','cum'],['Concrete 4000 psi','cum'],['Cement (OPC)','bag'],['Cement (SRC)','bag'],['Admixture','ltr'],['Curing compound','ltr']]],
 ['Steel',[['Steel bar #3 (10 mm)','ton'],['Steel bar #4 (12 mm)','ton'],['Steel bar #5 (16 mm)','ton'],['Steel bar #6 (19 mm)','ton'],['Steel bar #8 (25 mm)','ton'],['Binding wire','kg'],['Steel mesh','sft']]],
 ['Sand, crush, earth',[['Sand (Lawrencepur)','cft'],['Sand (Chenab)','cft'],['Sand (local)','cft'],['Crush 3/8"','cft'],['Crush 1/2"','cft'],['Crush 3/4"','cft'],['Crush 1.5"','cft'],['Sub-base','cum'],['Base course aggregate','cum'],['Earth fill','cum'],['Stone / boulders','cft']]],
 ['Asphalt',[['Bitumen 60/70','ton'],['Bitumen 80/100','ton'],['Asphalt wearing course','ton'],['Asphalt base course','ton'],['Prime coat (MC-30)','ltr'],['Tack coat (RS-1)','ltr']]],
 ['Blocks, kerbs, tiles',[['Kerb stone','rft'],['Bricks (first class)','nos'],['Concrete blocks','nos'],['Tuff tiles','sft'],['Pavers','sft'],['Channel / edging','rft']]],
 ['Pipes and fittings',[['RCC pipe 12"','rft'],['RCC pipe 18"','rft'],['RCC pipe 24"','rft'],['RCC pipe 36"','rft'],['RCC pipe 48"','rft'],['uPVC pipe 4"','rft'],['uPVC pipe 6"','rft'],['HDPE pipe 2"','rft'],['HDPE pipe 4"','rft'],['Manhole cover (cast iron)','nos'],['Manhole cover (RCC)','nos'],['Gully grating','nos']]],
 ['Shuttering',[['Shuttering (steel)','sft'],['Shuttering (wood)','sft'],['Polythene sheet','sft']]],
 ['Electrical',[['Electric cable','rft'],['Street light pole','nos'],['Light fitting','nos']]],
 ['Machinery and fuel',[['Excavator','hour'],['Loader','hour'],['Roller','hour'],['Grader','hour'],['Concrete pump','hour'],['Transit mixer','trip'],['Dumper / tractor trolley','trip'],['Water tanker','trip'],['Diesel','ltr']]],
 ['Labour',[['Labour','day'],['Mason','day'],['Steel fixer','day'],['Carpenter','day']]]].flatMap(([g,xs])=>xs.map(([v,u])=>({v,s:u,g,u})));

/* ---------- server ---------- */
const SB=supabase.createClient('https://dlqvtsxrgiwxjcwziewf.supabase.co','sb_publishable_wuP5piWhe6loVuOgH62mXw_n-hGfN6u');
async function admin(body){const {data,error}=await SB.functions.invoke('bsb-admin',{body});if(error){let m=error.message;try{m=(await error.context.json()).error||m}catch(e){}throw new Error(m)}return data}
async function all(q){let out=[],from=0;for(;;){const {data,error}=await q().range(from,from+999);if(error)throw error;out=out.concat(data||[]);if(!data||data.length<1000)break;from+=1000}return out}
const ok=r=>{if(r.error)throw r.error;return r.data};

/* ---------- state ---------- */
const S={uid:null,users:[],sites:[],totals:{},tab:{},cache:{}};
const me=()=>S.users.find(u=>u.id===S.uid)||{n:'',role:''};
const isAdmin=()=>me().role==='Admin';
const U=id=>S.users.find(u=>u.id===id)||{n:'Former user'};
const isSuper=()=>!!me().sup;
const who=t=>{const u=S.users.find(x=>x.id===t.created_by);return u?u.n:(t.by_name?t.by_name+' (removed)':'Former user')};
const canManage=u=>u.id!==S.uid&&!u.sup&&(u.role!=='Admin'||isSuper());
const site=id=>S.sites.find(s=>s.id===id);
const engineersOf=pid=>S.users.filter(u=>u.role==='Site Engineer'&&u.active&&u.pr.includes(pid));

async function loadBase(){
 const us=ok(await SB.from('bsb_users').select('id,name,phone,role,projects,active,is_super').order('created_at'));
 S.users=us.map(u=>({id:u.id,n:u.name,ph:u.phone,role:u.role,pr:u.projects||[],active:u.active,sup:!!u.is_super}));
 S.sites=ok(await SB.from('bsb_sites').select('*').order('created_at',{ascending:false}));
 const mine=S.users.find(u=>u.id===S.uid);if(mine&&mine.role!=='Admin')S.sites=S.sites.filter(x=>mine.pr.includes(x.id));
 const ms=await all(()=>SB.from('bsb_task_materials').select('site_id,amount,created_at').order('id'));
 const ts=await all(()=>SB.from('bsb_site_tasks').select('site_id,created_by,work_date,created_at').order('id'));
 const isT=x=>ymd(new Date(x))===T;S.today={n:ts.filter(x=>isT(x.created_at)).length,cost:sum(ms.filter(x=>isT(x.created_at)),x=>x.amount)};
 S.totals={};S.sites.forEach(s=>S.totals[s.id]={cost:0,month:0,tasks:0,last:'',mine:0});
 const m0=T.slice(0,7);
 ms.forEach(m=>{const t=S.totals[m.site_id];if(!t)return;t.cost+=+m.amount||0;if(String(m.created_at).slice(0,7)===m0)t.month+=+m.amount||0});
 ts.forEach(x=>{const t=S.totals[x.site_id];if(!t)return;t.tasks++;if(x.work_date>t.last)t.last=x.work_date;if(x.created_by===S.uid)t.mine++});
}
async function loadSite(pid){
 const [tasks,mats,photos,locs,stock]=await Promise.all([
  all(()=>SB.from('bsb_site_tasks').select('*').eq('site_id',pid).order('work_date',{ascending:false}).order('created_at',{ascending:false})),
  all(()=>SB.from('bsb_task_materials').select('*').eq('site_id',pid).order('created_at')),
  all(()=>SB.from('bsb_task_photos').select('*').eq('site_id',pid).order('created_at')),
  all(()=>SB.from('bsb_locations').select('*').eq('project_id',pid).order('created_at')),
  all(()=>SB.from('bsb_stock').select('*').eq('project_id',pid).order('rdate',{ascending:false}))]);
 const byT={};tasks.forEach(t=>{t.mats=[];t.photos=[];byT[t.id]=t});
 mats.forEach(m=>{if(byT[m.task_id])byT[m.task_id].mats.push(m)});photos.forEach(p=>{if(byT[p.task_id])byT[p.task_id].photos.push(p)});
 tasks.forEach(t=>t.cost=sum(t.mats,m=>m.amount));
 locs.sort((a,b)=>a.name.localeCompare(b.name,undefined,{numeric:true,sensitivity:'base'}));
 S.cache[pid]={tasks,mats,locs,stock,at:Date.now()};return S.cache[pid];
}
const LN=(pid,id)=>{const l=((S.cache[pid]||{}).locs||[]).find(x=>x.id===id);return l?l.name:''};
/* materials already used: name -> {name, unit, rate, qty} so engineers reuse the same name */
function knownMats(pid){const map={},src=(S.cache[pid]||{mats:[]}).mats;src.forEach(m=>{const k=key(m.name);const e=map[k]||(map[k]={name:m.name,units:{},qty:0,amount:0,rate:0,unit:m.unit});e.units[m.unit]=(e.units[m.unit]||0)+(+m.qty||0);e.qty+=+m.qty||0;e.amount+=+m.amount||0;e.rate=+m.rate;e.unit=m.unit});return map}

const A={};
/* ---------- PDF reports (made on the phone, saved or shared from there) ---------- */
let JSPDF=null,PDFCUR=null;
async function pdfLib(){if(JSPDF)return JSPDF;const ld=src=>new Promise((y,n)=>{const e=document.createElement('script');e.src=src;e.onload=y;e.onerror=()=>n(new Error('Could not load the PDF maker. Check the internet and try again.'));document.head.appendChild(e)});
 await ld('https://cdn.jsdelivr.net/npm/jspdf@2.5.2/dist/jspdf.umd.min.js');await ld('https://cdn.jsdelivr.net/npm/jspdf-autotable@3.8.4/dist/jspdf.plugin.autotable.min.js');JSPDF=window.jspdf.jsPDF;return JSPDF}
async function imgData(url,max){const b=await (await fetch(url)).blob();const bmp=await createImageBitmap(b);const k=Math.min(1,max/Math.max(bmp.width,bmp.height));const c=document.createElement('canvas');c.width=Math.round(bmp.width*k);c.height=Math.round(bmp.height*k);
 const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.drawImage(bmp,0,0,c.width,c.height);return{d:c.toDataURL('image/jpeg',.72),w:c.width,h:c.height}}
async function photoData(paths,max){const need=paths.filter(p=>!FURL[p]);if(need.length){try{const {data}=await SB.storage.from('bsb-files').createSignedUrls(need,604800);(data||[]).forEach(x=>{if(x.signedUrl)FURL[x.path]=x.signedUrl})}catch(e){}}
 const out={};await Promise.all(paths.map(async p=>{try{if(FURL[p])out[p]=await imgData(FURL[p],max)}catch(e){}}));return out}
const pdfD=d=>{const x=new Date(d+'T00:00:00');return x.toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short',year:'numeric'})};
const pdfN=n=>(+n||0).toLocaleString('en-PK',{maximumFractionDigits:2}),pdfR=n=>'Rs '+Math.round(+n||0).toLocaleString('en-PK');
const fileName=s=>s.replace(/[^A-Za-z0-9 ._-]+/g,' ').replace(/\s+/g,' ').trim();
/* o: {kind,title,lines,tasks,photos} - tasks carry site_id (project) */
async function buildPdf(o){const J=await pdfLib();const doc=new J({unit:'mm',format:'a4'});const W=210,M=14,BOT=282;let y=0;
 let logo=null;try{logo=await imgData('/icon-192.png',192)}catch(e){}
 const ph=o.photos?await photoData([...new Set(o.tasks.flatMap(t=>t.photos.map(p=>p.path)))],o.tasks.length===1?1400:900):{};
 const ink=()=>doc.setTextColor(30,26,23),mute=()=>doc.setTextColor(110,102,95);
 const band=(big)=>{doc.setFillColor(180,71,45);doc.rect(0,0,W,big?24:13,'F');if(logo)doc.addImage(logo.d,'JPEG',M,big?4:2,big?16:9,big?16:9);doc.setTextColor(255,255,255);doc.setFont('helvetica','bold');doc.setFontSize(big?14:10);doc.text('Brick & Sand Builders',M+(big?20:12),big?12:8.2);
  if(big){doc.setFont('helvetica','normal');doc.setFontSize(9);doc.text('Site Register',M+20,17.5)}doc.setFont('helvetica','normal');doc.setFontSize(big?9.5:8);doc.text(o.kind,W-M,big?12:8.2,{align:'right'});ink()};
 const need=h=>{if(y+h>BOT){doc.addPage();band(0);y=20}};
 band(1);y=34;doc.setFont('helvetica','bold');doc.setFontSize(17);ink();doc.splitTextToSize(o.title,W-2*M).forEach(l=>{doc.text(l,M,y);y+=7});
 doc.setFont('helvetica','normal');doc.setFontSize(9.5);mute();o.lines.forEach(l=>{doc.text(l,M,y);y+=5});y+=3;
 // summary boxes
 const mx=mix(o.tasks);const boxes=[['Site tasks',String(o.tasks.length)],['Total cost',pdfR(mx.cost)],['Concrete','%s m3'.replace('%s',pdfN(mx.cum))],['Steel',pdfN(mx.ton)+' ton']];const bw=(W-2*M-9)/4;
 boxes.forEach(([l,v],i)=>{const x=M+i*(bw+3);doc.setFillColor(i===1?180:246,i===1?71:241,i===1?45:233);doc.roundedRect(x,y,bw,17,2,2,'F');doc.setFontSize(8);i===1?doc.setTextColor(255,230,220):mute();doc.text(l,x+3.5,y+6);doc.setFont('helvetica','bold');doc.setFontSize(11.5);i===1?doc.setTextColor(255,255,255):ink();doc.text(v,x+3.5,y+13);doc.setFont('helvetica','normal')});
 y+=24;ink();
 const tblOpts={theme:'grid',styles:{font:'helvetica',fontSize:8.6,cellPadding:1.8,lineColor:[226,219,210],lineWidth:.2,textColor:[30,26,23]},headStyles:{fillColor:[43,37,33],textColor:255,fontStyle:'bold'},footStyles:{fillColor:[246,241,233],textColor:[30,26,23],fontStyle:'bold'},margin:{left:M,right:M,top:20},didDrawPage:d=>{if(d.pageNumber>1&&d.cursor&&d.table.startPageNumber!==doc.internal.getNumberOfPages())band(0)}};
 // by site, when more than one
 const bySite={};o.tasks.forEach(t=>{const k=t.site_id+'|'+(t.location_id||'');(bySite[k]=bySite[k]||[]).push(t)});
 if(Object.keys(bySite).length>1){need(20);doc.setFont('helvetica','bold');doc.setFontSize(11);doc.text('By site',M,y);y+=2;doc.setFont('helvetica','normal');
  const multi=new Set(o.tasks.map(t=>t.site_id)).size>1;
  doc.autoTable({...tblOpts,startY:y,head:[['Site','Site tasks','Concrete m3','Steel ton','Cost']],body:Object.entries(bySite).map(([k,tk])=>{const [pid,l]=k.split('|');const m=mix(tk);return[(multi?site(pid).name+' - ':'')+(LN(pid,l)||'No site given'),tk.length,m.cum?pdfN(m.cum):'-',m.ton?pdfN(m.ton):'-',pdfR(m.cost)]}),columnStyles:{1:{halign:'right'},2:{halign:'right'},3:{halign:'right'},4:{halign:'right'}}});y=doc.lastAutoTable.finalY+8}
 // day by day
 const days={};o.tasks.forEach(t=>(days[t.work_date]=days[t.work_date]||[]).push(t));
 for(const d of Object.keys(days).sort()){const tk=days[d].sort((a,b)=>(a.created_at||'').localeCompare(b.created_at||''));const th=t=>24+(t.notes?5:0)+(t.mats.length?Math.min(t.mats.length+2,6)*6.6:0);need(13+th(tk[0]));
  doc.setFillColor(246,241,233);doc.rect(M,y,W-2*M,8,'F');doc.setFont('helvetica','bold');doc.setFontSize(10);ink();doc.text(pdfD(d),M+3,y+5.4);doc.setFont('helvetica','normal');doc.setFontSize(8.6);mute();doc.text(tk.length+' site task'+(tk.length===1?'':'s')+'  |  '+pdfR(sum(tk,t=>t.cost)),W-M-3,y+5.4,{align:'right'});y+=13;
  for(const t of tk){need(th(t));const loc=LN(t.site_id,t.location_id);doc.setFont('helvetica','bold');doc.setFontSize(11.5);ink();
   const head=(loc?loc+'  -  ':'')+t.title;doc.text(doc.splitTextToSize(head,W-2*M-32)[0],M,y);
   const ip=t.status==='In progress';doc.setFontSize(7.8);const tag=ip?'IN PROGRESS':'COMPLETED',tw=doc.getTextWidth(tag)+5;doc.setFillColor(...(ip?[255,236,196]:[220,240,226]));doc.roundedRect(W-M-tw,y-4,tw,5.6,1.4,1.4,'F');doc.setTextColor(...(ip?[138,91,0]:[30,110,60]));doc.text(tag,W-M-tw/2,y,{align:'center'});y+=5.5;
   doc.setFont('helvetica','normal');doc.setFontSize(9);mute();const meta=[o.tasks.some(x=>x.site_id!==t.site_id)?site(t.site_id).name:'',t.qty?'Work done '+pdfN(t.qty)+' '+(t.unit||''):'',t.from_point||t.to_point?'Chainage '+(t.from_point||'?')+' to '+(t.to_point||'?'):'','By '+who(t)].filter(Boolean).join('   |   ');
   doc.splitTextToSize(meta,W-2*M).forEach(l=>{doc.text(l,M,y);y+=4.6});if(t.notes){ink();doc.splitTextToSize('Note: '+t.notes,W-2*M).forEach(l=>{need(5);doc.text(l,M,y);y+=4.6})}y+=1.5;
   if(t.mats.length){doc.autoTable({...tblOpts,startY:y,head:[['Material','Quantity','Unit','Unit price','Amount']],body:t.mats.map(m=>[m.name,pdfN(m.qty),m.unit||'',pdfR(m.rate),pdfR(m.amount)]),foot:[['Total for this work','','','',pdfR(t.cost)]],columnStyles:{1:{halign:'right'},3:{halign:'right'},4:{halign:'right'}},didParseCell:c=>{if(c.section==='foot'&&c.column.index===4)c.cell.styles.halign='right'}});y=doc.lastAutoTable.finalY+4}
   const pics=t.photos.map(p=>ph[p.path]).filter(Boolean);
   if(pics.length){const one=o.tasks.length===1,cols=one?2:3,gw=(W-2*M-(cols-1)*4)/cols,maxh=one?70:42;let row=[];
    const flush=()=>{const hh=Math.max(...row.map(p=>Math.min(maxh,gw*p.h/p.w)));need(hh+3);row.forEach((p,i)=>{let w=gw,h=gw*p.h/p.w;if(h>maxh){h=maxh;w=maxh*p.w/p.h}doc.addImage(p.d,'JPEG',M+i*(gw+4)+(gw-w)/2,y,w,h)});y+=hh+4;row=[]};
    pics.forEach(p=>{row.push(p);if(row.length===cols)flush()});if(row.length)flush()}
   y+=4;doc.setDrawColor(226,219,210);doc.setLineWidth(.2);if(y<BOT)doc.line(M,y-2,W-M,y-2);y+=3}
 }
 const n=doc.internal.getNumberOfPages(),gen='Made '+new Date().toLocaleString('en-GB',{day:'numeric',month:'short',year:'numeric',hour:'numeric',minute:'2-digit'})+' by '+me().n;
 for(let i=1;i<=n;i++){doc.setPage(i);doc.setFont('helvetica','normal');doc.setFontSize(7.8);mute();doc.text(gen,M,291);doc.text('Page '+i+' of '+n,W-M,291,{align:'right'})}
 return doc.output('blob')}
async function makePdf(o,name,lead){sheet('Making the PDF…',`<div class="pdfwait"><div class="spin"></div><p class="tiny">${o.photos&&o.tasks.some(t=>t.photos.length)?'Adding the photos can take a few seconds.':'Just a moment.'}</p></div>`);
 try{const blob=await buildPdf(o);if(!$('#sheet').classList.contains('on'))return;PDFCUR={blob,name:fileName(name)+'.pdf'};
  sheet(lead||'PDF ready',`<div class="card row"><div class="ic sd">${I('pdf')}</div><div style="flex:1;min-width:0"><b style="word-break:break-word">${esc(PDFCUR.name)}</b><div class="tiny">${(blob.size/1024/1024).toFixed(blob.size>1048576?1:2)} MB · ${o.tasks.length} site task${o.tasks.length===1?'':'s'}</div></div></div>
   <button type="button" class="btn pri big" data-a="pdfSave">${I('pdf')} Save or share PDF</button><button type="button" class="btn big" data-a="pdfOpen">Open PDF</button>
   <p class="tiny" style="text-align:center">On iPhone choose <b>Save to Files</b>. You can also send it on WhatsApp from there.</p>`)}
 catch(e){sheet('Could not make the PDF',`<p>${esc(e.message||'Something went wrong.')}</p>`)}}
A.pdfSave=async()=>{if(!PDFCUR)return;const f=new File([PDFCUR.blob],PDFCUR.name,{type:'application/pdf'});
 if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f],title:PDFCUR.name});return}catch(e){if(e.name==='AbortError')return}}
 const u=URL.createObjectURL(PDFCUR.blob),a=document.createElement('a');a.href=u;a.download=PDFCUR.name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),60000);toast('PDF downloaded')};
A.pdfOpen=()=>{if(!PDFCUR)return;const u=URL.createObjectURL(PDFCUR.blob);window.open(u,'_blank')||(location.href=u)};
function taskPdf(pid,id,lead){const t=S.cache[pid].tasks.find(x=>x.id===id);if(!t)return;const loc=LN(pid,t.location_id);
 makePdf({kind:'Site task report',title:(loc?loc+' - ':'')+t.title,lines:[site(pid).name+(site(pid).location?', '+site(pid).location:''),pdfD(t.work_date)+'   |   '+(t.status||'Completed')+'   |   by '+who(t)],tasks:[t],photos:true},
  `${site(pid).name} - ${loc?loc+' - ':''}${t.title} - ${t.work_date}`,lead)}
A.taskPdf=d=>taskPdf(d.p||route().id,d.id);

/* ---------- files (private, signed links) ---------- */
const FURL={};
async function hydrate(root){const els=[...(root||document).querySelectorAll('[data-f]')];const need=[...new Set(els.map(e=>e.dataset.f).filter(p=>p&&!FURL[p]))];
 if(need.length){try{const {data}=await SB.storage.from('bsb-files').createSignedUrls(need,604800);(data||[]).forEach(x=>{if(x.signedUrl)FURL[x.path]=x.signedUrl})}catch(e){}}
 els.forEach(e=>{const u=FURL[e.dataset.f];if(!u)return;if(e.tagName==='IMG'){if(e.getAttribute('src')!==u)e.src=u}else e.href=u})}
async function upload(file,folder){let b=file;
 if(file.type&&file.type.startsWith('image/')&&file.size>200000){try{const bmp=await createImageBitmap(file);const k=Math.min(1,1400/Math.max(bmp.width,bmp.height));const c=document.createElement('canvas');c.width=Math.round(bmp.width*k);c.height=Math.round(bmp.height*k);c.getContext('2d').drawImage(bmp,0,0,c.width,c.height);b=await new Promise(r=>c.toBlob(x=>r(x||file),'image/jpeg',.74))}catch(e){b=file}}
 const ext=b.type==='image/jpeg'?'jpg':((file.name||'').split('.').pop()||'bin').toLowerCase();
 const path=`${folder}/${ymd(new Date())}/${crypto.randomUUID()}.${ext}`;
 const {error}=await SB.storage.from('bsb-files').upload(path,b,{contentType:b.type||file.type||'application/octet-stream'});if(error)throw error;return path}
const pic=(path,cap,x)=>`<figure><a data-f="${esc(path)}" href="#" target="_blank" rel="noopener"><img data-f="${esc(path)}" alt="${esc(cap||'Photo')}"></a>${x?`<button type="button" class="x" data-a="rmPhoto" data-id="${esc(path)}" aria-label="Remove photo">✕</button>`:''}</figure>`;

/* ---------- sheet ---------- */
let SHEET=null;
function sheet(title,body,okLabel,onOk,extra){SHEET={onOk,busy:0};const p=$('#sheet .pan');
 p.innerHTML=`<div class="sh"><h2>${esc(title)}</h2><button class="ib" data-a="close" aria-label="Close">${I('x')}</button></div><form class="form" id="sf" novalidate>${body}${okLabel||extra?`<div class="act">${extra||''}${okLabel?`<button class="btn pri big" type="submit">${esc(okLabel)}</button>`:''}</div>`:''}</form>`;
 $('#sheet').classList.add('on');document.body.style.overflow='hidden';
 $('#sf').onsubmit=async e=>{e.preventDefault();if(!SHEET||!SHEET.onOk)return;if(SHEET.busy){toast('Please wait, photos are still uploading');return}
  const btn=$('#sf [type=submit]');const f=Object.fromEntries(new FormData($('#sf')));btn.disabled=true;
  try{const r=await SHEET.onOk(f);if(r!==false)close()}catch(err){toast(err.message||'Could not save')}finally{if(btn)btn.disabled=false}};
 hydrate(p);}
function close(){$('#sheet').classList.remove('on');document.body.style.overflow='';const was=SHEET;SHEET=null;if(was&&S.dirty){S.dirty=false;render()}}
const inp=(n,l,v='',t='text',x='')=>`<label class="fl"><span>${l}</span><input class="in" name="${n}" type="${t}" value="${esc(v)}" ${t==='number'?'inputmode="decimal" step="any"':''} ${x}></label>`;
const sel=(n,l,opts,v='')=>`<label class="fl"><span>${l}</span><select class="in" name="${n}">${opts.map(o=>{const [a,b]=Array.isArray(o)?o:[o,o];return`<option value="${esc(a)}" ${String(a)===String(v)?'selected':''}>${esc(b)}</option>`}).join('')}</select></label>`;
const PK={};let pkn=0;
const pick=(name,label,opts,v='',x='',newLabel='Use')=>{const id='pk'+(++pkn);PK[id]={opts,newLabel};return`<label class="fl"><span>${label}</span><div class="pk"><input class="in" ${name?`name="${name}"`:''} data-pk="${id}" value="${esc(v)}" autocomplete="off" autocapitalize="sentences" ${x}><svg class="ico pkc"><use href="#i-chev"/></svg><div class="pkl" hidden></div></div></label>`};
function pkShow(el,all){const P=PK[el.dataset.pk];if(!P)return;const box=el.parentNode.querySelector('.pkl'),q=all?'':key(el.value),ws=q.split(' ').filter(Boolean),cur=key(el.value);
 const hit=!q?P.opts:P.opts.filter(o=>{const h=key(o.v+' '+(o.g||'')+' '+(o.s||''));return ws.every(w=>h.includes(w))});
 const exact=P.opts.some(o=>key(o.v)===cur);let g0=null,h='';
 hit.slice(0,90).forEach(o=>{if(o.g&&o.g!==g0&&!q){g0=o.g;h+=`<div class="pkg">${esc(o.g)}</div>`}h+=`<div class="pko ${key(o.v)===cur?'on':''}" role="option" data-v="${esc(o.v)}"><span>${esc(o.v)}</span>${o.s?`<small>${esc(o.s)}</small>`:''}</div>`});
 const nw=cur&&!exact?`<div class="pko new" role="option" data-v="${esc(el.value.trim())}">${I('plus')} ${esc(P.newLabel)} “${esc(el.value.trim())}”</div>`:'';
 h=(q&&!hit.length?nw:'')+h+(q&&hit.length?nw:'');if(!h)h='<div class="pkg">Nothing yet. Type to add.</div>';
 $$('.pkl').forEach(b=>{if(b!==box)b.hidden=true});box.innerHTML=h;box.hidden=false;el.parentNode.classList.add('open');pkFit(el)}
/* keep the open list on screen, above the keyboard */
function pkFit(el){const box=el.parentNode.querySelector('.pkl');if(!box||box.hidden)return;const vv=window.visualViewport,vh=vv?vv.height+vv.offsetTop:innerHeight;
 let r=el.getBoundingClientRect();const pan=el.closest('.pan');
 if(pan&&vh-r.bottom<220){pan.scrollTop+=r.top-140;r=el.getBoundingClientRect()}
 box.style.maxHeight=Math.max(150,Math.min(320,vh-r.bottom-14))+'px'}
const pkHide=()=>{$$('.pkl').forEach(b=>b.hidden=true);$$('.pk.open').forEach(x=>x.classList.remove('open'))};
let pkY=null,pkMoved=false;
document.addEventListener('focusin',e=>{const el=e.target;if(el.closest&&el.closest('.pkl'))return;if(el.dataset&&el.dataset.pk){pkShow(el,true);setTimeout(()=>pkFit(el),350)}else pkHide()});
document.addEventListener('input',e=>{const el=e.target;if(el.dataset&&el.dataset.pk&&!el._pk)pkShow(el)},true);
document.addEventListener('pointerdown',e=>{if(e.target.closest('.pkl')){pkY=e.clientY;pkMoved=false;if(e.pointerType==='mouse')e.preventDefault();return}
 const pk=e.target.closest('.pk');if(!pk){pkHide();return}});
document.addEventListener('pointermove',e=>{if(pkY!==null&&Math.abs(e.clientY-pkY)>8)pkMoved=true},{passive:true});
document.addEventListener('click',e=>{const o=e.target.closest('.pko');
 if(o){e.preventDefault();e.stopPropagation();pkY=null;if(pkMoved)return;const el=o.closest('.pk').querySelector('input');el.value=o.dataset.v;el._pk=1;el.dispatchEvent(new Event('input',{bubbles:true}));el._pk=0;el.dispatchEvent(new Event('change',{bubbles:true}));pkHide();return}
 const pk=e.target.closest('.pk');if(pk){if(e.target.tagName!=='INPUT')e.preventDefault();const el=pk.querySelector('input');const box=pk.querySelector('.pkl');
  if(e.target.closest('.pkc')&&!box.hidden){pkHide();return}if(document.activeElement!==el)el.focus();if(box.hidden)pkShow(el,true)}},true);
if(window.visualViewport)visualViewport.addEventListener('resize',()=>{const el=document.activeElement;if(el&&el.dataset&&el.dataset.pk)pkFit(el)});
const wa=(p,t)=>{let d=String(p||'').replace(/\D/g,'');if(d.startsWith('0'))d='92'+d.slice(1);return`https://wa.me/${d}?text=${encodeURIComponent(t)}`};

/* ---------- views ---------- */
const V={};
const stat=(l,v,hi)=>`<div class="stat ${hi?'hi':''}"><small>${l}</small><b>${v}</b></div>`;
function siteCard(s){const t=S.totals[s.id]||{};const eng=engineersOf(s.id).map(u=>u.n).join(', ');
 return`<button class="card pc" data-a="go" data-id="p-${s.id}"><div class="row"><div class="ic">${I('road')}</div><div style="flex:1;display:grid;gap:2px"><b style="font-size:16px">${esc(s.name)}</b><span class="tiny">${esc(s.kind)}${s.location?' · '+esc(s.location):''}</span></div>${s.status!=='Active'?`<span class="pill">${esc(s.status)}</span>`:''}</div>
 <div class="g2"><div><div class="tiny">${isAdmin()?'Total cost':'Site cost'}</div><b style="font-size:18px">${rs(t.cost)}</b></div><div><div class="tiny">Site tasks</div><b style="font-size:18px">${t.tasks||0}</b>${!isAdmin()&&t.mine?` <span class="tiny">(${t.mine} by you)</span>`:''}</div></div>
 <div class="tiny">${t.last?'Last work '+fd(t.last):'No work logged yet'}${isAdmin()?' · '+(eng?esc(eng):'no engineer assigned'):''}</div></button>`}
V.home=()=>{const nudge=isAdmin()&&S.noCode?`<div class="card row" style="background:var(--sand2);border-color:transparent"><div style="flex:1"><b>Make your recovery code</b><div class="tiny">So you can reset your own password if you forget it.</div></div><button class="btn sm" data-a="newCode">Make it now</button></div>`:'';
 const td=S.today||{n:0,cost:0};const list=S.sites.filter(s=>(S.tab.f||'Active')==='All'||s.status===(S.tab.f||'Active'));const tot=sum(S.sites,s=>(S.totals[s.id]||{}).cost),mon=sum(S.sites,s=>(S.totals[s.id]||{}).month);
 return`<div class="row"><div style="flex:1"><div class="tiny">${new Date().toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long'})}</div><h1>${isAdmin()?'Projects':'My projects'}</h1></div>${isAdmin()?`<button class="btn pri" data-a="siteNew">${I('plus')} New project</button>`:''}</div>
 ${nudge}${isAdmin()?`<div class="g2">${stat('Total cost, all projects',rs(tot),1)}${stat('This month',rs(mon))}</div><div class="tiny">Today: ${td.n} site task${td.n===1?'':'s'} added${td.n?' · '+rs(td.cost):''}</div>`:''}
 <div class="tabs">${['Active','Completed','On hold','All'].map(x=>`<button class="${(S.tab.f||'Active')===x?'on':''}" data-a="tabf" data-id="${x}">${x}</button>`).join('')}</div>
 <div class="grid anim">${list.map(siteCard).join('')||`<div class="empty">${isAdmin()?'No projects yet. Tap New project to add the first one.':'No projects are assigned to you yet. Ask an admin to add you to a project.'}</div>`}</div>`};

V.project=pid=>{const s=site(pid);if(!s)return`<div class="empty">Project not found or not assigned to you.</div>`;const c=S.cache[pid];
 if(!c){loadSite(pid).then(()=>{if(route().id===pid)render()}).catch(e=>toast(e.message));return`<div class="row"><a class="ib" href="#home">${I('back')}</a><h1>${esc(s.name)}</h1></div><div class="empty">Loading…</div>`}
 const tab=S.tab['p'+pid]||'Sites',tasks=c.tasks,cost=sum(tasks,t=>t.cost);const fl=(c.locs.some(l=>l.id===S.tab['fl'+pid])||S.tab['fl'+pid]==='none')?S.tab['fl'+pid]:'';
 const mineOnly=!isAdmin()&&S.tab.mine;const fe=isAdmin()?S.tab.fe||'':'',fm=isAdmin()?S.tab.fm||'':'';
 const shown=tasks.filter(t=>(!fl||(fl==='none'?!t.location_id:t.location_id===fl))&&(!mineOnly||t.created_by===S.uid)&&(!fe||t.created_by===fe)&&(!fm||String(t.work_date).slice(0,7)===fm));
 const months=[...new Set(tasks.map(t=>String(t.work_date).slice(0,7)))].sort().reverse(),people=[...new Set(tasks.map(t=>t.created_by))];
 const isNew=t=>Date.now()-new Date(t.created_at).getTime()<864e5;
 let body='';
 if(tab==='Site tasks')body=`<label class="fl"><span>Site</span><select class="in" data-a3="fl" data-id="${pid}"><option value="">All sites</option>${c.locs.map(l=>`<option value="${l.id}" ${fl===l.id?'selected':''}>${esc(l.name)}</option>`).join('')}${tasks.some(t=>!t.location_id)?`<option value="none" ${fl==='none'?'selected':''}>No site given</option>`:''}</select></label>${!isAdmin()?`<div class="tabs"><button class="${!S.tab.mine?'on':''}" data-a="mine" data-id="">All tasks</button><button class="${S.tab.mine?'on':''}" data-a="mine" data-id="1">Only mine</button></div>`:''}
  ${fl&&!(isAdmin()&&tasks.length)?`<div class="tiny">Showing ${shown.length} of ${tasks.length} tasks · ${rs(sum(shown,t=>t.cost))}</div>`:''}${isAdmin()&&tasks.length?`<div class="g2"><label class="fl"><span>Engineer</span><select class="in" data-a2="fe"><option value="">Everyone</option>${people.map(id=>`<option value="${id}" ${fe===id?'selected':''}>${esc(U(id).n)}</option>`).join('')}</select></label><label class="fl"><span>Month</span><select class="in" data-a2="fm"><option value="">All months</option>${months.map(m=>`<option value="${m}" ${fm===m?'selected':''}>${new Date(m+'-01').toLocaleDateString('en-GB',{month:'long',year:'numeric'})}</option>`).join('')}</select></label></div>${fe||fm||fl?`<div class="tiny">Showing ${shown.length} of ${tasks.length} tasks · ${rs(sum(shown,t=>t.cost))}</div>`:''}`:''}
  <div class="list anim">${shown.map(t=>`<button class="li" data-a="task" data-id="${t.id}"><div class="ic sd">${I('road')}</div><div class="t">${LN(pid,t.location_id)?`<span class="site">${esc(LN(pid,t.location_id))}</span>`:''}<b>${isNew(t)?'<span class="pill ok" style="margin-right:6px">New</span>':''}${t.status==='In progress'?'<span class="pill ip" style="margin-right:6px">In progress</span>':''}${esc(t.title)}${t.qty?` · ${num(t.qty)} ${esc(t.unit)}`:''}</b><span>${fd(t.work_date)}${t.from_point||t.to_point?` · ${esc(t.from_point)}${t.to_point?' to '+esc(t.to_point):''}`:''} · ${esc(who(t))}</span><span>${t.mats.length} material${t.mats.length===1?'':'s'}${t.photos.length?` · ${t.photos.length} photo${t.photos.length===1?'':'s'}`:''}</span></div><div class="r"><b>${rs(t.cost)}</b></div></button>`).join('')||'<div class="empty">No site tasks yet. Tap Add site task to log the first piece of work.</div>'}</div>`;
 if(tab==='Sites'){const by={};tasks.forEach(t=>{const b=by[t.location_id||'none']||(by[t.location_id||'none']={n:0,cost:0,last:'',ppl:new Set()});b.n++;b.cost+=t.cost;if(t.work_date>b.last)b.last=t.work_date;b.ppl.add(who(t))});
  const row=(id,name,b)=>`<button class="li" data-a="loc" data-id="${id}"><div class="ic">${I('pin')}</div><div class="t"><b>${esc(name)}</b>${stageChips(tasks.filter(t=>(t.location_id||'none')===id))}<span>${b?`${b.n} site task${b.n===1?'':'s'} · last work ${fd(b.last)}`:'No work logged yet'}</span>${b?`<span>${esc([...b.ppl].join(', '))}</span>`:''}${b&&cost?`<div class="bar"><i style="width:${Math.max(2,b.cost/cost*100)}%"></i></div>`:''}</div><div class="r"><b>${rs(b?b.cost:0)}</b>${b&&cost?`<span class="tiny">${Math.round(b.cost/cost*100)}%</span>`:''}</div></button>`;
  body=`<div class="row"><p class="tiny" style="margin:0;flex:1">Each site in this project with its own work and cost. Tap a site to open it.</p><button class="btn sm" data-a="locNew" data-id="${pid}">${I('plus')} Add site</button></div>
  <div class="list anim">${c.locs.map(l=>row(l.id,l.name,by[l.id])).join('')}${by.none?row('none','No site given',by.none):''}${!c.locs.length&&!by.none?'<div class="empty">No sites yet. Tap Add site, or add one while logging a site task.</div>':''}</div>`}
 if(tab==='Materials'){const agg=Object.values(knownMats(pid)).sort((a,b)=>b.amount-a.amount);const sr=stockRows(pid);
  const stockHtml=`<div class="card"><div class="row" style="margin-bottom:6px"><div style="flex:1"><b>Steel and stock</b><div class="tiny">Received minus used in site tasks</div></div><button class="btn sm" data-a="stockNew" data-id="${pid}">${I('plus')} Record delivery</button></div>
   ${sr.length?`<div class="list">${sr.map(r=>{const left=r.rec-r.used;return`<button class="li" data-a="stock" data-id="${esc(key(r.name))}"><div class="ic sd">${I('box')}</div><div class="t"><b>${esc(r.name)}</b><span>Received ${d2(r.rec)} · used ${d2(r.used)} ${esc(r.unit)}</span>${r.rec?`<div class="bar"><i style="width:${Math.min(100,Math.max(2,r.used/r.rec*100))}%"></i></div>`:''}</div><div class="r"><b style="${left<0?'color:var(--bad)':''}">${d2(left)} ${esc(r.unit)}</b><span class="tiny">left</span></div></button>`}).join('')}</div>`:'<p class="tiny" style="margin:0">No steel recorded yet. Tap Record delivery when steel arrives at the site.</p>'}</div>`;
  body=stockHtml+(agg.length?`<p class="tiny" style="margin:0">Every material used on this project, added up across all site tasks. Tap one to see each entry.</p><div class="list anim">${agg.map(m=>`<button class="li" data-a="mat" data-id="${esc(key(m.name))}"><div class="ic">${I('box')}</div><div class="t"><b>${esc(m.name)}</b><span>${Object.entries(m.units).map(([u,q])=>num(q)+' '+esc(u)).join(' + ')}${Object.keys(m.units).length===1?` · avg ${rs(m.amount/(m.qty||1))} per ${esc(m.unit)}`:''}</span><div class="bar"><i style="width:${cost?Math.max(2,m.amount/cost*100):0}%"></i></div></div><div class="r"><b>${rs(m.amount)}</b><span class="tiny">${cost?Math.round(m.amount/cost*100):0}%</span></div></button>`).join('')}</div>`:'<div class="empty">Materials appear here as site tasks are added.</div>')}
 if(tab==='Team'){const eng=engineersOf(pid);const by={};tasks.forEach(t=>{const b=by[t.created_by]||(by[t.created_by]={n:0,cost:0});b.n++;b.cost+=t.cost});
  body=`<div class="list anim">${eng.map(u=>`<div class="li" style="cursor:default"><div class="av">${esc(ini(u.n))}</div><div class="t"><b>${esc(u.n)}</b><span>${esc(u.ph)} · ${(by[u.id]||{}).n||0} tasks</span></div><div class="r"><b>${rs((by[u.id]||{}).cost)}</b></div></div>`).join('')||'<div class="empty">No site engineer on this project yet.</div>'}</div>
  ${Object.keys(by).filter(id=>!eng.some(u=>u.id===id)).map(id=>`<div class="tiny">${esc(U(id).n)}: ${by[id].n} tasks · ${rs(by[id].cost)}</div>`).join('')}
  <button class="btn" data-a="assign" data-id="${pid}">${I('team')} Choose engineers for this project</button>`}
 return`<div class="row"><a class="ib" href="#home" aria-label="Back">${I('back')}</a><div style="flex:1"><div class="tiny">${esc(s.kind)}${s.location?' · '+esc(s.location):''}</div><h1>${esc(s.name)}</h1></div>${isAdmin()?`<button class="ib" data-a="siteEdit" data-id="${pid}" aria-label="Edit project">${I('edit')}</button>`:''}</div>
 <div class="g2">${stat(mineOnly?'My cost':'Total cost',rs(mineOnly?sum(shown,t=>t.cost):cost),1)}${stat('Site tasks',shown.length)}</div>
 ${isAdmin()?`<div class="row wrap"><button class="btn sm" data-a="report" data-id="${pid}">${I('print')} Report PDF</button><button class="btn sm" data-a="csv" data-id="${pid}">${I('doc')} Excel (CSV)</button></div>`:''}
 <div class="tabs">${(isAdmin()?['Sites','Site tasks','Materials','Team']:['Sites','Site tasks','Materials']).map(x=>`<button class="${tab===x?'on':''}" data-a="ptab" data-id="${x}">${x}</button>`).join('')}</div>${body}
 ${s.status==='Active'||isAdmin()?`<button class="fab" data-a="taskNew" data-id="${pid}">${I('plus')} Add site task</button>`:''}`};

V.team=()=>{if(!isAdmin())return V.home();const g=r=>S.users.filter(u=>u.role===r);
 const row=u=>`<button class="li" data-a="user" data-id="${u.id}"><div class="av" style="${u.role==='Admin'?'':'background:var(--sand)'}">${esc(ini(u.n))}</div><div class="t"><b>${esc(u.n)}${u.id===S.uid?' (you)':''}</b><span>${esc(u.ph)}${u.role==='Site Engineer'?' · '+(u.pr.map(p=>(site(p)||{}).name).filter(Boolean).join(', ')||'no project'):''}</span></div>${u.sup?'<span class="pill ok">Main admin</span>':''}${u.active?'':'<span class="pill">Off</span>'}</button>`;
 return`<div class="row"><h1 style="flex:1">Team</h1><button class="btn pri" data-a="userNew">${I('plus')} Add person</button></div>
 <h3>Admins</h3><div class="list">${g('Admin').map(row).join('')}</div>
 <h3>Site engineers</h3><div class="list">${g('Site Engineer').map(row).join('')||'<div class="empty">No site engineers yet.</div>'}</div>`};

/* reports: every site task, filtered by project, site, person and dates; one PDF for the lot */
const dIso=x=>{const d=new Date(x);d.setMinutes(d.getMinutes()-d.getTimezoneOffset());return d.toISOString().slice(0,10)};
const RANGES=[['today','Today'],['yesterday','Yesterday'],['week','Last 7 days'],['month','This month'],['lastmonth','Last month'],['all','All']];
function rangeOf(k){const n=new Date(),day=864e5;if(k==='today')return[T,T];if(k==='yesterday'){const y=dIso(n-day);return[y,y]}if(k==='week')return[dIso(n-6*day),T];
 if(k==='month')return[T.slice(0,8)+'01',T];if(k==='lastmonth'){const a=new Date(n.getFullYear(),n.getMonth()-1,1),b=new Date(n.getFullYear(),n.getMonth(),0);return[dIso(a),dIso(b)]}return['','']}
function repTasks(){const f=S.rf;return S.sites.filter(s=>!f.pid||s.id===f.pid).flatMap(s=>(S.cache[s.id]?S.cache[s.id].tasks:[]))
 .filter(t=>(!f.loc||t.location_id===f.loc)&&(!f.who||t.created_by===f.who)&&(!f.from||t.work_date>=f.from)&&(!f.to||t.work_date<=f.to)&&(!f.st||t.status===f.st))
 .sort((a,b)=>(b.work_date+b.created_at).localeCompare(a.work_date+a.created_at))}
V.reports=()=>{if(!S.rf){const [a,b]=rangeOf('month');S.rf={pid:'',loc:'',who:'',st:'',from:a,to:b,rk:'month',photos:true}}const f=S.rf;
 const miss=S.sites.filter(s=>!S.cache[s.id]);if(miss.length){if(!S.repLoad){S.repLoad=1;Promise.all(miss.map(s=>loadSite(s.id))).then(()=>{S.repLoad=0;if(route().v==='reports')render()},e=>{S.repLoad=0;toast(e.message)})}
  return`<h1>Reports</h1><div class="empty">Loading site tasks…</div>`}
 const locs=f.pid&&S.cache[f.pid]?S.cache[f.pid].locs:[];const list=repTasks();const days={};list.forEach(t=>(days[t.work_date]=days[t.work_date]||[]).push(t));
 const people=S.users.filter(u=>S.sites.some(s=>S.cache[s.id]&&S.cache[s.id].tasks.some(t=>t.created_by===u.id)));
 return`<h1>Reports</h1><p class="tiny" style="margin-top:-6px">Every site task, ready as PDF. Pick the dates and download one PDF for all of them, or tap one site task for its own PDF.</p>
 <div class="card form">
  <div class="chips">${RANGES.map(([k,l])=>`<button type="button" class="chip ${f.rk===k?'on':''}" data-a="rRange" data-id="${k}">${l}</button>`).join('')}</div>
  <div class="g2"><label class="fl"><span>From</span><input class="in" type="date" data-rf="from" value="${f.from}"></label><label class="fl"><span>To</span><input class="in" type="date" data-rf="to" value="${f.to}"></label></div>
  <label class="fl"><span>Project</span><select class="in" data-rf="pid"><option value="">All projects</option>${S.sites.map(s=>`<option value="${s.id}" ${f.pid===s.id?'selected':''}>${esc(s.name)}</option>`).join('')}</select></label>
  ${f.pid?`<label class="fl"><span>Site</span><select class="in" data-rf="loc"><option value="">All sites</option>${locs.map(l=>`<option value="${l.id}" ${f.loc===l.id?'selected':''}>${esc(l.name)}</option>`).join('')}</select></label>`:''}
  <div class="g2">${isAdmin()?`<label class="fl"><span>Person</span><select class="in" data-rf="who"><option value="">Everyone</option>${people.map(u=>`<option value="${u.id}" ${f.who===u.id?'selected':''}>${esc(u.n)}</option>`).join('')}</select></label>`:''}<label class="fl"><span>Status</span><select class="in" data-rf="st"><option value="">Any</option>${['In progress','Completed'].map(x=>`<option ${f.st===x?'selected':''}>${x}</option>`).join('')}</select></label></div>
  <label class="tick"><input type="checkbox" data-rf="photos" ${f.photos?'checked':''}> Include photos in the PDF</label>
 </div>
 <div class="g2">${stat('Site tasks',list.length)}${stat('Total cost',rs(sum(list,t=>t.cost)),1)}</div>
 <button class="btn pri big" data-a="rPdf" ${list.length?'':'disabled'}>${I('pdf')} Download PDF of ${list.length} site task${list.length===1?'':'s'}</button>
 ${list.length?Object.keys(days).map(d=>`<div class="dayh"><b>${fd(d)}</b><span>${days[d].length} · ${rs(sum(days[d],t=>t.cost))}</span></div><div class="list">${days[d].map(t=>`<button class="li" data-a="taskPdf" data-p="${t.site_id}" data-id="${t.id}"><div class="ic sd">${I('pdf')}</div><div class="t">${LN(t.site_id,t.location_id)?`<span class="site">${esc(LN(t.site_id,t.location_id))}</span>`:''}<b>${t.status==='In progress'?'<span class="pill ip" style="margin-right:6px">In progress</span>':''}${esc(t.title)}</b><span>${f.pid?'':esc(site(t.site_id).name)+' · '}${esc(who(t))}${t.qty?' · '+num(t.qty)+' '+esc(t.unit):''}</span></div><div class="r"><b>${rs(t.cost)}</b><span class="tiny">PDF</span></div></button>`).join('')}</div>`).join(''):'<div class="empty">No site tasks for these dates. Try another range.</div>'}`};
A.rRange=d=>{const [a,b]=rangeOf(d.id);Object.assign(S.rf,{from:a,to:b,rk:d.id});render()};
A.rPdf=()=>{const f=S.rf,list=repTasks();if(!list.length)return;const p=f.pid?site(f.pid):null,ln=f.pid&&f.loc?LN(f.pid,f.loc):'';
 const when=f.from&&f.to?(f.from===f.to?pdfD(f.from):pdfD(f.from)+' to '+pdfD(f.to)):f.from?'From '+pdfD(f.from):f.to?'Up to '+pdfD(f.to):'All dates';
 makePdf({kind:'Site report',title:(p?p.name:'All projects')+(ln?' - '+ln:''),lines:[when,[f.who?'By '+U(f.who).n:'',f.st?f.st+' only':''].filter(Boolean).join('   |   ')].filter(Boolean),tasks:list.slice().reverse(),photos:f.photos},
  `Site report - ${p?p.name:'All projects'}${ln?' - '+ln:''} - ${f.from&&f.to?(f.from===f.to?f.from:f.from+' to '+f.to):'all dates'}`)};
document.addEventListener('change',e=>{const k=e.target.dataset&&e.target.dataset.rf;if(!k||!S.rf)return;S.rf[k]=e.target.type==='checkbox'?e.target.checked:e.target.value;if(k==='pid')S.rf.loc='';if(k==='from'||k==='to')S.rf.rk='';render()});
V.account=()=>`<h1>My account</h1><div class="card row"><div class="av">${esc(ini(me().n))}</div><div><b>${esc(me().n)}</b><div class="tiny">${isSuper()?'Main admin':esc(me().role)} · ${esc(me().ph)}</div></div></div>
 <form class="card form" id="pwf"><b>Change password</b>${inp('pw','New password','','password','minlength="6" autocomplete="new-password"')}<button class="btn" type="submit">Save password</button></form>
 ${isAdmin()?`<div class="card form"><b>Recovery code</b><p class="tiny" style="margin:0">Lets you reset your own password from the sign-in page if you forget it. Making a new code cancels the old one.</p><button class="btn" data-a="newCode">Make a recovery code</button></div>`:''}
 <div class="card form"><button class="btn" data-a="theme">${I('moon')} Light / dark mode</button><button class="btn bad" data-a="logout">${I('out')} Sign out</button></div>`;

/* ---------- actions ---------- */

A.close=close;A.go=d=>{close();location.hash=d.id};
A.tabf=d=>{S.tab.f=d.id;render()};A.ptab=d=>{S.tab['p'+route().id]=d.id;render()};A.mine=d=>{S.tab.mine=!!d.id;render()};
A.theme=()=>{const r=document.documentElement,n=r.dataset.theme==='dark'?'light':'dark';r.dataset.theme=n;try{localStorage.setItem('bs-theme',n)}catch(e){}themeIcon()};
const themeIcon=()=>{const u=$('#thb use');if(u)u.setAttribute('href',document.documentElement.dataset.theme==='dark'?'#i-sun':'#i-moon')};
A.logout=async()=>{try{await SB.auth.signOut()}catch(e){}location.hash='';location.reload()};
A.newCode=()=>admin({action:'set_recovery'}).then(r=>{S.noCode=false;render();showCode(r.recovery)}).catch(e=>toast(e.message));
const showCode=c=>sheet('Your recovery code',`<p>Write this down and keep it away from your phone. It is shown only once.</p><div class="card" style="font-size:24px;font-weight:800;letter-spacing:.08em;text-align:center">${esc(c)}</div><p class="tiny">Forgot your password? Sign-in page → Forgot password → your mobile number, this code and a new password.</p>`,'I have saved it',()=>{});

/* projects */
const siteForm=s=>`${inp('name','Project name',s.name||'','text','required autocomplete="off"')}${sel('kind','Type of work',KINDS,s.kind||'Land development')}${inp('location','Location',s.location||'','text','autocomplete="off"')}${s.id?sel('status','Status',['Active','On hold','Completed'],s.status):''}<label class="fl"><span>Notes (optional)</span><textarea class="in" name="notes">${esc(s.notes||'')}</textarea></label>
 <div><div class="lab">Site engineers on this project</div>${S.users.filter(u=>u.role==='Site Engineer'&&u.active).map(u=>`<label class="row" style="font-size:15px;padding:4px 0"><input type="checkbox" name="e_${u.id}" ${s.id&&u.pr.includes(s.id)?'checked':''} style="width:22px;height:22px;accent-color:var(--brick)"> ${esc(u.n)}</label>`).join('')||'<span class="tiny">No site engineers yet. Add them in Team.</span>'}</div>`;
async function setEngineers(pid,f){for(const u of S.users.filter(x=>x.role==='Site Engineer')){const want=!!f['e_'+u.id],has=u.pr.includes(pid);if(want===has)continue;const pr=want?[...u.pr,pid]:u.pr.filter(x=>x!==pid);ok(await SB.from('bsb_users').update({projects:pr}).eq('id',u.id));u.pr=pr}}
A.siteNew=()=>sheet('New project',siteForm({}),'Create project',async f=>{if(!f.name.trim()){toast('Enter the project name');return false}
 const r=ok(await SB.from('bsb_sites').insert({name:f.name.trim(),kind:f.kind,location:f.location,notes:f.notes}).select().single());await setEngineers(r.id,f);await loadBase();toast('Project created');location.hash='p-'+r.id});
A.siteEdit=d=>{const s=site(d.id);sheet('Edit project',siteForm(s),'Save',async f=>{if(!f.name.trim())return false;ok(await SB.from('bsb_sites').update({name:f.name.trim(),kind:f.kind,location:f.location,notes:f.notes,status:f.status}).eq('id',s.id));await setEngineers(s.id,f);await loadBase();render();toast('Saved')},
 `<button type="button" class="btn bad big" data-a="siteDel" data-id="${s.id}">${I('trash')} Delete</button>`)};
A.siteDel=async d=>{const t=S.totals[d.id]||{};if(t.tasks){toast('This project has site tasks. Set its status to Completed instead.');return}ok(await SB.from('bsb_sites').delete().eq('id',d.id));close();await loadBase();location.hash='home';toast('Project deleted')};
A.assign=d=>{const s=site(d.id);sheet('Engineers on '+s.name,`<div>${S.users.filter(u=>u.role==='Site Engineer'&&u.active).map(u=>`<label class="row" style="font-size:15px;padding:6px 0"><input type="checkbox" name="e_${u.id}" ${u.pr.includes(s.id)?'checked':''} style="width:22px;height:22px;accent-color:var(--brick)"> ${esc(u.n)}</label>`).join('')||'<span class="tiny">No site engineers yet. Add them in Team.</span>'}</div>`,'Save',async f=>{await setEngineers(s.id,f);render();toast('Saved')})};

/* site task form: work done, materials with suggestions, optional photos */
const DK=pid=>'bsb3-draft:'+S.uid+':'+pid;
function matRow(m,opts){return`<div class="mcard"><div class="mhead"><span class="mnum">Material </span><button type="button" class="ib del" data-a="delMat" aria-label="Remove this material">${I('trash')}</button></div>
 ${pick('','Material',opts||MATS,m.name||'','data-k="name"','Add new material')}<div class="hint" data-hint></div>
 <div class="q"><label class="fl"><span>Quantity</span><input class="in" data-k="qty" inputmode="decimal" value="${esc(m.qty??'')}"></label>${pick('','Unit',UNITS,m.unit||'','data-k="unit"')}<label class="fl"><span>Unit price (Rs)</span><input class="in" data-k="rate" inputmode="decimal" value="${esc(m.rate??'')}"></label></div><button type="button" class="ftb" data-a="ftc">${I('calc')} Calculate in feet</button>
 <div class="mamt" data-amt></div></div>`}
A.taskNew=d=>taskForm(d.id,null);
const stepHead=(n,t,s)=>`<div class="stp"><span class="sn">${n}</span><div><b>${t}</b><span>${s}</span></div></div>`;
function taskForm(pid,t){const s=site(pid),c=S.cache[pid],locs=c.locs;const known=knownMats(pid);
 const mopts=[...Object.values(known).filter(k=>!MATS.some(o=>key(o.v)===key(k.name))).map(k=>({v:k.name,s:k.unit,g:'Used on this project',u:k.unit})),...MATS];let dr=null;if(!t){try{dr=JSON.parse(localStorage.getItem(DK(pid))||'null')}catch(e){}}
 const src=t||dr||{};const mats=(t?t.mats:src.mats)||[{}];const photos=(t?t.photos.map(p=>p.path):src.photos)||[];
 sheet((t?'Edit site task':'New site task'),`<div class="tiny" style="margin-top:-6px">${esc(s.name)}${dr?' · <span style="color:var(--ok);font-weight:600">your unsent draft is back</span>':''}</div>
 <section class="blk b1">${stepHead(1,'Where and what work?','Pick from the list or type your own')}
  ${pick('loc','Site',locs.map(l=>({v:l.name,s:(c.tasks.filter(x=>x.location_id===l.id).length||'No')+' site tasks'})),src.loc||LN(pid,src.location_id)||(S.tab['fl'+pid]&&LN(pid,S.tab['fl'+pid]))||'','required','Add new site')}
  ${pick('title','Work done',WORKS,src.title||'','required','Use')}
  <div class="q2"><label class="fl"><span>Work done (in feet)</span><input class="in" name="qty" inputmode="decimal" value="${esc(src.qty??'')}"></label>${pick('unit','Unit',UNITS,src.unit||(t?'':'rft'))}</div><div class="tiny" style="margin-top:-6px">Optional. How much of this work was finished. Materials go in step 2.</div><button type="button" class="ftb" data-a="ftc">${I('calc')} Calculate in feet</button>
  <div class="fl"><span>Status of this work</span><div class="seg" role="radiogroup">${['In progress','Completed'].map(x=>`<label class="${x==='In progress'?'ip':'ok'}"><input type="radio" name="status" value="${x}" ${(src.status||'Completed')===x?'checked':''}><span>${x==='In progress'?'⏳ In progress':'✓ Completed'}</span></label>`).join('')}</div></div>
  <div class="g2">${inp('from_point','From (chainage / point)',src.from_point||'','text','autocomplete="off"')}${inp('to_point','To',src.to_point||'','text','autocomplete="off"')}</div>
  <details ${(src.notes||(src.work_date&&src.work_date!==T))?'open':''}><summary>Date and notes</summary><div class="form" style="margin-top:10px">${inp('work_date','Date',src.work_date||T,'date')}<label class="fl"><span>Notes</span><textarea class="in" name="notes">${esc(src.notes||'')}</textarea></label></div></details>
 </section>
 <section class="blk b2">${stepHead(2,'Which materials did you use?','Search the list or type a new one. Add as many as you need.')}
  <div id="mats">${mats.map(m=>matRow(m,mopts)).join('')}</div>
  <button type="button" class="btn addm" data-a="addMat">${I('plus')} Add another material</button>
 </section>
 <section class="blk b3">${stepHead(3,'Photos (optional)','Receipt or site progress. You can skip this.')}
  <div class="ph" id="phs"></div><div class="row wrap"><label class="btn">${I('camera')} Take photo<input type="file" accept="image/*" capture="environment" hidden id="pin"></label><label class="btn">${I('photo')} From gallery<input type="file" accept="image/*" multiple hidden id="pin2"></label><span class="tiny" id="pup"></span></div>
 </section>
 <div class="total"><span>Total cost of this work</span><span id="ttot">Rs 0</span></div>
 `,t?'Save changes':'Submit',async f=>{
  const rows=readMats();if(!(f.loc||'').trim()){toast('Step 1: pick the site');$('#sf [name=loc]').focus();return false}if(!f.title.trim()){toast('Step 1: pick or type the work done');$('#sf [name=title]').focus();return false}
  if(rows.some(r=>r.name&&!(r.qty>0))){toast('Step 2: enter how much of each material');return false}
  const good=rows.filter(r=>r.name);
  const ln=f.loc.trim().replace(/\s+/g,' ');let loc=locs.find(l=>key(l.name)===key(ln));
  if(!loc){loc=ok(await SB.from('bsb_locations').insert({project_id:pid,name:ln}).select().single());locs.push(loc)}
  const task={location_id:loc.id,site_id:pid,title:f.title.trim(),qty:String(f.qty).trim()===''?null:nv(f.qty),unit:(f.unit||'').trim(),from_point:(f.from_point||'').trim(),to_point:(f.to_point||'').trim(),work_date:f.work_date||T,notes:(f.notes||'').trim(),status:f.status==='In progress'?'In progress':'Completed'};
  let id=t&&t.id;
  if(t)ok(await SB.from('bsb_site_tasks').update(task).eq('id',id));
  else id=ok(await SB.from('bsb_site_tasks').insert(task).select('id').single()).id;
  try{
   if(good.length)ok(await SB.from('bsb_task_materials').insert(good.map(r=>({task_id:id,site_id:pid,name:r.name,qty:r.qty,unit:r.unit,rate:r.rate}))));
   if(t&&t.mats.length)ok(await SB.from('bsb_task_materials').delete().in('id',t.mats.map(m=>m.id)));
   const had=t?t.photos.map(p=>p.path):[];const add=photos.filter(p=>!had.includes(p)),rm=had.filter(p=>!photos.includes(p));
   if(add.length)ok(await SB.from('bsb_task_photos').insert(add.map(path=>({task_id:id,site_id:pid,path}))));
   if(rm.length){ok(await SB.from('bsb_task_photos').delete().eq('task_id',id).in('path',rm));SB.storage.from('bsb-files').remove(rm)}
  }catch(e){if(!t)await SB.from('bsb_site_tasks').delete().eq('id',id);throw e}
  if(!t)try{localStorage.removeItem(DK(pid))}catch(e){}
  await Promise.all([loadSite(pid),loadBase()]);render();toast(t?'Site task updated':'Saved · '+rs(sum(good,r=>r.qty*r.rate)));
  if(!t)setTimeout(()=>sheet('Site task saved',`<div class="card row"><div class="ic sd" style="background:var(--green2);color:var(--green)">${I('pdf')}</div><div><b>${esc(task.title)}</b><div class="tiny">${esc(ln)} · ${fd(task.work_date)} · ${rs(sum(good,r=>r.qty*r.rate))}</div></div></div><button type="button" class="btn pri big" data-a="taskPdf" data-p="${pid}" data-id="${id}">${I('pdf')} Save as PDF</button><button type="button" class="btn big" data-a="close">Not now</button><p class="tiny" style="text-align:center">You can get this PDF any time from Reports.</p>`),350)});
 const readMats=()=>$$('#mats .mcard').map(r=>{const g=k=>r.querySelector(`[data-k=${k}]`).value.trim();return{name:canon(g('name')),qty:nv(g('qty')),unit:g('unit'),rate:nv(g('rate'))}});
 const canon=n=>{const k=known[key(n)]||mopts.find(o=>key(o.v)===key(n));return k?(k.name||k.v):n.replace(/\s+/g,' ')};
 const calc=()=>{let tot=0;$$('#mats .mcard').forEach(r=>{const q=nv(r.querySelector('[data-k=qty]').value),rt=nv(r.querySelector('[data-k=rate]').value);tot+=q*rt;const a=r.querySelector('[data-amt]');const un=r.querySelector('[data-k=unit]').value.trim();a.textContent=q&&rt?`${num(q)}${un?' '+un:''} × ${rs(rt)} = ${rs(q*rt)}`:'';a.hidden=!(q&&rt);
   const nm=r.querySelector('[data-k=name]').value,k=known[key(nm)],h=r.querySelector('[data-hint]');
   h.textContent=k?`✓ Used before here: ${Object.entries(k.units).map(([u,x])=>num(x)+' '+u).join(' + ')} so far · last price ${rs(k.rate)} per ${k.unit}`:'';h.hidden=!k});
  $('#ttot').textContent=rs(tot)};
 const showPh=()=>{$('#phs').innerHTML=photos.map(p=>pic(p,'Photo',1)).join('');hydrate($('#phs'))};
 const keep=()=>{if(t)return;try{const f=Object.fromEntries(new FormData($('#sf')));localStorage.setItem(DK(pid),JSON.stringify(Object.assign({},f,{mats:readMats(),photos})))}catch(e){}};
 $('#sf').addEventListener('input',e=>{const el=e.target;if(el.dataset.c){ftCalc(el.closest('.ftp'));return}if(el.dataset.k==='name'){const r=el.closest('.mcard'),u=r.querySelector('[data-k=unit]'),rt=r.querySelector('[data-k=rate]'),k=known[key(el.value)],o=mopts.find(x=>key(x.v)===key(el.value));if(k){if(!u.value)u.value=k.unit;if(!rt.value)rt.value=k.rate}else if(o&&o.u&&!u.value)u.value=o.u}calc();keep()});
 const addPh=async e=>{for(const fl of [...e.target.files]){SHEET.busy++;$('#pup').textContent='Uploading…';try{photos.push(await upload(fl,'site/'+pid));showPh();keep()}catch(err){toast('Photo upload failed: '+err.message)}SHEET.busy--}$('#pup').textContent=SHEET&&SHEET.busy?'Uploading…':'';e.target.value=''};
 $('#pin').onchange=addPh;$('#pin2').onchange=addPh;
 A.ftc=(d,el)=>{const nx=el.nextElementSibling;if(nx&&nx.classList.contains('ftp')){nx.remove();return}
  el.insertAdjacentHTML('afterend',`<div class="ftp"><div class="g4"><label class="fl"><span>Length ft</span><input class="in" data-c="l" inputmode="decimal"></label><label class="fl"><span>Width ft</span><input class="in" data-c="w" inputmode="decimal"></label><label class="fl"><span>Depth ft</span><input class="in" data-c="h" inputmode="decimal"></label><label class="fl"><span>How many</span><input class="in" data-c="n" inputmode="decimal" value="1"></label></div><div class="fto" data-out><span class="tiny">Enter the size in feet. Leave depth empty for an area.</span></div></div>`);el.nextElementSibling.querySelector('[data-c=l]').focus()};
 const ftCalc=p=>{const g=k=>nv(p.querySelector(`[data-c=${k}]`).value),l=g('l'),w=g('w'),h=g('h'),n=g('n')||1,o=p.querySelector('[data-out]');const use=[];
  if(l&&w&&h){const cft=l*w*h*n;use.push([cft/CFT,'cum'],[cft,'cft'])}else if(l&&w){use.push([l*w*n,'sft'],[l*w*n/10.7639,'sq m'])}else if(l){use.push([l*n,'rft'],[l*n*0.3048,'m'])}
  o.innerHTML=use.length?use.map(([q,u])=>`<button type="button" class="btn sm" data-a="ftUse" data-q="${+q.toFixed(u==='cft'||u==='sft'||u==='rft'?1:2)}" data-u="${u}">Use ${d2(+q.toFixed(2))} ${u}</button>`).join(''):'<span class="tiny">Enter the size in feet. Leave depth empty for an area.</span>'};
 A.ftUse=(d,el)=>{const card=el.closest('.mcard'),sec=el.closest('section');const q=card?card.querySelector('[data-k=qty]'):sec.querySelector('[name=qty]'),u=card?card.querySelector('[data-k=unit]'):sec.querySelector('[name=unit]');
  q.value=d.q;u.value=d.u;el.closest('.ftp').remove();q.dispatchEvent(new Event('input',{bubbles:true}));toast('Filled in '+d2(d.q)+' '+d.u)};
 A.addMat=()=>{$('#mats').insertAdjacentHTML('beforeend',matRow({},mopts));$$('#mats [data-k=name]').pop().focus()};
 A.delMat=(d,el)=>{if($$('#mats .mcard').length>1)el.closest('.mcard').remove();else el.closest('.mcard').querySelectorAll('input').forEach(i=>i.value='');calc();keep()};
 A.rmPhoto=d=>{const i=photos.indexOf(d.id);if(i>-1)photos.splice(i,1);showPh();keep()};
 calc();showPh();
}
A.task=d=>{const pid=route().id,c=S.cache[pid],t=c&&c.tasks.find(x=>x.id===d.id);if(!t)return;const mine=t.created_by===S.uid,can=isAdmin()||mine;
 sheet(t.title,`<div class="row" style="gap:8px;margin-top:-4px"><span class="pill ${t.status==='In progress'?'ip':'ok'}">${t.status==='In progress'?'In progress':'Completed'}</span>${can&&t.status==='In progress'?`<button type="button" class="btn sm" data-a="taskDone" data-id="${t.id}">✓ Mark completed</button>`:''}</div><div class="tiny" style="margin-top:-6px">${LN(pid,t.location_id)?`<b>${esc(LN(pid,t.location_id))}</b> · `:''}${fd(t.work_date)} · by ${esc(who(t))}${t.updated_at&&t.updated_at.slice(0,16)!==t.created_at.slice(0,16)?' · edited':''}</div>
 <section class="blk b1">${stepHead(1,'Work done',esc(t.title))}${t.qty||t.from_point||t.to_point?`<div class="g2">${t.qty?`<div class="kv"><small>Work done</small><b>${num(t.qty)} ${esc(t.unit)}</b></div>`:''}${t.from_point||t.to_point?`<div class="kv"><small>Stretch</small><b>${esc(t.from_point||'?')} → ${esc(t.to_point||'?')}</b></div>`:''}</div>`:''}${t.notes?`<p style="margin:0">${esc(t.notes)}</p>`:''}</section>
 <section class="blk b2">${stepHead(2,'Materials used',t.mats.length+' item'+(t.mats.length===1?'':'s'))}${t.mats.length?t.mats.map(m=>`<div class="mline"><div><b>${esc(m.name)}</b><span>${num(m.qty)} ${esc(m.unit)} × ${rs(m.rate)}</span></div><b>${rs(m.amount)}</b></div>`).join(''):'<p class="tiny" style="margin:0">No materials on this task.</p>'}</section>
 ${t.photos.length?`<section class="blk b3">${stepHead(3,'Photos',t.photos.length+' photo'+(t.photos.length===1?'':'s'))}<div class="ph">${t.photos.map(p=>pic(p.path)).join('')}</div></section>`:''}
 <div class="total"><span>Total cost of this work</span><span>${rs(t.cost)}</span></div>`,null,null,
 `<button type="button" class="btn big" data-a="taskPdf" data-p="${pid}" data-id="${t.id}">${I('pdf')} PDF</button>`+(can?`<button type="button" class="btn bad big" data-a="taskDel" data-id="${t.id}">${I('trash')} Delete</button><button type="button" class="btn pri big" data-a="taskEdit" data-id="${t.id}">${I('edit')} Edit</button>`:''))};
A.taskDone=async d=>{const pid=route().id;ok(await SB.from('bsb_site_tasks').update({status:'Completed'}).eq('id',d.id));close();await loadSite(pid);render();toast('Marked completed')};
A.taskEdit=d=>{const pid=route().id,t=S.cache[pid].tasks.find(x=>x.id===d.id);close();setTimeout(()=>taskForm(pid,t),60)};
A.taskDel=d=>{const pid=route().id,t=S.cache[pid].tasks.find(x=>x.id===d.id);
 sheet('Delete this site task?',`<p>“${esc(t.title)}” on ${fd(t.work_date)} with ${t.mats.length} materials (${rs(t.cost)}) will be removed for everyone. This cannot be undone.</p>`,'Delete',async()=>{const paths=t.photos.map(p=>p.path);ok(await SB.from('bsb_site_tasks').delete().eq('id',t.id));if(paths.length)SB.storage.from('bsb-files').remove(paths);await Promise.all([loadSite(pid),loadBase()]);render();toast('Deleted')})};
A.mat=d=>{const pid=route().id,c=S.cache[pid];const rows=[];c.tasks.forEach(t=>t.mats.forEach(m=>{if(key(m.name)===d.id)rows.push({t,m})}));const k=knownMats(pid)[d.id];
 sheet(k.name,`<div class="g2">${stat('Total cost',rs(k.amount),1)}${stat('Total quantity',Object.entries(k.units).map(([u,q])=>num(q)+' '+esc(u)).join(' + '))}</div><div class="card scroll" style="padding:6px 10px"><table><thead><tr><th>Date</th><th>Site task</th><th class="n">Qty</th><th class="n">Rate</th><th class="n">Amount</th></tr></thead><tbody>${rows.map(({t,m})=>`<tr><td>${fd(t.work_date)}</td><td>${esc(t.title)}<div class="tiny">${esc(who(t))}</div></td><td class="n">${num(m.qty)} ${esc(m.unit)}</td><td class="n">${num(m.rate)}</td><td class="n">${rs(m.amount)}</td></tr>`).join('')}</tbody></table></div>`)};

/* drain / culvert stages: which are logged on a group of site tasks */
function stageState(tk,x){const g=tk.filter(t=>key(t.title)===key(x));if(!g.length)return'';const last=g.slice().sort((a,b)=>(b.work_date+b.created_at).localeCompare(a.work_date+a.created_at))[0];return last.status==='In progress'?'ip':'on'}
function stageChips(tk){if(!tk.some(t=>isStage(t.title)))return'';
 return`<div class="stg">${STAGES.map(x=>{const st=stageState(tk,x);return`<i class="${st}" title="${st==='on'?'Completed':st==='ip'?'In progress':'Not started'}">${st==='ip'?'⏳ ':''}${esc(x)}</i>`}).join('')}</div>`}
function stageTable(tk){const rows=[];const used=new Set(tk.map(t=>key(t.title)));
 STAGES.concat([...new Set(tk.map(t=>t.title))].filter(x=>!isStage(x))).forEach(x=>{const g=tk.filter(t=>key(t.title)===key(x));if(!g.length&&!isStage(x))return;if(!g.length&&!tk.some(t=>isStage(t.title)))return;const m=mix(g);const wk={};g.forEach(t=>{if(!t.qty)return;const [q,u]=toFt(t.qty,t.unit);wk[u]=(wk[u]||0)+q});rows.push({x,n:g.length,...m,st:isStage(x),ss:stageState(tk,x),wk:Object.entries(wk).map(([u,q])=>d2(q)+' '+u).join(' + ')})});
 if(!rows.length)return'';
 return`<div class="card" style="padding:8px 12px"><div class="lab">By stage: concrete, steel and cost</div><table class="st"><thead><tr><th>Stage / work</th><th>Concrete m³</th><th>Steel ton</th><th>Cost</th></tr></thead><tbody>${rows.map(r=>`<tr class="${r.n?'':'no'}"><td>${r.ss==='ip'?'⏳ ':r.n?'✓ ':''}${esc(r.x)}${r.ss==='ip'?' <small class="ipt">in progress</small>':''}${r.wk?`<small class="wk">${esc(r.wk)}</small>`:''}</td><td>${r.cum?d2(r.cum):'–'}</td><td>${r.ton?d2(r.ton):'–'}</td><td>${r.n?rs(r.cost):'–'}</td></tr>`).join('')}</tbody><tfoot><tr><td>Total</td><td>${d2(sum(rows,r=>r.cum))}</td><td>${d2(sum(rows,r=>r.ton))}</td><td>${rs(sum(rows,r=>r.cost))}</td></tr></tfoot></table></div>`}
/* steel and stock: received minus used */
function stockRows(pid){const c=S.cache[pid];const by={};
 c.stock.forEach(k=>{const e=by[key(k.name)]||(by[key(k.name)]={name:k.name,unit:k.unit,rec:0,used:0,odd:0,n:0});const v=conv(k.qty,k.unit,e.unit);if(v==null)e.odd++;else e.rec+=v;e.n++});
 c.tasks.forEach(t=>t.mats.forEach(m=>{const kk=key(m.name);if(!by[kk]&&!isSteel(m.name))return;const e=by[kk]||(by[kk]={name:m.name,unit:conv(1,m.unit,'ton')!=null?'ton':m.unit,rec:0,used:0,odd:0,n:0});const v=conv(m.qty,m.unit,e.unit);if(v==null)e.odd++;else e.used+=v}));
 return Object.values(by).sort((a,b)=>(isSteel(b.name)-isSteel(a.name))||a.name.localeCompare(b.name,undefined,{numeric:true}))}
A.stockNew=d=>{const pid=d.id,c=S.cache[pid];const opts=[...MATS.filter(o=>isSteel(o.v)),...MATS.filter(o=>!isSteel(o.v))];
 sheet('Record delivery',`<p class="tiny" style="margin:0">Material that arrived for ${esc(site(pid).name)}. The app subtracts what site tasks use and shows what is left.</p>
  ${pick('name','Material',opts,d.n||'','required','Add new material')}<div class="q2">${inp('qty','Quantity received','','text','inputmode="decimal" required')}${pick('unit','Unit',UNITS,d.u||'ton','required')}</div>
  <div class="g2">${inp('rdate','Date',T,'date')}<label class="fl"><span>Site (optional)</span><select class="in" name="location_id"><option value="">Whole project</option>${c.locs.map(l=>`<option value="${l.id}">${esc(l.name)}</option>`).join('')}</select></label></div>
  ${inp('notes','Note (optional)','','text','autocomplete="off"')}`,'Save delivery',async f=>{const q=nv(f.qty);if(!f.name.trim()||!(q>0)){toast('Enter the material and a quantity');return false}
  const known=c.stock.find(k=>key(k.name)===key(f.name))||MATS.find(o=>key(o.v)===key(f.name));const name=known?(known.name||known.v):f.name.trim().replace(/\s+/g,' ');
  ok(await SB.from('bsb_stock').insert({project_id:pid,location_id:f.location_id||null,name,qty:q,unit:f.unit.trim(),rdate:f.rdate||T,notes:f.notes||''}));await loadSite(pid);render();toast('Delivery saved')})};
A.stock=d=>{const pid=route().id,c=S.cache[pid];const r=stockRows(pid).find(x=>key(x.name)===d.id);if(!r)return;const dl=c.stock.filter(k=>key(k.name)===d.id);
 sheet(r.name,`<div class="g3">${stat('Received',d2(r.rec)+' '+esc(r.unit))}${stat('Used',d2(r.used)+' '+esc(r.unit))}${stat('Left',d2(r.rec-r.used)+' '+esc(r.unit),r.rec-r.used<0?0:1)}</div>
  ${r.rec-r.used<0?'<p class="tiny" style="color:var(--bad)">More used than received. A delivery may not be recorded yet.</p>':''}
  <div class="lab">Deliveries</div><div class="list">${dl.map(k=>`<div class="li" style="cursor:default"><div class="ic sd">${I('box')}</div><div class="t"><b>${d2(k.qty)} ${esc(k.unit)}</b><span>${fd(k.rdate)} · ${esc(U(k.created_by).n)}${k.location_id?' · '+esc(LN(pid,k.location_id)):''}</span>${k.notes?`<span>${esc(k.notes)}</span>`:''}</div>${isAdmin()||k.created_by===S.uid?`<button class="ib del" data-a="stockDel" data-id="${k.id}" aria-label="Delete this delivery">${I('trash')}</button>`:''}</div>`).join('')||'<div class="empty">No delivery recorded yet.</div>'}</div>
  <button type="button" class="btn" data-a="stockNew" data-id="${pid}" data-n="${esc(r.name)}" data-u="${esc(r.unit)}">${I('plus')} Record a delivery of ${esc(r.name)}</button>`)};
A.stockDel=async(d,el)=>{if(el.dataset.sure!=='1'){el.dataset.sure='1';el.classList.add('sure');toast('Tap the bin again to delete');setTimeout(()=>{el.dataset.sure='';el.classList.remove('sure')},4000);return}
 const pid=route().id;ok(await SB.from('bsb_stock').delete().eq('id',d.id));close();await loadSite(pid);render();toast('Delivery deleted')};

/* sites inside a project */
A.loc=d=>{const pid=route().id,c=S.cache[pid];const l=c.locs.find(x=>x.id===d.id);const tk=c.tasks.filter(t=>d.id==='none'?!t.location_id:t.location_id===d.id);const name=l?l.name:'No site given';
 const agg={};tk.forEach(t=>t.mats.forEach(m=>{const e=agg[key(m.name)]||(agg[key(m.name)]={name:m.name,units:{},amount:0});e.units[m.unit]=(e.units[m.unit]||0)+(+m.qty||0);e.amount+=+m.amount||0}));
 const work={};tk.forEach(t=>{if(!t.qty)return;const [q,u]=toFt(t.qty,t.unit);const k=t.title+'|'+u;work[k]=(work[k]||0)+q});
 sheet(name,`<div class="g2">${stat('Cost of this site',rs(sum(tk,t=>t.cost)),1)}${stat('Site tasks',tk.length)}</div>${stageChips(tk)}${stageTable(tk)}
  ${Object.keys(work).length?`<div class="card" style="padding:8px 12px"><div class="lab">Work done</div>${Object.entries(work).map(([k,q])=>{const [w,u]=k.split('|');return`<div class="mline"><div><b>${esc(w)}</b></div><b>${num(q)} ${esc(u)}</b></div>`}).join('')}</div>`:''}
  ${Object.keys(agg).length?`<div class="card" style="padding:8px 12px"><div class="lab">Materials on this site</div>${Object.values(agg).sort((a,b)=>b.amount-a.amount).map(m=>`<div class="mline"><div><b>${esc(m.name)}</b><span>${Object.entries(m.units).map(([u,q])=>num(q)+' '+esc(u)).join(' + ')}</span></div><b>${rs(m.amount)}</b></div>`).join('')}</div>`:'<p class="tiny">No work logged on this site yet.</p>'}
  <button type="button" class="btn" data-a="locTasks" data-id="${d.id}">${I('road')} See this site's tasks</button>
  ${l&&isAdmin()?`${inp('name','Site name',l.name,'text','autocomplete="off"')}`:''}`,l&&isAdmin()?'Save name':null,l&&isAdmin()?async f=>{const n=(f.name||'').trim().replace(/\s+/g,' ');if(!n)return false;if(c.locs.some(x=>x.id!==l.id&&key(x.name)===key(n))){toast('Another site already has this name');return false}ok(await SB.from('bsb_locations').update({name:n}).eq('id',l.id));await loadSite(pid);render();toast('Saved')}:null,
  l&&isAdmin()?`<button type="button" class="btn bad big" data-a="locDel" data-id="${l.id}">${I('trash')} Delete site</button>`:'')};
A.locTasks=d=>{const pid=route().id;S.tab['fl'+pid]=d.id;S.tab['p'+pid]='Site tasks';close();render()};
A.locNew=d=>{const pid=d.id,c=S.cache[pid];sheet('Add site',`<p class="tiny" style="margin:0">A site is one part of ${esc(site(pid).name)}, for example one road or one line.</p>${inp('name','Site name','','text','required autocomplete="off"')}`,'Add site',async f=>{const n=(f.name||'').trim().replace(/\s+/g,' ');if(!n){toast('Enter the site name');return false}
 if(c.locs.some(x=>key(x.name)===key(n))){toast('This site is already there');return false}ok(await SB.from('bsb_locations').insert({project_id:pid,name:n}));await loadSite(pid);render();toast('Site added')})};
A.locDel=async d=>{const pid=route().id,c=S.cache[pid];if(c.tasks.some(t=>t.location_id===d.id)){toast('This site has site tasks. Delete or move them first.');return}ok(await SB.from('bsb_locations').delete().eq('id',d.id));close();await loadSite(pid);render();toast('Site deleted')};

/* team */
const userForm=u=>`${inp('n','Full name',u.n||'','text','required')}${u.id?'':inp('ph','Mobile number (to sign in)','','tel','required placeholder="03xx-xxxxxxx"')}${u.id?'':inp('pw','Password (share with them)','','text','required minlength="6"')}${isSuper()||u.role==='Admin'?sel('role','Role',['Site Engineer','Admin'],u.role||'Site Engineer'):'<input type="hidden" name="role" value="Site Engineer">'}
 <div><div class="lab">Projects (for site engineers; admins see all)</div>${S.sites.map(s=>`<label class="row" style="font-size:15px;padding:4px 0"><input type="checkbox" name="pr_${s.id}" ${u.pr&&u.pr.includes(s.id)?'checked':''} style="width:22px;height:22px;accent-color:var(--brick)"> ${esc(s.name)}</label>`).join('')||'<span class="tiny">No projects yet</span>'}</div>`;
A.userNew=()=>sheet('Add person',userForm({}),'Create login',async f=>{const pr=S.sites.filter(s=>f['pr_'+s.id]).map(s=>s.id);
 await admin({action:'create_user',name:f.n.trim(),phone:f.ph,password:f.pw,role:f.role,projects:pr});await loadBase();render();
 const msg=`Brick & Sand site register\n${location.origin}\nMobile: ${f.ph}\nPassword: ${f.pw}`;
 setTimeout(()=>sheet('Login created',`<p>Send these details to <b>${esc(f.n)}</b>:</p><div class="card"><div>Link: <b>${esc(location.origin)}</b></div><div>Mobile: <b>${esc(f.ph)}</b></div><div>Password: <b>${esc(f.pw)}</b></div></div><a class="btn pri big" href="${wa(f.ph,msg)}" target="_blank" rel="noopener">${I('chat')} Send on WhatsApp</a>`),50)});
A.user=d=>{const u=S.users.find(x=>x.id===d.id);if(u.id===S.uid){location.hash='account';return}
 if(!canManage(u)){sheet(u.n,`<div class="tiny">${esc(u.ph)}</div><div class="card"><b>${u.sup?'Main admin':esc(u.role)}</b><div class="tiny">${u.sup?'Only the main admin can change this login.':'Only the main admin can change, turn off or delete other admins.'}</div></div>`);return}
 sheet(u.n,`<div class="tiny">${esc(u.ph)}</div>${userForm(u)}${inp('pw','Reset password (optional)','','text','minlength="6"')}<div class="card form" style="margin-top:6px"><b>Login</b><button type="button" class="btn" data-a="userActive" data-id="${u.id}">${u.active?'Turn off login':'Turn login back on'}</button><button type="button" class="btn bad" data-a="userDel" data-id="${u.id}">Delete login</button><div class="tiny">Turning off can be undone. Deleting cannot; their site tasks stay, under their name.</div></div>`,'Save',async f=>{const pr=S.sites.filter(s=>f['pr_'+s.id]).map(s=>s.id);
  ok(await SB.from('bsb_users').update({role:f.role,projects:pr}).eq('id',u.id));if(f.pw)await admin({action:'set_password',id:u.id,password:f.pw});await loadBase();render();toast('Saved')})};
A.userActive=async d=>{const u=S.users.find(x=>x.id===d.id);try{await admin({action:'set_active',id:u.id,active:!u.active});close();await loadBase();render();toast(u.active?'Login turned off':'Login turned on')}catch(e){toast(e.message)}};
A.userDel=async(d,el)=>{const u=S.users.find(x=>x.id===d.id);if(!u)return;
 if(!el||el.dataset.sure!=='1'){if(el){el.dataset.sure='1';el.textContent='Tap again to delete '+u.n;setTimeout(()=>{if(el.isConnected){el.dataset.sure='';el.textContent='Delete login'}},4000)}return}
 try{await admin({action:'delete_user',id:u.id});close();await loadBase();render();toast('Login deleted')}catch(e){toast(e.message)}};

/* report: print and CSV */
A.report=d=>{const s=site(d.id),c=S.cache[d.id];if(!c)return;const agg=Object.values(knownMats(d.id)).sort((a,b)=>b.amount-a.amount),tot=sum(c.tasks,t=>t.cost);
 $('#print').innerHTML=`<div class="hd"><svg viewBox="140 188 565 217" style="width:55mm;height:21mm;color:#1F1E1C"><use href="#lgsrc" width="841.89" height="595.276"/></svg><div style="text-align:right"><b style="font-size:15pt">${esc(s.name)}</b><div>${esc(s.kind)}${s.location?' · '+esc(s.location):''}</div><div>Report ${fd(T)}</div></div></div>
 <p><b>Total cost: ${rs(tot)}</b> · ${c.tasks.length} site tasks</p>${c.locs.length?`<h3>Sites</h3><table><thead><tr><th>Site</th><th class="n">Site tasks</th><th class="n">Cost</th></tr></thead><tbody>${c.locs.map(l=>{const tk=c.tasks.filter(t=>t.location_id===l.id);return`<tr><td>${esc(l.name)}</td><td class="n">${tk.length}</td><td class="n">${rs(sum(tk,t=>t.cost))}</td></tr>`}).join('')}</tbody></table>`:''}${(()=>{const sr=stockRows(d.id);return sr.length?`<h3>Steel and stock</h3><table><thead><tr><th>Material</th><th class="n">Received</th><th class="n">Used</th><th class="n">Left</th></tr></thead><tbody>${sr.map(r=>`<tr><td>${esc(r.name)}</td><td class="n">${d2(r.rec)} ${esc(r.unit)}</td><td class="n">${d2(r.used)}</td><td class="n">${d2(r.rec-r.used)}</td></tr>`).join('')}</tbody></table>`:''})()}${c.locs.filter(l=>c.tasks.some(t=>t.location_id===l.id&&isStage(t.title))).map(l=>{const tk=c.tasks.filter(t=>t.location_id===l.id);const rows=STAGES.map(x=>({x,...mix(tk.filter(t=>key(t.title)===key(x))),n:tk.filter(t=>key(t.title)===key(x)).length}));return`<h3>${esc(l.name)}: stages</h3><table><thead><tr><th>Stage</th><th class="n">Concrete m³</th><th class="n">Steel ton</th><th class="n">Cost</th></tr></thead><tbody>${rows.map(r=>`<tr><td>${r.n?'✓ ':''}${esc(r.x)}</td><td class="n">${r.cum?d2(r.cum):'-'}</td><td class="n">${r.ton?d2(r.ton):'-'}</td><td class="n">${r.n?rs(r.cost):'-'}</td></tr>`).join('')}</tbody></table>`}).join('')}<h3>Materials</h3><table><thead><tr><th>Material</th><th class="n">Quantity</th><th class="n">Amount</th></tr></thead><tbody>${agg.map(m=>`<tr><td>${esc(m.name)}</td><td class="n">${Object.entries(m.units).map(([u,q])=>num(q)+' '+esc(u)).join(' + ')}</td><td class="n">${rs(m.amount)}</td></tr>`).join('')}</tbody></table>
 <h3>Site tasks</h3>${c.tasks.slice().reverse().map(t=>`<div class="tk"><p style="margin:3mm 0 1mm"><b>${fd(t.work_date)} · ${LN(d.id,t.location_id)?esc(LN(d.id,t.location_id))+' · ':''}${esc(t.title)}</b>${t.qty?` · ${num(t.qty)} ${esc(t.unit)}`:''}${t.from_point||t.to_point?` · ${esc(t.from_point)} to ${esc(t.to_point)}`:''} · ${esc(who(t))}</p>${t.mats.length?`<table><tbody>${t.mats.map(m=>`<tr><td>${esc(m.name)}</td><td class="n">${num(m.qty)} ${esc(m.unit)}</td><td class="n">${num(m.rate)}</td><td class="n">${rs(m.amount)}</td></tr>`).join('')}<tr><td colspan="3"><b>Task total</b></td><td class="n"><b>${rs(t.cost)}</b></td></tr></tbody></table>`:''}</div>`).join('')}`;
 setTimeout(()=>window.print(),200)};
A.csv=d=>{const s=site(d.id),c=S.cache[d.id];if(!c)return;const q=v=>'"'+String(v??'').replace(/"/g,'""')+'"';
 const lines=[['Date','Site','Work done','Work qty','Work unit','From','To','Engineer','Material','Qty','Unit','Rate','Amount'].map(q).join(',')];
 c.tasks.slice().reverse().forEach(t=>(t.mats.length?t.mats:[{}]).forEach(m=>lines.push([t.work_date,LN(d.id,t.location_id),t.title,t.qty??'',t.unit,t.from_point,t.to_point,who(t),m.name||'',m.qty??'',m.unit||'',m.rate??'',m.amount??''].map(q).join(','))));
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['﻿'+lines.join('\n')],{type:'text/csv'}));a.download=s.name.replace(/[^\w ]+/g,'')+' '+T+'.csv';document.body.append(a);a.click();a.remove()};

/* ---------- router ---------- */
function route(){const h=location.hash.slice(1)||'home';if(h.startsWith('p-'))return{v:'project',id:h.slice(2)};return{v:V[h]?h:'home'}}
function render(){if(!$('#app').classList.contains('on'))return;const r=route();
 const nav=isAdmin()?[['home','Projects','home'],['reports','Reports','pdf'],['team','Team','team'],['account','Account','user']]:[['home','Projects','home'],['reports','Reports','pdf'],['account','Account','user']];
 const cur=r.v==='project'?'home':r.v;
 $('#tab').innerHTML=nav.map(([h,l,i])=>`<a href="#${h}" class="${cur===h?'on':''}">${I(i)}${l}</a>`).join('');
 $('#topnav').innerHTML=nav.map(([h,l])=>`<a href="#${h}" class="${cur===h?'on':''}">${l}</a>`).join('');
 $('#sub').textContent=me().n+' · '+(isSuper()?'Main admin':me().role);$('#me').textContent=ini(me().n);
 const y=scrollY,same=render.last===location.hash;render.last=location.hash;
 $('#main').innerHTML=V[r.v](r.id);hydrate($('#main'));
 const pf=$('#pwf');if(pf)pf.onsubmit=async e=>{e.preventDefault();const pw=pf.pw.value;if(pw.length<6)return toast('At least 6 characters');const {error}=await SB.auth.updateUser({password:pw});toast(error?'Could not change: '+error.message:'Password changed');pf.reset()};
 if(!same)scrollTo(0,0);else scrollTo(0,y)}
addEventListener('hashchange',()=>{close();render()});
document.addEventListener('click',e=>{const el=e.target.closest('[data-a]');if(!el)return;const f=A[el.dataset.a];if(f){e.preventDefault();f(el.dataset,el)}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&SHEET)close()});
document.addEventListener('change',e=>{const ds=e.target.dataset||{};if(ds.a2){S.tab[ds.a2]=e.target.value;render()}if(ds.a3){S.tab[ds.a3+ds.id]=e.target.value;render()}});

/* live updates: when someone adds or edits work, refresh what is on screen */
let liveCh=null,lt=null;
function live(){if(liveCh)return;liveCh=SB.channel('bsb3');['bsb_site_tasks','bsb_task_materials','bsb_task_photos','bsb_sites','bsb_locations','bsb_stock'].forEach(t=>liveCh.on('postgres_changes',{event:'*',schema:'public',table:t},()=>{clearTimeout(lt);lt=setTimeout(async()=>{const r=route();try{await loadBase();if(r.v==='project')await loadSite(r.id)}catch(e){}if(!SHEET)render();else S.dirty=true},700)}));liveCh.subscribe()}

/* ---------- start ---------- */
themeIcon();
function showLogin(msg){$('#login').style.display='';$('#app').classList.remove('on');$('#lmsg').textContent=msg||'';admin({action:'status'}).then(r=>{$('#setupbox').hidden=!(r&&r.needsSetup)}).catch(()=>{})}
async function boot(){const {data}=await SB.auth.getSession();const ses=data&&data.session;if(!ses)return showLogin();
 S.uid=ses.user.id;$('#lmsg').textContent='Loading…';
 try{await loadBase()}catch(e){return showLogin('Could not load: '+e.message)}
 const u=me();if(!u.id||!u.active){await SB.auth.signOut();return showLogin('This login does not have access.')}
 if(u.role==='Admin')admin({action:'me'}).then(r=>{S.noCode=!(r&&r.has_recovery);if(!SHEET)render()}).catch(()=>{});
 $('#login').style.display='none';$('#app').classList.add('on');live();if(!location.hash)location.hash='home';else render();
 if(S.code){const c=S.code;S.code=null;setTimeout(()=>showCode(c),400)}}
$('#lf').onsubmit=async e=>{e.preventDefault();const b=$('#lbtn');b.disabled=true;b.textContent='Signing in…';
 const d=$('#lphone').value.replace(/\D/g,''),bare=d.replace(/^92(?=\d{10}$)/,'').replace(/^0/,'');
 const tries=[...new Set([d,'0'+bare,bare,'92'+bare])].filter(x=>x.length>=9);let error={message:'x'};
 for(const x of tries){({error}=await SB.auth.signInWithPassword({email:x+'@bsb.nexivo.app',password:$('#lpass').value}));if(!error)break}
 b.disabled=false;b.textContent='Sign in';if(error){$('#lmsg').textContent='Wrong mobile number or password.';return}boot()};
$('#sf0').onsubmit=async e=>{e.preventDefault();const f=Object.fromEntries(new FormData(e.target)),b=e.target.querySelector('button');b.disabled=true;
 try{const r=await admin({action:'bootstrap',name:f.n,phone:f.ph,password:f.pw});S.code=r.recovery;$('#lphone').value=f.ph;$('#lpass').value=f.pw;$('#setupbox').hidden=true;$('#lf').requestSubmit()}catch(err){$('#lmsg').textContent=err.message;b.disabled=false}};
$('#forgot').onclick=e=>{e.preventDefault();$('#fgbox').hidden=!$('#fgbox').hidden};
$('#fgf').onsubmit=async e=>{e.preventDefault();const f=Object.fromEntries(new FormData(e.target));
 try{await admin({action:'reset_with_code',phone:f.ph,code:f.code,password:f.pw});$('#lphone').value=f.ph;$('#lpass').value=f.pw;$('#fgbox').hidden=true;$('#lf').requestSubmit()}catch(err){$('#lmsg').textContent=err.message}};
let hid=0;document.addEventListener('visibilitychange',async()=>{if(document.hidden){hid=Date.now();return}if(S.uid&&Date.now()-hid>60000&&!SHEET){try{await loadBase();const r=route();if(r.v==='project')await loadSite(r.id);render()}catch(e){}}});
boot();
}
