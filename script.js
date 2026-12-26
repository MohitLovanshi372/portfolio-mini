const SEED = {
  "profile": {
    "name": "Mohit Lovanshi",
    "role": "Aspiring SOC Analyst • Web Developer",
    "bio": "B.Tech Computer Science & Engineering student at Chameli Devi Group of Institutions, Indore (RGPV). I combine cybersecurity fundamentals, networking, programming and database design with practical web development. I am building hands-on projects and preparing for entry-level SOC Analyst and IT opportunities.",
    "location": "Indore, Madhya Pradesh, India",
    "college": "Chameli Devi Group of Institutions, Indore · RGPV, Bhopal",
    "education": "B.Tech — Computer Science & Engineering (Pursuing)",
    "email": "",
    "linkedin": "",
    "github": "https://github.com/MohitLovanshi372",
    "skills": "Cybersecurity fundamentals, Python, C, C++, JavaScript, MySQL, SQL, HTML, CSS, React.js, Linux, Git, GitHub, VS Code",
    "learningSkills": "Networking, SIEM, Incident Response, Log Analysis, Threat Detection",
    "phone": "",
    "portfolioWebsite": "https://github.com/MohitLovanshi372/portfolio-mohit.dev",
    "languages": "Hindi, English",
    "careerFocus": "SOC Analyst, Cybersecurity, Web Development"
  },
  "items": [
    {
      "id": "cisco",
      "type": "Certificate",
      "title": "Introduction to Cybersecurity",
      "org": "Cisco Networking Academy",
      "date": "2026",
      "description": "Foundations of cybersecurity, threats and protection.",
      "status": "Completed",
      "link": ""
    },
    {
      "id": "ibm",
      "type": "Certificate",
      "title": "Web Development Fundamentals",
      "org": "IBM SkillsBuild",
      "date": "2026",
      "description": "Core web technologies and development fundamentals.",
      "status": "Completed",
      "link": ""
    },
    {
      "id": "intern",
      "type": "Experience",
      "title": "Web Development Internship",
      "org": "InternWave · Remote",
      "date": "2026",
      "description": "Remote internship in web development: responsive personal portfolio, React contact cards and like/unlike card, GitHub and deployment.",
      "status": "Completed",
      "link": ""
    },
    {
      "id": "ai-tech-gen-internship",
      "type": "Experience",
      "title": "Frontend Developer Internship",
      "org": "AI Tech Gen Technologies · Remote",
      "date": "01–31 Aug 2026",
      "description": "Completed a remote internship as a Frontend Developer Intern from 1 August to 31 August 2026.",
      "status": "Completed",
      "link": ""
    },
    {
      "id": "git",
      "type": "Certificate",
      "title": "Git Training",
      "org": "Git training",
      "date": "2026",
      "description": "Completed foundational version control training.",
      "status": "Completed",
      "link": ""
    },
    {
      "id": "soc",
      "type": "Goal",
      "title": "SOC Analyst career preparation",
      "org": "Cybersecurity",
      "date": "Next",
      "description": "Build practical networking, Linux, log analysis and incident response skills.",
      "status": "Planned",
      "link": ""
    },
    {
      "id": "intern-cert",
      "type": "Certificate",
      "title": "Web Development Internship",
      "org": "InternWave",
      "date": "2026",
      "description": "Internship completion certificate.",
      "status": "Completed",
      "link": ""
    },
    {
      "id": "smart-property",
      "type": "Project",
      "title": "Smart Property Finder",
      "org": "Academic Project · DBMS · UML",
      "date": "2026",
      "description": "A smart property discovery system designed to help buyers and tenants find suitable homes based on location, budget, BHK and amenities. Includes direct owner and verified agent listings, smart matching, wishlists, enquiries and visit scheduling.",
      "status": "In progress",
      "link": ""
    },
    {
      "id": "shopwithme",
      "type": "Project",
      "title": "ShopWithMe",
      "org": "Full-stack E-commerce · HTML · CSS · JavaScript · Node.js · Express · MongoDB",
      "date": "2026",
      "description": "Responsive e-commerce demo with product search, category and price filters, sorting, product details, account authentication, wishlist, persistent cart, admin product management and demo checkout. Uses REST APIs and MongoDB. Real payments and delivery are not implemented.",
      "status": "In progress",
      "link": "https://github.com/MohitLovanshi372/shopwithme"
    },
    {
      "id": "cloud-learning",
      "type": "Achievement",
      "title": "Google Cloud Skills Boost Badges",
      "org": "Google Cloud Skills Boost",
      "date": "2026",
      "description": "Completed learning activities and earned learning badges. Individual badge details can be added from the admin dashboard.",
      "status": "Completed",
      "link": ""
    },
    {
      "id": "learn-ms",
      "type": "Achievement",
      "title": "Microsoft Learn Learning Activities",
      "org": "Microsoft Learn",
      "date": "2026",
      "description": "Completed learning modules. Individual module details can be added from the admin dashboard.",
      "status": "Completed",
      "link": ""
    },
    {
      "id": "lovanstrix",
      "type": "Goal",
      "title": "Lovanstrix Technology Initiative",
      "org": "Personal startup concept",
      "date": "Next",
      "description": "Exploring a future technology venture spanning AI, software, hardware/IoT and healthcare solutions.",
      "status": "Planned",
      "link": ""
    }
  ]
};

;
// Standalone local portfolio storage. No server, network requests or external libraries.
// This admin gate is for local convenience, not a security boundary on a static website.

const DB_NAME='MohitPortfolioPropertyV1', STORE='portfolio', KEY='state';
let localState=null, localDatabase=null, localFallback=false, localLogin=false;
let objectURLs=new Map();
const copy=x=>JSON.parse(JSON.stringify(x));
const clean=(x,n)=>String(x??'').trim().slice(0,n);
const allowedTypes=['Certificate','Project','Experience','Goal','Achievement'];
const allowedStatuses=['Completed','In progress','Planned'];
const uid=()=>crypto.randomUUID?crypto.randomUUID():Array.from(crypto.getRandomValues(new Uint8Array(16)),x=>x.toString(16).padStart(2,'0')).join('');
function initialState(){return {portfolio:copy(SEED),messages:[],credentials:null,shopWithMeSeedV1:true,aiTechGenSeedV1:true}}
function requestDB(mode,action){
 return new Promise((resolve,reject)=>{
  const tx=localDatabase.transaction(STORE,mode);let result;
  const req=action(tx.objectStore(STORE));req.onsuccess=()=>result=req.result;
  tx.oncomplete=()=>resolve(result);tx.onerror=()=>reject(tx.error||Error('Storage denied.'));tx.onabort=()=>reject(tx.error||Error('Storage aborted.'));
 })
}
async function openStorage(){
 if(localState)return localState;
 try {
  localDatabase=await new Promise((resolve,reject)=>{
   const r=indexedDB.open(DB_NAME,1);r.onupgradeneeded=()=>r.result.createObjectStore(STORE);
   r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);r.onblocked=()=>reject(Error('Close another portfolio tab.'));
  });
  localState=await requestDB('readonly',s=>s.get(KEY))||initialState();
 }catch(e){
  localFallback=true;
  try{localState=JSON.parse(localStorage.getItem(DB_NAME)||'null')||initialState()}catch(e){localState=initialState();throw Error('Browser storage unavailable. Open the downloaded file in Chrome or Edge.')}
 }
 // One-time upgrade: keep existing admin credentials, uploads and edited records.
 if(!localState.shopWithMeSeedV1){
  const next=copy(localState);
  const already=next.portfolio.items.some(i=>i.id==='shopwithme'||String(i.title||'').toLowerCase().replace(/[^a-z0-9]/g,'')==='shopwithme'||String(i.link||'').toLowerCase().replace(/\/$/,'')==='https://github.com/mohitlovanshi372/shopwithme');
  if(!already)next.portfolio.items.push(copy(SEED.items.find(i=>i.id==='shopwithme')));
  next.shopWithMeSeedV1=true;
  try{await saveState(next)}catch(e){localState=next;}
 }
 // Add the internship once for users upgrading an existing local database.
 if(!localState.aiTechGenSeedV1){
  const next=copy(localState);
  const already=next.portfolio.items.some(i=>i.type==='Experience'&&(i.id==='ai-tech-gen-internship'||/ai\s*(?:tech\s*)?gen\s*technolog/i.test(i.org||'')));
  if(!already)next.portfolio.items.push(copy(SEED.items.find(i=>i.id==='ai-tech-gen-internship')));
  next.aiTechGenSeedV1=true;
  try{await saveState(next)}catch(e){localState=next;}
 }
 return localState
}
async function saveState(next){
 if(localFallback){
  try{localStorage.setItem(DB_NAME,JSON.stringify(next))}catch(e){throw Error('Browser storage is full or blocked. Try Chrome/Edge or remove a large attachment.')}
 }else{
  try{await requestDB('readwrite',s=>s.put(next,KEY))}catch(e){throw Error('Could not save to browser storage.')}
 }
 localState=next
}
async function passwordHash(password,salt){
 if(!crypto.subtle)throw Error('Password setup requires Web Crypto. Open in a current Chrome or Edge browser.');
 const key=await crypto.subtle.importKey('raw',new TextEncoder().encode(password),'PBKDF2',false,['deriveBits']);
 const result=await crypto.subtle.deriveBits({name:'PBKDF2',salt:new Uint8Array(salt),iterations:250000,hash:'SHA-256'},key,256);
 return Array.from(new Uint8Array(result),x=>x.toString(16).padStart(2,'0')).join('')
}
function fileRecord(file,portrait=false){
 if(!file||typeof file.content!=='string')throw Error('Invalid file.');
 const accepted=portrait?['image/png','image/jpeg','image/webp']:['image/png','image/jpeg','image/webp','application/pdf'];
 if(!accepted.includes(file.type)||file.content.length>Math.ceil(8*1024*1024*4/3)+4)throw Error('Choose a supported file up to 8 MB.');
 let bytes;
 try{bytes=atob(file.content)}catch{throw Error('Invalid file encoding.')}
 if(bytes.length>8*1024*1024)throw Error('Choose a file smaller than 8 MB.');
 const code=(n)=>bytes.charCodeAt(n);
 const good=file.type==='image/png'?code(0)===137&&code(1)===80&&code(2)===78&&code(3)===71:file.type==='image/jpeg'?code(0)===255&&code(1)===216&&code(2)===255:file.type==='image/webp'?bytes.startsWith('RIFF')&&bytes.slice(8,12)==='WEBP':bytes.startsWith('%PDF-');
 if(!good)throw Error('File does not match the selected format.');
 return {name:clean(file.name,150),type:file.type,content:file.content,key:uid()}
}
function fileURL(file){
 if(!file?.content)return '';
 if(objectURLs.has(file.key))return objectURLs.get(file.key);
 const b=atob(file.content),arr=Uint8Array.from(b,c=>c.charCodeAt(0));
 const u=URL.createObjectURL(new Blob([arr],{type:file.type}));objectURLs.set(file.key,u);return u
}
function releaseURLs(){
 for(const u of objectURLs.values())URL.revokeObjectURL(u);objectURLs.clear()
}
function attachmentURL(i){return fileURL(i.file)}
async function api(path,options={}){
 await openStorage();
 const method=options.method||'GET';
 let body=options.body?JSON.parse(options.body):{};
 if(path==='/api/data')return {data:copy(localState.portfolio),signed:localLogin,setup:!localState.credentials};
 if(path==='/api/login'){
  if(body.username!=='admin')throw Error('Use username admin.');
  const pw=String(body.password||'');if(pw.length>256)throw Error('Password too long.');
  if(!localState.credentials){
   if(pw.length<10)throw Error('Choose at least 10 characters.');
   if(pw!==body.confirmPassword)throw Error('Passwords do not match.');
   const next=copy(localState),salt=Array.from(crypto.getRandomValues(new Uint8Array(16)));
   next.credentials={salt,hash:await passwordHash(pw,salt)};await saveState(next);localLogin=true;
  }else{
   if(await passwordHash(pw,localState.credentials.salt)!==localState.credentials.hash)throw Error('Incorrect password.');
   localLogin=true;
  }
  return {ok:true}
 }
 if(path==='/api/logout'){localLogin=false;return {ok:true}}
 if(path==='/api/contact'){
  const next=copy(localState),name=clean(body.name,100),email=clean(body.email,200),subject=clean(body.subject,160),message=clean(body.message,2000);
  if(!name||!email.includes('@')||!subject||!message)throw Error('Enter all contact details.');
  if(next.messages.length>=500)throw Error('Local inbox is full.');
  next.messages.unshift({id:uid(),name,email,subject,message,created:new Date().toLocaleString()});await saveState(next);return {ok:true}
 }
 if(!localLogin)throw Error('Sign in to edit your portfolio.');
 if(path==='/api/inbox')return {messages:copy(localState.messages)};
 const next=copy(localState),d=next.portfolio;
 if(path==='/api/profile'){
  for(const k of Object.keys(SEED.profile))if(k in body)d.profile[k]=clean(body[k],['bio','skills','learningSkills'].includes(k)?2000:250);
  if(!d.profile.name)throw Error('Name is required.');
  delete d.profile.portrait;
 }else if(path==='/api/resume'){
  if(body.remove)delete d.profile.resume;else {if(body.file?.type!=='application/pdf')throw Error('Choose a PDF.');d.profile.resume=fileRecord(body.file);}
 }else if(path==='/api/item'){
  const old=d.items.find(i=>i.id===body.id);
  if(body.id&&!old)throw Error('Achievement not found.');
  const item={id:old?.id||uid()};
  for(const [k,n] of [['title',170],['type',30],['status',30],['org',140],['date',40],['description',1500],['link',1500]])item[k]=clean(body[k],n);
  if(!item.title||!allowedTypes.includes(item.type)||!allowedStatuses.includes(item.status))throw Error('Enter valid achievement details.');
  if(old?.file&&body.removeFile!=='on')item.file=old.file;
  if(body.file)item.file=fileRecord(body.file);
  if(old)d.items[d.items.indexOf(old)]=item;else{if(d.items.length>=200)throw Error('Maximum 200 records.');d.items.push(item)}
 }else if(path.startsWith('/api/item/')&&method==='DELETE'){
  const i=decodeURIComponent(path.slice(10));d.items=d.items.filter(x=>x.id!==i)
 }else if(path.startsWith('/api/inbox/')&&method==='DELETE'){
  next.messages=next.messages.filter(x=>x.id!==decodeURIComponent(path.slice(11)))
 }else throw Error('Unknown action.');
 await saveState(next);return {ok:true}
}

;

const $=s=>document.querySelector(s), esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])), url=v=>{try{const a=new URL(v);return ['https:','http:'].includes(a.protocol)?a.href:''}catch{return''}};
let data, filter='All', projectFilter='All', editId=null, signed=false, setup=false;
const status=i=>'<span class="status '+(i.status==='Completed'?'':'other')+'">'+esc(i.status)+'</span>';
const proof=i=>(url(i.link)?'<a class="proof" href="'+esc(url(i.link))+'" target="_blank" rel="noopener"> '+(i.type==='Certificate'?'Verification link':i.id==='shopwithme'&&String(i.link).toLowerCase().includes('github.com/mohitlovanshi372/shopwithme')?'View GitHub repository (private)':'View project / details')+'</a>':'')+(i.file?'<div><a class="proof" href="'+esc(attachmentURL(i))+'" target="_blank" rel="noopener">View attachment</a></div>':'');
function escapeNameTail(words){return words.length?esc(words.join(' '))+'.':''}
function render(){
 const p=data.profile, items=data.items; let words=p.name.trim().split(/\s+/); $('#name').innerHTML='<span class="name-line name-first">'+esc(words.shift()||'')+'</span> <span class="name-line name-last">'+escapeNameTail(words)+'</span>'; $('#role').textContent=p.role;$('#bio').textContent=p.bio;$('#location').textContent=p.location;$('#foot').textContent=p.name;$('#drawerName').textContent=p.name;$('#aboutName').textContent=p.name;$('#profileRole').textContent=p.role;$('#aboutMark').classList.remove('hidden');$('#logoStage').classList.remove('has-portrait');
 $('#heroEmail').href=p.email?'mailto:'+p.email:'#contact';$('#heroLinkedin').href=url(p.linkedin)||'#contact';$('#heroLinkedin').target=url(p.linkedin)?'_blank':'_self';$('#heroLinkedin').rel='noopener';$('#github').href=url(p.github)||'#';$('#github').classList.toggle('hidden',!url(p.github));$('#education').textContent=p.education;$('#college').textContent=p.college;$('#detailsGrid').innerHTML=[['Full name',p.name],['Location',p.location],['Education',p.education],['College / university',p.college],['Career focus',p.careerFocus],['Languages',p.languages],['Email',p.email],['Phone',p.phone],['GitHub',p.github],['LinkedIn',p.linkedin],['Portfolio website',p.portfolioWebsite]].filter(([k,v])=>v).map(([k,v])=>'<div class="detail"><span class="detail-label">'+esc(k)+'</span><div class="detail-value">'+(url(v)?'<a href="'+esc(url(v))+'" target="_blank" rel="noopener">'+esc(v.replace(/^https?:\/\//,''))+'</a>':esc(v))+'</div></div>').join('');
 $('#contacts').innerHTML=(url(p.github)?'<a class="btn" target="_blank" rel="noopener" href="'+esc(url(p.github))+'">GitHub</a>':'')+(url(p.linkedin)?'<a class="btn" target="_blank" rel="noopener" href="'+esc(url(p.linkedin))+'">LinkedIn</a>':'')+(p.email?'<a class="btn" href="mailto:'+esc(p.email)+'">Email</a>':'');
 $('#skills').innerHTML=skillTiles(p.skills);$('#learningSkills').innerHTML=skillTiles(p.learningSkills||'');
 $('#stats').innerHTML=[[items.filter(i=>i.status==='Completed').length,'Completed records'],[items.filter(i=>i.type==='Project').length,'Projects'],[items.filter(i=>i.type==='Certificate').length,'Certificates'],[items.filter(i=>i.type==='Experience').length,'Internships']].map(([n,l])=>'<div class="stat"><strong>'+n+'</strong><span>'+l+'</span></div>').join('');
 renderGallery();$('#experienceList').innerHTML=items.filter(i=>i.type==='Experience').map(i=>'<article class="experience-card"><div><h3>'+esc(i.title)+'</h3><span class="meta">'+esc(i.org)+' · '+esc(i.date)+'</span></div>'+status(i)+'<p>'+esc(i.description)+'</p>'+proof(i)+'</article>').join('')||'<div class="empty">No experience added yet.</div>';
 $('#certGrid').innerHTML=items.filter(i=>i.type==='Certificate'||i.type==='Achievement').map(i=>'<article class="project"><div class="project-art">'+(i.file?.type.startsWith('image/')?'<img class="cert-image" src="'+esc(attachmentURL(i))+'" alt="'+esc(i.title)+'">':'<div class="project-symbol">✧</div>')+'</div><div class="project-body"><span class="type">'+esc(i.org)+'</span><h3>'+esc(i.title)+'</h3><p class="desc">'+esc(i.description)+'</p>'+status(i)+'<div>'+proof(i)+'</div></div></article>').join('')||'<div class="empty">Nothing added yet.</div>';
 document.querySelectorAll('#certGrid .project').forEach(el=>{el.onpointermove=e=>{if(e.pointerType==='touch'||document.documentElement.classList.contains('motion-paused')||matchMedia('(prefers-reduced-motion: reduce)').matches)return;const r=el.getBoundingClientRect();el.style.transform='perspective(800px) rotateX('+((r.top+r.height/2-e.clientY)/25)+'deg) rotateY('+((e.clientX-r.left-r.width/2)/25)+'deg)'};el.onpointerleave=()=>el.style.transform=''});
 renderRecords();resumePreview();$('#resumeAdminStatus').textContent=data.profile.resume?'Uploaded: '+data.profile.resume.name:'Using generated resume PDF';$('#resumeRemove').classList.toggle('hidden',!data.profile.resume);activateReveals();
}

const fields=[['name','Full name'],['role','Headline'],['bio','About / summary'],['location','Location'],['college','College / university'],['education','Education'],['email','Email'],['linkedin','LinkedIn URL'],['github','GitHub URL'],['skills','Skills (comma-separated)'],['learningSkills','Learning next (comma-separated)'],['phone','Phone number (optional)'],['portfolioWebsite','Portfolio URL'],['languages','Languages'],['careerFocus','Career focus']];
function profileForm(){ $('#profileFields').innerHTML=fields.map(([k,l])=>'<label class="field '+(['bio','skills','learningSkills'].includes(k)?'wide':'')+'">'+l+(['bio','skills','learningSkills'].includes(k)?'<textarea name="'+k+'" maxlength="2000">'+esc(data.profile[k])+'</textarea>':'<input name="'+k+'" '+(k==='name'?'required ':'')+'maxlength="250" value="'+esc(data.profile[k])+'">')+'</label>').join('')}
function renderRecords(){if(!data||!signed){$('#records').innerHTML='';$('#recordCount').textContent='';return}const category=$('#recordFilter').value;const list=data.items.filter(i=>category==='All'||i.type===category);$('#recordCount').textContent=list.length+' record'+(list.length===1?'':'s');$('#records').innerHTML=list.map(i=>'<div class="record"><div><strong>'+esc(i.title)+'</strong><span class="small">'+esc(i.type)+' · '+esc(i.org)+' · '+esc(i.status)+'</span></div><div class="record-actions"><button data-edit="'+esc(i.id)+'">Edit</button><button data-delete="'+esc(i.id)+'">Delete</button></div></div>').join('')}
function note(msg,bad=false){const e=$('#notice');e.textContent=msg;e.classList.toggle('error',bad)}

async function refresh(){const j=await api('/api/data');releaseURLs();data=j.data;signed=j.signed;setup=j.setup;render();profileForm()}
$('#admin').onclick=()=>{$('#dash').showModal();authView()};
$('#close').onclick=()=>$('#dash').close();
function tab(profile){const inbox=profile==='inbox';$('#itemsTab').classList.toggle('hidden',!!profile);$('#profileTab').classList.toggle('hidden',profile!==true);$('#inboxTab').classList.toggle('hidden',!inbox);$('#tabItems').classList.toggle('active',!profile);$('#tabProfile').classList.toggle('active',profile===true);$('#tabInbox').classList.toggle('active',inbox);note('');if(inbox)loadInbox()}
$('#tabItems').onclick=()=>tab(false);$('#tabProfile').onclick=()=>tab(true);$('#tabInbox').onclick=()=>tab('inbox');
function startEdit(i,category){if(!signed)return;editId=i?.id||null;const f=$('#editForm');f.reset();if(!i&&category)f.elements.type.value=category;for(const k of ['title','type','status','org','date','description','link'])if(i)f.elements[k].value=i[k]||'';$('#existingFile').textContent=i?.file?'Current file: '+i.file.name:'';$('#removeFileRow').classList.toggle('hidden',!i?.file);f.classList.remove('hidden');f.elements.title.focus();note('')}
 $('#recordFilter').onchange=renderRecords;$('#newCertificate').onclick=()=>{ $('#recordFilter').value='Certificate';renderRecords();startEdit(null,'Certificate') };$('#newItem').onclick=()=>{ $('#recordFilter').value='All';renderRecords();startEdit(null,'Experience') };$('#cancelEdit').onclick=()=>$('#editForm').classList.add('hidden');
$('#records').onclick=async e=>{if(!signed)return;const id=e.target.dataset.edit||e.target.dataset.delete;if(!id)return;if(e.target.dataset.edit)startEdit(data.items.find(i=>i.id===id));else if(confirm('Delete '+(data.items.find(i=>i.id===id)?.title||'this record')+'? This also removes its uploaded attachment.')){try{await api('/api/item/'+encodeURIComponent(id),{method:'DELETE'});await refresh();$('#editForm').classList.add('hidden');note('Record deleted.')}catch(err){note(err.message,true)}}};
$('#editForm').onsubmit=async e=>{e.preventDefault();const btn=e.submitter;btn.disabled=true;try{const fd=new FormData(e.target);if(fd.get('file')?.size>8*1024*1024)throw Error('Choose a file smaller than 8 MB.');if(editId)fd.append('id',editId);const payload=Object.fromEntries(fd);const file=fd.get('file');delete payload.file;if(file?.size){payload.file={name:file.name,type:file.type,content:await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result.split(',')[1]);reader.onerror=reject;reader.readAsDataURL(file)})}}await api('/api/item',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)});await refresh();$('#editForm').classList.add('hidden');note('Record saved.')}catch(err){note(err.message,true)}finally{btn.disabled=false}};
$('#profileTab').onsubmit=async e=>{e.preventDefault();e.submitter.disabled=true;try{const fd=new FormData(e.target),payload=Object.fromEntries(fd);await api('/api/profile',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)});await refresh();note('Profile saved.')}catch(err){note(err.message,true)}finally{e.submitter.disabled=false}};

// Original uploaded monogram is embedded unchanged; prepare a transparent display layer at runtime.
const logoSource=document.getElementById('heroLogo'), logoTilt=document.getElementById('logoTilt'), logoStage=document.getElementById('logoStage');
const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)').matches;
function prepareLogo(){
 try{
  const canvas=document.createElement('canvas'),w=logoSource.naturalWidth,h=logoSource.naturalHeight;
  if(!w||!h)return;
  canvas.width=w;canvas.height=h;
  const ctx=canvas.getContext('2d',{willReadFrequently:true});ctx.drawImage(logoSource,0,0);
  const frame=ctx.getImageData(0,0,w,h),p=frame.data;let x0=w,y0=h,x1=0,y1=0;
  for(let i=0;i<p.length;i+=4){
   const r=p[i],g=p[i+1],b=p[i+2],max=Math.max(r,g,b),min=Math.min(r,g,b),chroma=max-min;
   // Retain the deep black enamel and saturated gold. Fade the neutral white studio backdrop and cast shadow.
   const neutralFade=Math.max(0,Math.min(1,(170-max)/112));
   const chromaKeep=Math.max(0,Math.min(1,(chroma-8)/26));
   const alpha=Math.max(neutralFade,chromaKeep);
   p[i+3]=Math.round(255*alpha);
   if(alpha>.50){const n=i/4,x=n%w,y=Math.floor(n/w);x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)}
  }
  if(x1<=x0||y1<=y0)return;
  ctx.putImageData(frame,0,0);
  const pad=10; x0=Math.max(0,x0-pad);y0=Math.max(0,y0-pad);x1=Math.min(w-1,x1+pad);y1=Math.min(h-1,y1+pad);
  const crop=document.createElement('canvas');crop.width=x1-x0+1;crop.height=y1-y0+1;
  crop.getContext('2d').drawImage(canvas,x0,y0,crop.width,crop.height,0,0,crop.width,crop.height);
  const cut=crop.toDataURL('image/png');
  logoSource.onload=null;logoSource.src=cut;document.getElementById('navLogo').src=cut;document.getElementById('aboutMark').src=cut;
  const floating=document.getElementById('logoFloat');floating.style.setProperty('--logo-mask','url("'+cut+'")');
  floating.classList.add('logo-ready');
 }catch(e){console.warn('Logo uses original image fallback.',e)}
}
if(logoSource.complete&&logoSource.naturalWidth)prepareLogo();else logoSource.addEventListener('load',prepareLogo,{once:true});
document.addEventListener('pointermove',e=>{
 if(reduceMotion||document.documentElement.classList.contains('motion-paused')||e.pointerType==='touch')return;
 document.documentElement.style.setProperty('--mx',e.clientX+'px');document.documentElement.style.setProperty('--my',e.clientY+'px');
});
logoStage.addEventListener('pointermove',e=>{
 if(reduceMotion||document.documentElement.classList.contains('motion-paused')||e.pointerType==='touch')return;
 const rect=logoStage.getBoundingClientRect(),x=(e.clientX-rect.left)/rect.width-.5,y=(e.clientY-rect.top)/rect.height-.5;
 logoTilt.style.setProperty('--ry',(x*24).toFixed(2)+'deg');logoTilt.style.setProperty('--rx',(-y*20).toFixed(2)+'deg');
 logoStage.style.setProperty('--photo-ry',(x*12).toFixed(2)+'deg');logoStage.style.setProperty('--photo-rx',(-y*10).toFixed(2)+'deg');logoStage.style.setProperty('--photo-x',((x+.5)*100).toFixed(1)+'%');logoStage.style.setProperty('--photo-y',((y+.5)*100).toFixed(1)+'%')
});
function resetPortraitTilt(){logoTilt.style.setProperty('--ry','0deg');logoTilt.style.setProperty('--rx','0deg');logoStage.style.setProperty('--photo-ry','0deg');logoStage.style.setProperty('--photo-rx','0deg');logoStage.style.setProperty('--photo-x','50%');logoStage.style.setProperty('--photo-y','35%')}
logoStage.addEventListener('pointerleave',resetPortraitTilt);


function authView(){ $('#loginForm').classList.toggle('hidden',signed);$('#signedNote').classList.toggle('hidden',!signed);$('#editor').classList.toggle('hidden',!signed);renderRecords();$('#loginTitle').textContent=setup?'Create your local admin password (at least 10 characters).':'Sign in to manage your portfolio.';$('#confirmRow').classList.toggle('hidden',!setup);$('#confirmPassword').required=setup;$('#loginForm button').textContent=setup?'Create password':'Log in'; }
$('#loginForm').onsubmit=async e=>{e.preventDefault();const btn=e.submitter;btn.disabled=true;try{await api('/api/login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(Object.fromEntries(new FormData(e.target)))});await refresh();e.target.elements.password.value='';$('#confirmPassword').value='';$('#loginError').textContent='';authView()}catch(err){$('#loginError').textContent=err.message;$('#loginError').classList.add('error')}finally{btn.disabled=false}};
$('#logout').onclick=async()=>{try{await api('/api/logout',{method:'POST'});await refresh();authView();$('#editForm').classList.add('hidden');}catch(err){note(err.message,true)}};

const skillMarks = {
 'html':['5','#e5572d','#fff','4px'],'css':['3','#2178c4','#fff','4px'],
 'javascript':['JS','#efd84d','#171717','3px'],'react.js':['⚛','#1d3541','#61dafb','50%'],
 'python':['Py','#3773a5','#ffdf65','9px'],'mysql':['SQL','#0b6685','#fff','8px'],
 'c':['C','#536b9c','#fff','50%'],'c++':['C++','#00599c','#fff','10px'],
 'linux':['LX','#383838','#ffda52','50%'],'git':['Git','#e34f36','#fff','9px'],
 'github':['GH','#161616','#fff','50%'],'cybersecurity fundamentals':['SEC','#2e625b','#fff','8px'],
 'networking':['NET','#444','#fff','10px'],'siem':['SIEM','#445579','#fff','10px'],
 'incident response':['IR','#673b39','#fff','10px'],'log analysis':['LOG','#444','#fff','10px']
};
const techIcons={html:'html5/html5-original',html5:'html5/html5-original',css:'css3/css3-original',css3:'css3/css3-original',javascript:'javascript/javascript-original','react.js':'react/react-original',react:'react/react-original',python:'python/python-original',mysql:'mysql/mysql-original',c:'c/c-original','c++':'cplusplus/cplusplus-original',linux:'linux/linux-original',git:'git/git-original',github:'github/github-original','vs code':'vscode/vscode-original',figma:'figma/figma-original',bootstrap:'bootstrap/bootstrap-original',typescript:'typescript/typescript-original',nodejs:'nodejs/nodejs-original','node.js':'nodejs/nodejs-original',mongodb:'mongodb/mongodb-original',vscode:'vscode/vscode-original'};
function techIcon(x){const k=x.toLowerCase();return Object.hasOwn(techIcons,k)?'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/'+techIcons[k]+'.svg':''}
function skillTiles(v){
 return String(v||'').split(',').map(x=>x.trim()).filter(Boolean).map(x=>{
  const m=(Object.hasOwn(skillMarks,x.toLowerCase())?skillMarks[x.toLowerCase()]:null)||[x.split(/\s+/).map(w=>w[0]).join('').slice(0,3).toUpperCase(),'#444','#fff','8px'];
  const icon=techIcon(x);return '<div class="skill-tile"><div class="skill-emblem" style="--skill-bg:'+m[1]+';--skill-fg:'+m[2]+';--skill-shape:'+m[3]+';--skill-size:'+(m[0].length>3?'16':'24')+'px"><span class="skill-fallback">'+esc(m[0])+'</span>'+(icon?'<img class="skill-icon" alt="" loading="lazy" src="'+icon+'" onload="this.parentElement.classList.add(&quot;icon-loaded&quot;)">':'')+'</div><div class="skill-name">'+esc(x)+'</div></div>'
 }).join('')||'<div class="empty">No skills added yet.</div>'
}
const SMART_PROPERTY_COVER="assets/smart-property-cover.webp";
function renderGallery(){
 const projects=data.items.filter(i=>i.type==='Project');const list=projects.filter(i=>projectFilter==='All'||i.status===projectFilter);
 document.querySelectorAll('[data-project-filter]').forEach(b=>{b.classList.toggle('active',b.dataset.projectFilter===projectFilter);b.setAttribute('aria-pressed',b.dataset.projectFilter===projectFilter)});
 $('#projectGrid').innerHTML=list.map(i=>{
  const n=projects.indexOf(i)%6, image=i.file?.type.startsWith('image/');
  const propertyCover=i.id==='smart-property'||i.title.toLowerCase()==='smart property finder';
  const shopCover=i.id==='shopwithme'||i.title.toLowerCase().replace(/[^a-z0-9]/g,'')==='shopwithme';
  const art=image?'<img src="'+esc(attachmentURL(i))+'" alt="'+esc(i.title)+' screenshot">':propertyCover?'<img src="'+SMART_PROPERTY_COVER+'" alt="Illustrative modern residential property for Smart Property Finder"><span class="art-label">PROPERTY CONCEPT IMAGE</span>':shopCover?"<div class=\"shop-preview\" aria-hidden=\"true\"><header>ShopWithMe<span>SHOP · CART</span></header><div class=\"shop-search\"></div><div class=\"shop-products\"><div class=\"shop-product\"><i>⌚</i><b></b><em></em></div><div class=\"shop-product\"><i>🎧</i><b></b><em></em></div><div class=\"shop-product\"><i>👟</i><b></b><em></em></div></div></div><span class=\"art-label\">STOREFRONT ILLUSTRATION</span>":'<div class="project-preview" aria-hidden="true"><div class="preview-toolbar"><b></b><b></b><b></b></div><div class="preview-main"><div class="preview-side"></div><div class="preview-content"><div class="preview-title"></div><div class="preview-blocks"><i></i><i></i><i></i></div><div class="preview-lines"></div></div></div></div><span class="art-label">PROJECT ILLUSTRATION</span>';
  return '<article class="project '+(propertyCover?'featured-property':'')+'"><div class="project-art art-'+n+(shopCover&&!image?' shop-art':'')+'">'+art+'</div><div class="project-body"><span class="type">'+esc(i.org)+'</span><h3>'+esc(i.title)+'</h3><p class="desc">'+esc(i.description)+'</p>'+status(i)+'<div>'+proof(i)+'</div></div></article>'
 }).join('')||'<div class="empty">No projects match this filter.</div>';activateReveals()
}
$('#projectFilters').onclick=e=>{const b=e.target.closest('[data-project-filter]');if(!b||!data)return;projectFilter=b.dataset.projectFilter;renderGallery()};
$('#mobileMenu').onclick=()=>{const open=$('#navLinks').classList.toggle('open');$('#mobileMenu').setAttribute('aria-expanded',open)};
$('#navLinks').onclick=e=>{if(e.target.closest('a')){$('#navLinks').classList.remove('open');$('#mobileMenu').setAttribute('aria-expanded','false')}};
$('#contactForm').onsubmit=async e=>{e.preventDefault();const b=e.submitter;b.disabled=true;const n=$('#contactNotice');n.textContent='Sending…';n.classList.remove('error');try{await api('/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(Object.fromEntries(new FormData(e.target)))});e.target.reset();n.textContent='Message saved in this browser only. To send remotely, use the email link.'}catch(err){n.textContent=err.message;n.classList.add('error')}finally{b.disabled=false}};
async function loadInbox(){try{const j=await api('/api/inbox');$('#inboxRecords').innerHTML=j.messages.map(m=>'<article class="message-card"><h4>'+esc(m.subject)+'</h4><small>'+esc(m.name)+' · '+esc(m.email)+' · '+esc(m.created)+'</small><p>'+esc(m.message)+'</p><button data-message-delete="'+esc(m.id)+'">Delete message</button></article>').join('')||'<p class="empty">No contact messages yet.</p>'}catch(err){note(err.message,true)}}
$('#refreshInbox').onclick=loadInbox;$('#inboxRecords').onclick=async e=>{const id=e.target.dataset.messageDelete;if(id&&confirm('Delete this message?'))try{await api('/api/inbox/'+encodeURIComponent(id),{method:'DELETE'});await loadInbox();note('Message deleted.')}catch(err){note(err.message,true)}};


$('#backup').onclick=async()=>{
 try{if(!localLogin)throw Error('Sign in first.');const state=await openStorage();const backup={format:'mohit-portfolio-backup-v1',portfolio:state.portfolio,messages:state.messages};const u=URL.createObjectURL(new Blob([JSON.stringify(backup)],{type:'application/json'}));const a=document.createElement('a');a.href=u;a.download='Mohit_Portfolio_Backup.json';a.click();setTimeout(()=>URL.revokeObjectURL(u),1000);note('Backup exported. Keep it private.')}catch(e){note(e.message,true)}
};
$('#importBackup').onclick=()=>$('#backupFile').click();
$('#backupFile').onchange=async e=>{
 try{
  if(!localLogin)throw Error('Sign in first.');
  const f=e.target.files[0];if(!f)return;if(f.size>100*1024*1024)throw Error('Backup too large.');
  const b=JSON.parse(await f.text());
  if(b.format!=='mohit-portfolio-backup-v1'||!b.portfolio?.profile||!Array.isArray(b.portfolio.items)||b.portfolio.items.length>200)throw Error('Invalid backup.');
  const p={};for(const k of Object.keys(SEED.profile))p[k]=clean(b.portfolio.profile[k],['bio','skills','learningSkills'].includes(k)?2000:250);
  if(!p.name)throw Error('Backup has no name.');
  if(b.portfolio.profile.resume&&b.portfolio.profile.resume.type==='application/pdf')p.resume=fileRecord(b.portfolio.profile.resume);
  const items=b.portfolio.items.map(i=>{
   const item={id:uid()};for(const [k,n] of [['title',170],['type',30],['status',30],['org',140],['date',40],['description',1500],['link',1500]])item[k]=clean(i[k],n);
   if(!item.title||!allowedTypes.includes(item.type)||!allowedStatuses.includes(item.status))throw Error('Backup includes an invalid record.');
   if(i.file)item.file=fileRecord(i.file);return item
  });
  if(!confirm('Replace your current portfolio and local inbox with this backup?'))return;
  const next=copy(localState);next.portfolio={profile:p,items};
  next.messages=Array.isArray(b.messages)?b.messages.slice(0,500).map(m=>({id:uid(),name:clean(m.name,100),email:clean(m.email,200),subject:clean(m.subject,160),message:clean(m.message,2000),created:clean(m.created,100)})):[];
  await saveState(next);await refresh();tab(false);note('Backup restored.');
 }catch(err){note(err.message,true)}finally{e.target.value=''}
}
// Resume is generated locally from the current portfolio. A user-uploaded PDF takes priority.
function resumeSections(){
 const p=data.profile, items=data.items;
 const blocks=[{title:'PROFILE',lines:[p.bio||p.role]},{title:'EDUCATION',lines:[p.education,p.college].filter(Boolean)},{title:'TECHNICAL SKILLS',lines:[p.skills].filter(Boolean)}];
 for(const [kind,title] of [['Experience','EXPERIENCE'],['Project','PROJECTS'],['Certificate','CERTIFICATIONS'],['Achievement','LEARNING ACHIEVEMENTS']]){
  const list=items.filter(i=>i.type===kind);
  if(list.length)blocks.push({title,lines:list.map(i=>i.title+(i.org?' | '+i.org:'')+(i.status==='In progress'?' (In progress)':'')+(kind!=='Certificate'&&i.description?' — '+i.description:''))})
 }
 return blocks
}
function resumePreview(){
 if(!data)return;
 const p=data.profile;
 $('#resumePaper').innerHTML='<h2>'+esc(p.name)+'</h2><p><strong>'+esc(p.role)+'</strong></p><p>'+esc([p.location,p.email,p.phone,p.github,p.linkedin].filter(Boolean).join(' | '))+'</p>'+resumeSections().map(b=>'<h3>'+esc(b.title)+'</h3>'+b.lines.map(x=>'<p>'+esc(x)+'</p>').join('')).join('');
 $('#resumeSource').textContent=p.resume?'Your uploaded PDF is used for downloads.':'Resume is generated from your current profile, skills and projects.';
}
function pdfSafe(s){return String(s||'').replace(/[–—]/g,'-').replace(/[‘’]/g,"'").replace(/[“”]/g,'"').replace(/[^\x20-\x7e]/g,' ').replace(/([\\()])/g,'\\$1')}
function pdfWrap(s,max=92){
 const words=String(s||'').replace(/[–—]/g,'-').split(/\s+/),out=[];let line='';
 for(let word of words){while(word.length>max){if(line){out.push(line);line=''}out.push(word.slice(0,max));word=word.slice(max)}
 if((line+' '+word).trim().length>max){out.push(line);line=word}else line=(line+' '+word).trim()}
 if(line)out.push(line);return out
}
function buildResumePDF(){
 const p=data.profile;let pages=[],lines=[],y=790;
 const emit=(text,size=10,bold=false)=>{if(y<49){pages.push(lines.join('\n'));lines=[];y=790}lines.push('BT /'+(bold?'F2':'F1')+' '+size+' Tf 1 0 0 1 49 '+y+' Tm ('+pdfSafe(text)+') Tj ET');y-=size+5};
 emit(p.name,25,true);emit(p.role,12,true);pdfWrap([p.location,p.email,p.phone,p.github,p.linkedin].filter(Boolean).join(' | '),94).forEach(t=>emit(t,9));y-=4;
 for(const block of resumeSections()){if(y<100){pages.push(lines.join('\n'));lines=[];y=790}y-=8;emit(block.title,11,true);block.lines.forEach(l=>{pdfWrap(l,92).forEach(t=>emit(t,10));y-=2})}
 if(lines.length)pages.push(lines.join('\n'));
 const objs=['','<< /Type /Catalog /Pages 2 0 R >>','','<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>','<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>'];
 const kids=[];for(const page of pages){const pi=objs.length,ci=pi+1;kids.push(pi+' 0 R');objs.push('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents '+ci+' 0 R >>');objs.push('<< /Length '+page.length+' >>\nstream\n'+page+'\nendstream')}
 objs[2]='<< /Type /Pages /Count '+kids.length+' /Kids [ '+kids.join(' ')+' ] >>';let pdf='%PDF-1.4\n',positions=[0];
 for(let i=1;i<objs.length;i++){positions.push(pdf.length);pdf+=i+' 0 obj\n'+objs[i]+'\nendobj\n'}
 const xref=pdf.length;pdf+='xref\n0 '+objs.length+'\n0000000000 65535 f \n'+positions.slice(1).map(x=>String(x).padStart(10,'0')+' 00000 n \n').join('')+'trailer\n<< /Size '+objs.length+' /Root 1 0 R >>\nstartxref\n'+xref+'\n%%EOF';
 return new Blob([pdf],{type:'application/pdf'})
}
function downloadResume(){
 if(!data)return;
 const p=data.profile, uploaded=p.resume;
 const u=uploaded?fileURL(uploaded):URL.createObjectURL(buildResumePDF());
 const a=document.createElement('a');a.href=u;a.download=uploaded?uploaded.name:(p.name.replace(/[^a-z0-9]+/gi,'_')+'_Resume.pdf');a.click();
 if(!uploaded)setTimeout(()=>URL.revokeObjectURL(u),1000)
}
function openResume(){
 if(!data)return;
 if(data.profile.resume){const a=document.createElement('a');a.href=fileURL(data.profile.resume);a.target='_blank';a.rel='noopener';a.click();return}
 resumePreview();$('#resumeDialog').showModal()
}
$('#resumeView').onclick=openResume;$('#resumeDownload').onclick=downloadResume;$('#resumeClose').onclick=()=>$('#resumeDialog').close();$('#resumeModalDownload').onclick=downloadResume;
$('#heroResume').onclick=openResume;$('#resumeUpload').onclick=()=>$('#resumeFile').click();
$('#resumeFile').onchange=async e=>{try{
 const f=e.target.files[0];if(!f)return;if(f.type!=='application/pdf'||f.size>8*1024*1024)throw Error('Choose a PDF up to 8 MB.');
 const content=await new Promise((resolve,reject)=>{const r=new FileReader();r.onload=()=>resolve(r.result.split(',')[1]);r.onerror=reject;r.readAsDataURL(f)});
 await api('/api/resume',{method:'POST',body:JSON.stringify({file:{name:f.name,type:f.type,content}})});await refresh();note('Resume PDF saved.')
}catch(e){note(e.message,true)}finally{$('#resumeFile').value=''}};
$('#resumeRemove').onclick=async()=>{if(!confirm('Remove your uploaded resume and use the generated version?'))return;try{await api('/api/resume',{method:'POST',body:JSON.stringify({remove:true})});await refresh();note('Generated resume restored.')}catch(e){note(e.message,true)}};

// Direct homepage: no splash screen or delay.
const motionDisabled=matchMedia('(prefers-reduced-motion: reduce)').matches;
document.documentElement.classList.add('intro-finished');
if(!motionDisabled)document.documentElement.classList.add('motion-ready');
const motionControl=$('#motionControl');
let manualMotionPause=false;
function applyMotionPreference(){
 const paused=manualMotionPause||matchMedia('(prefers-reduced-motion: reduce)').matches;
 document.documentElement.classList.toggle('motion-paused',paused);
 motionControl.setAttribute('aria-pressed',String(paused));
 motionControl.disabled=matchMedia('(prefers-reduced-motion: reduce)').matches;
 motionControl.setAttribute('aria-label',motionControl.disabled?'Animations disabled by system preference':paused?'Resume animations':'Pause animations');
 motionControl.title=motionControl.getAttribute('aria-label');
 motionControl.querySelector('.motion-icon').textContent=paused?'▶':'Ⅱ';
 if(paused)resetPortraitTilt();
}
motionControl.addEventListener('click',()=>{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;manualMotionPause=!manualMotionPause;applyMotionPreference()});
const motionPreference=matchMedia('(prefers-reduced-motion: reduce)');
if(motionPreference.addEventListener)motionPreference.addEventListener('change',applyMotionPreference);
applyMotionPreference();
let revealObserver=null;
function activateReveals(){
 if(motionDisabled||typeof IntersectionObserver==='undefined')return;
 if(!revealObserver)revealObserver=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('revealed');revealObserver.unobserve(entry.target)}})},{threshold:.09,rootMargin:'0px 0px -20px 0px'});
 document.querySelectorAll('.section-head,.focus-grid>div,.skill-tile,.project,.resume-box,.contact-form,.stats,.experience-card,.about-details,.profile-panel').forEach((el,i)=>{
  if(el.classList.contains('reveal-item'))return;el.classList.add('reveal-item');el.style.setProperty('--delay',((i%4)*70)+'ms');revealObserver.observe(el)
 })
}
function updateScrollMeter(){const max=document.documentElement.scrollHeight-innerHeight;$('#scrollMeter').style.width=(max>0?Math.min(100,scrollY/max*100):0)+'%'}
window.addEventListener('scroll',updateScrollMeter,{passive:true});window.addEventListener('resize',updateScrollMeter);updateScrollMeter();

refresh().catch(err=>{$('#bio').textContent='Portfolio data could not load. Please refresh.';console.error(err)});
