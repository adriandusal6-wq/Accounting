const LED=[['Date','dt','d'],['Particulars','p','a'],['Ref.','r','t'],['Debit','d','n'],['Credit','c','n'],['Balance','b','=run:d:c']];
const EF=[['Entity Name','en'],['Fund Cluster','fc']];
const F={
dsl:{n:'Daily Sales Ledger',a:'Shop Record',id:['dt','sh'],S:[
['f',3,[['Date','dt','d'],['Shift / Cashier','sh'],['Branch','br']]],
['T','rows',15,[['Product','p','t'],['Size','sz','s:Regular|Medium|Large'],['Qty','q','n'],['Unit Price','uc','n'],['Amount','am','=mul:q:uc'],['Payment','pm','s:Cash|GCash|Maya|Card']],['q','am']],
['f',3,[['Total Sales','ts','=sum:rows:am'],['Cash Counted','cc','n'],['Remarks','rm','a']]]]},
sl:{n:'Subsidiary Ledger',a:'Appendix 6',id:['ac'],S:[['f',2,EF],['f',2,[['Account of','ac'],['GL Account Code','gl'],['Office/Address','ad'],['SL Account Code','sl'],['Contact Person','cp'],['Contact Number/Email Address','cn']]],['T','rows',15,LED,['d','c']]]},
gl:{n:'General Ledger',a:'Appendix 5',id:['at'],S:[['f',2,[...EF,['Account Title','at'],['UACS Object Code','uc']]],['T','rows',15,LED,['d','c']]]},
dv:{n:'Disbursement Voucher',a:'Appendix 32',coa:1,id:['dv','py'],S:[
['B',12,[
['Entity Name','en','',81,{r:3,c:1,b:1,cl:'enc',ft:'<div class=ttl>DISBURSEMENT VOUCHER</div>'}],['Fund Cluster :','fc','',19,{b:1}],
['Date :','dt','d',19,{i:1,b:1}],['DV No. :','dv','',19,{i:1,b:1}],
['Mode of Payment',null,'',11,{b:1,cl:'nbr'}],['',null,'',89,{cl:'nb',seg:[['mp','m:MDS Check|Commercial Check|ADA|Others'],'(Please specify)',['mo','']]}],
['Payee',null,'',11,{b:1}],['','py','',42],['TIN/Employee No.:','tn','',28,{i:1,cl:'nb'}],['ORS/BURS No.:','or','',19,{i:1,cl:'nb'}],
['Address',null,'',11,{b:1}],['','ad','',89]],'g100'],
['T','rows',5,[['Particulars','p','a',50],['Responsibility Center','rc','t',16],['MFO/PAP','mf','t',15],['Amount','a','n',19]]],
['B',12,[['Amount Due',null,'',50,{b:1,c:1}],['',null,'',16],['',null,'',15],['','due','=sum:rows:a',19]],'g100'],
['B',12,[['<b>A.</b>',null,'',3,{c:1}],['Certified: Expenses/Cash Advance necessary, lawful and incurred under my direct supervision.',null,'',97,{cl:'bl nb'}],
['','sn','',100,{c:1,cl:'sgf sgl',cap:'Printed Name, Designation and Signature of Supervisor'}]],'g100 nl'],
['B',12,[['<b>B.</b>',null,'',3,{c:1}],['Accounting Entry:',null,'',97,{cl:'bl nb'}]],'g100 nl'],
['T','acct',3,[['Account Title','at','t',53],['UACS Code','uc','t',15],['Debit','d','n',16],['Credit','c','n',16]]],
['B',12,[
['<b>C.</b>',null,'',3,{c:1,cl:'bb'}],['Certified:',null,'',50,{b:1,cl:'bl bb'}],['<b>D.</b>',null,'',3,{c:1,cl:'bl bb'}],['Approved for Payment',null,'',44,{b:1,cl:'bl bb'}],
['Cash available','k1','k',53,{i:1,cl:'nb'}],['',null,'',47,{r:3,cl:'bl'}],
['Subject to Authority to Debit Account (when applicable)','k2','k',53,{i:1,cl:'nb'}],
['Supporting documents complete and amount claimed proper','k3','k',53,{i:1,cl:'nb'}]],'g100 nl'],
['B',12,[
['Signature',null,'',11,{c:1}],['',null,'',42,{cl:'sgb'}],['Signature',null,'',12,{c:1}],['',null,'',35,{cl:'sgb'}],
['Printed Name',null,'',11,{c:1}],['','cn','',42],['Printed Name',null,'',12,{c:1}],['','an','',35],
['Position',null,'',11,{c:1}],['','cp','',42,{cap:'Head, Accounting Unit/Authorized Representative'}],['Position',null,'',12,{c:1}],['','ap','',35,{cap:'Agency Head/Authorized Representative'}],
['Date',null,'',11,{c:1}],['','cd','d',42],['Date',null,'',12,{c:1}],['','ad2','d',35]],'g100'],
['B',12,[
['<b>E.</b> Receipt of Payment',null,'',81,{b:1}],['JEV No.','jv','',19,{i:1,cl:'nb'}],
['Check/ ADA No. :',null,'',10],['','ch','',27],['Date :','chd','d',16,{i:1,cl:'nb'}],['Bank Name &amp; Account Number:','bk','',28,{cl:'nb'}],['Date','jd','d',19,{r:3,cl:'nb'}],
['Signature :',null,'',10],['',null,'',27,{cl:'sgb'}],['Date :','rd','d',16,{i:1,cl:'nb'}],['Printed Name:','rn','',28,{cl:'nb'}],
['Official Receipt No. &amp; Date/Other Documents','orr','',81,{cl:'nb'}]],'g100']
]},
rci:{n:'Report of Checks Issued',a:'Appendix 33',coa:1,id:['rn','pc'],S:[
['t','REPORT OF CHECKS ISSUED'],
['B',12,[['Period Covered :','pc','',12,{c:1,i:1,b:1}]],'pl'],
['B',12,[['Entity Name :','en','',8,{i:1,b:1}],['',null,'',4],['Fund Cluster :','fc','',8,{i:1,b:1}],['Report No.:','rn','',4,{i:1,b:1}],['Bank Name/Account No. :','bk','',8,{i:1,b:1}],['Sheet No.:','sh','',4,{i:1,b:1}]],'pl'],
['B',12,[['Check',null,'',17,{c:1,b:1,cl:'chk'}],['',null,'',83]],'g100 ng'],
['T','rows',10,[['Date','dt','d',10],['Serial No.','sn','t',7],['DV/Payroll No.','dv','t',11],['ORS/BURS No.','or','t',11],['Payee','py','t',15],['UACS Object Code','uc','t',10],['Nature of Payment','p','a',24],['Amount','a','n',12]],['a'],'Grand Total']]},
jev:{n:'Journal Entry Voucher',a:'Appendix 36',id:['jev'],S:[['f',2,[...EF,['JEV No.','jev'],['Date','dt','d']]],
['T','rows',15,[['Responsibility Center','rc','t'],['Accounts and Explanation','p','a'],['UACS Object Code','uc','t'],['P','pr','t'],['Debit','d','n'],['Credit','c','n']],['d','c']],
['f',2,[['Prepared by (Accounting Personnel)','pb'],['Certified Correct (Head, Accounting Division/Unit)','cc']]]]},
lr:{n:'Liquidation Report',a:'Appendix 44',coa:1,id:['sn','pc'],S:[
['B',12,[
['Period Covered','pc','',8,{r:2,c:1,i:1,hd:'LIQUIDATION REPORT'}],['Serial No.:','sn','',4,{i:1}],['Date:','dt','d',4,{i:1}],
['Entity Name :','en','',8,{i:1,b:1}],['Responsibility Center Code:','rc','',4,{r:2}],['Fund Cluster :','fc','',8,{i:1,b:1}]]],
['T','rows',16,[['PARTICULARS','p','a',66.67],['AMOUNT','a','n',33.33]]],
['B',12,[
['TOTAL AMOUNT SPENT',null,'',8,{cl:'ind'}],['','sp','=sum:rows:a',4],
['',null,'',8,{cl:'ind',seg:['AMOUNT OF CASH ADVANCE PER DV NO.',['dvn',''],'DTD.',['dvd','d']]}],['','ca','n',4],
['',null,'',8,{cl:'ind',seg:['AMOUNT REFUNDED PER OR NO.',['orn',''],'DTD.',['ord','d']]}],['','rf','n',4],
['AMOUNT TO BE REIMBURSED',null,'',8,{cl:'ind'}],['','rb','=lr',4]]],
['B',12,[
['<b class=bx>A</b> Certified: Correctness of the above data',null,'',4],
['<b class=bx>B</b> Certified: Purpose of travel / cash advance duly accomplished',null,'',4,{cl:'bl'}],
['<b class=bx>C</b> Certified: Supporting documents complete and proper',null,'',4,{cl:'bl'}],
['','a1','',4,{c:1,cl:'sgf',cap:'Signature over Printed Name<br>Claimant'}],
['','b1','',4,{c:1,cl:'sgf bl',cap:'Signature over Printed Name<br>Immediate Supervisor'}],
['','c1','',4,{c:1,cl:'sgf bl',cap:'Signature over Printed Name<br>Head, Accounting Division Unit'}],
['',null,'',4],['',null,'',4,{cl:'bl'}],['JEV No.:','jv','',4,{i:1,cl:'bl'}],
['Date:','a2','d',4,{i:1}],['Date:','b2','d',4,{i:1,cl:'bl'}],['Date:','c2','d',4,{i:1,cl:'bl'}]],'nl']
]},
slc:{n:'Supplies Ledger Card',a:'Appendix 57',id:['it','ic'],S:[['f',2,[...EF,['Item','it'],['Item Code','ic'],['Description','ds'],['Re-order Point','rp'],['Unit of Measurement','um']]],
['T','rows',20,[['Date','dt','d'],['Reference','rf','t'],['Receipt Qty.','rq','n'],['Receipt Unit Cost','ru','n'],['Receipt Total Cost','rt','=mul:rq:ru'],['Issue Qty.','iq','n'],['Issue Unit Cost','iu','n'],['Issue Total Cost','xt','=mul:iq:iu'],['Balance Qty.','bq','=run:rq:iq'],['Balance Unit Cost','bu','=div:bt:bq'],['Balance Total Cost','bt','=run:rt:xt'],['No. of Days to Consume','nd','n']],['rq','rt','iq','xt']]]},
sc:{n:'Stock Card',a:'Appendix 58',id:['it','sn'],S:[['f',2,[...EF,['Item','it'],['Stock No.','sn'],['Description','ds'],['Re-order Point','rp'],['Unit of Measurement','um']]],
['T','rows',15,[['Date','dt','d'],['Reference','rf','t'],['Receipt Qty.','r','n'],['Issue Qty.','i','n'],['Issue Office','of','t'],['Balance Qty.','b','=run:r:i'],['No. of Days to Consume','nd','n']],['r','i']]]},
pr:{n:'Purchase Request',a:'Appendix 60',coa:1,id:['pn','pu'],S:[
['t','PURCHASE REQUEST'],
['B',12,[['Entity Name:','en','',7,{i:1,b:1}],['Fund Cluster:','fc','',5,{i:1,b:1}]],'pl'],
['B',12,[['Office/Section :','os','',4,{r:2}],['PR No.:','pn','',5,{i:1,b:1}],['Date:','dt','d',3,{r:2,b:1}],['Responsibility Center Code :','rc','',5,{i:1,b:1}]]],
['T','rows',20,[['Stock/ Property No.','sp','t',14],['Unit','u','t',10],['Item Description','p','a',34],['Quantity','q','n',12],['Unit Cost','uc','n',15],['Total Cost','tc','=mul:q:uc',15]]],
['B',12,[['Purpose:','pu','a',12,{i:1,cl:'tall'}]],'nl'],
['B',12,[['',null,'',2],['Requested by:',null,'',5,{b:1}],['Approved by:',null,'',5,{b:1,cl:'bl'}],
['Signature :',null,'',2],['',null,'',5,{cl:'sgb'}],['',null,'',5,{cl:'sgb bl'}],
['Printed Name :',null,'',2],['','rn','',5],['','an','',5,{cl:'bl'}],
['Designation :',null,'',2],['','rd','',5],['','ad','',5,{cl:'bl'}]],'nl']
]},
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
function pre(f){const j=JSON.stringify(F[f].S),v={};if(j.includes('"en"')){v.en=SHOP.name||'TEMTOPIA';if(SHOP.fc)v.fc=SHOP.fc}if(j.includes('"dt"'))v.dt=TD;if(f=='rci'){v.pf=TD.slice(0,8)+'01';v.pt=TD.slice(0,8)+String(new Date(+TD.slice(0,4),+TD.slice(5,7),0).getDate())}return v}
function ctl(t,a){
 if(t=='d')return`<input type=date ${a}>`;
 if(t=='n'){const k=(a.match(/data-(?:k|c)=(\w+)/)||[])[1];return`<input type=text inputmode=decimal ${QTY.includes(k)?'':'data-n=1 '}${a}>`}
 if(t=='a')return`<textarea rows=1 ${a}></textarea>`;
 if(t=='k')return`<input type=checkbox ${a}>`;
 if(t&&t[0]=='m'){const nm=(a.match(/data-k=(\w+)/)||[])[1];return`<span class=rg>${t.slice(2).split('|').map(o=>`<label class=rd><input type=radio name=${nm} value="${o}" ${a}> ${o}</label>`).join('')}</span>`}
 if(t&&t[0]=='s')return`<select ${a}><option></option>${t.slice(2).split('|').map(o=>`<option>${o}</option>`).join('')}</select>`;
 if(t&&t[0]=='=')return`<input readonly class=ro ${a}>`;
 return`<input ${a}>`}
function cell(x){
 const[l,k,t,sp,o]=x,op=o||{},st=`grid-column:span ${sp||1}${op.r?`;grid-row:span ${op.r}`:''}`;
 const cl='ce'+(op.c?' ctr':'')+(op.b?' bd':'')+(op.cl?' '+op.cl:'');
 const hd=op.hd?`<div class=hdt>${op.hd}</div>`:'',cap=op.cap?`<small>${op.cap}</small>`:'',ft=op.ft||'';
 if(op.seg)return`<div class="${cl}" style="${st}"><div class=il>${op.seg.map(g=>typeof g=='string'?`<span>${g}</span>`:ctl(g[1],`data-k=${g[0]}`)).join('')}</div></div>`;
 if(!k)return`<div class="${cl}" style="${st}">${hd}${l?`<div>${l}</div>`:''}${cap}</div>`;
 const c=ctl(t,`data-k=${k}`),sp2=l?`<span>${l}</span>`:'',b=t=='k'?c+sp2:sp2+c,tag=t&&t[0]=='m'?'div':'label';
 return`<${tag} class="${cl}" style="${st}">${hd}${op.i?`<div class=il>${b}</div>`:b}${cap}${ft}</${tag}>`}
function tbl(s){
 const[,k,n,cols,sum]=s,rows=cur.t[k]=cur.t[k]||[];
 while(rows.length<n)rows.push({});
 let h=`<div class=tw><table><thead><tr>${cols.map(c=>`<th${c[3]?` style="width:${c[3]}%"`:''}>${c[0]}</th>`).join('')}<th class=no></th></tr></thead><tbody>`;
 rows.forEach((r,i)=>{h+='<tr>'+cols.map(c=>`<td>${ctl(c[2],`data-t=${k} data-i=${i} data-c=${c[1]}`)}</td>`).join('')+`<td class=no><button class=x data-del="${k}:${i}">×</button></td></tr>`});
 h+='</tbody>';
 if(sum){const f=cols.findIndex(c=>sum.includes(c[1]));h+=`<tfoot><tr><td colspan=${f}${s[5]?' class=gt':''}><b>${s[5]||'Totals'}</b></td>`+cols.slice(f).map(c=>`<td>${sum.includes(c[1])?`<b data-sum="${k}:${c[1]}"></b>`:''}</td>`).join('')+'<td class=no></td></tr></tfoot>'}
 const ad=`<button class="no b" data-add=${k}>+ Add row</button>`;
 return F[cur.f].coa?h+`</table>${ad}</div>`:h+`</table></div>${ad}`}
function build(){
 const f=F[cur.f];let h=f.coa?'':`<div class=ap>${f.a}</div><h2>${f.n.toUpperCase()}</h2>`;
 f.S.forEach(s=>{
  if(s[0]=='h')h+=`<div class=hd>${s[1]}</div>`;
  else if(s[0]=='f')h+=`<div class=g style="--c:${s[1]}">`+s[2].map(x=>`<label class="${x[2]=='k'?'ck':''}"><span>${x[0]}</span>${ctl(x[2],`data-k=${x[1]}`)}</label>`).join('')+'</div>';
  else if(s[0]=='t')h+=`<div class=ctt>${s[1]}</div>`;
  else if(s[0]=='B')h+=`<div class="fm ${s[3]||''}">${s[2].map(cell).join('')}</div>`;
  else h+=tbl(s)});
 $('#paper').classList.toggle('coa',!!f.coa);$('#paper').dataset.f=cur.f;
 $('#paper').innerHTML=f.coa?(cur.f=='rci'?'<div class="no rcitg"><b>Fill from Disbursement Vouchers</b><label>From <input type=date data-k=pf></label><label>To <input type=date data-k=pt></label><button class=p id=rcl>Load checks</button><small>Takes every voucher that has a Check No. and Check Date within these dates. You can still edit any row afterwards.</small></div>':'')+(cur.f=='dv'?'<label class="no paidtg"><input type=checkbox data-k=paid> Mark as PAID <small>(stamps a PAID watermark on the screen and on the printed voucher)</small></label>':'')+`<div class=sc><div class=cf>${cur.f=='dv'?'<div class=wm>PAID</div>':''}<div class=ap>${f.a}</div>${h}</div></div>`:h;
 $('#paper').classList.toggle('paid',cur.f=='dv'&&!!cur.v.paid);
 $$('[data-k]').forEach(e=>setv(e,cur.v[e.dataset.k]));
 $$('[data-t]').forEach(e=>setv(e,(cur.t[e.dataset.t][e.dataset.i]||{})[e.dataset.c]));
 calc();fit();document.title=f.n}
function setv(e,v){if(e.type=='checkbox')e.checked=!!v;else if(e.type=='radio')e.checked=e.value==v;else e.value=(e.dataset.n&&v!==''&&v!=null&&e!==document.activeElement)?fmt(num(v)):(v??'')}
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
  else if(s[0]=='f'||s[0]=='B')s[2].forEach(x=>{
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
const QTY=['q','rq','iq','r','i','nd'];
document.addEventListener('focusin',e=>{const t=e.target;if(t.dataset&&t.dataset.n&&t.value!==''){const n=num(t.value.replace(/,/g,''));t.value=String(n)}});
document.addEventListener('focusout',e=>{const t=e.target;if(t.dataset&&t.dataset.n&&t.value!=='')t.value=fmt(num(t.value.replace(/,/g,'')))});
document.addEventListener('input',e=>{
 if(e.target.dataset&&e.target.dataset.n)e.target.value=e.target.value.replace(/[^0-9.\-]/g,'');
 const d=e.target.dataset;
 if(d.k=='paid')$('#paper').classList.toggle('paid',e.target.checked);
 if(d.k)cur.v[d.k]=e.target.type=='checkbox'?e.target.checked:e.target.value;
 else if(d.t)cur.t[d.t][d.i][d.c]=e.target.value;else return;
 calc();if(e.target.tagName=='TEXTAREA')fit();touch()});
document.addEventListener('click',e=>{
 const d=e.target.dataset;
 if(d.add){cur.t[d.add].push({});build();touch()}
 if(d.del){const[k,i]=d.del.split(':');cur.t[k].splice(+i,1);build();touch()}});
const MN=['January','February','March','April','May','June','July','August','September','October','November','December'];
function periodText(a,b){const d=new Date(a+'T00:00:00'),e=new Date(b+'T00:00:00'),L=x=>MN[x.getMonth()]+' '+x.getDate();
 if(a==b)return L(d)+', '+d.getFullYear();
 return d.getFullYear()==e.getFullYear()&&d.getMonth()==e.getMonth()?`${L(d)}-${e.getDate()}, ${d.getFullYear()}`:d.getFullYear()==e.getFullYear()?`${L(d)} - ${L(e)}, ${d.getFullYear()}`:`${L(d)}, ${d.getFullYear()} - ${L(e)}, ${e.getFullYear()}`}
function loadChecks(){
 const a=cur.v.pf,b=cur.v.pt;if(!a||!b||a>b)return alert('Pick a valid From and To date first.');
 const dvs=DB.filter(r=>r.f=='dv'&&r.v.ch&&r.v.chd&&r.v.chd>=a&&r.v.chd<=b).sort((x,y)=>(num(x.v.ch)-num(y.v.ch))||String(x.v.ch).localeCompare(String(y.v.ch)));
 if(!dvs.length)return alert('No Disbursement Vouchers have a Check No. and Check Date between those dates.');
 if((cur.t.rows||[]).some(r=>Object.values(r).some(Boolean))&&!confirm('Replace the current rows with '+dvs.length+' check(s) from the vouchers?'))return;
 cur.t.rows=dvs.map(r=>{const v=r.v,t=r.t.rows||[],ac=r.t.acct||[];
  return{dt:v.chd,sn:v.ch,dv:v.dv||'',or:v.or||'',py:v.py||'',uc:(ac.find(x=>x.uc)||{}).uc||'',p:(t.find(x=>x.p)||{}).p||'',a:(v.due!=null&&v.due!=='')?v.due:t.reduce((n,x)=>n+num(x.a),0)}});
 const bk=dvs.map(r=>r.v.bk).find(Boolean),fc=dvs.map(r=>r.v.fc).find(Boolean);
 if(bk)cur.v.bk=bk;if(fc&&!cur.v.fc)cur.v.fc=fc;
 cur.v.pc=periodText(a,b);build();touch();$('#st').textContent=dvs.length+' check(s) loaded from vouchers'}
function vals(r){return[...Object.values(r.v),...Object.values(r.t).flat().flatMap(Object.values)].map(String)}
const pdb=r=>r.f=='dv'&&r.v.paid?' <span class=pdb>PAID</span>':'';
function list(){
 const q=$('#q').value.toLowerCase().trim().split(/\s+/).filter(Boolean),fl=$('#flt').value;
 const res=DB.filter(r=>PG[pg].f.includes(r.f)&&(!fl||r.f==fl)&&q.every(w=>(vals(r).join('\n')+F[r.f].n+(r.f=='dv'&&r.v.paid?' paid':'')).toLowerCase().includes(w)));
 $('#list').innerHTML=res.length?res.map(r=>{
  const m=q.length?vals(r).find(x=>x.toLowerCase().includes(q[0])):'';
  return`<li data-id="${r.id}" class="${r===cur?'on':''}"><b>${F[r.f].n}${pdb(r)}</b><small>${esc(title(r))}</small>${m?`<small>match: ${esc(m.slice(0,40))}</small>`:''}</li>`}).join(''):'<li style="cursor:default;opacity:.6">No saved records</li>'}
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

const PG={
dashboard:{u:'index.html',t:'TEMTOPIA Dashboard',s:'Overview of shop activity, sales, and records.',i:'🏠',m:'Dashboard',f:[]},
sales:{u:'sales.html',t:'Sales Management',s:'Daily sales ledger, sales history, and transactions.',i:'₱',m:'Sales Management',f:['dsl']},
accounting:{u:'accounting.html',t:'Accounting',s:'General Ledger, Subsidiary Ledger, and Journal Entries.',i:'📒',m:'Accounting',f:['gl','sl','jev']},
inventory:{u:'inventory.html',t:'Inventory',s:'Supplies Ledger, Stock Card, and Purchase Orders.',i:'📦',m:'Inventory',f:['slc','sc','po']},
other:{u:'other.html',t:'Other Forms',s:'Disbursement Vouchers, Reports of Checks Issued, Purchase Requests, and Liquidation Reports.',i:'🧾',m:'Other Forms',f:['dv','rci','pr','lr']},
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
<div class=rec><h3>Recently updated</h3><ul style="display:block;max-height:none">${recent.length?recent.map(r=>`<li data-id="${r.id}"><b>${F[r.f].n}${pdb(r)}</b><small>${esc(title(r))}</small></li>`).join(''):'<li style="cursor:default;opacity:.6">No saved records yet. Open a section to create one.</li>'}</ul></div></div>`}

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
 if(id=='rcl')loadChecks();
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

/* Fit the COA-style forms on ONE page when printing */
function fitPrint(on){/* no scaling: forms are sized for A4 in CSS (zoom caused missing lines and uneven rows) */const c=document.querySelector('#paper.coa .cf');if(c)c.style.zoom=''}
window.addEventListener('beforeprint',()=>fitPrint(true));
window.addEventListener('afterprint',()=>fitPrint(false));

window.addEventListener('beforeprint',()=>$$('#paper input[type=date]').forEach(e=>e.classList.toggle('em',!e.value)));
