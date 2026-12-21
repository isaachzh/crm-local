// ── CONSTANTS ────────────────────────────────────────────────────────────────
var DAY=86400000;
var AVCOLS=['#00b4d8','#7c3aed','#ea580c','#ca8a04','#10b981','#f97316','#16a34a','#db2777'];
var DAYS_KEYS=['sunday','monday','tuesday','wednesday','thursday','friday','saturday'];
var DAYS_FULL=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
var DAYS_LABELS=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];

// ── DEFAULT COLORS ───────────────────────────────────────────────────────────
var DEF_COLORS={
  caColorActive:'#22c55e',caColorFinished:'#ef4444',caColorSoon:'#fb923c',caColorDanger:'#c084fc',
  mainTextGreen:'#000000',mainTextYellow:'#000000',mainTextOrange:'#000000',
  mainTextRed:'#000000',mainTextPurple:'#ffffff',mainTextGray:'#ffffff',mainTextRejected:'#ffffff',
  mainGreen:'#7dff00', mainYellow:'#feff00', mainOrange:'#ff7f00',
  mainRed:'#ff0000',   mainPurple:'#fe00ff', mainGray:'#9F9F9F',
  mainRejected:'#8B4513',
  miniOpen:'#00e676',  miniSoon60:'#ffee58', miniSoon30:'#ff9800',
  miniVSoon:'#ff4444', miniClosed:'#ef5350', mini24h:'#FF2D9A',
  miniConflict:'#00C2FF'
};

// ── STATUSES ─────────────────────────────────────────────────────────────────
var STATUSES_DEFAULT=[
  {key:'new',         label:'New',          color:'#2a2a2a',textColor:'#aaa',      cls:'s-new',          prog:0,  autoDays:0},
  {key:'maybe',       label:'Maybe',        color:'#0e7490',textColor:'#cff4fc',   cls:'s-maybe',        prog:10, autoDays:0},
  {key:'alreadyhave', label:'Already Have', color:'#1e3a8a',textColor:'#bfdbfe',   cls:'s-alreadyhave',  prog:10, autoDays:0},
  {key:'interested',  label:'Interested',   color:'#6d28d9',textColor:'#ede9fe',   cls:'s-interested',   prog:25, autoDays:2},
  {key:'seenprice',   label:'Seen Price',   color:'#a16207',textColor:'#fef9c3',   cls:'s-seenprice',    prog:55, autoDays:2},
  {key:'2interested', label:'2x Interested',color:'#c2410c',textColor:'#ffedd5',   cls:'s-2interested',  prog:38, autoDays:4},
  {key:'3interested', label:'3x Interested',color:'#991b1b',textColor:'#fee2e2',   cls:'s-3interested',  prog:42, autoDays:14},
  {key:'maybeinfuture',label:'Maybe Future',color:'#065f46',textColor:'#d1fae5',   cls:'s-maybeinfuture',prog:20, autoDays:0},
  {key:'2seenprice',  label:'2x Seen Price',color:'#92400e',textColor:'#fef3c7',   cls:'s-2seenprice',   prog:60, autoDays:4},
  {key:'3seenprice',  label:'3x Seen Price',color:'#7f1d1d',textColor:'#fecaca',   cls:'s-3seenprice',   prog:65, autoDays:14},
  {key:'askingboss',  label:'Asking Boss', color:'#1d4ed8',textColor:'#bfdbfe',   cls:'s-askingboss',   prog:50, autoDays:5},
  {key:'2askingboss', label:'2x Asking Boss',color:'#1e3a8a',textColor:'#93c5fd', cls:'s-2askingboss',  prog:52, autoDays:5},
  {key:'finalmessage',label:'Final Msg',    color:'#292524',textColor:'#a8a29e',   cls:'s-finalmessage', prog:0, autoDays:0},
  {key:'rejected',    label:'Rejected',     color:'#78350f',textColor:'#fed7aa',   cls:'s-rejected',     prog:0,  autoDays:0},
  {key:'closed',      label:'Closed Won',   color:'#14532d',textColor:'#bbf7d0',   cls:'s-closed',       prog:100,autoDays:0},
];
var PIPELINE_ST=['seenprice','2seenprice','3seenprice','finalmessage','closed'];
function getPipelineST(){return settings.pipelineST||PIPELINE_ST;}

// ── TEMPLATES ────────────────────────────────────────────────────────────────
var T_DEFAULT={
  firstContact:{"label": "First Contact", "en": "Hello [Business Name], I am [Your name]. May I introduce [your service]?", "bm": "Hai [Nama Perniagaan], saya [Nama anda]. Boleh saya perkenalkan [perkhidmatan anda]?"},
  afterCall:{"label": "After Call (Interested)", "en": "Thank you for your time. I will follow up with the details we discussed.", "bm": "Terima kasih atas masa anda. Saya akan membuat susulan tentang perbincangan kita."},
  sendDemo:{"label": "Send Demo Link", "en": "Here is the demo: [Demo link]. Please share your feedback.", "bm": "Ini pautan demo: [Pautan demo]. Sila kongsikan maklum balas."},
  alreadyhave:{"label": "Already Have Website", "en": "Thank you for the update. I would be happy to discuss support for your existing website.", "bm": "Terima kasih. Saya sedia berbincang tentang sokongan untuk laman web anda."},
  maybeDoubleCheck:{"label": "Maybe – Double Check", "en": "Could you confirm whether your team needs this service?", "bm": "Bolehkah anda sahkan jika pasukan anda memerlukan perkhidmatan ini?"},
  maybeHasWebsite:{"label": "Maybe – Has Website", "en": "Thank you. Feel free to reach out if your needs change.", "bm": "Terima kasih. Sila hubungi saya jika keperluan anda berubah."},
  price:{"label": "Price Breakdown", "en": "Here is the proposed price: [Setup fee] and [Monthly fee, if applicable].", "bm": "Ini cadangan harga: [Yuran persediaan] dan [Yuran bulanan, jika berkenaan]."},
  rm349:{"label": "Monthly Fee Explanation", "en": "The monthly fee covers [included services].", "bm": "Yuran bulanan merangkumi [perkhidmatan yang disertakan]."},
  domain:{"label": "Domain & Hosting", "en": "We can discuss domain and hosting options that fit your business.", "bm": "Kita boleh membincangkan pilihan domain dan hosting yang sesuai."},
  fu2interested:{"label": "Follow-up (2x Int.)", "en": "Hi [Business Name], I am following up. Do you have any questions?", "bm": "Hai [Nama Perniagaan], saya membuat susulan. Ada soalan?"},
  fu3interested:{"label": "Follow-up (3x Int.)", "en": "Is there any update on our proposal?", "bm": "Adakah perkembangan tentang cadangan kami?"},
  fu2seenprice:{"label": "Follow-up (2x Price)", "en": "Have you had an opportunity to review the quotation?", "bm": "Adakah anda sempat menyemak sebut harga?"},
  raya:{"label": "Seasonal Follow-up", "en": "Best wishes to your team. I am following up on our previous discussion.", "bm": "Salam sejahtera kepada pasukan anda. Saya membuat susulan tentang perbincangan dahulu."},
  negotiate:{"label": "Negotiate Price", "en": "We can discuss a revised offer: [Your offer].", "bm": "Kita boleh membincangkan tawaran baharu: [Tawaran anda]."},
  askingboss:{"label": "Asking Boss", "en": "Thank you for sharing the proposal. Please let me know of any update.", "bm": "Terima kasih kerana berkongsi cadangan. Sila maklumkan perkembangan."},
  askingboss2:{"label": "2x Asking Boss", "en": "Does the decision maker have any questions?", "bm": "Adakah pembuat keputusan mempunyai sebarang soalan?"},
  finalMsg:{"label": "Final Message", "en": "Thank you for considering the proposal. Please reach out if you wish to revisit it.", "bm": "Terima kasih kerana mempertimbangkan cadangan. Sila hubungi kami jika perlu."},
  closed:{"label": "Deal Closed", "en": "Hi [Name], thank you for choosing our service. I look forward to working with you.", "bm": "Hai [Nama], terima kasih kerana memilih perkhidmatan kami. Saya berharap dapat bekerjasama dengan anda."}
};
var STMPL={
  new:['firstContact'],maybe:['maybeDoubleCheck'],alreadyhave:['alreadyhave'],
  interested:['afterCall','sendDemo'],seenprice:['price','rm349','domain'],
  '2interested':['fu2interested'],'3interested':['fu3interested'],
  maybeinfuture:['maybeHasWebsite'],'2seenprice':['fu2seenprice','negotiate'],
  '3seenprice':['raya','negotiate'],askingboss:['askingboss'],'2askingboss':['askingboss2'],finalmessage:['finalMsg'],
  rejected:['negotiate','finalMsg'],closed:['closed']
};

// ── STATE ────────────────────────────────────────────────────────────────────
var businesses=[],callTracker={};
var currentId=null,curFilter=['all'],curSit=null,qsBizId=null,activeTab='home',lpTimer=null;
var editStatusDraft=null;
var statusOrder=[];
var tmplEdits={};
var settings={mainOpacity:0.40,miniOpacity:1.0,showProgressBar:true,progAnimation:true,pipelineST:null,defaultPrice:0,goldenHour:'14:30',rolloverHour:'17:00',dueHour:10,dueMin:30,colors:Object.assign({},DEF_COLORS)};
var netlifyAccounts=[],netlifyActiveId=null;

// ── LOAD / SAVE ───────────────────────────────────────────────────────────────
function loadLocal(){
  try{businesses=JSON.parse(localStorage.getItem('crm_local_v1_biz')||'[]');}catch(e){businesses=[];}
  try{callTracker=JSON.parse(localStorage.getItem('crm_local_v1_tracker')||'{}');}catch(e){callTracker={};}
  try{var o=JSON.parse(localStorage.getItem('crm_local_v1_status_order')||'[]');statusOrder=o.length?o:STATUSES_DEFAULT.map(function(s){return s.key;});}catch(e){statusOrder=STATUSES_DEFAULT.map(function(s){return s.key;});}
  // statusOrder can also come via appSettings sync - applied after settings load
  try{tmplEdits=JSON.parse(localStorage.getItem('crm_local_v1_tmpl_edits')||'{}');}catch(e){tmplEdits={};}
  try{var s=JSON.parse(localStorage.getItem('crm_local_v1_settings')||'{}');settings=Object.assign({mainOpacity:0.40,miniOpacity:1.0,showProgressBar:true,progAnimation:true,pipelineST:null,defaultPrice:0,goldenHour:'14:30',rolloverHour:'17:00',dueHour:10,dueMin:30},settings,s,{colors:Object.assign({},DEF_COLORS,s.colors||{})});}catch(e){}
  try{
    netlifyAccounts=JSON.parse(localStorage.getItem('crm_local_v1_netlify_accounts')||'[]');
    netlifyActiveId=localStorage.getItem('crm_local_v1_netlify_active')||(netlifyAccounts[0]&&netlifyAccounts[0].id)||null;
  }catch(e){netlifyAccounts=[];netlifyActiveId=null;}
}
function getAllStatuses(){return STATUSES_DEFAULT.concat(settings.customStatuses||[]);}
function getStatuses(){var all=getAllStatuses();var order=statusOrder.length?statusOrder:all.map(function(s){return s.key;});return order.map(function(k){return all.find(function(s){return s.key===k;});}).filter(Boolean);}
function getTemplates(){var out={};Object.keys(T_DEFAULT).forEach(function(k){out[k]={label:T_DEFAULT[k].label,en:(tmplEdits[k]&&tmplEdits[k].en!=null)?tmplEdits[k].en:T_DEFAULT[k].en,bm:(tmplEdits[k]&&tmplEdits[k].bm!=null)?tmplEdits[k].bm:T_DEFAULT[k].bm};});return out;}
function CC(key){return settings.colors[key]||DEF_COLORS[key];}
function saveData(){
  businesses.forEach(pruneTimeline);
  localStorage.setItem('crm_local_v1_biz',JSON.stringify(businesses));
  setSyncStatus('synced');
  var detail=document.getElementById('screen-detail');
  if(detail&&!detail.classList.contains('hidden'))renderDetailActivity();
}
function saveTracker(){
  localStorage.setItem('crm_local_v1_tracker',JSON.stringify(callTracker));
}
function saveSettings(){
  // Always stamp current statusOrder into settings so it syncs across devices
  if(statusOrder&&statusOrder.length)settings.statusOrder=statusOrder;
  localStorage.setItem('crm_local_v1_settings',JSON.stringify(settings));
}

// ── NETLIFY ───────────────────────────────────────────────────────────────────
function calcNextReset(s,c){c=Math.max(1,parseInt(c)||7);var start=new Date(s);var now=new Date();if(isNaN(start.getTime()))return new Date(now.getTime()+c*86400000).toISOString().slice(0,10);var diff=Math.ceil((now-start)/(c*86400000));var next=new Date(start.getTime()+(Math.max(1,diff)*c*86400000));return next.toISOString().slice(0,10);}
function getActiveAcc(){return netlifyAccounts.find(function(a){return a.id===netlifyActiveId;})||netlifyAccounts[0]||null;}
function saveNetlify(){localStorage.setItem('crm_local_v1_netlify_accounts',JSON.stringify(netlifyAccounts));localStorage.setItem('crm_local_v1_netlify_active',netlifyActiveId||'');}
function deductCredit(n){n=n||15;var acc=getActiveAcc();if(!acc)return;acc.credits=Math.max(0,acc.credits-n);saveNetlify();renderCreditCard();showToast('-'+n+' credits ('+acc.credits+' left)');}
function applyCustomOverrides(){
  var ov=settings.customOverrides||{};
  Object.keys(ov).forEach(function(key){
    var sd=STATUSES_DEFAULT.find(function(s){return s.key===key;});
    if(sd&&ov[key]){
      if(ov[key].label)sd.label=ov[key].label;
      if(ov[key].color)sd.color=ov[key].color;
      if(ov[key].autoDays!==undefined)sd.autoDays=ov[key].autoDays;
    }
  });
  // Also restore templates for custom statuses loaded from localStorage
  (settings.customStatuses||[]).forEach(function(s){
    if(!T_DEFAULT[s.key]){
      T_DEFAULT[s.key]={label:s.label,en:s.en||s.label,bm:s.bm||s.label};
      STMPL[s.key]=[s.key];
    }
  });
  // Ensure statusOrder includes all custom status keys
  (settings.customStatuses||[]).forEach(function(s){
    if(statusOrder.indexOf(s.key)===-1)statusOrder.push(s.key);
  });
  // Apply theme colors to CSS variables
  applyThemeColors();
}
function applyThemeColors(){
  var c=settings.colors||{};
  var root=document.documentElement;
  var map={bg:'--bg',card:'--card',card2:'--card2',border:'--border',text:'--text',muted:'--muted'};
  Object.keys(map).forEach(function(k){
    if(c[k]){root.style.setProperty(map[k],c[k]);}
  });
}
function checkNetlifyResets(){var today=new Date().toISOString().slice(0,10);var ch=false;netlifyAccounts.forEach(function(acc){if(acc.nextReset&&today>=acc.nextReset){acc.credits=acc.maxCredits;acc.nextReset=calcNextReset(acc.startDate,acc.cycleDays||30);ch=true;}});if(ch){saveNetlify();renderCreditCard();}}
function renderCreditCard(){
  var acc=getActiveAcc();
  var cv=document.getElementById('credit-val'),cr=document.getElementById('credit-reset'),el=document.getElementById('credit-card');
  if(!acc){if(cv)cv.textContent='—';if(cr)cr.textContent='No account';return;}
  var color=acc.credits<=60?'#ff4444':acc.credits<=150?'#ff9900':'#22c55e';
  if(el)el.className='pipe-credit'+(acc.credits<=60?' c-red':acc.credits<=150?' c-orange':' c-green');
  if(cv)cv.innerHTML='<span style="'+(color?'color:'+color:'')+'">'+(acc.credits)+'</span><span style="font-size:0.65rem;color:var(--muted)">/'+acc.maxCredits+'</span>';
  var days=Math.max(0,Math.ceil((new Date(acc.nextReset)-new Date())/DAY));
  if(cr)cr.innerHTML=esc(acc.name)+'<br>Reset '+days+'d';
}
function openNetlifyPopup(){
  var el=document.getElementById('netlify-popup-body');if(!el)return;
  var html='';
  netlifyAccounts.forEach(function(acc){
    var color=acc.credits<=60?'#ff4444':acc.credits<=150?'#ff9900':'';var isA=acc.id===netlifyActiveId;
    var days=Math.max(0,Math.ceil((new Date(acc.nextReset)-new Date())/DAY));
    html+='<div class="acc-card" '+(isA?'style="border-color:'+(color||'#22c55e')+';box-shadow:0 0 0 1px '+(color||'#22c55e')+'33"':'')+'><div class="acc-header"><div><div class="acc-name">'+esc(acc.name)+(isA?' <span style="font-size:0.6rem;background:'+(color||'#22c55e')+'33;color:'+(color||'#22c55e')+';padding:1px 5px;border-radius:6px">ACTIVE</span>':'')+'</div><div class="acc-meta">Reset in '+days+'d</div></div><div class="acc-credits" style="'+(color?'color:'+color:'')+'">'+(acc.credits)+'/'+acc.maxCredits+'</div></div><div style="height:4px;background:var(--border);border-radius:2px;overflow:hidden;margin:5px 0"><div style="height:100%;border-radius:2px;background:'+(color||'#22c55e')+';width:'+Math.round(acc.credits/acc.maxCredits*100)+'%"></div></div><div class="acc-actions">'+(!isA?'<button class="btn btn-sm btn-ghost" onclick="setActiveAcc(\''+acc.id+'\')">Use This</button>':'<span style="font-size:0.68rem;color:'+(color||'#22c55e')+';font-weight:700">Active</span>')+'</div></div>';
  });
  document.getElementById('netlify-popup-body').innerHTML=html||'<div class="empty"><p>No accounts yet.</p></div>';
  document.getElementById('netlify-popup').classList.add('open');
}
function closeNetlifyPopup(){document.getElementById('netlify-popup').classList.remove('open');}
function setActiveAcc(id){netlifyActiveId=id;saveNetlify();renderCreditCard();openNetlifyPopup();}
function renderAccountsScreen(){
  var el=document.getElementById('accounts-list');if(!el)return;
  if(!netlifyAccounts.length){el.innerHTML='<div class="empty"><p>No accounts yet</p></div>';return;}
  el.innerHTML=netlifyAccounts.map(function(acc){
    var color=acc.credits<=60?'#ff4444':acc.credits<=150?'#ff9900':'';var isA=acc.id===netlifyActiveId;
    return'<div class="acc-card" '+(isA?'style="border-color:'+(color||'#22c55e')+';box-shadow:0 0 0 1px '+(color||'#22c55e')+'33"':'')+'><div class="acc-header"><div><div class="acc-name">'+esc(acc.name)+(isA?' \u2713':'')+'</div><div class="acc-meta">Start: '+acc.startDate+' \xb7 Cycle: '+(acc.cycleDays||30)+'d \xb7 Reset: '+acc.nextReset+'</div></div><div class="acc-credits" style="'+(color?'color:'+color:'')+'">'+(acc.credits)+'/'+acc.maxCredits+'</div></div><div style="height:4px;background:var(--border);border-radius:2px;overflow:hidden;margin:5px 0"><div style="height:100%;border-radius:2px;background:'+(color||'#22c55e')+';width:'+Math.round(acc.credits/acc.maxCredits*100)+'%"></div></div><div class="acc-actions">'+(!isA?'<button class="btn btn-sm btn-ghost" onclick="setActiveAcc(\''+acc.id+'\')">Use</button>':'')+'<button class="btn btn-sm btn-ghost" onclick="editAccCreds(\''+acc.id+'\')">Edit Credits</button><button class="btn btn-sm btn-ghost" onclick="editAccDetails(\''+acc.id+'\')">Details</button><button class="btn btn-sm btn-danger" onclick="deleteAcc(\''+acc.id+'\')">Del</button></div></div>';
  }).join('');
}
function openAddAccount(){showModal2('Add Netlify Account','<div style="display:flex;flex-direction:column;gap:7px"><input class="inp" id="a-n" placeholder="Account name" value="Account '+(netlifyAccounts.length+1)+'"/><input class="inp" id="a-m" type="number" placeholder="Max credits" value="300"/><input class="inp" id="a-s" type="date" value="'+new Date().toISOString().slice(0,10)+'"/><input class="inp" id="a-c" type="number" placeholder="Cycle days" value="30"/></div>','Add',function(){var name=document.getElementById('a-n').value.trim()||'Account';var max=parseInt(document.getElementById('a-m').value)||300;var start=document.getElementById('a-s').value||new Date().toISOString().slice(0,10);var cycle=parseInt(document.getElementById('a-c').value)||30;netlifyAccounts.push({id:genId(),name:name,credits:max,maxCredits:max,startDate:start,cycleDays:cycle,nextReset:calcNextReset(start,cycle)});if(!netlifyActiveId)netlifyActiveId=netlifyAccounts[0].id;saveNetlify();renderAccountsScreen();renderCreditCard();showToast('Account added!');});}
function editAccCreds(id){var acc=netlifyAccounts.find(function(a){return a.id===id;});if(!acc)return;showModal2('Edit Credits','<div style="display:flex;flex-direction:column;gap:7px"><input class="inp" id="ec-c" type="number" value="'+acc.credits+'"/><input class="inp" id="ec-m" type="number" value="'+acc.maxCredits+'"/></div>','Save',function(){acc.credits=parseInt(document.getElementById('ec-c').value)||0;acc.maxCredits=parseInt(document.getElementById('ec-m').value)||300;saveNetlify();renderAccountsScreen();renderCreditCard();showToast('Updated!');});}
function editAccDetails(id){var acc=netlifyAccounts.find(function(a){return a.id===id;});if(!acc)return;showModal2('Edit Details','<div style="display:flex;flex-direction:column;gap:7px"><input class="inp" id="ed-n" value="'+esc(acc.name)+'"/><input class="inp" id="ed-s" type="date" value="'+acc.startDate+'"/><input class="inp" id="ed-c" type="number" value="'+(acc.cycleDays||30)+'"/></div>','Save',function(){acc.name=document.getElementById('ed-n').value.trim()||acc.name;acc.startDate=document.getElementById('ed-s').value||acc.startDate;acc.cycleDays=parseInt(document.getElementById('ed-c').value)||30;acc.nextReset=calcNextReset(acc.startDate,acc.cycleDays);saveNetlify();renderAccountsScreen();renderCreditCard();showToast('Updated!');});}
function deleteAcc(id){showModal('Delete Account?','This cannot be undone.',function(){netlifyAccounts=netlifyAccounts.filter(function(a){return a.id!==id;});if(netlifyActiveId===id)netlifyActiveId=netlifyAccounts[0]&&netlifyAccounts[0].id||null;saveNetlify();renderAccountsScreen();renderCreditCard();showToast('Deleted');});}

// ── SYNC ─────────────────────────────────────────────────────────────────────
function setSyncStatus(s){var d=document.getElementById('sdot');if(d)d.className='sdot '+s;}

// ── UTILS ─────────────────────────────────────────────────────────────────────
var genId=function(){return Date.now().toString(36)+Math.random().toString(36).slice(2,5);};
function debounce(fn,ms){var t;return function(){var a=arguments;clearTimeout(t);t=setTimeout(function(){fn.apply(null,a);},ms);};}

function pruneTimeline(b){if(b.timeline&&b.timeline.length>60)b.timeline=b.timeline.slice(-60);}
function checkStorageHealth(){try{var u=0;for(var k in localStorage)if(localStorage.hasOwnProperty(k))u+=localStorage[k].length*2;var p=Math.round(u/(5*1024*1024)*100);if(p>80)showToast('\u26a0\ufe0f Storage '+p+'% full \u2014 export a backup in Settings!');}catch(e){}}
function getLastContacted(b){if(!b.timeline||!b.timeline.length)return null;var ev=['WhatsApp','call','Note:','Template:'];for(var i=b.timeline.length-1;i>=0;i--){var t=b.timeline[i];if(ev.some(function(e){return t.text&&t.text.indexOf(e)>-1;}))return t.ts;}return null;}
var getBiz=function(id){return businesses.find(function(b){return b.id===id;});};
var getSt=function(k){return getStatuses().find(function(s){return s.key===k;})||STATUSES_DEFAULT[0];};
function avc(n){var h=0;for(var i=0;i<n.length;i++)h=(h*31+n.charCodeAt(i))&0xffff;return AVCOLS[h%AVCOLS.length];}
var initials=function(n){return n.trim().split(/\s+/).map(function(w){return w[0];}).join('').toUpperCase().slice(0,2);};
var fmtPhone=function(p){return(p||'').replace(/[^0-9]/g,'');};
var esc=function(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');};

function safeMapUrl(value){if(!value)return '';try{var u=new URL(String(value));return u.protocol==='https:'?u.href:'';}catch(e){return '';}}
function whatsappNumber(value){var n=fmtPhone(value);return n.startsWith('0')?'60'+n.slice(1):n;}
function nonnegative(value,fallback){return typeof value==='number'&&Number.isFinite(value)&&value>=0?value:fallback;}
function dealValue(b){return nonnegative(b.dealPrice,nonnegative(settings.defaultPrice,0));}
function validTime(v){return typeof v==='number'&&Number.isFinite(v)&&v>=0&&v<=8640000000000000;}
function record(v){return v!==null&&typeof v==='object'&&!Array.isArray(v);}
function safeKey(v){return typeof v==='string'&&/^[A-Za-z0-9_-]{1,100}$/.test(v)&&!['__proto__','prototype','constructor'].includes(v);}
function str(v,max){if(v==null)return '';if(typeof v!=='string'||v.length>max)throw Error('Invalid text field');return v;}
function color(v,fallback){return typeof v==='string'&&/^#[0-9a-f]{3}(?:[0-9a-f]{3})?$/i.test(v)?v:fallback;}
function numberRange(v,min,max,fallback){return typeof v==='number'&&Number.isFinite(v)&&v>=min&&v<=max?v:fallback;}
function validDay(v){if(typeof v!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(v))return false;var date=new Date(v+'T00:00:00Z');return !isNaN(date.getTime())&&date.toISOString().slice(0,10)===v;}
function safeCountLog(v){var out={};if(v==null)return out;if(!record(v))throw Error('Invalid call log');Object.keys(v).forEach(function(k){if(!validDay(k)||!Number.isSafeInteger(v[k])||v[k]<0)throw Error('Invalid call log entry');out[k]=v[k];});return out;}
function safeBackupContacts(raw,allowedStatuses){
 var statuses=allowedStatuses||getAllStatuses().map(function(s){return s.key;});
 if(!Array.isArray(raw)||raw.length>10000)throw Error('Expected up to 10,000 business records');var seen=new Set();
 return raw.map(function(b){if(!record(b)||!safeKey(b.id)||seen.has(b.id)||!safeKey(b.status||'new'))throw Error('Invalid or repeated business ID or status');seen.add(b.id);
  var name=str(b.name,300).trim();if(!name)throw Error('Invalid business name');
  var hours=str(b.workingHoursRaw,10000),parsed=parseWorkingHours(hours);
  if(!parsed&&record(b.workingHoursParsed)){var rows=[];DAYS_KEYS.forEach(function(k,i){var day=b.workingHoursParsed[k];if(!record(day))return;if(day.isClosed)rows.push(DAYS_FULL[i]+': Closed');else if(day.is24Hours)rows.push(DAYS_FULL[i]+': Open 24 hours');else if(Array.isArray(day.ranges)){var ranges=day.ranges.filter(function(r){return record(r)&&/^([01]\d|2[0-3]):[0-5]\d$/.test(r.start)&&/^([01]\d|2[0-3]):[0-5]\d$/.test(r.end);});if(ranges.length)rows.push(DAYS_FULL[i]+': '+ranges.map(function(r){return r.start+' - '+r.end;}).join(' | '));}});if(rows.length){hours=rows.join('\n');parsed=parseWorkingHours(hours);}}
  if(b.timeline!=null&&!Array.isArray(b.timeline))throw Error('Invalid timeline');var timeline=(b.timeline||[]).slice(-60).map(function(t){if(!record(t)||!validTime(t.ts))throw Error('Invalid activity');return {ts:t.ts,text:str(t.text,10000)};});var due=b.dueDate==null?null:b.dueDate;if(due!==null&&!validTime(due))throw Error('Invalid follow-up date');
  return {id:b.id,name:name,phone:fmtPhone(str(b.phone,100)),workingHoursRaw:hours,workingHoursParsed:parsed,address:str(b.address,1000),reviewCount:typeof b.reviewCount==='number'?String(b.reviewCount):str(b.reviewCount,100),rating:numberRange(b.rating,0,5,null),googleMapsUrl:safeMapUrl(str(b.googleMapsUrl,2000)),status:statuses.includes(b.status)?b.status:'new',notes:str(b.notes,100000),dealPrice:nonnegative(b.dealPrice,0),timeline:timeline,createdAt:validTime(b.createdAt)?b.createdAt:Date.now(),dueDate:due,lastRolloverDate:validDay(b.lastRolloverDate)?b.lastRolloverDate:undefined,callLog:safeCountLog(b.callLog)};
 });
}
function backupSettings(raw){
 if(!record(raw))throw Error('Invalid settings');var s={mainOpacity:numberRange(raw.mainOpacity,0,1,.4),miniOpacity:numberRange(raw.miniOpacity,0,1,1),showProgressBar:raw.showProgressBar!==false,progAnimation:raw.progAnimation!==false,defaultPrice:nonnegative(raw.defaultPrice,0),goldenHour:/^([01]\d|2[0-3]):[0-5]\d$/.test(raw.goldenHour)?raw.goldenHour:'14:30',rolloverHour:/^([01]\d|2[0-3]):[0-5]\d$/.test(raw.rolloverHour)?raw.rolloverHour:'17:00',dueHour:numberRange(raw.dueHour,0,23,10),dueMin:numberRange(raw.dueMin,0,59,30),closingSoonMins:numberRange(raw.closingSoonMins,0,1440,60),closingVerySoonMins:numberRange(raw.closingVerySoonMins,0,1440,30),stuckEnabled:raw.stuckEnabled!==false,stuckColor:color(raw.stuckColor,'#fb923c'),stuckDays:numberRange(raw.stuckDays,0,3650,3),colors:Object.assign({},DEF_COLORS),customStatuses:[],customOverrides:{}};
 Object.keys(DEF_COLORS).concat(['bg','card','card2','border','text','muted']).forEach(function(k){if(record(raw.colors)&&color(raw.colors[k],null))s.colors[k]=raw.colors[k];});
 var keys=new Set(STATUSES_DEFAULT.map(function(d){return d.key;}));
 if(raw.customStatuses!=null&&!Array.isArray(raw.customStatuses))throw Error('Invalid custom statuses');(raw.customStatuses||[]).forEach(function(d){if(!record(d)||!safeKey(d.key)||!d.key.startsWith('cs_')||keys.has(d.key))throw Error('Invalid custom status');keys.add(d.key);s.customStatuses.push({key:d.key,label:str(d.label,200)||'Custom',color:color(d.color,'#6366f1'),textColor:'#fff',cls:'s-custom',prog:numberRange(d.prog,0,100,30),autoDays:numberRange(d.autoDays,0,3650,0),en:str(d.en,100000),bm:str(d.bm,100000)});});
 if(record(raw.customOverrides))STATUSES_DEFAULT.forEach(function(d){var v=raw.customOverrides[d.key];if(record(v))s.customOverrides[d.key]={label:str(v.label,200)||d.label,color:color(v.color,d.color),autoDays:numberRange(v.autoDays,0,3650,d.autoDays)};});
 s.pipelineST=Array.isArray(raw.pipelineST)?raw.pipelineST.filter(function(k){return keys.has(k);}):null;return s;
}
function restoreBackup(data){
 if(!record(data)||![7,8].includes(data.version))throw Error('Unsupported backup version');
 if(data.version===7){var contacts=safeBackupContacts(data.businesses);localStorage.setItem('crm_local_v1_biz',JSON.stringify(contacts));businesses=contacts;setSyncStatus('synced');return;}
 var nextSettings=backupSettings(data.settings),nextTracker=safeCountLog(data.callTracker),statusKeys=STATUSES_DEFAULT.map(function(s){return s.key;}).concat(nextSettings.customStatuses.map(function(s){return s.key;}));
 var contacts=safeBackupContacts(data.businesses,statusKeys);
 if(!Array.isArray(data.statusOrder))throw Error('Invalid status order');var nextOrder=Array.from(new Set(data.statusOrder.filter(function(k){return statusKeys.includes(k);}).concat(statusKeys)));
 var edits={};if(!record(data.tmplEdits))throw Error('Invalid templates');var templateKeys=Object.keys(T_DEFAULT).concat(nextSettings.customStatuses.map(function(s){return s.key;}));Object.keys(data.tmplEdits).forEach(function(k){var v=data.tmplEdits[k];if(!templateKeys.includes(k)||!record(v))return;edits[k]={};['en','bm'].forEach(function(lang){if(Object.hasOwn(v,lang))edits[k][lang]=str(v[lang],100000);});});
 if(!Array.isArray(data.netlifyAccounts))throw Error('Invalid credit accounts');var accountIds=new Set(),accounts=data.netlifyAccounts.map(function(a){if(!record(a)||!safeKey(a.id)||accountIds.has(a.id)||!validDay(a.startDate)||!validDay(a.nextReset))throw Error('Invalid credit account');accountIds.add(a.id);return {id:a.id,name:str(a.name,200),credits:nonnegative(a.credits,0),maxCredits:numberRange(a.maxCredits,1,1e9,300),startDate:a.startDate,cycleDays:numberRange(a.cycleDays,1,3650,30),nextReset:a.nextReset};});var active=accountIds.has(data.netlifyActiveId)?data.netlifyActiveId:(accounts[0]&&accounts[0].id)||'';
 nextSettings.statusOrder=nextOrder;
 var values={'crm_local_v1_biz':contacts,'crm_local_v1_tracker':nextTracker,'crm_local_v1_settings':nextSettings,'crm_local_v1_status_order':nextOrder,'crm_local_v1_tmpl_edits':edits,'crm_local_v1_netlify_accounts':accounts};var old={};Object.keys(values).concat(['crm_local_v1_netlify_active']).forEach(function(k){old[k]=localStorage.getItem(k);});
 try{Object.keys(values).forEach(function(k){localStorage.setItem(k,JSON.stringify(values[k]));});localStorage.setItem('crm_local_v1_netlify_active',active);}catch(e){Object.keys(old).forEach(function(k){localStorage.removeItem(k);});Object.keys(old).forEach(function(k){if(old[k]!==null)localStorage.setItem(k,old[k]);});throw e;}
 // Reload from the validated workspace so default definitions are reset consistently.
 location.reload();
}
function updatePriceCard(){var b=getBiz(currentId),d=document.getElementById('price-default'),c=document.getElementById('price-current');if(d)d.textContent='RM '+nonnegative(settings.defaultPrice,0).toLocaleString();if(c)c.textContent='RM '+(b?dealValue(b):nonnegative(settings.defaultPrice,0)).toLocaleString();}

function showToastSoft(msg){
  var el=document.getElementById('toast');
  if(!el||el.classList.contains('show'))return;
  el.textContent=msg;el.classList.add('show');
  setTimeout(function(){el.classList.remove('show');},3500);
}

function showToast(msg,dur){var t=document.getElementById('toast');t.textContent=msg;t.classList.add('show');setTimeout(function(){t.classList.remove('show');},dur||2400);}
function fill(txt,name){return txt.replace(/\[(?:Business Name|Nama Perniagaan|Name|Nama)\]/g,function(){return name;});}
function hexRgba(hex,a){var r=parseInt(hex.slice(1,3),16),g=parseInt(hex.slice(3,5),16),b=parseInt(hex.slice(5,7),16);return 'rgba('+r+','+g+','+b+','+a+')';}
function fallbackCopy(txt){var ta=document.createElement('textarea');ta.value=txt;ta.style.cssText='position:fixed;opacity:0';document.body.appendChild(ta);ta.select();try{document.execCommand('copy');}catch(e){}document.body.removeChild(ta);}
function doCopy(txt,msg){if(navigator.clipboard)navigator.clipboard.writeText(txt).then(function(){showToast(msg||'Copied!');}).catch(function(){fallbackCopy(txt);showToast(msg||'Copied!');});else{fallbackCopy(txt);showToast(msg||'Copied!');}}

// Browser-local time keeps manual and automatic follow-up dates consistent.
function myNow(){return new Date();}
function myDateKey(d){var t=d||myNow();return t.getFullYear()+'-'+String(t.getMonth()+1).padStart(2,'0')+'-'+String(t.getDate()).padStart(2,'0');}
function todayKey(){return myDateKey();}
function fmtDateKey(k){var p=k.split('-');return new Date(parseInt(p[0]),parseInt(p[1])-1,parseInt(p[2])).toLocaleDateString('en-MY',{weekday:'short',day:'numeric',month:'short',year:'numeric'});}
function timeAgo(ts){var d=Date.now()-ts;if(d<60000)return'just now';if(d<3600000)return Math.floor(d/60000)+'m ago';if(d<DAY)return Math.floor(d/3600000)+'h ago';if(d<7*DAY)return Math.floor(d/DAY)+'d ago';return new Date(ts).toLocaleDateString('en-MY',{day:'numeric',month:'short'});}

// 24h time to display 12h e.g. "09:00" -> "9:00 AM"
function fmt12(hhmm){
  var p=hhmm.split(':');var h=parseInt(p[0]),m=parseInt(p[1]||'0');
  var ampm=h<12?'AM':'PM';var h12=h%12||12;
  return h12+(m>0?':'+String(m).padStart(2,'0'):'')+' '+ampm;
}

// ── WORKING HOURS PARSER ──────────────────────────────────────────────────────

// Strip ALL invisible / zero-width / control characters from a string.
// These sneak in from Google Maps / Sheets copy-paste and silently break regex.
// Covers: zero-width space, ZWNJ, ZWJ, BOM, soft-hyphen, word-joiner,
//         Mongolian vowel separator, null bytes, control chars 0–8, 11–12, 14–31, 127
function normText(s){
  return (s||'').replace(/[\u200B\u200C\u200D\uFEFF\u00AD\u2060\u180E\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g,'');
}

// Normalize all dash-like characters → en-dash U+2013
// Covers: em-dash, figure-dash, minus-sign, math-minus, hyphen, non-breaking hyphen,
//         fullwidth hyphen, horizontal bar, standard ASCII hyphen-minus
function normDash(s){
  return s.replace(/[\u2014\u2012\u2212\u2010\u2011\uFF0D\u2015\u2053\u2043]/g,'\u2013');
}

function parseTimeStr(s, inheritPeriod){
  // Strip invisible chars FIRST — the #1 cause of "Unknown" on Thu/Fri/Sat
  s=normText(s).trim().toLowerCase().replace(/\s+/g,' ');
  var m=s.match(/^(\d{1,2})(?::(\d{2}))?\s*(am|pm)$/i);
  if(!m){
    if(inheritPeriod){
      var m2=s.match(/^(\d{1,2})(?::(\d{2}))?$/);
      if(m2){
        var h2=parseInt(m2[1]),mn2=parseInt(m2[2]||'0'),p2=inheritPeriod.toLowerCase();
        if(p2==='am'){if(h2===12)h2=0;}else{if(h2!==12)h2+=12;}
        if(h2>23||mn2>59)return null;
        return String(h2).padStart(2,'0')+':'+String(mn2).padStart(2,'0');
      }
    }
    return null;
  }
  var h=parseInt(m[1]),min=parseInt(m[2]||'0'),period=m[3].toLowerCase();
  if(period==='am'){if(h===12)h=0;}else{if(h!==12)h+=12;}
  if(h>23||min>59)return null;
  return String(h).padStart(2,'0')+':'+String(min).padStart(2,'0');
}

function parseRangeStr(s){
  s=normText(s).trim().replace(/\s*\|\s*$/,''); // strip invisible chars + trailing pipe
  // All dash variants: en-dash, em-dash, figure-dash, minus, math-minus, hyphen, ascii hyphen
  var m=s.match(/^(.+?)\s*[\u2013\u2014\u2012\u2212\u2010\u2011\uFF0D\u2015\u002D]\s*(.+)$/);
  if(!m)return null;
  var startRaw=normText(m[1].trim()),endRaw=normText(m[2].trim());
  var end=parseTimeStr(endRaw);
  if(!end)return null;
  var start=parseTimeStr(startRaw);
  if(!start){
    var ep=endRaw.replace(/[^a-z]/gi,'').match(/(am|pm)$/i);
    if(ep)start=parseTimeStr(startRaw,ep[1]);
  }
  if(!start)return null;
  return{start:start,end:end};
}

function parseWorkingHours(rawText){
  if(!rawText||!rawText.trim())return null;

  // STEP 1: Strip invisible chars globally, then clean noise words
  var text=normText(rawText)
    .replace(/\([^)]*\)/g,'')                   // remove (Ramadan), (Eid al-Fitr) etc
    .replace(/hours might differ/gi,'')
    .replace(/holiday hours?/gi,'')
    .replace(/might differ/gi,'')
    .replace(/see more hours/gi,'')
    .replace(/closed\s*[\u00b7\u2022\xb7]\s*opens?\s+[\d:]+\s*(?:am|pm)?/gi,'')
    .replace(/[\u00b7\u2022\xb7]/g,' ')
    .replace(/\s{2,}/g,' ')
    .trim();

  if(!text||/^n\/a$/i.test(text))return null;

  // Normalize all dash variants → standard en-dash, before any splitting
  text=normDash(text);

  // STEP 2: Split by day segments using lambda (avoids $1 engine quirks)
  var dayPat=new RegExp('('+DAYS_FULL.join('|')+')','gi');
  var marked=text.replace(dayPat,function(m){return'\x00'+m;});
  var segments=marked.split('\x00').map(function(s){return s.trim();}).filter(Boolean);

  // Fallback: if pipe-separated, try again after joining
  if(!segments.length||(segments.length===1&&segments[0].indexOf('\x00')===-1)){
    var pipeSegs=text.split('|').map(function(s){return s.trim();}).filter(Boolean);
    if(pipeSegs.length>1){
      text=pipeSegs.join(' ');
      marked=text.replace(dayPat,function(m){return'\x00'+m;});
      segments=marked.split('\x00').map(function(s){return s.trim();}).filter(Boolean);
    }
  }

  var result={};

  segments.forEach(function(seg){
    // Each seg starts with a day name (possibly stuck to time: "Sunday9 am...")
    var dayMatch=seg.match(new RegExp('^('+DAYS_FULL.join('|')+')(.*)','i'));
    if(!dayMatch)return;
    var dayName=dayMatch[1].toLowerCase();
    var timeStr=normText(dayMatch[2]).replace(/^[:\s]+/,'').trim();
    // Strip trailing pipe noise
    timeStr=timeStr.replace(/\s*\|\s*$/,'').trim();
    // Take only the portion before next pipe (remaining is the next day segment from raw pipe format)
    timeStr=timeStr.split('|')[0].trim();

    if(!timeStr){result[dayName]={isClosed:false,is24Hours:false,ranges:[]};return;}

    // Check Closed
    if(/^closed$/i.test(timeStr)||/closed/i.test(timeStr)){
      result[dayName]={isClosed:true,is24Hours:false,ranges:[]};return;
    }

    // Check 24 hours
    if(/open\s*24\s*hours?/i.test(timeStr)||/^24\s*hours?/i.test(timeStr)){
      result[dayName]={isClosed:false,is24Hours:true,ranges:[{start:'00:00',end:'23:59'}]};return;
    }

    // STEP 3: Extract time ranges
    // Fix no-space format: "1 pm2\u20137 pm" -> "1 pm | 2\u20137 pm"
    // Rule: insert separator after am/pm when immediately followed by digit
    var normalized=timeStr.replace(/(am|pm)\s*(\d)/gi,'$1 | $2');

    var rangeParts=normalized.split(/[|,]/).map(function(s){return s.trim();}).filter(Boolean);
    var ranges=[];
    rangeParts.forEach(function(rp){
      var r=parseRangeStr(rp);
      if(r)ranges.push(r);
    });

    result[dayName]={isClosed:false,is24Hours:false,ranges:ranges};
  });

  return Object.keys(result).length?result:null;
}

// ── HOURS INPUT CLEANER ───────────────────────────────────────────────────────
// Strips junk characters that Google Maps / Sheets pastes into the hours field.
// Called automatically on every keystroke/paste via liveParseHours.
function cleanHoursInput(s){
  return s
    // Convert all line-break variants to a space (they show as □ in textarea)
    .replace(/[\r\n\u2028\u2029\u0085]/g,' ')
    // Remove invisible / zero-width / control chars
    .replace(/[\u200B\u200C\u200D\uFEFF\u00AD\u2060\u180E\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g,'')
    // Remove visual "box" / replacement characters
    .replace(/[\u25A0-\u25FF\u2610-\u2612\uFFFD\u00A6]/g,'')
    // Collapse multiple spaces
    .replace(/ {2,}/g,' ')
    .trim();
}

function liveParseHours(textareaId,previewId){
  var ta=document.getElementById(textareaId);
  var pv=document.getElementById(previewId);
  if(!ta||!pv)return;
  // Auto-clean bad chars from the textarea value in-place
  var cleaned=cleanHoursInput(ta.value);
  if(cleaned!==ta.value){
    var pos=ta.selectionStart;
    ta.value=cleaned;
    // Restore cursor position (approximately)
    try{ta.setSelectionRange(Math.min(pos,cleaned.length),Math.min(pos,cleaned.length));}catch(e){}
  }
  var parsed=parseWorkingHours(cleaned);
  if(!parsed){pv.innerHTML='';return;}
  pv.innerHTML=renderHoursTable(parsed);
}

function renderHoursTable(parsed){
  if(!parsed)return'';
  var now=myNow();var todayDayKey=DAYS_KEYS[now.getDay()];
  var rows=DAYS_KEYS.map(function(key,i){
    var day=parsed[key];
    if(!day)return'';
    var nameClass='hours-day-name'+(key===todayDayKey?' today-col':'');
    var val='';
    if(day.isClosed){val='<span style="color:#ef5350">Closed</span>';}
    else if(day.is24Hours){val='<span style="color:#FF2D9A">Open 24 hours</span>';}
    else if(day.ranges&&day.ranges.length){
      val=day.ranges.map(function(r){return'<span class="hours-range-line">'+fmt12(r.start)+' \u2013 '+fmt12(r.end)+'</span>';}).join('');
    }else{val='<span style="color:var(--muted)">Unknown</span>';}
    return'<tr><td class="'+nameClass+'">'+DAYS_FULL[i].slice(0,3)+'</td><td class="hours-ranges">'+val+'</td></tr>';
  }).filter(Boolean).join('');
  return rows?'<table class="hours-table">'+rows+'</table>':'';
}

// ── OPEN STATUS (MINI CAPSULE LOGIC) ─────────────────────────────────────────
// Returns: {status, label} or null
// status: 'open'|'soon60'|'soon30'|'closed'|'24h'|'opens-soon'|'break'

function getOpenStatus(b){
  var parsed=b.workingHoursParsed;
  if(!parsed)return null;
  var now=myNow();
  var dayKey=DAYS_KEYS[now.getDay()];
  var day=parsed[dayKey];
  if(!day)return null;

  if(day.isClosed)return{status:'closed',label:'Closed'};
  if(day.is24Hours)return{status:'24h',label:'Open 24h'};
  if(!day.ranges||!day.ranges.length)return{status:'closed',label:'Closed'};

  var nowMins=now.getHours()*60+now.getMinutes();
  // Sort ranges by start time
  var ranges=day.ranges.slice().sort(function(a,b){return toMins(a.start)-toMins(b.start);});

  // Before first range opens
  if(nowMins<toMins(ranges[0].start)){
    return{status:'opens-soon',label:'Opens '+fmt12(ranges[0].start)};
  }

  for(var i=0;i<ranges.length;i++){
    var r=ranges[i];
    var sM=toMins(r.start),eM=toMins(r.end);
    if(nowMins>=sM&&nowMins<eM){
      var left=eM-nowMins;
      // Closing very soon ≤30 min, closing soon ≤60 min
      var _vsm=settings.closingVerySoonMins||30;
      var _sm=settings.closingSoonMins||60;
      if(left<=_vsm)return{status:'soon30',label:'Closing in '+left+'m'};
      if(left<=_sm)return{status:'soon60',label:'Closing Soon ('+left+'m)'};
      return{status:'open',label:'Open'};
    }
    // Between ranges (break)
    if(i+1<ranges.length){
      var nextS=toMins(ranges[i+1].start);
      if(nowMins>=eM&&nowMins<nextS){
        return{status:'break',label:'Opens '+fmt12(ranges[i+1].start)};
      }
    }
  }
  // After last range
  return{status:'closed',label:'Closed'};
}

function toMins(hhmm){var p=hhmm.split(':');return parseInt(p[0])*60+parseInt(p[1]);}

function hexToHsl(hex){
  var r=parseInt(hex.slice(1,3),16)/255,g=parseInt(hex.slice(3,5),16)/255,b=parseInt(hex.slice(5,7),16)/255;
  var mx=Math.max(r,g,b),mn=Math.min(r,g,b),h=0,s=0,l=(mx+mn)/2;
  if(mx!==mn){var d=mx-mn;s=l>0.5?d/(2-mx-mn):d/(mx+mn);if(mx===r)h=((g-b)/d+(g<b?6:0))/6;else if(mx===g)h=((b-r)/d+2)/6;else h=((r-g)/d+4)/6;}
  return[Math.round(h*360),Math.round(s*100),Math.round(l*100)];
}
function colorsClose(a,b){
  try{var ha=hexToHsl(a),hb=hexToHsl(b);return Math.abs(ha[0]-hb[0])<40&&Math.abs(ha[2]-hb[2])<30;}catch(e){return false;}
}

function getMiniColor(os,mainHex){
  if(!os)return null;
  var map={
    'open':CC('miniOpen'),
    'soon60':CC('miniSoon60'),
    'soon30':CC('miniSoon30'),
    'closed':CC('miniClosed'),
    '24h':CC('mini24h'),
    'opens-soon':'#a855f7',
    'break':CC('miniClosed')
  };
  var color=map[os.status];if(!color)return null;
  // Collision fix: if mini color too close to main capsule color, use fallback
  if(mainHex&&colorsClose(color,mainHex))color=CC('miniConflict');
  return color;
}

function renderMiniCap(b,mainHex){
  var os=getOpenStatus(b);if(!os)return'';
  var color=getMiniColor(os,mainHex);if(!color)return'';
  var textColor=(os.status==='24h'||os.status==='soon30')?'#fff':'#000';
  return'<span class="mini-cap" style="background:'+color+';opacity:'+settings.miniOpacity+';color:'+textColor+'">'+esc(os.label)+'</span>';
}

// ── DUE DATE LOGIC (LOCAL CALENDAR) ─────────────────────────────────────
// Rule: time alone NEVER determines "today". Day comparison is by local calendar date.

function getDueState(b){
  if(!b.dueDate)return null;
  var now=myNow();
  var due=new Date(b.dueDate);
  var dueLocal=due;
  var dueDay=myDateKey(dueLocal);
  var todayDay=myDateKey(now);

  if(dueDay<todayDay)return'overdue'; // due day has passed
  // On due day: overdue once past 2:30 PM (golden hour)
  if(dueDay===todayDay){
    var golden=new Date(now),cutoff=(settings.goldenHour||'14:30').split(':');golden.setHours(Number(cutoff[0]),Number(cutoff[1]),0,0);
    if(now.getTime()>=golden.getTime())return'overdue';
    return'today';
  }
  // Tomorrow
  var tomorrow=new Date(now);tomorrow.setDate(now.getDate()+1);
  if(dueDay===myDateKey(tomorrow))return'tomorrow';
  return'future';
}

function fmtDue(b){
  if(!b.dueDate)return'';
  var ds=getDueState(b);if(!ds)return'';
  var due=new Date(b.dueDate);
  var dueLocal=due;
  var tStr=dueLocal.toLocaleTimeString('en-MY',{hour:'2-digit',minute:'2-digit',hour12:true});
  if(ds==='overdue'){var h=Math.ceil((myNow().getTime()-b.dueDate)/3600000);return h<24?'Overdue '+h+'h':'Overdue '+Math.ceil((myNow().getTime()-b.dueDate)/DAY)+'d';}
  if(ds==='today')return'Due today at '+tStr;
  if(ds==='tomorrow')return'Due tomorrow at '+tStr;
  return'Due '+dueLocal.toLocaleDateString('en-MY',{weekday:'short',day:'numeric',month:'short'})+' '+tStr;
}

function fmtDueExact(b){
  // Always returns the exact date + time regardless of overdue/today/etc.
  if(!b.dueDate)return'';
  var due=new Date(b.dueDate);
  var dueLocal=due;
  return dueLocal.toLocaleDateString('en-MY',{weekday:'short',day:'numeric',month:'short',year:'numeric'})+
    ' \u00b7 '+dueLocal.toLocaleTimeString('en-MY',{hour:'2-digit',minute:'2-digit',hour12:true});
}

function isDueToday(b){return getDueState(b)==='today';}

function setAutoDue(b,key){
  var st=getSt(key);
  if(st.autoDays>0){var d=myNow();d.setDate(d.getDate()+st.autoDays);d.setHours(numberRange(settings.dueHour,0,23,10),numberRange(settings.dueMin,0,59,30),0,0);b.dueDate=d.getTime();}
  else b.dueDate=null;
}

// ── MAIN CAPSULE COLOR ────────────────────────────────────────────────────────
function getCapTextColor(ds,status){
  if(status==='finalmessage')return CC('mainTextGray');
  if(status==='rejected')return CC('mainTextRejected');
  if(ds==='overdue')return CC('mainTextPurple');
  if(ds==='today')return CC('mainTextRed');
  if(ds==='tomorrow')return CC('mainTextOrange');
  return CC('mainTextGreen');
}
function getMainCapsule(b){
  if(b.status==='finalmessage')return{hex:CC('mainGray'),solid:false};
  if(b.status==='rejected')return{hex:CC('mainRejected'),solid:true};
  if(!b.dueDate)return null;
  var ds=getDueState(b);
  if(!ds)return null;
  if(ds==='overdue')return{hex:CC('mainPurple'),solid:false};
  if(ds==='today')return{hex:CC('mainRed'),solid:false};
  if(ds==='tomorrow')return{hex:CC('mainOrange'),solid:false};
  if(ds==='future'){
    var diff=b.dueDate-myNow().getTime();
    if(diff<3*DAY)return{hex:CC('mainOrange'),solid:false};
    if(diff<5*DAY)return{hex:CC('mainYellow'),solid:false};
    return{hex:CC('mainGreen'),solid:false};
  }
  return null;
}

// ── AUTO-ADVANCE ──────────────────────────────────────────────────────────────
function checkAutoAdvance(){
  var nowTs=myNow().getTime();var todayStr=todayKey();var changed=false;
  // Parse configurable times
  var goldenParts=(settings.goldenHour||'14:30').split(':');
  var rolloverParts=(settings.rolloverHour||'17:00').split(':');
  businesses.forEach(function(b){
    if(!b.dueDate)return;
    var golden=new Date(b.dueDate);golden.setHours(parseInt(goldenParts[0]),parseInt(goldenParts[1]),0,0);
    var rollover=new Date(b.dueDate);rollover.setHours(parseInt(rolloverParts[0]),parseInt(rolloverParts[1]),0,0);
    var dueDay=myDateKey(new Date(b.dueDate));
    if(dueDay===todayStr&&nowTs>=rollover.getTime()&&b.lastRolloverDate!==todayStr){
      var tm=myNow();tm.setDate(tm.getDate()+1);tm.setHours(numberRange(settings.dueHour,0,23,10),numberRange(settings.dueMin,0,59,30),0,0);
      b.dueDate=tm.getTime();b.lastRolloverDate=todayStr;
      b.timeline=b.timeline||[];b.timeline.push({ts:nowTs,text:'Rolled over to tomorrow '+fmt12(String(numberRange(settings.dueHour,0,23,10)).padStart(2,'0')+':'+String(numberRange(settings.dueMin,0,59,30)).padStart(2,'0'))});
      changed=true;return;
    }
    // Auto-advance to 3x removed by user request - status changes are manual only
  });
  if(changed)saveData();
}

// ── NAV ───────────────────────────────────────────────────────────────────────
function showScreen(id,push){
  if(push===undefined)push=true;
  if(push&&id!=='screen-home')history.pushState({screen:id},'');
  document.querySelectorAll('.screen').forEach(function(s){s.classList.toggle('hidden',s.id!==id);});
  if(id==='screen-home'){checkAutoAdvance();renderHome();}
  if(id==='screen-detail')renderDetail();
  if(id==='screen-edit')populateEdit();
  if(id==='screen-accounts')renderAccountsScreen();
}

// switchTab is defined later in the file (see below)

function goBack(){
  var cur=document.querySelector('.screen:not(.hidden)');
  if(!cur||cur.id==='screen-home')return;
  if(cur.id==='screen-add'||cur.id==='screen-accounts')showScreen('screen-home');
  else if(cur.id==='screen-detail')showScreen('screen-home');
  else if(cur.id==='screen-edit')showScreen('screen-detail');
  else showScreen('screen-home');
}
window.addEventListener('popstate',function(e){
  var cur=document.querySelector('.screen:not(.hidden)');
  if(!cur||cur.id==='screen-home')return;
  showScreen('screen-home',false);
  history.pushState({},'');
});
history.pushState({},'');

// ── ADD / IMPORT ──────────────────────────────────────────────────────────────
function makeBiz(data){
  return{
    id:genId(),
    name:data.name||'',
    phone:data.phone||'',
    workingHoursRaw:data.workingHoursRaw||'',
    workingHoursParsed:data.workingHoursParsed||null,
    address:data.address||'',
    reviewCount:data.reviewCount||'',
    rating:data.rating||null,
    googleMapsUrl:safeMapUrl(data.googleMapsUrl),
    status:'new',notes:'',
    dealPrice:nonnegative(settings.defaultPrice,0),
    timeline:[{ts:Date.now(),text:'Added to CRM'}],
    createdAt:Date.now(),dueDate:null
  };
}

// Parse a full tab-separated row from Google Sheets
// Columns: Name | BOOL | BOOL | BOOL | Phone | Hours | Address | Reviews | Rating | MapsURL
function parseSheetRow(line){
  var cols=line.split('\t').map(function(c){return c.trim();});
  if(cols.length<5)return null;
  var name=cols[0];
  if(!name||/^(true|false)$/i.test(name)||/^\d{1,4}$/.test(name))return null;
  var phone=fmtPhone(cols[4]||'');
  var hoursRaw=cols[5]||'';
  var address=cols[6]||'';
  var reviewCount=cols[7]||'';
  var rating=parseFloat(cols[8])||null;
  var mapsUrl=cols[9]||'';
  return{
    name:name,phone:phone,
    workingHoursRaw:hoursRaw,workingHoursParsed:parseWorkingHours(hoursRaw),
    address:address,reviewCount:reviewCount,rating:rating,googleMapsUrl:mapsUrl
  };
}

function addSingle(){
  var name=(document.getElementById('add-name').value||'').trim();
  if(!name){showToast('Enter a business name');return;}
  var hoursRaw=cleanHoursInput(document.getElementById('add-hours-paste').value||'');
  var data={
    name:name,
    phone:fmtPhone(document.getElementById('add-phone').value||''),
    address:(document.getElementById('add-address').value||'').trim(),
    rating:parseFloat(document.getElementById('add-rating').value)||null,
    reviewCount:(document.getElementById('add-reviews').value||'').trim(),
    googleMapsUrl:(document.getElementById('add-maps').value||'').trim(),
    workingHoursRaw:hoursRaw,
    workingHoursParsed:parseWorkingHours(hoursRaw)
  };
  businesses.unshift(makeBiz(data));
  saveData();
  ['add-name','add-phone','add-address','add-rating','add-reviews','add-maps','add-hours-paste'].forEach(function(id){var el=document.getElementById(id);if(el)el.value='';});
  var prev=document.getElementById('add-hours-preview');if(prev)prev.innerHTML='';
  showToast('Added!');showScreen('screen-home');
}

// ── BULK IMPORT HELPERS ───────────────────────────────────────────────────────
// Properly joins rows that have quoted multi-line fields (Google Sheets CSV style)
function joinQuotedRows(rawText){
  var lines=rawText.split('\n');
  var rows=[];
  var cur='';
  var inQuote=false;
  for(var i=0;i<lines.length;i++){
    var line=lines[i];
    // Count unescaped quotes on this line
    for(var j=0;j<line.length;j++){
      if(line[j]==='"') inQuote=!inQuote;
    }
    if(cur)cur+='\n';
    cur+=line;
    if(!inQuote){
      // Row is complete
      var trimmed=cur.trim();
      if(trimmed)rows.push(trimmed);
      cur='';
    }
  }
  if(cur.trim())rows.push(cur.trim()); // flush leftover
  return rows;
}

// Clean a field value: strip surrounding quotes, strip internal noise
function cleanField(s){
  s=(s||'').trim();
  // Remove surrounding quotes (CSV quoted field)
  if(s.startsWith('"')&&s.endsWith('"'))s=s.slice(1,-1).replace(/""/g,'"');
  // Strip junk chars that Google Maps embeds
  s=cleanHoursInput(s);
  return s.trim();
}

function bulkAdd(){
  var raw=(document.getElementById('bulk-paste').value||'').trim();
  if(!raw)return;
  var rows=joinQuotedRows(raw);
  var count=0,skip=0;
  rows.forEach(function(line){
    if(!line.trim())return;
    var tabCount=(line.match(/\t/g)||[]).length;
    var data=null;
    if(tabCount>=4){
      // Split by tab and clean each field
      var cols=line.split('\t').map(cleanField);
      var name=cols[0];
      if(name&&!/^(true|false)$/i.test(name)&&!/^\d{1,4}$/.test(name)&&cols.length>=5){
        var hoursRaw=cols[5]||'';
        data={
          name:name,
          phone:fmtPhone(cols[4]||''),
          workingHoursRaw:hoursRaw,
          workingHoursParsed:parseWorkingHours(hoursRaw)||null,
          address:cols[6]||'',
          reviewCount:cols[7]||'',
          rating:parseFloat(cols[8])||null,
          googleMapsUrl:cols[9]||''
        };
      }
    }
    if(data&&data.name){
      if(businesses.some(function(b){return b.name.toLowerCase()===data.name.toLowerCase()||(data.phone&&b.phone===data.phone);})){skip++;return;}
      businesses.unshift(makeBiz(data));count++;return;
    }
    // Fallback: simple name + phone
    if(tabCount>0){
      var parts=line.split(/\t/).map(function(p){return p.trim();}).filter(function(p){return p&&!/^(true|false)$/i.test(p)&&!/^\d{1,4}$/.test(p);});
      var phone='',nameParts=[];
      parts.forEach(function(c){var d=c.replace(/[\s\-\+\(\)]/g,'');if(/^[0-9\s\-\+\(\)]{8,14}$/.test(c)&&/^(0|60|\+60)/.test(d)){if(!phone)phone=d;}else nameParts.push(c);});
      var n2=nameParts.join(' ').trim();
      if(!n2){skip++;return;}
      if(businesses.some(function(b){return b.name.toLowerCase()===n2.toLowerCase()||(phone&&b.phone===fmtPhone(phone));})){skip++;return;}
      businesses.unshift(makeBiz({name:n2,phone:fmtPhone(phone)}));count++;
    }
  });
  document.getElementById('bulk-paste').value='';
  var previewEl=document.getElementById('bulk-preview');if(previewEl)previewEl.innerHTML='';
  saveData();
  showToast('\u2705 Imported '+count+'! ('+(skip)+' skipped)');
  showScreen('screen-home');
}

function bulkPreview(){
  var raw=(document.getElementById('bulk-paste').value||'').trim();
  var previewEl=document.getElementById('bulk-preview');
  if(!previewEl)return;
  if(!raw){previewEl.innerHTML='';return;}
  var rows=joinQuotedRows(raw);
  var lines=[];
  var count=0;
  rows.forEach(function(line){
    if(!line.trim())return;
    var tabCount=(line.match(/\t/g)||[]).length;
    if(tabCount<4)return;
    var cols=line.split('\t').map(cleanField);
    var name=cols[0];
    if(!name||/^(true|false)$/i.test(name)||/^\d{1,4}$/.test(name))return;
    var hoursRaw=cols[5]||'';
    var parsed=parseWorkingHours(hoursRaw);
    var hoursStatus=parsed?'\u2705 Hours parsed ('+Object.keys(parsed).length+' days)':hoursRaw?'\u26a0\ufe0f Hours raw only':'No hours';
    var rating=cols[8]?'\u2b50'+cols[8]:'';
    lines.push('<div style="padding:6px 0;border-bottom:1px solid var(--border);font-size:0.74rem"><b style="color:#e2e8f0">'+esc(name)+'</b> <span style="color:#60a5fa">'+esc(fmtPhone(cols[4]||''))+'</span><br><span style="color:'+(parsed?'#4ade80':'#fbbf24')+'">'+hoursStatus+'</span>'+(rating?' <span style="color:var(--muted)">'+esc(rating)+'</span>':'')+'</div>');
    count++;
  });
  if(!lines.length){previewEl.innerHTML='<div style="font-size:0.73rem;color:var(--muted);padding:6px 0">No valid rows detected</div>';return;}
  previewEl.innerHTML='<div style="font-size:0.65rem;font-weight:700;color:var(--muted);text-transform:uppercase;letter-spacing:.06em;padding-bottom:6px">Preview: '+count+' rows</div>'+lines.join('');
}

// ── COPY BUSINESS DATA ────────────────────────────────────────────────────────
function copyBizData(){
  var b=getBiz(currentId);if(!b)return;
  var lines=[b.name];
  if(b.phone)lines.push(b.phone);
  lines.push('');
  if(b.workingHoursParsed){
    DAYS_KEYS.forEach(function(key,i){
      var day=b.workingHoursParsed[key];if(!day)return;
      if(day.isClosed){lines.push(DAYS_FULL[i]+': Closed');return;}
      if(day.is24Hours){lines.push(DAYS_FULL[i]+': Open 24 hours');return;}
      if(day.ranges&&day.ranges.length)lines.push(DAYS_FULL[i]+': '+day.ranges.map(function(r){return fmt12(r.start)+' - '+fmt12(r.end);}).join(', '));
    });
    lines.push('');
  }else if(b.workingHoursRaw){lines.push('Hours: '+b.workingHoursRaw);lines.push('');}
  if(b.address)lines.push('Address: '+b.address);
  if(b.reviewCount)lines.push('Reviews: '+b.reviewCount);
  if(b.rating)lines.push('Rating: '+esc(b.rating)+' \u2b50');
  if(b.googleMapsUrl)lines.push('Google Maps: '+b.googleMapsUrl);
  doCopy(lines.join('\n'),'Business data copied!');
}

// ── EXPORT ────────────────────────────────────────────────────────────────────
function csvCell(v){var text=String(v);if(typeof v==='string'&&/^\s*[=+@-]/.test(text))text="'"+text;return '"'+text.replace(/"/g,'""')+'"';}
function exportCSV(){
  var headers=['Name','Phone','Status','Deal Price (RM)','Notes','Rating','Reviews','Address','Added','Due Date'];
  var rows=businesses.map(function(b){
    var due=b.dueDate?new Date(b.dueDate).toLocaleDateString('en-MY'):'';
    var added=b.createdAt?new Date(b.createdAt).toLocaleDateString('en-MY'):'';
    return[
      b.name||'',
      b.phone||'',
      getSt(b.status).label,
      (dealValue(b)),
      (b.notes||'').replace(/,/g,';').replace(/\n/g,' '),
      b.rating||'',
      b.reviewCount||'',
      (b.address||'').replace(/,/g,';'),
      added,
      due
    ].map(csvCell).join(',');
  });
  var csv=[headers.join(',')].concat(rows).join('\n');
  var blob=new Blob([csv],{type:'text/csv;charset=utf-8;'});
  var url=URL.createObjectURL(blob);
  var a=document.createElement('a');a.href=url;a.download='crm-local-export-'+todayKey()+'.csv';
  document.body.appendChild(a);a.click();document.body.removeChild(a);
  URL.revokeObjectURL(url);
  showToast('✅ CSV exported! ('+businesses.length+' businesses)');
}

function exportJSON(){
  var json=JSON.stringify({version:8,exported:new Date().toISOString(),businesses:businesses,settings:settings,statusOrder:statusOrder,tmplEdits:tmplEdits,callTracker:callTracker,netlifyAccounts:netlifyAccounts,netlifyActiveId:netlifyActiveId},null,2);
  var blob=new Blob([json],{type:'application/json'});
  var url=URL.createObjectURL(blob);
  var a=document.createElement('a');a.href=url;a.download='crm-local-backup-'+todayKey()+'.json';
  document.body.appendChild(a);a.click();document.body.removeChild(a);
  URL.revokeObjectURL(url);
  showToast('✅ JSON backup exported!');
}

function importJSON(){
  showModal2('📥 Import JSON Backup','<div style="font-size:0.78rem;color:var(--muted);margin-bottom:10px">Paste your JSON backup below. This will <b style="color:#f87171">replace the current workspace for a v8 backup (or business records only for v7)</b>.</div><textarea class="inp" id="import-json-ta" style="height:100px;font-size:0.7rem" placeholder=\'{"version":7,"businesses":[...]}\' ></textarea>','Import',function(){
    var raw=(document.getElementById('import-json-ta').value||'').trim();
    if(!raw){showToast('Nothing to import');return;}
    try{
      var data=JSON.parse(raw);
      if(!data.businesses||!Array.isArray(data.businesses)){showToast('❌ Invalid format');return;}
      restoreBackup(data);
      if(data.version===7){renderHome();renderTracker();showToast('Imported '+businesses.length+' businesses');}
    }catch(e){showToast('❌ Invalid JSON: '+e.message);}
  });
  setTimeout(function(){var el=document.getElementById('import-json-ta');if(el)el.focus();},200);
}

// ── RENDER HOME ───────────────────────────────────────────────────────────────
function renderHome(){
  if(activeTab!=='home')return;
  if(typeof renderResetBanners==='function')renderResetBanners();
  var q=(document.getElementById('srch').value||'').toLowerCase().trim();
  var STATS=getStatuses();
  var counts={};STATS.forEach(function(s){counts[s.key]=businesses.filter(function(b){return b.status===s.key;}).length;});
  var plBiz=businesses.filter(function(b){return getPipelineST().indexOf(b.status)>-1;});
  var closedBiz=businesses.filter(function(b){return b.status==='closed';});
  var plValue=plBiz.reduce(function(sum,b){return sum+(dealValue(b));},0);
  var closedValue=closedBiz.reduce(function(sum,b){return sum+(dealValue(b));},0);
  document.getElementById('pipe-amt').textContent='RM'+plValue.toLocaleString();
  document.getElementById('pipe-sub').textContent=plBiz.length+' deal'+(plBiz.length!==1?'s':'')+' \xb7 '+closedBiz.length+' closed (RM'+closedValue.toLocaleString()+')';
  document.getElementById('dash-sub').textContent=businesses.length+' businesses tracked';
  renderCreditCard();

  var overdueList=businesses.filter(function(b){return getDueState(b)==='overdue';});
  var dueTodayList=businesses.filter(function(b){return isDueToday(b);});
  document.getElementById('cnt-due-today').textContent=dueTodayList.length;
  document.getElementById('cnt-overdue').textContent=overdueList.length;

  var bo=document.getElementById('b-overdue'),bt=document.getElementById('b-today');
  bo.style.display=overdueList.length?'flex':'none';
  if(overdueList.length)document.getElementById('b-overdue-t').textContent=overdueList.length+' OVERDUE \u2014 follow up now!';
  bt.style.display=(dueTodayList.length&&!overdueList.length)?'flex':'none';
  if(dueTodayList.length&&!overdueList.length)document.getElementById('b-today-t').textContent=dueTodayList.length+' due today!';

  var todayCalls=callTracker[todayKey()]||0;
  document.getElementById('stats-grid').innerHTML=
    '<div class="stat-c"><div class="stat-n">'+businesses.length+'</div><div class="stat-l">Total</div></div>'+
    '<div class="stat-c"><div class="stat-n" style="color:#22c55e">'+(counts.closed||0)+'</div><div class="stat-l">Closed Won</div></div>'+
    '<div class="stat-c"><div class="stat-n" style="color:#d97706">'+(counts.rejected||0)+'</div><div class="stat-l">Rejected</div></div>'+
    '<div class="stat-c"><div class="stat-n" style="color:#60a5fa">'+todayCalls+'</div><div class="stat-l">Calls Today</div></div>';

  // Filter tabs (all scrollable)
  var fDefs=[{key:'all',label:'All',bg:'',tc:''}].concat(STATS.map(function(s){return{key:s.key,label:s.label,bg:s.color,tc:s.textColor};})).concat([
    {key:'__due',label:'\ud83d\udcc5 Due Today',bg:'#1e1b4b',tc:'#c7d2fe'},
    {key:'__overdue',label:'\u26a0\ufe0f Overdue',bg:'#3b0764',tc:'#e9d5ff'},
    {key:'__silent',label:'\ud83d\ude36 Gone Silent',bg:'#1c1917',tc:'#a8a29e'},
    {key:'__open',label:'\ud83d\udfe2 Open Now',bg:'#14532d',tc:'#86efac'},
    {key:'__soon',label:'\ud83d\udfe1 Closing Soon',bg:'#713f12',tc:'#fef08a'},
    {key:'__closed_now',label:'\ud83d\udd34 Closed Now',bg:'#450a0a',tc:'#fca5a5'},
    {key:'__24h',label:'\ud83d\udc97 Open 24h',bg:'#4a044e',tc:'#f0abfc'},
  ]);
  var multiActive=curFilter.length>1||(curFilter.length===1&&curFilter[0]!=='all');
  var clearChip=multiActive?'<div class="ftab" style="background:#ef4444;color:#fff;border-color:transparent" onclick="setFilter(\'all\')">\u2715 Clear ('+curFilter.length+')</div>':'';
  document.getElementById('ftabs').innerHTML=clearChip+fDefs.map(function(f){
    var cnt=f.key.startsWith('__')||f.key==='all'?null:counts[f.key];
    var isA=curFilter.indexOf(f.key)>-1;
    var aS=f.bg?'background:'+f.bg+';color:'+(f.tc||'#fff')+';border-color:transparent':'background:#fff;color:#000';
    var iS=f.bg?'background:var(--card2);color:var(--muted);border-color:'+f.bg+'33':'background:var(--card2);color:var(--muted)';
    return'<div class="ftab" style="'+(isA?aS:iS)+'" onclick="setFilter(\''+f.key+'\')">'+esc(f.label)+(cnt!=null?' ('+cnt+')':'')+'</div>';
  }).join('');

  // Apply multi-filter (array)
  var filtered=businesses.slice();
  if(curFilter.indexOf('all')===-1){
    filtered=filtered.filter(function(b){
      return curFilter.some(function(f){
        if(f==='__due')return isDueToday(b);
        if(f==='__overdue')return getDueState(b)==='overdue';
        if(f==='__silent'){var lc2=getLastContacted(b);return b.status!=='closed'&&b.status!=='rejected'&&(!lc2||(Date.now()-lc2>7*86400000));}
        if(f==='__open'){var os2=getOpenStatus(b);return os2&&os2.status==='open';}
        if(f==='__soon'){var os2=getOpenStatus(b);return os2&&(os2.status==='soon60'||os2.status==='soon30');}
        if(f==='__closed_now'){var os2=getOpenStatus(b);return os2&&(os2.status==='closed'||os2.status==='break');}
        if(f==='__24h'){var os2=getOpenStatus(b);return os2&&os2.status==='24h';}
        return b.status===f;
      });
    });
  }

  if(q)filtered=filtered.filter(function(b){return b.name.toLowerCase().indexOf(q)>-1||(b.phone||'').indexOf(q)>-1||(b.address||'').toLowerCase().indexOf(q)>-1;});

  // Sort: overdue → today → tomorrow → future → no due
  var dOrd={overdue:0,today:1,tomorrow:2,future:3};
  filtered.sort(function(a,b2){
    var da=getDueState(a),db=getDueState(b2);
    var oa=(da!=null&&dOrd[da]!==undefined)?dOrd[da]:4;
    var ob=(db!=null&&dOrd[db]!==undefined)?dOrd[db]:4;
    if(oa!==ob)return oa-ob;
    if(a.dueDate&&b2.dueDate)return a.dueDate-b2.dueDate;
    return(b2.createdAt||0)-(a.createdAt||0);
  });

  var list=document.getElementById('biz-list');
  if(!filtered.length){list.innerHTML='<div class="empty"><p>No businesses found</p></div>';return;}
  list.innerHTML=filtered.map(function(b){
    var st=getSt(b.status);var cap=getMainCapsule(b);
    var alpha=cap?cap.solid?1.0:settings.mainOpacity:0;
    var cardBg=cap?hexRgba(cap.hex,alpha):'var(--card)';
    var cardBorder=cap?cap.hex:'var(--border)';
    var miniHtml=renderMiniCap(b,cap?cap.hex:null);
    var ds=getDueState(b);
    var dueBadge=ds&&ds!=='future'?'<span class="due-chip">'+esc(fmtDue(b))+'</span>':'';
    var ratingBadge=b.rating?'<span class="info-chip">'+esc(b.rating)+' \u2b50</span>':'';
    var stuckDays=getDaysInStatus(b);
    var _sc=settings.stuckColor||'#fb923c';var stuckBadge=(settings.stuckEnabled!==false&&stuckDays!==null&&stuckDays>=(settings.stuckDays||3)&&b.status!=='closed'&&b.status!=='rejected')?'<span class="info-chip" style="background:'+hexRgba(_sc,0.18)+';color:'+_sc+';border-color:'+hexRgba(_sc,0.4)+'">'+stuckDays+'d</span>':'';
    return'<div class="biz-card" style="background:'+cardBg+';border-color:'+cardBorder+'" onclick="openBiz(\''+b.id+'\')" ontouchstart="lpStart(\''+b.id+'\')" ontouchend="lpCancel()" ontouchmove="lpCancel()" oncontextmenu="openQS(\''+b.id+'\',event)">'+
      '<div class="biz-avatar" style="background:'+avc(b.name)+'">'+esc(initials(b.name))+'</div>'+
      '<div class="biz-info">'+
        '<div class="biz-name">'+esc(b.name)+'</div>'+
        '<div class="biz-meta">'+esc(b.phone||'No phone')+dueBadge+ratingBadge+stuckBadge+miniHtml+'</div>'+
        (settings.showProgressBar?'<div class="prog-bar"><div class="prog-fill'+(settings.progAnimation?' prog-fill-animated':'')+'" style="width:'+st.prog+'%"></div></div>':'')+
      '</div>'+
      (function(){var ctc=cap?getCapTextColor(ds,b.status):null;return ctc?'<span class="status-badge '+st.cls+'" style="color:'+ctc+'">'+esc(st.label)+'</span>':'<span class="status-badge '+st.cls+'">'+esc(st.label)+'</span>';})()+
    '</div>';
  }).join('');
}
function setFilter(f){
  if(f==='all'){curFilter=['all'];renderHome();return;}
  // Remove 'all' when selecting specific filters
  var idx=curFilter.indexOf(f);
  if(idx>-1){curFilter.splice(idx,1);if(!curFilter.length)curFilter=['all'];}
  else{curFilter=curFilter.filter(function(x){return x!=='all';});curFilter.push(f);}
  renderHome();
}
function switchTab(t){
  activeTab = t;
  document.getElementById('ni-home').classList.toggle('active', t === 'home');
  document.getElementById('ni-tracker').classList.toggle('active', t === 'tracker');
  
  document.getElementById('home-scroll').style.display = t === 'home' ? '' : 'none';
  document.getElementById('tracker-scroll').style.display = t === 'tracker' ? 'block' : 'none';
  
  if(t === 'tracker') renderTracker();
  else if(t === 'home') renderHome();
}

// ── TRACKER ───────────────────────────────────────────────────────────────────
function renderTracker(){
  var days=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
  var today=myNow(),wk=[];
  for(var i=6;i>=0;i--){var d=new Date(today);d.setDate(today.getDate()-i);var k=myDateKey(d);wk.push({lbl:days[d.getDay()],k:k,n:callTracker[k]||0,isToday:i===0});}
  var mx=Math.max.apply(null,wk.map(function(d){return d.n;}).concat([1])),tot=wk.reduce(function(a,d){return a+d.n;},0);
  var wc=document.getElementById('wk-card');
  if(wc)wc.innerHTML='<div style="font-size:0.65rem;font-weight:700;color:var(--muted);text-transform:uppercase;letter-spacing:.06em;margin-bottom:6px">\ud83d\udcca Calls This Week \u2014 '+tot+' total</div>'+
    '<div style="font-size:0.6rem;color:var(--muted);margin-bottom:8px">Only the \ud83d\udcde Call button counts</div>'+
    '<div class="wk-chart">'+wk.map(function(d){return'<div class="wk-col"><div class="wk-lbl">'+d.lbl+'</div><div class="wk-bar"><div class="wk-fill" style="height:'+Math.max(8,(d.n/mx)*100)+'%;background:'+(d.isToday?'#22c55e':'#3a3a3a')+'"></div></div><div class="wk-num" style="color:'+(d.isToday?'#22c55e':'var(--muted)')+'">'+d.n+'</div></div>';}).join('')+'</div>';
  var keys=Object.keys(callTracker).sort(function(a,b){return b.localeCompare(a);});
  var tlog=document.getElementById('tracker-log');if(!tlog)return;
  if(!keys.length){tlog.innerHTML='<div class="empty"><p>No calls logged yet \ud83d\udcde</p></div>';return;}
  var mxA=Math.max.apply(null,keys.map(function(k){return callTracker[k];}));
  tlog.innerHTML=keys.map(function(k){return'<div class="tracker-row"><div><div style="font-weight:700;font-size:0.83rem">'+fmtDateKey(k)+(k===todayKey()?' <span style="font-size:0.58rem;background:rgba(34,197,94,.15);color:#22c55e;padding:1px 5px;border-radius:5px;font-weight:700">TODAY</span>':'')+'</div><div style="height:3px;background:var(--border);border-radius:2px;overflow:hidden;margin-top:5px;width:110px"><div style="height:100%;border-radius:2px;background:#fff;width:'+((callTracker[k]/mxA)*100)+'%"></div></div></div><div style="display:flex;align-items:center;gap:8px"><span class="tracker-num" onclick="editTrackerDay(\''+k+'\')">'+callTracker[k]+'</span><button class="btn btn-sm btn-ghost" onclick="editTrackerDay(\''+k+'\')" style="padding:3px 8px">\u270f\ufe0f</button></div></div>';}).join('');
}
function editTrackerDay(k){showModal2('Edit Calls','<div style="margin-bottom:9px">Date: <b>'+fmtDateKey(k)+'</b></div><input class="inp" id="tracker-edit-inp" type="number" min="0" value="'+(callTracker[k]||0)+'" style="font-size:1rem;font-weight:700;text-align:center"/>','Save',function(){var v=parseInt((document.getElementById('tracker-edit-inp')||{}).value||'0');if(!isNaN(v)&&v>=0){callTracker[k]=v;saveTracker();renderTracker();}showToast('Updated!');});}

// ── DETAIL ────────────────────────────────────────────────────────────────────
function openBiz(id){currentId=id;showScreen('screen-detail');}
function renderDetail(){
  var b=getBiz(currentId);if(!b){showScreen('screen-home');return;}
  document.getElementById('det-name').textContent=b.name;
  document.getElementById('det-phone').textContent=b.phone||'No phone saved';
  document.getElementById('det-wa-msg-btn').disabled=!b.phone;
  document.getElementById('det-wa-call-btn').disabled=!b.phone;

  // Info chips (rating, reviews)
  var chips='';
  if(b.rating)chips+='<span class="info-chip">\u2b50 '+esc(b.rating)+'</span>';
  if(b.reviewCount)chips+='<span class="info-chip">\ud83d\udcac '+esc(b.reviewCount)+' reviews</span>';
  chips+='<span class="info-chip" style="cursor:pointer;color:#22c55e" onclick="editDealPrice(\''+b.id+'\')">\ud83d\udcb0 RM'+(dealValue(b)).toLocaleString()+'</span>';
  var _lc=getLastContacted(b);if(_lc)chips+='<span class="info-chip" title="Last contacted">\ud83d\udcde '+timeAgo(_lc)+'</span>';
  document.getElementById('det-chips').innerHTML=chips;

  // Status strip (scrollable)
  document.getElementById('det-status-row').innerHTML=getStatuses().map(function(s){
    return'<div class="status-pill '+s.cls+(b.status===s.key?' active':'')+'" onclick="applyStatus(\''+s.key+'\')">'+esc(s.label)+'</div>';
  }).join('');

  // Due box
  var dueEl=document.getElementById('det-due-box');
  if(b.dueDate){
    var ds=getDueState(b)||'future';
    dueEl.innerHTML='<div class="due-box '+ds+'"><div><div style="font-size:0.65rem;font-weight:700;color:var(--muted)">\ud83d\udcc5 Follow-up Due</div><div style="font-size:0.87rem;font-weight:700;margin-top:2px">'+esc(fmtDue(b))+'</div><div style="font-size:0.65rem;color:var(--muted);margin-top:3px">'+esc(fmtDueExact(b))+'</div></div><button class="btn btn-sm btn-ghost" onclick="showScreen(\'screen-edit\')">Edit</button></div>';
  }else dueEl.innerHTML='';

  // Working hours card
  var hc=document.getElementById('det-hours-card');
  if(b.workingHoursParsed){
    var os=getOpenStatus(b);
    var osHtml=os?renderMiniCap(b,null):'';
    hc.innerHTML='<div class="card"><div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px"><div class="card-h" style="margin-bottom:0">\ud83d\udd52 Working Hours</div>'+osHtml+'</div>'+renderHoursTable(b.workingHoursParsed)+'</div>';
  }else if(b.workingHoursRaw){
    hc.innerHTML='<div class="card"><div class="card-h">\ud83d\udd52 Working Hours (raw)</div><div style="font-size:0.78rem;color:var(--muted);line-height:1.55">'+esc(b.workingHoursRaw)+'</div></div>';
  }else hc.innerHTML='';

  // Address card
  var ac=document.getElementById('det-address-card');
  var addrContent='';
  if(b.address)addrContent+='<div style="font-size:0.82rem;margin-bottom:8px">\ud83d\udccd '+esc(b.address)+'</div>';
  if(safeMapUrl(b.googleMapsUrl))addrContent+='<a href="'+esc(b.googleMapsUrl)+'" target="_blank" rel="noopener noreferrer" style="display:inline-flex;align-items:center;gap:5px" class="btn btn-ghost btn-sm">Open map</a>';
  ac.innerHTML=addrContent?'<div class="card">'+addrContent+'</div>':'';

  document.getElementById('det-notes').value=b.notes||'';
  renderDetailActivity();
}

function renderDetailActivity(){
  var b=getBiz(currentId);if(!b)return;
  // Per-biz call summary
  var callLogEl=document.getElementById('det-call-summary');
  if(callLogEl){
    var cl=b.callLog||{};var clKeys=Object.keys(cl).sort(function(a,b){return b.localeCompare(a);}).slice(0,7);
    var totalCalls=Object.values(cl).reduce(function(s,v){return s+v;},0);
    var todayCl=cl[todayKey()]||0;
    callLogEl.innerHTML=totalCalls?
      '<div style="font-size:0.65rem;color:var(--muted);margin-bottom:5px">📞 <b>'+totalCalls+' total calls</b> &nbsp;·&nbsp; '+todayCl+' today &nbsp;·&nbsp; '+clKeys.length+' days</div>'+
      '<div style="display:flex;gap:4px;flex-wrap:wrap">'+clKeys.map(function(k){return'<span style="font-size:0.6rem;padding:2px 6px;border-radius:6px;background:rgba(96,165,250,.12);color:#60a5fa;white-space:nowrap">'+fmtDateKey(k)+': '+cl[k]+'</span>';}).join('')+'</div>'
      :'<div style="font-size:0.65rem;color:var(--muted)">No call history yet</div>';
  }
  var tl=(b.timeline||[]).slice().reverse();
  document.getElementById('det-tl').innerHTML=tl.length?tl.map(function(t){return'<div class="tl-item"><div class="tl-dot"></div><div class="tl-txt">'+esc(t.text)+'</div><div class="tl-time">'+timeAgo(t.ts)+'</div></div>';}).join(''):'<p style="font-size:0.75rem;color:var(--muted)">No activity yet</p>';
}

function editDealPrice(id){
  var b=getBiz(id);if(!b)return;
  showModal2('💰 Deal Price','<div style="font-size:0.78rem;color:var(--muted);margin-bottom:9px">Set the actual price for this deal (RM)</div><input class="inp" id="dp-inp" type="number" value="'+(dealValue(b))+'" style="font-size:1.1rem;font-weight:700;text-align:center"/>','Save',function(){
    var v=parseInt((document.getElementById('dp-inp')||{}).value||'0');
    if(Number.isFinite(v)&&v>=0){b.dealPrice=v;b.timeline=b.timeline||[];b.timeline.push({ts:Date.now(),text:'Deal price set to RM'+v.toLocaleString()});saveData();renderDetail();showToast('💰 Price updated: RM'+v.toLocaleString());}
  });
  setTimeout(function(){var el=document.getElementById('dp-inp');if(el){el.focus();el.select();}},200);
}

function getDaysInStatus(b){
  if(!b.timeline||!b.timeline.length)return null;
  var now=Date.now();
  // Find last status change
  var lastChange=null;
  for(var i=b.timeline.length-1;i>=0;i--){
    var t=b.timeline[i];
    if(t.text&&t.text.indexOf('Status')===0){lastChange=t.ts;break;}
  }
  if(!lastChange&&b.createdAt)lastChange=b.createdAt;
  if(!lastChange)return null;
  return Math.floor((now-lastChange)/86400000);
}

function applyStatus(key){
  var b=getBiz(currentId);if(!b)return;
  b.status=key;b.timeline=b.timeline||[];b.timeline.push({ts:Date.now(),text:'Status \u2192 '+getSt(key).label});
  setAutoDue(b,key);saveData();renderDetail();
  var map={interested:'afterCall',alreadyhave:'alreadyhave',seenprice:'price','2interested':'fu2interested','3interested':'fu3interested','2seenprice':'fu2seenprice','3seenprice':'raya',finalmessage:'finalMsg',closed:'closed',maybe:'maybeDoubleCheck'};
  if(map[key])curSit=map[key];
}

function saveNotes(){
  var b=getBiz(currentId);if(!b)return;
  var n=(document.getElementById('det-notes').value||'').trim();b.notes=n;
  if(n){b.timeline=b.timeline||[];b.timeline.push({ts:Date.now(),text:'Note: '+n.slice(0,60)+(n.length>60?'\u2026':'')});}
  saveData();renderDetail();showToast('Note saved \u2713');
}

function handleWAMessage(){
  var b=getBiz(currentId);if(!b||!b.phone){showToast('No phone number saved');return;}
  b.timeline=b.timeline||[];b.timeline.push({ts:Date.now(),text:'WhatsApp message opened'});saveData();
  window.open('https://wa.me/'+whatsappNumber(b.phone),'_blank','noopener,noreferrer');
}

function handleWACall(){
  var b=getBiz(currentId);if(!b||!b.phone){showToast('No phone number saved');return;}
  var k=todayKey();callTracker[k]=(callTracker[k]||0)+1;saveTracker();
  // Per-biz call log
  b.callLog=b.callLog||{};b.callLog[k]=(b.callLog[k]||0)+1;
  b.timeline=b.timeline||[];b.timeline.push({ts:Date.now(),text:'WhatsApp call (+1 tracker)'});saveData();
  window.open('https://wa.me/'+whatsappNumber(b.phone),'_blank','noopener,noreferrer');
  setTimeout(function(){openWorkflow();},1800);
}

var _delBak=null,_delTimer=null;
function confirmDelete(){
  var b=getBiz(currentId);if(!b)return;
  _delBak={biz:JSON.parse(JSON.stringify(b)),idx:businesses.findIndex(function(x){return x.id===currentId;})};
  businesses=businesses.filter(function(x){return x.id!==currentId;});
  saveData();showScreen('screen-home');
  var te=document.getElementById('toast');
  if(te){te.innerHTML='';te.appendChild(document.createTextNode('\uD83D\uDDD1 '+b.name+' deleted \u2014 '));
    var ub=document.createElement('span');ub.textContent='UNDO';
    ub.style.cssText='color:#60a5fa;font-weight:900;cursor:pointer;text-decoration:underline;margin-left:4px';
    ub.onclick=function(){clearTimeout(_delTimer);if(_delBak){var arr=businesses.slice();arr.splice(_delBak.idx,0,_delBak.biz);businesses=arr;saveData();renderHome();showToast('\u21a9 Restored: '+_delBak.biz.name);_delBak=null;}};
    te.appendChild(ub);te.classList.add('show');
    _delTimer=setTimeout(function(){te.classList.remove('show');_delBak=null;},7000);
  }
}

// ── EDIT ──────────────────────────────────────────────────────────────────────
function populateEdit(){
  var b=getBiz(currentId);if(!b)return;
  editStatusDraft=b.status;
  document.getElementById('edit-name').value=b.name||'';
  document.getElementById('edit-phone').value=b.phone||'';
  document.getElementById('edit-address').value=b.address||'';
  document.getElementById('edit-rating').value=b.rating||'';
  document.getElementById('edit-reviews').value=b.reviewCount||'';
  document.getElementById('edit-maps').value=b.googleMapsUrl||'';
  document.getElementById('edit-dealprice').value=dealValue(b);
  if(b.dueDate){var d=new Date(b.dueDate);document.getElementById('edit-due').value=new Date(d.getTime()-d.getTimezoneOffset()*60000).toISOString().slice(0,16);}
  else document.getElementById('edit-due').value='';
  renderEditStatuses();
  // Populate hours textarea from parsed data (reconstruct human-readable)
  var hp=document.getElementById('edit-hours-paste');
  var hpv=document.getElementById('edit-hours-preview');
  if(hp){
    if(b.workingHoursParsed){
      var lines=[];
      DAYS_KEYS.forEach(function(key,i){
        var day=b.workingHoursParsed[key];if(!day)return;
        if(day.isClosed)lines.push(DAYS_FULL[i]+': Closed');
        else if(day.is24Hours)lines.push(DAYS_FULL[i]+': Open 24 hours');
        else if(day.ranges&&day.ranges.length)lines.push(DAYS_FULL[i]+': '+day.ranges.map(function(r){return fmt12(r.start)+' - '+fmt12(r.end);}).join(' | '));
      });
      hp.value=lines.join('\n');
      if(hpv)hpv.innerHTML=renderHoursTable(b.workingHoursParsed);
    }else{hp.value=b.workingHoursRaw||'';if(hpv)hpv.innerHTML='';}
  }
}


function openStatusMgr(){renderStatusMgr();openSh('stmgr-bd','stmgr-sheet');}
function renderSettingsStatusMgr(){
  var el=document.getElementById('set-content');if(!el)return;
  var html='<div style="display:flex;align-items:center;gap:9px;margin-bottom:13px">'
    +'<button class="btn btn-ghost btn-sm" onclick="renderSettings()" style="font-size:.75rem">&#8592; Back</button>'
    +'<div style="font-size:.95rem;font-weight:900">Manage Statuses</div>'
    +'</div>';
  var ss=getStatuses();
  html+='<div style="font-size:.72rem;color:var(--muted);margin-bottom:11px;line-height:1.55">Reorder with arrows. Edit label, colour, and due days. Add custom statuses with your own templates.</div>';
  ss.forEach(function(s,i){
    var isC=!!(settings.customStatuses||[]).find(function(x){return x.key===s.key;});
    html+='<div class="set-card" style="display:flex;align-items:center;gap:9px;padding:10px 13px;margin-bottom:6px">';
    html+='<div style="width:11px;height:11px;border-radius:50%;background:'+s.color+';flex-shrink:0"></div>';
    html+='<div style="flex:1;min-width:0"><div style="font-size:.85rem;font-weight:700">'+esc(s.label)+'</div><div style="font-size:.62rem;color:var(--muted)">Due: '+s.autoDays+'d</div></div>';
    var ks="'"+ s.key +"'";
    html+='<button class="btn btn-ghost btn-sm" style="padding:3px 9px;font-size:.72rem" onclick="editStatusItem('+ks+')">&#9998;</button>';
    html+=(i>0?'<button class="btn btn-ghost btn-sm" style="padding:3px 7px" onclick="moveStatusS('+ks+',true)">&#8593;</button>':'<span style="width:30px"></span>');
    html+=(i<ss.length-1?'<button class="btn btn-ghost btn-sm" style="padding:3px 7px" onclick="moveStatusS('+ks+',false)">&#8595;</button>':'<span style="width:30px"></span>');
    if(isC)html+='<button class="btn btn-ghost btn-sm" style="padding:3px 7px;color:#f87171" onclick="deleteCustomStatusS('+ks+')">&#10005;</button>';
    html+='</div>';
  });
  html+='<div style="margin-top:11px"><button class="btn btn-ghost btn-full" style="border-style:dashed;font-size:.83rem" onclick="addCustomStatusS()">+ Add New Status</button></div>';
  html+='<div style="height:20px"></div>';
  el.innerHTML=html;
}
function moveStatusS(key,up){moveStatus(key,up);renderSettingsStatusMgr();}
function deleteCustomStatusS(key){deleteCustomStatus(key);renderSettingsStatusMgr();}
function addCustomStatusS(){addCustomStatus();}

function renderStatusMgr(){
  var el=document.getElementById('stmgr-list');if(!el)return;
  var ss=getStatuses();
  el.innerHTML=ss.map(function(s,i){
    var isC=!!(settings.customStatuses||[]).find(function(x){return x.key===s.key;});
    var row='<div style="display:flex;align-items:center;gap:8px;padding:8px 0;border-bottom:1px solid var(--border)">';
    row+='<div style="width:11px;height:11px;border-radius:50%;background:'+s.color+';flex-shrink:0"></div>';
    row+='<div style="flex:1;font-size:.84rem;font-weight:700">'+esc(s.label)+'</div>';
    row+='<span style="font-size:.62rem;color:var(--muted);margin-right:2px">'+s.autoDays+'d</span>';
    row+='<button class="btn btn-ghost btn-sm" style="padding:2px 7px;font-size:.72rem" onclick="editStatusItem('+"'"+ s.key +"'"+')">&#9998;</button>';
    row+=(i>0?'<button class="btn btn-ghost btn-sm" style="padding:2px 7px" onclick="moveStatus('+"'"+ s.key +"'"+',true)">&#8593;</button>':'<span style="width:30px"></span>');
    row+=(i<ss.length-1?'<button class="btn btn-ghost btn-sm" style="padding:2px 7px" onclick="moveStatus('+"'"+ s.key +"'"+',false)">&#8595;</button>':'<span style="width:30px"></span>');
    row+=(isC?'<button class="btn btn-ghost btn-sm" style="padding:2px 7px;color:#f87171" onclick="deleteCustomStatus('+"'"+ s.key +"'"+')">&#10005;</button>':'');
    row+='</div>';
    return row;
  }).join('');
}
function moveStatus(key,up){
  var order=getStatuses().map(function(s){return s.key;});
  var i=order.indexOf(key);if(i===-1)return;
  var j=up?i-1:i+1;if(j<0||j>=order.length)return;
  var tmp=order[i];order[i]=order[j];order[j]=tmp;
  statusOrder=order;
  localStorage.setItem('crm_local_v1_status_order',JSON.stringify(statusOrder));
  settings.statusOrder=statusOrder;saveSettings();
  renderStatusMgr();
  renderEditStatuses();
}
function editStatusItem(key){
  var all=getAllStatuses();
  var s=all.find(function(x){return x.key===key;});
  if(!s)return;
  var isC=!!(settings.customStatuses||[]).find(function(x){return x.key===key;});
  var h='<div style="display:flex;flex-direction:column;gap:7px">'
    +'<input class="inp" id="es-lbl" value="'+esc(s.label)+'" placeholder="Label"/>'
    +'<div style="display:flex;gap:8px;align-items:center"><span style="font-size:.75rem;color:var(--muted);flex:1">Colour</span><input type="color" id="es-col" value="'+s.color+'" style="width:44px;height:36px;border:none;border-radius:8px;cursor:pointer;padding:0"/></div>'
    +'<div style="display:flex;gap:8px;align-items:center"><span style="font-size:.75rem;color:var(--muted);flex:1">Due after (days, 0=none)</span><input class="inp" type="number" id="es-days" value="'+s.autoDays+'" style="width:70px;text-align:right"/></div>'
    +'</div>';
  showModal2('Edit: '+esc(s.label),h,'Save',function(){
    var lbl=(document.getElementById('es-lbl').value||s.label).trim();
    var col=document.getElementById('es-col').value||s.color;
    var days=Math.max(0,parseInt(document.getElementById('es-days').value)||0);
    if(isC){
      var cs=(settings.customStatuses||[]).find(function(x){return x.key===key;});
      if(cs){cs.label=lbl;cs.color=col;cs.autoDays=days;}
      // Update T_DEFAULT label too
      if(T_DEFAULT[key])T_DEFAULT[key].label=lbl;
    } else {
      settings.customOverrides=settings.customOverrides||{};
      settings.customOverrides[key]={label:lbl,color:col,autoDays:days};
      var sd=STATUSES_DEFAULT.find(function(x){return x.key===key;});
      if(sd){sd.label=lbl;sd.color=col;sd.autoDays=days;}
    }
    saveSettings();
    renderStatusMgr(); // refresh bottom-sheet version if open
    // Refresh settings page status manager if currently open
    var sc=document.getElementById('set-content');
    if(sc&&sc.querySelector('.set-card'))renderSettingsStatusMgr();
    renderHome();showToast('Saved!');
  });
}
function addCustomStatus(){
  var h='<div style="display:flex;flex-direction:column;gap:7px">'
    +'<input class="inp" id="ns-lbl" placeholder="Status name"/>'
    +'<div style="display:flex;gap:8px;align-items:center"><span style="font-size:.75rem;color:var(--muted);flex:1">Colour</span><input type="color" id="ns-col" value="#6366f1" style="width:44px;height:36px;border:none;border-radius:8px;cursor:pointer;padding:0"/></div>'
    +'<div style="display:flex;gap:8px;align-items:center"><span style="font-size:.75rem;color:var(--muted);flex:1">Due after (days)</span><input class="inp" type="number" id="ns-days" value="3" style="width:70px;text-align:right"/></div>'
    +'<textarea class="inp" id="ns-en" placeholder="English message (optional)" style="height:68px;font-size:.78rem"></textarea>'
    +'<textarea class="inp" id="ns-bm" placeholder="Malay message (optional)" style="height:68px;font-size:.78rem"></textarea>'
    +'</div>';
  showModal2('+ New Status',h,'Add',function(){
    var lbl=(document.getElementById('ns-lbl').value||'Custom').trim();
    var col=document.getElementById('ns-col').value||'#6366f1';
    var days=Math.max(0,parseInt(document.getElementById('ns-days').value)||0);
    var en=(document.getElementById('ns-en').value||'').trim();
    var bm=(document.getElementById('ns-bm').value||'').trim();
    var key='cs_'+Date.now().toString(36);
    settings.customStatuses=settings.customStatuses||[];
    settings.customStatuses.push({key:key,label:lbl,color:col,textColor:'#fff',cls:'s-custom',prog:30,autoDays:days,en:en,bm:bm});
    if(en||bm){T_DEFAULT[key]={label:lbl,en:en||lbl,bm:bm||lbl};STMPL[key]=[key];}
    var newOrder=getStatuses().map(function(s){return s.key;}).concat([key]);
    statusOrder=newOrder;
    settings.statusOrder=statusOrder; // stamp before save
    localStorage.setItem('crm_local_v1_status_order',JSON.stringify(statusOrder));
    saveSettings();renderStatusMgr();renderSettingsStatusMgr();renderHome();showToast('\u2705 '+lbl+' added!');
  });
  setTimeout(function(){var el=document.getElementById('ns-lbl');if(el)el.focus();},200);
}
function deleteCustomStatus(key){
  showModal('Delete Status?','Businesses with this status keep it but it won\'t appear in lists.',function(){
    settings.customStatuses=(settings.customStatuses||[]).filter(function(s){return s.key!==key;});
    statusOrder=statusOrder.filter(function(k){return k!==key;});
    settings.statusOrder=statusOrder;
    localStorage.setItem('crm_local_v1_status_order',JSON.stringify(statusOrder));
    saveSettings();renderStatusMgr();renderHome();showToast('Deleted');
  });
}
function renderEditStatuses(){
  var strip=document.getElementById('edit-status-row');if(!strip)return;
  strip.innerHTML=getStatuses().map(function(s){return'<div class="status-pill '+s.cls+(editStatusDraft===s.key?' active':'')+'" data-status-key="'+esc(s.key)+'" onclick="editPickStatus(\''+s.key+'\')">'+esc(s.label)+'</div>';}).join('');
}
function editPickStatus(key){
  if(!getBiz(currentId)||!getStatuses().some(function(s){return s.key===key;}))return;
  editStatusDraft=key;
  document.getElementById('edit-status-row').querySelectorAll('.status-pill').forEach(function(el){
    el.classList.toggle('active',el.dataset.statusKey===key);
  });
}

function saveEdit(){
  var b=getBiz(currentId);if(!b)return;
  if(getStatuses().some(function(s){return s.key===editStatusDraft;}))b.status=editStatusDraft;
  var name=(document.getElementById('edit-name').value||'').trim();if(name)b.name=name;
  b.phone=fmtPhone(document.getElementById('edit-phone').value||'');
  b.address=(document.getElementById('edit-address').value||'').trim();
  b.rating=parseFloat(document.getElementById('edit-rating').value)||null;
  b.reviewCount=(document.getElementById('edit-reviews').value||'').trim();
  b.googleMapsUrl=safeMapUrl(document.getElementById('edit-maps').value||'');
  var dp=parseInt(document.getElementById('edit-dealprice').value||'0');if(Number.isFinite(dp)&&dp>=0)b.dealPrice=dp;
  var due=document.getElementById('edit-due').value;b.dueDate=due?new Date(due).getTime():null;
  var hoursRaw=cleanHoursInput(document.getElementById('edit-hours-paste').value||'');
  b.workingHoursRaw=hoursRaw;b.workingHoursParsed=parseWorkingHours(hoursRaw);
  b.timeline=b.timeline||[];b.timeline.push({ts:Date.now(),text:'Details updated'});
  saveData();showToast('Saved \u2713');showScreen('screen-detail');
}

// ── LONG PRESS ────────────────────────────────────────────────────────────────
function lpStart(id){lpTimer=setTimeout(function(){openQS(id,null);},650);}
function lpCancel(){clearTimeout(lpTimer);}
function openQS(id,e){
  if(e){e.preventDefault();e.stopPropagation();}
  qsBizId=id;var b=getBiz(id);if(!b)return;
  document.getElementById('qs-bname').textContent=b.name;
  document.getElementById('qs-pills').innerHTML=getStatuses().map(function(s){return'<div class="status-pill '+s.cls+(b.status===s.key?' active':'')+'" style="margin-bottom:5px" onclick="qsApply(\''+s.key+'\')">'+esc(s.label)+'</div>';}).join('');
  openSh('qs-bd','qs-sheet');
}
function qsApply(key){
  var b=getBiz(qsBizId);if(!b)return;
  b.status=key;b.timeline=b.timeline||[];b.timeline.push({ts:Date.now(),text:'Status (quick): '+getSt(key).label});
  setAutoDue(b,key);saveData();closeSheet2('qs-bd','qs-sheet');renderHome();showToast('Status updated!');
}

// ── WORKFLOW ──────────────────────────────────────────────────────────────────
function openWorkflow(){
  var b=getBiz(currentId);if(!b)return;
  document.getElementById('wf-bname').textContent=b.name;
  var s=b.status,outs=[];
  if(['new','maybe','alreadyhave'].indexOf(s)>-1){outs=[{i:'\ud83d\udcf1',l:'Interested — wants demo',d:'They said yes',c:'ob-green',a:'wf_interested'},{i:'\ud83c\udf10',l:'Already have website',d:'Pitch modern upgrade',c:'ob-blue',a:'wf_alreadyhave'},{i:'\u2753',l:'Maybe have website',d:'Need to double check',c:'ob-purple',a:'wf_maybe'},{i:'\u274c',l:'Rejected',d:'Said no',c:'ob-red',a:'wf_rejected'},{i:'\ud83d\udcf5',l:'No answer',d:'Try again later',c:'ob-gray',a:'wf_noresponse'}];}
  else if(s==='alreadyhave'){outs=[{i:'\u2705',l:'Interested in upgrade!',d:'Send demo link',c:'ob-green',a:'wf_interested'},{i:'\u274c',l:'Not interested',d:'Mark rejected',c:'ob-red',a:'wf_rejected'},{i:'\ud83d\udd10',l:'No response',d:'Maybe in the future',c:'ob-gray',a:'wf_future'}];}
  else if(['interested','2interested','3interested'].indexOf(s)>-1){outs=[{i:'\ud83d\udcb0',l:'Boss has seen the price',d:'Discuss pricing',c:'ob-yellow',a:'wf_seenprice'},{i:'\u274c',l:'Rejected',d:'Said no',c:'ob-red',a:'wf_rejected'},{i:'\ud83d\udd04',l:'No update yet',d:'Still waiting',c:'ob-gray',a:'wf_nochange'}];}
  else if(['seenprice','2seenprice','3seenprice'].indexOf(s)>-1){outs=[{i:'\ud83e\udd1d',l:'They want to proceed!',d:'Close the deal!',c:'ob-green',a:'wf_closed'},{i:'\ud83d\udcac',l:'Monthly fee question',d:'Explain what is included',c:'ob-purple',a:'wf_explain349'},{i:'\ud83c\udfe0',l:'Domain/hosting question',d:'Explain domain',c:'ob-blue',a:'wf_domain'},{i:'\ud83e\udd11',l:'Price too high',d:'Discuss a revised offer',c:'ob-orange',a:'wf_negotiate'},{i:'\ud83d\udcf5',l:'No response',d:'Send follow-up',c:'ob-gray',a:'wf_pricenoresponse'},{i:'\u274c',l:'Rejected',d:'Said no',c:'ob-red',a:'wf_rejected'}];}
  else{outs=[{i:'\ud83d\udd04',l:'Interested again!',d:'Back to interested',c:'ob-green',a:'wf_interested'},{i:'\u2705',l:'Deal Closed!',d:'Closed Won',c:'ob-purple',a:'wf_closed'},{i:'\u274c',l:'Rejected',d:'Said no',c:'ob-red',a:'wf_rejected'}];}
  document.getElementById('wf-content').innerHTML=outs.map(function(o){return'<button class="out-btn '+o.c+'" onclick="wfAction(\''+o.a+'\')" style="text-align:left"><div class="out-icon">'+o.i+'</div><div class="out-lbl">'+o.l+'</div><div class="out-desc">'+o.d+'</div></button>';}).join('')+'<div style="height:12px"></div>';
  openSh('wf-bd','wf-sheet');
}
function wfAction(a){
  var b=getBiz(currentId);if(!b)return;
  closeSheet2('wf-bd','wf-sheet');
  function go(key,tmpl,toast){applyStatus(key);if(tmpl)setTimeout(function(){curSit=tmpl;openSheet();},350);if(toast)showToast(toast);}
  var acts={
    wf_interested:function(){go('interested','afterCall','Interested! Template ready');},
    wf_alreadyhave:function(){go('alreadyhave','alreadyhave','Template ready');},
    wf_maybe:function(){go('maybe','maybeDoubleCheck','Double check template');},
    wf_seenprice:function(){go('seenprice','price','Pricing template ready');},
    wf_rejected:function(){applyStatus('rejected');showToast('Marked Rejected');},
    wf_closed:function(){go('closed','closed','Closed Won! \ud83c\udf89');},
    wf_future:function(){go('maybeinfuture','maybeHasWebsite','Maybe Future');},
    wf_noresponse:function(){b.timeline=b.timeline||[];b.timeline.push({ts:Date.now(),text:'No answer'});saveData();renderDetail();showToast('Logged');},
    wf_nochange:function(){showToast('No change');},
    wf_explain349:function(){curSit='rm349';setTimeout(function(){openSheet();},300);},
    wf_domain:function(){curSit='domain';setTimeout(function(){openSheet();},300);},
    wf_negotiate:function(){curSit='negotiate';setTimeout(function(){openSheet();},300);},
    wf_pricenoresponse:function(){
      var next={seenprice:'2seenprice','2seenprice':'3seenprice','3seenprice':'finalmessage'}[b.status]||b.status;
      var tmpl={seenprice:'fu2seenprice','2seenprice':'fu2seenprice','3seenprice':'raya',finalmessage:'finalMsg'}[b.status];
      go(next,tmpl,'Follow-up ready');
    }
  };
  if(acts[a])acts[a]();
}

// ── TEMPLATE SHEET ────────────────────────────────────────────────────────────
function openSheet(){
  var b=getBiz(currentId);
  if(b){document.getElementById('tmpl-ctx').textContent=b.name+' \u2014 tap to copy, pencil to edit';if(!curSit){var m=STMPL[b.status];curSit=m?m[0]:Object.keys(T_DEFAULT)[0];}}
  renderSheet();openSh('tmpl-bd','tmpl-sheet');
}
function renderSheet(){
  var b=getBiz(currentId);var name=b?b.name:'Business';
  var sugs=b?(STMPL[b.status]||Object.keys(T_DEFAULT)):Object.keys(T_DEFAULT);
  var T=getTemplates();
  document.getElementById('sit-tabs').innerHTML=sugs.map(function(k){return'<div class="sit-tab'+(curSit===k?' active':'')+'" onclick="setSit(\''+k+'\')">'+esc(T[k]?T[k].label:k)+'</div>';}).join('');
  var t=T[curSit]||T[Object.keys(T)[0]];if(!t)return;
  var isEN=!!(tmplEdits[curSit]&&tmplEdits[curSit].en!=null),isBM=!!(tmplEdits[curSit]&&tmplEdits[curSit].bm!=null);
  document.getElementById('tmpl-body').innerHTML=rTB('en',curSit,fill(t.en,name),isEN)+rTB('bm',curSit,fill(t.bm,name),isBM);
}
function rTB(lang,key,txt,edited){
  return'<div class="tmpl-block" id="tb-'+lang+'"><div class="tmpl-lang-bar"><span class="lang-badge '+(lang==='en'?'lang-en':'lang-bm')+'">'+lang.toUpperCase()+'</span><div style="display:flex;align-items:center;gap:6px">'+(edited?'<span class="edited-badge">Edited</span>':'')+'<button class="btn btn-ghost btn-sm" onclick="startEdit2(\''+lang+'\',\''+key+'\')" style="padding:3px 8px;font-size:0.68rem">\u270f\ufe0f</button>'+(edited?'<button class="btn btn-ghost btn-sm" onclick="resetEdit2(\''+lang+'\',\''+key+'\')" style="padding:3px 8px;font-size:0.65rem;color:#f87171">Reset</button>':'')+'</div></div><div class="tmpl-msg" id="tm-'+lang+'" onclick="copyTmpl(\''+lang+'\',\''+key+'\')">'+esc(txt)+'</div></div>';
}
function setSit(k){curSit=k;renderSheet();}
function startEdit2(lang,key){var b=getBiz(currentId);var name=b?b.name:'Business';var T=getTemplates();var t=T[key];if(!t)return;var txt=fill(lang==='en'?t.en:t.bm,name);var block=document.getElementById('tb-'+lang);if(!block)return;var msgDiv=block.querySelector('.tmpl-msg');if(!msgDiv)return;msgDiv.outerHTML='<textarea class="tmpl-textarea" id="te-'+lang+'">'+esc(txt)+'</textarea><div class="tmpl-save-row"><button class="btn btn-green btn-sm" onclick="saveTmplEdit(\''+lang+'\',\''+key+'\')">Save</button><button class="btn btn-ghost btn-sm" onclick="renderSheet()">Cancel</button></div>';}
function saveTmplEdit(lang,key){var ta=document.getElementById('te-'+lang);if(!ta)return;if(!tmplEdits[key])tmplEdits[key]={};tmplEdits[key][lang]=ta.value;localStorage.setItem('crm_local_v1_tmpl_edits',JSON.stringify(tmplEdits));renderSheet();showToast('Saved \u2713');}
function resetEdit2(lang,key){if(!tmplEdits[key])return;delete tmplEdits[key][lang];if(!Object.keys(tmplEdits[key]).length)delete tmplEdits[key];localStorage.setItem('crm_local_v1_tmpl_edits',JSON.stringify(tmplEdits));renderSheet();showToast('Reset \u2713');}
function copyTmpl(lang,key){
  var b=getBiz(currentId);var name=b?b.name:'Business';var T=getTemplates();var t=T[key];if(!t)return;
  var txt=fill(lang==='en'?t.en:t.bm,name);
  doCopy(txt,'Copied! Paste into WhatsApp');
  if(b){b.timeline=b.timeline||[];b.timeline.push({ts:Date.now(),text:'Template: '+t.label+' ('+lang.toUpperCase()+')'});saveData();}
    if(b && key==='sendDemo'){
      var _acc=getActiveAcc();
      deductCredit(15);
      if(_acc){
        var _c=_acc.credits;
        var _col=_c<=60?'#ef4444':_c<=150?'#fb923c':'#22c55e';
        var _bg=_c<=60?'rgba(127,29,29,.95)':_c<=150?'rgba(120,53,15,.95)':'rgba(20,83,45,.95)';
        var _t=document.getElementById('toast');
        _t.textContent=_acc.name+' — '+_c+'/'+_acc.maxCredits+' credits left';
        _t.style.background=_bg;_t.style.color=_col;
        _t.classList.add('show');
        setTimeout(function(){_t.classList.remove('show');_t.style.background='';_t.style.color='';},3000);
      }
    }
  if(key==='afterCall'&&b&&b.status==='interested'){setTimeout(function(){curSit='sendDemo';renderSheet();},600);}
  if(key==='fu2interested'&&b&&b.status==='interested'){applyStatus('2interested');renderSheet();}
  if(key==='fu2seenprice'&&b&&b.status==='seenprice'){applyStatus('2seenprice');renderSheet();}
}
function copyPriceEN(){doCopy(getTemplates().price&&getTemplates().price.en||'','EN copied!');}
function copyPriceBM(){doCopy(getTemplates().price&&getTemplates().price.bm||'','BM copied!');}

// ── SETTINGS ──────────────────────────────────────────────────────────────────
function openSettings(){renderSettings();openSh('set-bd','set-sheet');}

function renderTemplateSettings(){
  var el=document.getElementById('set-content');if(!el)return;
  var T=getTemplates();
  var keys=Object.keys(T_DEFAULT);
  var html='<div style="display:flex;align-items:center;gap:9px;margin-bottom:4px">'
    +'<button class="btn btn-ghost btn-sm" onclick="renderSettings()" style="font-size:.75rem">&#8592; Back</button>'
    +'<div style="font-size:.95rem;font-weight:900">Message Templates</div>'
    +'</div>'
    +'<div style="font-size:.72rem;color:var(--muted);margin-bottom:14px;line-height:1.5">Tap <b style="color:var(--text)">Save</b> on any message to update it. Saved in this browser.</div>';

  keys.forEach(function(k){
    var t=T[k];
    var enEdited=!!(tmplEdits[k]&&tmplEdits[k].en!=null);
    var bmEdited=!!(tmplEdits[k]&&tmplEdits[k].bm!=null);
    var isEdited=enEdited||bmEdited;

    // Find the associated status colour for this template (if any)
    var stColor='#6366f1';
    Object.keys(STMPL).forEach(function(sk){
      if((STMPL[sk]||[]).indexOf(k)>-1){
        var st=getAllStatuses().find(function(s){return s.key===sk;});
        if(st)stColor=st.color;
      }
    });

    // Card with left accent border matching the status colour
    html+='<div style="border-radius:12px;border:1px solid var(--border);background:var(--card);overflow:hidden;margin-bottom:14px">';

    // Header bar
    html+='<div style="display:flex;align-items:center;gap:10px;padding:11px 14px;border-bottom:1px solid var(--border);background:var(--card2)">';
    html+='<div style="width:4px;height:28px;border-radius:3px;background:'+stColor+';flex-shrink:0"></div>';
    html+='<div style="flex:1"><div style="font-size:.9rem;font-weight:800">'+esc(t.label)+'</div>';
    if(isEdited)html+='<div style="font-size:.6rem;color:#22c55e;font-weight:700;margin-top:1px">&#10003; Custom version saved</div>';
    else html+='<div style="font-size:.6rem;color:var(--muted);margin-top:1px">Using default</div>';
    html+='</div></div>';

    // EN section
    html+='<div style="padding:12px 14px 6px">';
    html+='<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:6px">';
    html+='<div style="font-size:.68rem;font-weight:800;letter-spacing:.07em;color:#60a5fa;text-transform:uppercase">English</div>';
    if(enEdited)html+='<span style="font-size:.58rem;background:rgba(96,165,250,.15);color:#60a5fa;padding:1px 6px;border-radius:6px;font-weight:700">Edited</span>';
    html+='</div>';
    html+='<textarea id="ts-en-'+k+'" style="width:100%;background:var(--card2);border:1.5px solid '+(enEdited?'#60a5fa':'var(--border)')+';border-radius:9px;padding:10px;color:var(--text);font-size:.78rem;line-height:1.6;resize:vertical;min-height:82px;font-family:inherit;box-sizing:border-box">'+esc(t.en)+'</textarea>';
    html+='<div style="display:flex;gap:6px;margin-top:6px">';
    html+='<button class="btn btn-w btn-sm" style="flex:1;font-size:.73rem;font-weight:700" data-tl="en" data-tk="'+k+'" onclick="saveTFS(this)">&#10003; Save EN</button>';
    if(enEdited)html+='<button class="btn btn-ghost btn-sm" style="font-size:.72rem;color:#f87171" data-tl="en" data-tk="'+k+'" onclick="resetTFS(this)">Reset</button>';
    html+='</div></div>';

    // Divider
    html+='<div style="height:1px;background:var(--border);margin:0 14px"></div>';

    // BM section
    html+='<div style="padding:10px 14px 13px">';
    html+='<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:6px">';
    html+='<div style="font-size:.68rem;font-weight:800;letter-spacing:.07em;color:#a78bfa;text-transform:uppercase">Malay (BM)</div>';
    if(bmEdited)html+='<span style="font-size:.58rem;background:rgba(167,139,250,.15);color:#a78bfa;padding:1px 6px;border-radius:6px;font-weight:700">Edited</span>';
    html+='</div>';
    html+='<textarea id="ts-bm-'+k+'" style="width:100%;background:var(--card2);border:1.5px solid '+(bmEdited?'#a78bfa':'var(--border)')+';border-radius:9px;padding:10px;color:var(--text);font-size:.78rem;line-height:1.6;resize:vertical;min-height:82px;font-family:inherit;box-sizing:border-box">'+esc(t.bm)+'</textarea>';
    html+='<div style="display:flex;gap:6px;margin-top:6px">';
    html+='<button class="btn btn-w btn-sm" style="flex:1;font-size:.73rem;font-weight:700" data-tl="bm" data-tk="'+k+'" onclick="saveTFS(this)">&#10003; Save BM</button>';
    html+='<button class="btn btn-ghost btn-sm" style="font-size:.72rem;color:#f87171" data-tl="bm" data-tk="'+k+'" onclick="resetTFS(this)">Reset</button>';
    html+='</div></div>';
    html+='</div>';
  });

  html+='<div style="height:20px"></div>';
  el.innerHTML=html;
}

function saveTFS(btn){
  var lang=btn.getAttribute('data-tl');
  var key=btn.getAttribute('data-tk');
  var ta=document.getElementById('ts-'+lang+'-'+key);if(!ta)return;
  if(!tmplEdits[key])tmplEdits[key]={};
  tmplEdits[key][lang]=ta.value;
  _cleanTmplEdits();
  localStorage.setItem('crm_local_v1_tmpl_edits',JSON.stringify(tmplEdits));
  showToast('Saved locally');
  renderTemplateSettings();
}
function resetTFS(btn){
  var lang=btn.getAttribute('data-tl');
  var key=btn.getAttribute('data-tk');
  if(!tmplEdits[key])return;
  delete tmplEdits[key][lang];
  if(!Object.keys(tmplEdits[key]).length)delete tmplEdits[key];
  localStorage.setItem('crm_local_v1_tmpl_edits',JSON.stringify(tmplEdits));
  showToast('Reset to default');
  renderTemplateSettings();
}
var activeSettingsTab = 'general';
function switchSettingsTab(t) {
  activeSettingsTab = t;
  renderSettings();
}

function renderSettings() {
  var el = document.getElementById('set-content'); if (!el) return;
  
  var tabs = [
    { key: 'general', label: 'General' },
    { key: 'leads', label: 'Leads' },
    { key: 'data', label: 'Backup' }
  ];
  
  var html = '<div class="sub-nav" style="margin: -13px -13px 15px; background:var(--card2)">' + 
      tabs.map(function(t) {
        return '<div class="sn-item ' + (activeSettingsTab === t.key ? 'active' : '') + '" onclick="switchSettingsTab(\'' + t.key + '\')">' + t.label + '</div>';
      }).join('') + 
    '</div>';

  if (activeSettingsTab === 'general') {
    html += renderGeneralSettings();
  } else if (activeSettingsTab === 'leads') {
    html += renderLeadSettings();
  } else if (activeSettingsTab === 'data') {
    html += renderDataSettings();
  }
  
  html += '<div style="height:40px"></div>';
  el.innerHTML = html;
}

function renderGeneralSettings() {
  return '<div class="set-sec-hdr">🎨 Appearance</div>' +
    '<div class="set-card">' +
      '<div class="op-row" style="margin-bottom:8px"><div><div class="op-label">Main Opacity</div><div class="op-sub">Card background</div></div>' +
      '<div style="display:flex;align-items:center;gap:7px"><input type="range" min="0" max="1" step="0.05" value="' + settings.mainOpacity + '" oninput="updateOpacity(\'main\',this.value)"/><span id="main-op-val" style="font-size:.75rem;font-weight:700">' + Math.round(settings.mainOpacity * 100) + '%</span></div></div>' +
      '<div class="op-row"><div><div class="op-label">Mini Opacity</div><div class="op-sub">Pill background</div></div>' +
      '<div style="display:flex;align-items:center;gap:7px"><input type="range" min="0" max="1" step="0.05" value="' + settings.miniOpacity + '" oninput="updateOpacity(\'mini\',this.value)"/><span id="mini-op-val" style="font-size:.75rem;font-weight:700">' + Math.round(settings.miniOpacity * 100) + '%</span></div></div>' +
    '</div>' +
    '<div class="set-sec-hdr">🧩 Netlify Accounts</div>' +
    '<div class="set-card" onclick="showScreen(\'screen-accounts\');closeSheet2(\'set-bd\',\'set-sheet\')">' +
      '<div class="op-row" style="cursor:pointer;margin-bottom:0"><div><div class="op-label">Manage Accounts</div><div class="op-sub">Credits & billing</div></div><span style="color:var(--muted)">›</span></div>' +
    '</div>' +
    '<div class="set-sec-hdr">🎨 Colors</div>' +
    '<div class="set-card">' +
      '<div style="display:flex;flex-wrap:wrap;gap:12px">' +
        [['bg','Background'],['card','Cards'],['card2','Inputs/Pills'],['border','Borders'],['text','Text'],['muted','Subtext']].map(function(p){
          var k=p[0],lbl=p[1];
          var c=settings.colors[k]||'#000';
          return '<div style="text-align:center"><div class="color-swatch" style="background:'+c+'" onclick="pickColor(\''+k+'\')" title="'+lbl+'"></div>' +
          '<input type="color" id="cp-'+k+'" style="opacity:0;position:absolute;width:0;height:0" value="'+c+'" onchange="applyColor(\''+k+'\',this.value)"/>' +
          '<div style="font-size:.56rem;color:var(--muted);font-weight:700;margin-top:4px">'+lbl+'</div></div>';
        }).join('') +
      '</div>' +
    '</div>';
}

function renderLeadSettings() {
  var dh=numberRange(settings.dueHour,0,23,10),dm=numberRange(settings.dueMin,0,59,30);
  var hStr=('0'+dh).slice(-2)+':'+('0'+dm).slice(-2);
  return '<div class="set-sec-hdr">🏷️ Status Management</div>' +
    '<div class="set-card">' +
      '<div style="font-size:.74rem;color:var(--muted);margin-bottom:9px">Edit labels, colors, and reorder.</div>' +
      '<button class="btn btn-ghost btn-full" onclick="renderSettingsStatusMgr()">Manage Statuses ›</button>' +
    '</div>' +
    '<div class="set-sec-hdr">⏰ Follow-up Time</div>' +
    '<div class="set-card">' +
      '<div class="op-row"><div><div class="op-label">Due Time</div><div class="op-sub">When follow-ups become due</div></div>' +
      '<input type="time" class="inp" value="'+hStr+'" style="width:100px;text-align:right" onchange="updateDueTime(this.value)"/></div>' +
    '</div>' +
    '<div class="set-sec-hdr">💰 Pricing</div>' +
    '<div class="set-card">' +
      '<div class="op-row"><div><div class="op-label">Default Price</div><div class="op-sub">For pipeline totals</div></div><input class="inp" type="number" value="' + (nonnegative(settings.defaultPrice,0)) + '" style="width:80px" onchange="settings.defaultPrice=Math.max(0,parseInt(this.value)||0);saveSettings();"/></div>' +
    '</div>';
}
function updateDueTime(val){
  if(!val)return;
  var parts=val.split(':');
  settings.dueHour=numberRange(parseInt(parts[0]),0,23,10);
  settings.dueMin=numberRange(parseInt(parts[1]),0,59,30);
  saveSettings();
  showToast('Due time set to '+val);
}

function renderDataSettings() {
  return '<div class="set-sec-hdr">💾 Data Management</div>' +
    '<div class="set-card">' +
      '<button class="btn btn-ghost btn-full" style="margin-bottom:8px" onclick="exportCSV()">Export CSV</button>' +
      '<button class="btn btn-ghost btn-full" style="margin-bottom:8px" onclick="exportJSON()">Backup JSON</button>' +
      '<button class="btn btn-ghost btn-full" style="color:#f87171" onclick="importJSON()">Restore JSON</button>' +
    '</div>';
}


function pickColor(key){var inp=document.getElementById('cp-'+key);if(inp){inp.click();}}
function applyColor(key,val){
  settings.colors[key]=val;
  // Update swatch visually
  var sw=document.querySelector('[onclick="pickColor(\''+key+'\')"]');
  if(sw)sw.style.background=val;
  // Apply to CSS variables instantly
  applyThemeColors();
  saveSettings();renderHome();
  // Re-render settings to show updated swatches
  if(activeSettingsTab==='general')renderSettings();
}
function updateOpacity(type,val){
  var v=parseFloat(val);
  if(type==='main'){settings.mainOpacity=v;var el=document.getElementById('main-op-val');if(el)el.textContent=Math.round(v*100)+'%';}
  else{settings.miniOpacity=v;var el2=document.getElementById('mini-op-val');if(el2)el2.textContent=Math.round(v*100)+'%';}
  saveSettings();renderHome();
}

// ── AI CHAT ───────────────────────────────────────────────────────────────────
function openChat(){
  document.getElementById('chat-ov').classList.remove('hidden');
  var msgs=document.getElementById('chat-msgs');
  if(!msgs.children.length)addAIMsg('Welcome!\nTry finding a business or asking for your statistics, due today, overdue, and pipeline value.');
  renderSugs();
}
function closeChat(){document.getElementById('chat-ov').classList.add('hidden');}
function addAIMsg(txt){var d=document.createElement('div');d.className='cmsg cmsg-a';d.style.whiteSpace='pre-wrap';d.textContent=txt;document.getElementById('chat-msgs').appendChild(d);scrollChat();}
function addTyping(){var d=document.createElement('div');d.className='cmsg cmsg-a';d.innerHTML='<div class="typing"><span class="tdot"></span><span class="tdot"></span><span class="tdot"></span></div>';document.getElementById('chat-msgs').appendChild(d);scrollChat();return d;}
function scrollChat(){var m=document.getElementById('chat-msgs');m.scrollTop=m.scrollHeight;}
function renderSugs(){document.getElementById('sug-row').innerHTML=['\ud83d\udcca My stats','\ud83d\udcc5 Due today','\ud83d\udd34 Overdue','\ud83d\udcb0 Pipeline','\ud83d\udc40 Interested','\ud83c\udf89 Closed'].map(function(s){return'<div class="sug-chip" onclick="sendChatWith(\''+s.replace(/^[^\s]+\s/,'')+'\')">'+s+'</div>';}).join('');}
function sendChatWith(msg){document.getElementById('chat-inp').value=msg;sendChat();}
function sendChat(){
  var inp=document.getElementById('chat-inp');var msg=inp.value.trim();if(!msg)return;
  inp.value='';
  var ud=document.createElement('div');ud.className='cmsg cmsg-u';ud.textContent=msg;document.getElementById('chat-msgs').appendChild(ud);scrollChat();
  var typing=addTyping();
  setTimeout(function(){typing.remove();addAIMsg(processAI(msg.toLowerCase()));},600);
}
function processAI(q){
  var STATS=getStatuses();var counts={};STATS.forEach(function(s){counts[s.key]=businesses.filter(function(b){return b.status===s.key;}).length;});
  if(q.indexOf('find')>-1||q.indexOf('search')>-1){var term=q.replace(/find|search|for|up|me|the|business/gi,'').trim();if(!term)return'What business? e.g. "find example business"';var r=businesses.filter(function(b){return b.name.toLowerCase().indexOf(term)>-1||(b.address||'').toLowerCase().indexOf(term)>-1;});if(!r.length)return'No match for "'+term+'"';return'Found '+r.length+':\n\n'+r.slice(0,5).map(function(b){return'\u2022 '+b.name+' \u2014 '+getSt(b.status).label+(b.dueDate?'\n  '+fmtDue(b):'')+(b.rating?' \u2b50'+b.rating:'');}).join('\n\n');}
  if(q.indexOf('stat')>-1){var pl=businesses.filter(function(b){return getPipelineST().indexOf(b.status)>-1;});var plval=pl.reduce(function(s,b){return s+(dealValue(b));},0);var clval=businesses.filter(function(b){return b.status==='closed';}).reduce(function(s,b){return s+(dealValue(b));},0);return'Stats\n\nTotal: '+businesses.length+'\nClosed: '+(counts.closed||0)+' (RM'+clval.toLocaleString()+')\nPipeline: RM'+plval.toLocaleString()+'\nRejected: '+(counts.rejected||0)+'\nOverdue: '+businesses.filter(function(b){return getDueState(b)==='overdue';}).length;}
  if(q.indexOf('pipeline')>-1||q.indexOf('value')>-1){var pl2=businesses.filter(function(b){return getPipelineST().indexOf(b.status)>-1;});var pl2val=pl2.reduce(function(s,b){return s+(dealValue(b));},0);return'Pipeline\n\n'+pl2.length+' deals = RM'+pl2val.toLocaleString();}
  if(q.indexOf('silent')>-1||q.indexOf('ghost')>-1){var _sn2=Date.now();var sl=businesses.filter(function(b){if(b.status==='closed'||b.status==='rejected')return false;var lc=getLastContacted(b);return!lc||(_sn2-lc>7*86400000);});if(!sl.length)return'No silent leads! Everyone\'s engaged.';return'Gone Silent ('+sl.length+')\n\n'+sl.map(function(b){var lc=getLastContacted(b);return'\u2022 '+b.name+(lc?' \u2014 '+timeAgo(lc):' \u2014 never contacted');}).join('\n');}
  if(q.indexOf('overdue')>-1){var list=businesses.filter(function(b){return getDueState(b)==='overdue';});if(!list.length)return'No overdue! \ud83c\udf89';return'Overdue ('+list.length+')\n\n'+list.map(function(b){return'\u2022 '+b.name+' \u2014 '+fmtDue(b);}).join('\n');}
  if(q.indexOf('today')>-1||q.indexOf('due')>-1){var list2=businesses.filter(function(b){return isDueToday(b);});if(!list2.length)return'Nothing due today!';return'Due Today ('+list2.length+')\n\n'+list2.map(function(b){return'\u2022 '+b.name+' \u2014 '+fmtDue(b);}).join('\n');}
  if(q.indexOf('closed')>-1){var list3=businesses.filter(function(b){return b.status==='closed';});var cl3val=list3.reduce(function(s,b){return s+(dealValue(b));},0);return'Closed ('+list3.length+')\n\nRM'+cl3val.toLocaleString()+'\n\n'+list3.map(function(b){return'\u2022 '+b.name+' \u2014 RM'+(dealValue(b)).toLocaleString();}).join('\n');}
  if(q.indexOf('interested')>-1){var list4=businesses.filter(function(b){return['interested','2interested','3interested'].indexOf(b.status)>-1;});return'Interested ('+list4.length+')\n\n'+list4.map(function(b){return'\u2022 '+b.name;}).join('\n');}
  return'Didn\u2019t get that \ud83e\udd14\n\u2022 "find example business"\n\u2022 "show due today"\n\u2022 "my stats"';
}

function openSh(bdId,shId){if(shId==='price-sheet')updatePriceCard();document.getElementById(bdId).classList.add('open');document.getElementById(shId).classList.add('open');}
function closeSheet2(bdId,shId){document.getElementById(bdId).classList.remove('open');document.getElementById(shId).classList.remove('open');}
var _modalCb=null;
function showModal(title,msg,cb){document.getElementById('modal-title').textContent=title;document.getElementById('modal-msg').textContent=msg;_modalCb=cb;document.getElementById('modal-bg').classList.add('open');document.getElementById('modal-ok').textContent='Confirm';document.getElementById('modal-ok').onclick=function(){closeModal();if(_modalCb)_modalCb();};}
function showModal2(title,html,okLabel,cb){document.getElementById('modal-title').textContent=title;document.getElementById('modal-msg').innerHTML=html;_modalCb=cb;document.getElementById('modal-bg').classList.add('open');document.getElementById('modal-ok').textContent=okLabel||'OK';document.getElementById('modal-ok').onclick=function(){closeModal();if(_modalCb)_modalCb();};}
function closeModal(){document.getElementById('modal-bg').classList.remove('open');}

// ── INIT ──────────────────────────────────────────────────────────────────────
window.addEventListener('DOMContentLoaded',function(){
  loadLocal();
  applyCustomOverrides();
  checkNetlifyResets();
  checkAutoAdvance();
  renderHome();
  renderTracker();
  setSyncStatus('synced');
  function hideSplash(){
    var sp=document.getElementById('splash');
    if(!sp)return;
    sp.classList.add('fade-out');
    setTimeout(function(){sp.remove();},600);
  }
  setTimeout(hideSplash,2200);
  setTimeout(checkStorageHealth,6000);
  // Minute timer: refresh due states + open/close status
  setInterval(function(){
    checkNetlifyResets();
    checkAutoAdvance();
    if(activeTab==='home')renderHome();
  },60000);
});
// ── SWIPE TABS ─────────────────────────────────────────────────
(function(){
  var TABS=['home','tracker'];
  var scr=document.getElementById('screen-home');if(!scr)return;
  var sx=0,sy=0,t0=0;
  scr.addEventListener('touchstart',function(e){if(e.touches.length!==1)return;sx=e.touches[0].clientX;sy=e.touches[0].clientY;t0=Date.now();},{passive:true});
  scr.addEventListener('touchend',function(e){
    var dx=e.changedTouches[0].clientX-sx,dy=e.changedTouches[0].clientY-sy,dt=Date.now()-t0;
    if(dt>400||Math.abs(dx)<48||Math.abs(dy)>Math.abs(dx)*.65)return;
    var pane=document.getElementById(activeTab==='home'?'home-scroll':'tracker-scroll');
    if(pane&&pane.scrollTop>40)return;
    var cur=TABS.indexOf(activeTab);
    if(dx<-48&&cur<TABS.length-1)switchTab(TABS[cur+1]);
    else if(dx>48&&cur>0)switchTab(TABS[cur-1]);
  },{passive:true});
})();

