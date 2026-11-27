const LED=[['Date','dt','d'],['Particulars','p','a'],['Ref.','r','t'],['Debit','d','n'],['Credit','c','n'],['Balance','b','=run:d:c']];
const EF=[['Entity Name','en'],['Fund Cluster','fc']];
const F={
dsl:{n:'Daily Sales Ledger',a:'Shop Record',id:['dt','sh'],S:[
['f',3,[['Date','dt','d'],['Shift / Cashier','sh'],['Branch','br']]],
['T','rows',15,[['Product','p','t'],['Size','sz','s:Regular|Medium|Large'],['Qty','q','n'],['Unit Price','uc','n'],['Amount','am','=mul:q:uc'],['Payment','pm','s:Cash|GCash|Maya|Card']],['q','am']],
['f',3,[['Total Sales','ts','=sum:rows:am'],['Cash Counted','cc','n'],['Remarks','rm','a']]]]},
sl:{n:'Subsidiary Ledger',a:'Appendix 6',id:['ac'],S:[['f',2,EF],['f',2,[['Account of','ac'],['GL Account Code','gl'],['Office/Address','ad'],['SL Account Code','sl'],['Contact Person','cp'],['Contact Number/Email Address','cn']]],['T','rows',15,LED,['d','c']]]},
gl:{n:'General Ledger',a:'Appendix 5',id:['at'],S:[['f',2,[...EF,['Account Title','at'],['UACS Object Code','uc']]],['T','rows',15,LED,['d','c']]]},
dv:{n:'Disbursement Voucher',a:'Appendix 32',id:['dv','py'],S:[
['f',2,[...EF,['Date','dt','d'],['DV No.','dv'],['Mode of Payment','mp','s:MDS Check|Commercial Check|ADA|Others'],['If Others, specify','mo'],['Payee','py'],['TIN/Employee No.','tn'],['ORS/BURS No.','or'],['Address','ad']]],
['T','rows',6,[['Particulars','p','a'],['Responsibility Center','rc','t'],['MFO/PAP','mf','t'],['Amount','a','n']],['a']],
['f',1,[['Amount Due','due','=sum:rows:a']]],
['h','A. Certified: Expenses/Cash Advance necessary, lawful and incurred under my direct supervision'],
['f',2,[['Printed Name of Supervisor','sn'],['Designation','sd']]],
['h','B. Accounting Entry'],['T','acct',4,[['Account Title','at','t'],['UACS Code','uc','t'],['Debit','d','n'],['Credit','c','n']],['d','c']],
['h','C. Certified'],
['f',1,[['Cash available','k1','k'],['Subject to Authority to Debit Account (when applicable)','k2','k'],['Supporting documents complete and amount claimed proper','k3','k']]],
['f',3,[['Printed Name (Head, Accounting Unit/Authorized Representative)','cn'],['Position','cp'],['Date','cd','d']]],
['h','D. Approved for Payment'],
['f',3,[['Printed Name (Agency Head/Authorized Representative)','an'],['Position','ap'],['Date','ad2','d']]],
['h','E. Receipt of Payment'],
['f',3,[['Check/ADA No.','ch'],['Date','chd','d'],['Bank Name & Account Number','bk'],['Printed Name','rn'],['Date','rd','d'],['JEV No.','jv'],['JEV Date','jd','d'],['Official Receipt No. & Date/Other Documents','orr']]]]},
jev:{n:'Journal Entry Voucher',a:'Appendix 36',id:['jev'],S:[['f',2,[...EF,['JEV No.','jev'],['Date','dt','d']]],
['T','rows',15,[['Responsibility Center','rc','t'],['Accounts and Explanation','p','a'],['UACS Object Code','uc','t'],['P','pr','t'],['Debit','d','n'],['Credit','c','n']],['d','c']],
['f',2,[['Prepared by (Accounting Personnel)','pb'],['Certified Correct (Head, Accounting Division/Unit)','cc']]]]},
lr:{n:'Liquidation Report',a:'Appendix 44',id:['sn','pc'],S:[
['f',3,[['Period Covered','pc'],['Serial No.','sn'],['Date','dt','d'],...EF,['Responsibility Center Code','rc']]],
['T','rows',12,[['Particulars','p','a'],['Amount','a','n']],['a']],
['f',2,[['TOTAL AMOUNT SPENT','sp','=sum:rows:a'],['Cash Advance per DV No.','dvn'],['DTD','dvd','d'],['Amount of Cash Advance','ca','n'],['Amount Refunded per OR No.','orn'],['DTD','ord','d'],['Amount Refunded','rf','n'],['AMOUNT TO BE REIMBURSED','rb','=lr']]],
['h','Certifications'],
['f',3,[['A. Claimant (Signature over Printed Name)','a1'],['B. Immediate Supervisor','b1'],['C. Head, Accounting Division/Unit','c1'],['Date','a2','d'],['Date','b2','d'],['Date','c2','d'],['JEV No.','jv']]]]},
slc:{n:'Supplies Ledger Card',a:'Appendix 57',id:['it','ic'],S:[['f',2,[...EF,['Item','it'],['Item Code','ic'],['Description','ds'],['Re-order Point','rp'],['Unit of Measurement','um']]],
['T','rows',20,[['Date','dt','d'],['Reference','rf','t'],['Receipt Qty.','rq','n'],['Receipt Unit Cost','ru','n'],['Receipt Total Cost','rt','=mul:rq:ru'],['Issue Qty.','iq','n'],['Issue Unit Cost','iu','n'],['Issue Total Cost','xt','=mul:iq:iu'],['Balance Qty.','bq','=run:rq:iq'],['Balance Unit Cost','bu','=div:bt:bq'],['Balance Total Cost','bt','=run:rt:xt'],['No. of Days to Consume','nd','n']],['rq','rt','iq','xt']]]},
sc:{n:'Stock Card',a:'Appendix 58',id:['it','sn'],S:[['f',2,[...EF,['Item','it'],['Stock No.','sn'],['Description','ds'],['Re-order Point','rp'],['Unit of Measurement','um']]],
['T','rows',15,[['Date','dt','d'],['Reference','rf','t'],['Receipt Qty.','r','n'],['Issue Qty.','i','n'],['Issue Office','of','t'],['Balance Qty.','b','=run:r:i'],['No. of Days to Consume','nd','n']],['r','i']]]},
pr:{n:'Purchase Request',a:'Appendix 60',id:['pn','pu'],S:[['f',2,[...EF,['Office/Section','os'],['PR No.','pn'],['Responsibility Center Code','rc'],['Date','dt','d']]],
['T','rows',12,[['Stock/Property No.','sp','t'],['Unit','u','t'],['Item Description','p','a'],['Quantity','q','n'],['Unit Cost','uc','n'],['Total Cost','tc','=mul:q:uc']],['tc']],
['f',1,[['Purpose','pu','a']]],
['f',2,[['Requested by (Printed Name)','rn'],['Approved by (Printed Name)','an'],['Designation','rd'],['Designation','ad']]]]},
po:{n:'Purchase Order',a:'Appendix 61',id:['pn','su'],S:[['f',2,[['Entity Name','en'],['P.O. No.','pn'],['Supplier','su'],['Date','dt','d'],['Address','ad'],['Mode of Procurement','mp'],['TIN','ti']]],
['f',2,[['Place of Delivery','pd'],['Delivery Term','dtm'],['Date of Delivery','dd','d'],['Payment Term','pt']]],
['T','rows',10,[['Stock/Property No.','sp','t'],['Unit','u','t'],['Description','p','a'],['Quantity','q','n'],['Unit Cost','uc','n'],['Amount','am','=mul:q:uc']],['am']],
['f',1,[['Total Amount in Words','tw']]],
['h','In case of failure to make the full delivery within the time specified, a penalty of one-tenth (1/10) of one percent for every day of delay shall be imposed on the undelivered item/s.'],
['f',2,[['Conforme: Printed Name of Supplier','sn'],['Very truly yours: Authorized Official','ao'],['Date','sd','d'],['Designation','ds']]],
['f',2,[...EF.slice(1),['Funds Available','fa'],['ORS/BURS No.','ob'],['Date of the ORS/BURS','od','d'],['Amount','oa','n'],['Chief Accountant/Head, Accounting Division/Unit','ca']]]]}
};
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
$('#today').textContent=new Date().toLocaleDateString('en-PH',{weekday:'short',year:'numeric',month:'short',day:'numeric'});
const num=x=>parseFloat(x)||0,fmt=x=>x.toLocaleString('en-PH',{minimumFractionDigits:2,maximumFractionDigits:2});
let DB=[],cur,pg,SHOP={};
const TD=new Date(Date.now()-new Date().getTimezoneOffset()*6e4).toISOString().slice(0,10);
const CFG=window.TEMTOPIA_CONFIG||{},LS='acctforms',LSS='temtopia_shop';
const SB=(CFG.supabaseUrl&&CFG.supabaseKey&&window.supabase)?supabase.createClient(CFG.supabaseUrl,CFG.supabaseKey):null;
const row=r=>({id:r.id,form:r.f,v:r.v,t:r.t,updated_at:new Date(r.u||Date.now()).toISOString()});
function lsSave(){try{localStorage.setItem(LS,JSON.stringify(DB))}catch(e){}}
async function save(rs){rs=[].concat(rs);if(!SB)return lsSave();const{error}=await SB.from('records').upsert(rs.map(row));if(error)throw error}
async function remove(rs){rs=[].concat(rs);if(!SB)return lsSave();if(!rs.length)return;const{error}=await SB.from('records').delete().in('id',rs.map(r=>r.id));if(error)alert('Delete failed: '+error.message)}
let t2;function saveShop(){clearTimeout(t2);t2=setTimeout(async()=>{if(!SB){try{localStorage.setItem(LSS,JSON.stringify(SHOP))}catch(e){}return}await SB.from('records').upsert({id:'shop',form:'_shop',v:SHOP,t:{},updated_at:new Date().toISOString()})},500)}
async function loadAll(){
 if(!SB){try{DB=JSON.parse(localStorage.getItem(LS)||'[]');SHOP=JSON.parse(localStorage.getItem(LSS)||'{}')}catch(e){}return}
 const{data,error}=await SB.from('records').select('*');if(error)throw error;
 DB=[];data.forEach(x=>{if(x.form=='_shop')SHOP=x.v||{};else DB.push({id:x.id,f:x.form,v:x.v||{},t:x.t||{},u:Date.parse(x.updated_at)})})}
function blank(f){return{id:Date.now()+''+Math.random().toString(36).slice(2,5),f,v:pre(f),t:{},u:0}}
function pre(f){const j=JSON.stringify(F[f].S),v={};if(j.includes('"en"')){v.en=SHOP.name||'TEMTOPIA';if(SHOP.fc)v.fc=SHOP.fc}if(j.includes('"dt"'))v.dt=TD;return v}
function ctl(t,a){
 if(t=='d')return`<input type=date ${a}>`;
 if(t=='n')return`<input type=number step=any inputmode=decimal ${a}>`;
 if(t=='a')return`<textarea rows=1 ${a}></textarea>`;
 if(t=='k')return`<input type=checkbox ${a}>`;
 if(t&&t[0]=='s')return`<select ${a}><option></option>${t.slice(2).split('|').map(o=>`<option>${o}</option>`).join('')}</select>`;
 if(t&&t[0]=='=')return`<input readonly class=ro ${a}>`;
 return`<input ${a}>`}
function tbl(s){
 const[,k,n,cols,sum]=s,rows=cur.t[k]=cur.t[k]||[];
 while(rows.length<n)rows.push({});
 let h=`<div class=tw><table><thead><tr>${cols.map(c=>`<th>${c[0]}</th>`).join('')}<th class=no></th></tr></thead><tbody>`;
 rows.forEach((r,i)=>{h+='<tr>'+cols.map(c=>`<td>${ctl(c[2],`data-t=${k} data-i=${i} data-c=${c[1]}`)}</td>`).join('')+`<td class=no><button class=x data-del="${k}:${i}">×</button></td></tr>`});
 h+='</tbody>';
 if(sum){const f=cols.findIndex(c=>sum.includes(c[1]));h+=`<tfoot><tr><td colspan=${f}><b>Totals</b></td>`+cols.slice(f).map(c=>`<td>${sum.includes(c[1])?`<b data-sum="${k}:${c[1]}"></b>`:''}</td>`).join('')+'<td class=no></td></tr></tfoot>'}
 return h+`</table></div><button class="no b" data-add=${k}>+ Add row</button>`}
function build(){
 const f=F[cur.f];let h=`<div class=ap>${f.a}</div><h2>${f.n.toUpperCase()}</h2>`;
 f.S.forEach(s=>{
  if(s[0]=='h')h+=`<div class=hd>${s[1]}</div>`;
  else if(s[0]=='f')h+=`<div class=g style="--c:${s[1]}">`+s[2].map(x=>`<label class="${x[2]=='k'?'ck':''}"><span>${x[0]}</span>${ctl(x[2],`data-k=${x[1]}`)}</label>`).join('')+'</div>';
  else h+=tbl(s)});
 $('#paper').innerHTML=h;
 $$('[data-k]').forEach(e=>setv(e,cur.v[e.dataset.k]));
 $$('[data-t]').forEach(e=>setv(e,(cur.t[e.dataset.t][e.dataset.i]||{})[e.dataset.c]));
 calc();fit();document.title=f.n}
function setv(e,v){if(e.type=='checkbox')e.checked=!!v;else e.value=v??''}
function fit(){$$('textarea').forEach(t=>{t.style.height='auto';t.style.height=t.scrollHeight+'px'})}
function calc(){
 const f=F[cur.f];
 f.S.forEach(s=>{
  if(s[0]=='T'){
   const[,k,,cols,sum]=s,run={};
   cur.t[k].forEach((r,i)=>[...cols.filter(c=>!/^=div/.test(c[2]||'')),...cols.filter(c=>/^=div/.test(c[2]||''))].forEach(c=>{
    if(c[2]&&c[2][0]=='='){
     const p=c[2].split(':'),a=r[p[1]]??'',b=r[p[2]]??'',has=a!==''||b!=='';
     let v;
     if(p[0]=='=mul')v=num(a)*num(b);else if(p[0]=='=div')v=num(b)?num(a)/num(b):0;
     else{run[c[1]]=(run[c[1]]||0)+num(a)-num(b);v=run[c[1]]}
     r[c[1]]=has?v:'';
     const el=$(`[data-t=${k}][data-i="${i}"][data-c=${c[1]}]`);if(el)el.value=has?fmt(v):''}}));
   (sum||[]).forEach(c=>{const el=$(`[data-sum="${k}:${c}"]`);if(el)el.textContent=fmt(cur.t[k].reduce((a,r)=>a+num(r[c]),0))})}
  else if(s[0]=='f')s[2].forEach(x=>{
   if(x[2]&&x[2][0]=='='){
    const p=x[2].split(':');let v;
    if(p[0]=='=sum')v=cur.t[p[1]].reduce((a,r)=>a+num(r[p[2]]),0);
    else v=num(cur.v.sp)-num(cur.v.ca)+num(cur.v.rf);
    cur.v[x[1]]=v;$(`[data-k=${x[1]}]`).value=fmt(v)}})})}
function title(r){const f=F[r.f];return f.id.map(k=>r.v[k]).filter(Boolean).join(' · ')||'Untitled'}
let tm;
function touch(){
 cur.u=Date.now();if(!DB.includes(cur))DB.unshift(cur);
 $('#st').textContent='Saving shop record…';clearTimeout(tm);
 tm=setTimeout(async()=>{try{await save(cur);$('#st').textContent='Saved '+new Date().toLocaleTimeString()+(SB?' to database':'')}catch(e){$('#st').textContent='Save failed: '+(e.message||e)}list()},400)}
document.addEventListener('input',e=>{
 const d=e.target.dataset;
 if(d.k)cur.v[d.k]=e.target.type=='checkbox'?e.target.checked:e.target.value;
 else if(d.t)cur.t[d.t][d.i][d.c]=e.target.value;else return;
 calc();if(e.target.tagName=='TEXTAREA')fit();touch()});
document.addEventListener('click',e=>{
 const d=e.target.dataset;
 if(d.add){cur.t[d.add].push({});build();touch()}
 if(d.del){const[k,i]=d.del.split(':');cur.t[k].splice(+i,1);build();touch()}});
function vals(r){return[...Object.values(r.v),...Object.values(r.t).flat().flatMap(Object.values)].map(String)}
function list(){
 const q=$('#q').value.toLowerCase().trim().split(/\s+/).filter(Boolean),fl=$('#flt').value;
 const res=DB.filter(r=>PG[pg].f.includes(r.f)&&(!fl||r.f==fl)&&q.every(w=>(vals(r).join('\n')+F[r.f].n).toLowerCase().includes(w)));
 $('#list').innerHTML=res.length?res.map(r=>{
  const m=q.length?vals(r).find(x=>x.toLowerCase().includes(q[0])):'';
  return`<li data-id="${r.id}" class="${r===cur?'on':''}"><b>${F[r.f].n}</b><small>${esc(title(r))}</small>${m?`<small>match: ${esc(m.slice(0,40))}</small>`:''}</li>`}).join(''):'<li style="cursor:default;opacity:.6">No saved records</li>'}
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

const PG={
dashboard:{u:'index.html',t:'TEMTOPIA Dashboard',s:'Overview of shop activity, sales, and records.',i:'🏠',m:'Dashboard',f:[]},
sales:{u:'sales.html',t:'Sales Management',s:'Daily sales ledger, sales history, and transactions.',i:'₱',m:'Sales Management',f:['dsl']},
accounting:{u:'accounting.html',t:'Accounting',s:'General Ledger, Subsidiary Ledger, and Journal Entries.',i:'📒',m:'Accounting',f:['gl','sl','jev']},
inventory:{u:'inventory.html',t:'Inventory',s:'Supplies Ledger, Stock Card, and Purchase Orders.',i:'📦',m:'Inventory',f:['slc','sc','po']},
other:{u:'other.html',t:'Other Forms',s:'Disbursement Vouchers, Purchase Requests, and Liquidation Reports.',i:'🧾',m:'Other Forms',f:['dv','pr','lr']},
settings:{u:'settings.html',t:'Settings & Backup',s:'Shop information, data export, and data restoration.',i:'⚙️',m:'Settings & Backup',f:[]}};
$('#nav').innerHTML=Object.entries(PG).map(([k,p])=>`<a href="${p.u}" data-p=${k}><i>${p.i}</i>${p.m}</a>`).join('');
function route(){
 pg=document.body.dataset.page;const P=PG[pg];
 $$('#nav a').forEach(a=>a.classList.toggle('on',a.dataset.p==pg));
 $('#bt').textContent=P.t;$('#bs').textContent=P.s;$('#bi').textContent=P.i;$('#st').textContent='';
 document.title='TEMTOPIA — '+P.t;scrollTo(0,0);
 const v=$('#view');
 if(pg=='dashboard')return dash(v);
 if(pg=='settings')return sett(v);
 v.innerHTML=`<div class="bar no">${P.f.map(k=>`<button class=p data-n=${k}>+ New ${F[k].n}</button>`).join('')}</div>
<div class="rec no"><div class=bar><input class=q id=q type=search placeholder="Search saved records…"><select id=flt><option value="">All ${P.t.toLowerCase()} forms</option>${P.f.map(k=>`<option value=${k}>${F[k].n}</option>`).join('')}</select></div><ul id=list></ul></div>
<div class="bar no"><button class=p id=pr>Print / Save PDF</button><button id=dup>Duplicate</button><button id=del>Delete</button></div><div class=paper id=paper></div>`;
 const o=sessionStorage.getItem('tt_open');if(o){sessionStorage.removeItem('tt_open');cur=DB.find(r=>r.id==o)||cur}
 if(!cur||!P.f.includes(cur.f))cur=blank(P.f[0]);
 build();list();$('#q').oninput=$('#flt').onchange=list}
function dash(v){
 const by=f=>DB.filter(r=>r.f==f),sum=(a,fn)=>a.reduce((x,r)=>x+fn(r),0),dsl=by('dsl');
 const sales=sum(dsl,r=>num(r.v.ts)),today=sum(dsl.filter(r=>r.v.dt==TD),r=>num(r.v.ts));
 const dv=sum(by('dv'),r=>num(r.v.due)),po=sum(by('po'),r=>sum(r.t.rows||[],x=>num(x.am)));
 const C=[['Today’s Sales','₱'+fmt(today)],['Total Sales','₱'+fmt(sales)],['Disbursements','₱'+fmt(dv)],['Purchase Orders','₱'+fmt(po)],['Records Saved',DB.length]];
 const recent=[...DB].sort((a,b)=>b.u-a.u).slice(0,6);
 v.innerHTML=`<div class=cards>${C.map(c=>`<div class=card><small>${c[0]}</small><b>${c[1]}</b></div>`).join('')}</div>
<div class=two><div><h3>Records by section</h3>${Object.entries(PG).filter(([k,p])=>p.f.length).map(([k,p])=>`<a class=row href="${p.u}"><span>${p.i} ${p.m}</span><b>${sum(p.f,f=>by(f).length)}</b></a>`).join('')}</div>
<div class=rec><h3>Recently updated</h3><ul style="display:block;max-height:none">${recent.length?recent.map(r=>`<li data-id="${r.id}"><b>${F[r.f].n}</b><small>${esc(title(r))}</small></li>`).join(''):'<li style="cursor:default;opacity:.6">No saved records yet. Open a section to create one.</li>'}</ul></div></div>`}

function sett(v){
 v.innerHTML=`<div class=paper style="min-height:0"><h2>SHOP INFORMATION</h2><div class=g style="--c:2">${[['Shop Name','name'],['Address','addr'],['Owner / Proprietor','own'],['TIN','tin'],['Default Fund Cluster','fc']].map(x=>`<label><span>${x[0]}</span><input data-s=${x[1]} value="${esc(SHOP[x[1]]||'')}"></label>`).join('')}</div>
<p class=ap style="text-align:left">Shop name and fund cluster pre-fill new forms.</p>
<h2>BACKUP &amp; RESTORE</h2><p>${DB.length} record(s) saved ${SB?'in your database':'in this browser'}. Export a backup file regularly, and restore it here or on another device.</p>
<div class=bar><button class=p id=ex>Export backup (.json)</button><button id=im>Restore from backup…</button><input type=file id=fi accept=".json,application/json" hidden><button id=cl class=x style="padding:9px 13px">Delete all records</button></div>
</div>`}
document.addEventListener('input',e=>{const k=e.target.dataset.s;if(k){SHOP[k]=e.target.value;saveShop()}});
document.addEventListener('click',e=>{
 const t=e.target,id=t.id,li=t.closest('li[data-id]');
 if(t.dataset.n){cur=blank(t.dataset.n);build();list();$('#st').textContent='New (unsaved)';scrollTo(0,0)}
 if(li){cur=DB.find(r=>r.id==li.dataset.id);const k=Object.keys(PG).find(k=>PG[k].f.includes(cur.f));if(k!=pg){sessionStorage.setItem('tt_open',cur.id);location.href=PG[k].u}else{build();list();$('#st').textContent='';scrollTo(0,0)}}
 if(id=='pr')print();
 if(id=='so')SB.auth.signOut().then(()=>location.reload());
 if(id=='dup'){const c=blank(cur.f);c.v=JSON.parse(JSON.stringify(cur.v));c.t=JSON.parse(JSON.stringify(cur.t));cur=c;build();touch()}
 if(id=='del'){if(!confirm('Delete this record?'))return;const g=cur;DB=DB.filter(r=>r!==g);remove(g);cur=blank(cur.f);build();list();$('#st').textContent='Record deleted'}
 if(id=='ex'){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({app:'temtopia',version:1,shop:SHOP,records:DB},null,1)],{type:'application/json'}));a.download='temtopia-backup-'+TD+'.json';a.click()}
 if(id=='im')$('#fi').click();
 if(id=='cl'&&confirm('Delete ALL saved records? Export a backup first if unsure.')){const g=DB;DB=[];cur=null;remove(g);route()}});
document.addEventListener('change',e=>{
 if(e.target.id!='fi'||!e.target.files[0])return;
 e.target.files[0].text().then(tx=>{try{
  const d=JSON.parse(tx),rs=Array.isArray(d)?d:d.records;if(!Array.isArray(rs)||rs.some(r=>!F[r.f]))throw 0;
  if(!confirm('Restore '+rs.length+' record(s)? Records with the same ID will be replaced.'))return;
  rs.forEach(r=>{r.v=r.v||{};r.t=r.t||{};const i=DB.findIndex(x=>x.id==r.id);if(i<0)DB.push(r);else DB[i]=r});
  if(d.shop){SHOP=Object.assign(SHOP,d.shop);saveShop()}
  save(rs);saveShop();cur=null;route();alert('Restore complete.')}catch(x){alert('That file is not a valid TEMTOPIA backup.')}})});
function showLogin(){
 document.body.insertAdjacentHTML('beforeend','<div id="lg"><form class="lgbox" id="lf" novalidate><img class="lglogo" src="assets/logo.png" alt="TEMTOPIA"><p>Sign in to open your ledger.</p><input id="le" type="email" placeholder="Email" autocomplete="username"><div class="pw"><input id="lp" type="password" placeholder="Password" autocomplete="current-password"><button type="button" id="lt">Show</button></div><p id="lm" role="alert"></p><button type="submit" id="ls">Sign in</button></form></div>');
 $('#lt').onclick=()=>{const p=$('#lp'),h=p.type=='password';p.type=h?'text':'password';$('#lt').textContent=h?'Hide':'Show'};
 $('#lf').onsubmit=async e=>{
  e.preventDefault();const m=$('#lm'),b=$('#ls'),em=$('#le').value.trim(),pw=$('#lp').value;
  if(!em||!pw){m.textContent='Enter your email and password.';return}
  b.disabled=true;b.textContent='Signing in…';m.textContent='';
  try{const{error}=await SB.auth.signInWithPassword({email:em,password:pw});if(error)throw error;$('#lg').remove();boot();return}
  catch(x){m.textContent=(x&&x.message)||'Could not sign in. Check your internet and the keys in assets/config.js.'}
  b.disabled=false;b.textContent='Sign in'}}
async function boot(){
 try{await loadAll()}catch(e){$('#bt').textContent=PG[pg].t;$('#bs').textContent=PG[pg].s;$('#bi').textContent=PG[pg].i;$('#view').innerHTML='<div class=card><b>Could not load data</b><small>'+esc(e.message||e)+'</small></div>';return}
 if(SB&&!$('#so'))$('#nav').insertAdjacentHTML('afterend','<button id=so style="margin:0 8px 14px">Sign out</button>');
 route()}
$('#mode').textContent=SB?'Connected to your database. Records are saved online.':(CFG.supabaseUrl&&!window.supabase?'Could not load the database library (check your internet). Records are NOT being saved online.':'Offline mode: records are saved in this browser only. Add your database keys in assets/config.js.');
(async()=>{if(SB){const{data}=await SB.auth.getSession();if(!data.session)return showLogin()}boot()})();
