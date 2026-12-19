/* doctex — 編輯器主程式（所有資料只存在使用者的瀏覽器） */
{
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const KM={'\\fillin':'\\boxed{\\text{#1}}'};
if(window.katex){const _r=katex.render,_s=katex.renderToString;katex.render=(t,e,o={})=>_r(t,e,{...o,macros:{...KM}});katex.renderToString=(t,o={})=>_s(t,{...o,macros:{...KM}})}
const MM=3.7795, PT=4/3, L='ABCDEF';
const PAPER={a4:[210,297],b4:[257,364],b5:[182,257],a5:[148,210],a3:[297,420],'16k':[195,270],'8k':[270,390]};
const HL={y:'#fff176',g:'#c8f7c5',p:'#ffd6e7',b:'#cfe8ff'};
const BUILTIN={serif:['思源宋體','Noto Serif CJK TC','"Noto Serif TC"'],sans:['思源黑體','Noto Sans CJK TC','"Noto Sans TC"'],kai:['標楷體（Windows）','DFKai-SB','"DFKai-SB","BiauKai","Kaiti TC","TW-Kai"']};
const GH='https://raw.githubusercontent.com/google/fonts/main/';
const GF=[
 ['lxgw','霞鶩文楷 TC','LXGW WenKai TC','中文','ofl/lxgwwenkaitc/LXGWWenKaiTC-Regular.ttf','ofl/lxgwwenkaitc/LXGWWenKaiTC-Bold.ttf','','400;700'],
 ['lxgwm','霞鶩文楷 等寬','LXGW WenKai Mono TC','中文','ofl/lxgwwenkaimonotc/LXGWWenKaiMonoTC-Regular.ttf','ofl/lxgwwenkaimonotc/LXGWWenKaiMonoTC-Bold.ttf','','400;700'],
 ['iansui','芫荽（手寫楷）','Iansui','中文','ofl/iansui/Iansui-Regular.ttf','','',''],
 ['huninn','粉圓（圓體）','Huninn','中文','ofl/huninn/Huninn-Regular.ttf','','',''],
 ['cactus','仙人掌明體','Cactus Classical Serif','中文','ofl/cactusclassicalserif/CactusClassicalSerif-Regular.ttf','','',''],
 ['choco','朱古力黑體','Chocolate Classical Sans','中文','ofl/chocolateclassicalsans/ChocolateClassicalSans-Regular.ttf','','',''],
 ['bzihi','字咍注音楷','Bpmf Zihi Kai Std','注音','ofl/bpmfzihikaistd/BpmfZihiKaiStd-Regular.ttf','','',''],
 ['bhuninn','注音粉圓','Bpmf Huninn','注音','ofl/bpmfhuninn/BpmfHuninn-Regular.ttf','','',''],
 ['biansui','注音芫荽','Bpmf Iansui','注音','ofl/bpmfiansui/BpmfIansui-Regular.ttf','','',''],
 ['klee','Klee One 教科書體','Klee One','日文','ofl/kleeone/KleeOne-Regular.ttf','ofl/kleeone/KleeOne-SemiBold.ttf','','400;600'],
 ['zenmaru','Zen Maru Gothic 圓體','Zen Maru Gothic','日文','ofl/zenmarugothic/ZenMaruGothic-Regular.ttf','ofl/zenmarugothic/ZenMaruGothic-Bold.ttf','','400;700'],
 ['bizmin','BIZ UDP 明朝','BIZ UDPMincho','日文','ofl/bizudpmincho/BIZUDPMincho-Regular.ttf','ofl/bizudpmincho/BIZUDPMincho-Bold.ttf','','400;700'],
 ['bizgo','BIZ UDP 黑體','BIZ UDPGothic','日文','ofl/bizudpgothic/BIZUDPGothic-Regular.ttf','ofl/bizudpgothic/BIZUDPGothic-Bold.ttf','','400;700'],
 ['shippori','Shippori 明朝','Shippori Mincho','日文','ofl/shipporimincho/ShipporiMincho-Regular.ttf','ofl/shipporimincho/ShipporiMincho-Bold.ttf','','400;700'],
 ['zenold','Zen Old 明朝','Zen Old Mincho','日文','ofl/zenoldmincho/ZenOldMincho-Regular.ttf','ofl/zenoldmincho/ZenOldMincho-Bold.ttf','','400;700'],
 ['mplusr','M PLUS Rounded 1c','M PLUS Rounded 1c','日文','ofl/mplusrounded1c/MPLUSRounded1c-Regular.ttf','ofl/mplusrounded1c/MPLUSRounded1c-Bold.ttf','','400;700'],
 ['kosugi','小杉圓體 Kosugi Maru','Kosugi Maru','日文','apache/kosugimaru/KosugiMaru-Regular.ttf','','',''],
 ['tinos','Tinos（等同 Times New Roman）','Tinos','英文','','','TeX Gyre Termes','400;700'],
 ['arimo','Arimo（等同 Arial）','Arimo','英文','','','TeX Gyre Heros','400;700'],
 ['ss4','Source Serif 4','Source Serif 4','英文','ofl/sourceserif4/SourceSerif4%5Bopsz,wght%5D.ttf','','','400;700'],
 ['ebg','EB Garamond','EB Garamond','英文','ofl/ebgaramond/EBGaramond%5Bwght%5D.ttf','','','400;700'],
 ['crimson','Crimson Pro','Crimson Pro','英文','ofl/crimsonpro/CrimsonPro%5Bwght%5D.ttf','','','400;700'],
 ['libre','Libre Baskerville','Libre Baskerville','英文','ofl/librebaskerville/LibreBaskerville%5Bwght%5D.ttf','','','400;700'],
 ['inter','Inter（無襯線）','Inter','英文','ofl/inter/Inter%5Bopsz,wght%5D.ttf','','','400;700'],
];
const GFM=Object.fromEntries(GF.map(g=>['g:'+g[0],g]));
const FXE={dot:'著重號',wave:'波浪線',dbl:'雙底線',strike:'刪除線',box:'字框',shade:'灰底'};
const NAMES={p:'段落',h:'標題',mc:'選擇題',sq:'非選題',tbl:'表格',img:'圖片',note:'重點框',eq:'獨立公式',raw:'LaTeX 原始碼',pb:'分頁',fig:'繪圖',cb:'換欄',sec:'分節',toc:'目錄',tbox:'文字方塊',tf:'是非題',grp:'題組',akt:'答案表',grid:'練習格'};
const SYMS='※ ○ ● △ ▲ □ ■ ◎ ☆ ★ ◇ ◆ ✓ ✗ ← → ↑ ↓ ↔ ⇌ ∴ ∵ ℃ ° ‰ ± × ÷ ≒ ≠ ≦ ≧ ∞ ‧ … ── 「 」 『 』 【 】 ① ② ③ ④ ⑤ ⑥ ⑦ ⑧ ⑨ ⑩ ㄅ ㄆ ㄇ ㄈ 甲 乙 丙 丁'.split(' ');
const S={gfl:{},mix:[],mixF:[],doc:null,cur:null,hist:[],fut:[],els:new Map(),nums:{},range:null,dl:null,timers:{},imgTarget:null,math:null,blank:null,urls:{},mem:{},fonts:[],idb:null,flow:false,find:{list:[],i:-1},eqn:{},nums:{},tsel:null,tf:new Set()};
const uid=()=>Math.random().toString(36).slice(2,10);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const later=(k,ms,f)=>{clearTimeout(S.timers[k]);S.timers[k]=setTimeout(f,ms)};
const toast=t=>{const e=$('#toast');e.textContent=t;e.classList.add('on');later('toast',2800,()=>e.classList.remove('on'))};
const byId=id=>S.doc.blocks.find(b=>b.id===id);
const idx=id=>S.doc.blocks.findIndex(b=>b.id===id);
const M=(t,k)=>`<span class="m" data-tex="${esc(t)}"${k?' data-k="ce"':''}></span>`;
const hhmm=()=>{const t=new Date();return String(t.getHours()).padStart(2,'0')+':'+String(t.getMinutes()).padStart(2,'0')};
const r2=n=>Math.round(n*100)/100;

/* ---------- browser storage (IndexedDB) ---------- */
function openDB(){return new Promise((res,rej)=>{try{const r=indexedDB.open('ltxed',1);r.onupgradeneeded=()=>{const d=r.result;d.createObjectStore('docs',{keyPath:'id'});d.createObjectStore('files',{keyPath:'id'})};r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)}catch(e){rej(e)}})}
function q(store,mode,fn){return new Promise((res,rej)=>{if(!S.idb)return rej(new Error('no-idb'));const t=S.idb.transaction(store,mode);const r=fn(t.objectStore(store));t.oncomplete=()=>res(r?.result);t.onerror=()=>rej(t.error);t.onabort=()=>rej(t.error)})}
const put=(s,o)=>q(s,'readwrite',st=>st.put(o));
const get=(s,id)=>q(s,'readonly',st=>st.get(id));
const all=s=>q(s,'readonly',st=>st.getAll());
const del=(s,id)=>q(s,'readwrite',st=>st.delete(id));
async function getBlob(id){if(S.mem[id])return S.mem[id];try{const f=await get('files',id);return f?.blob||null}catch{return null}}
async function storeFile(o){S.mem[o.id]=o.blob;try{await put('files',o)}catch{}}
async function preload(doc){const ids=doc.blocks.filter(b=>b.type==='img'&&b.src?.startsWith('idb:')).map(b=>b.src.slice(4));if(doc.set?.logo)ids.push(doc.set.logo);if(doc.set?.wm?.img)ids.push(doc.set.wm.img);for(const id of ids)if(!S.urls[id]){const bl=await getBlob(id);if(bl)S.urls[id]=URL.createObjectURL(bl)}}
const imgURL=src=>src?.startsWith('idb:')?S.urls[src.slice(4)]||'':src||'';

/* ---------- fonts ---------- */
async function registerFont(f){try{const ff=new FontFace('U'+f.id,await f.blob.arrayBuffer());await ff.load();document.fonts.add(ff);return true}catch{return false}}
async function loadFonts(){let list=[];try{list=(await all('files')).filter(f=>f.kind==='font')}catch{}S.fonts=[];for(const f of list){S.mem[f.id]=f.blob;if(await registerFont(f))S.fonts.push({id:f.id,name:f.name,ext:f.ext})}}
async function addFont(file){
  const ext=(file.name.split('.').pop()||'').toLowerCase();
  if(!['ttf','otf'].includes(ext))return toast('請上傳 .ttf 或 .otf 字型檔（XeLaTeX 不能用 .woff）');
  const f={id:uid(),kind:'font',name:file.name.replace(/\.[^.]+$/,''),ext,blob:file};
  if(!(await registerFont(f)))return toast('這個字型檔無法讀取');
  await storeFile(f);S.fonts.push({id:f.id,name:f.name,ext});fillFontSelects();toast('已加入字型：'+f.name);
}
function fontOpts(kind){
  const opt=(v,t)=>`<option value="${v}">${esc(t)}</option>`;let h='';
  if(kind==='lat')h+=opt('lm','Latin Modern（LaTeX 預設）')+opt('same','跟中文字型相同');
  if(kind==='inh')h+=opt('','（跟隨主要字型）');
  if(kind!=='lat')h+=`<optgroup label="內建">${Object.entries(BUILTIN).map(([k,v])=>opt(k,v[0])).join('')}</optgroup>`;
  for(const g of kind==='lat'?['英文']:['中文','注音','日文','英文'])h+=`<optgroup label="Google 開源・${g}">${GF.filter(x=>x[3]===g).map(x=>opt('g:'+x[0],x[1])).join('')}</optgroup>`;
  if(S.fonts.length)h+=`<optgroup label="上傳的字型">${S.fonts.map(f=>opt('u:'+f.id,f.name)).join('')}</optgroup>`;
  return h;
}
function fillFontSelects(){
  fillFfSel();const s=S.doc.set,fc=s.fc||{};$('#s-font').innerHTML=fontOpts('cjk');$('#s-latin').innerHTML=fontOpts('lat');
  $('#s-font').value=s.font;if($('#s-font').value!==s.font)$('#s-font').value='serif';
  $('#s-latin').value=s.latin||'lm';if(!$('#s-latin').value)$('#s-latin').value='lm';
  for(const c of ['dig','pun','bpm','cus']){const el=$('#s-f'+c);el.innerHTML=fontOpts('inh');el.value=fc[c]||'';if(el.value!==(fc[c]||''))el.value=''}
  $('#s-fcuc').value=s.fcuc||'';
  const ul=$('#ffonts');ul.innerHTML='';
  for(const f of S.fonts){const li=document.createElement('li');const sp=document.createElement('span');sp.className='fs';sp.style.fontFamily='U'+f.id;sp.textContent='永字八法 Aa 123';const nm=document.createElement('small');nm.textContent=f.name+'.'+f.ext;const x=document.createElement('button');x.className='cb';x.textContent='移除';x.onclick=async()=>{if(!x.dataset.sure){x.dataset.sure=1;x.textContent='確定移除？';return}try{await del('files',f.id)}catch{}delete S.mem[f.id];S.fonts=S.fonts.filter(z=>z.id!==f.id);fillFontSelects();applyPageStyle()};li.append(sp,nm,x);ul.append(li)}
}
const hasFont=v=>v?.startsWith('u:')&&S.fonts.some(f=>f.id===v.slice(2));
const isFont=k=>!!k&&(hasFont(k)||!!BUILTIN[k]||!!GFM[k]);
function gfLoad(k){const g=GFM[k];if(!g)return Promise.resolve(null);if(S.gfl[k])return S.gfl[k];
  return S.gfl[k]=new Promise(res=>{const l=document.createElement('link');l.rel='stylesheet';l.crossOrigin='anonymous';l.href='https://fonts.googleapis.com/css2?family='+g[2].replace(/ /g,'+')+(g[7]?':wght@'+g[7]:'')+'&display=swap';l.onload=()=>{res(l);later('gfp',500,()=>{if(S.doc)paginate()})};l.onerror=()=>res(null);document.head.append(l)})}
function ffam(k){if(hasFont(k))return `"U${k.slice(2)}"`;if(BUILTIN[k])return BUILTIN[k][2];const g=GFM[k];if(g){gfLoad(k);return `"${g[2]}"`}return ''}
const fontLabel=k=>hasFont(k)?S.fonts.find(f=>f.id===k.slice(2)).name:BUILTIN[k]?.[0]||GFM[k]?.[1]||'';
const FCLS={dig:'U+30-39,U+FF10-FF19',pun:'U+3000-303F,U+FF01-FF0F,U+FF1A-FF20,U+FF3B-FF40,U+FF5B-FF65,U+2018-201F,U+2025-2026,U+2014-2015,U+FE30-FE4F',bpm:'U+3100-312F,U+31A0-31BF,U+2C7,U+2C9-2CB,U+2D9'};
function urOf(str){return String(str||'').split(',').map(x=>{const t=x.trim().replace(/^U\+/i,'');if(!t)return null;const m=t.split('-');const a=parseInt(m[0].replace(/\?/g,'0'),16),b=m[1]?parseInt(m[1],16):parseInt(m[0].replace(/\?/g,'F'),16);return isNaN(a)||isNaN(b)?null:[a,b]}).filter(Boolean)}
const urStr=rs=>rs.map(([a,b])=>a===b?'U+'+a.toString(16):`U+${a.toString(16)}-${b.toString(16)}`).join(',');
function urAnd(A,B){const o=[];for(const [a,b] of A)for(const [c,d] of B){const x=Math.max(a,c),y=Math.min(b,d);if(x<=y)o.push([x,y])}return o}
const cusCps=s=>[...new Set([...(s.fcuc||'').replace(/\s/g,'')].map(c=>c.codePointAt(0)))];
function faceRules(fam){const o=[];for(const sh of document.styleSheets){let rules;try{rules=sh.cssRules}catch{continue}for(const r of rules){if(!(r instanceof CSSFontFaceRule))continue;if(r.style.getPropertyValue('font-family').replace(/["']/g,'').trim()!==fam)continue;o.push({src:r.style.getPropertyValue('src'),ur:r.style.getPropertyValue('unicode-range'),w:r.style.getPropertyValue('font-weight'),st:r.style.getPropertyValue('font-style')})}}return o}
async function buildMix(){
  const s=S.doc.set,fc=s.fc||{};S.mixF.forEach(f=>{try{document.fonts.delete(f)}catch{}});S.mixF=[];const mix=[];
  for(const c of ['cus','dig','pun','bpm']){
    const k=fc[c];if(!isFont(k))continue;
    const R=c==='cus'?cusCps(s).map(x=>[x,x]):urOf(FCLS[c]);if(!R.length)continue;
    const fam='dx-'+c+(++S.mixN||(S.mixN=1));let made=0;
    const add=(src,desc)=>{try{const f=new FontFace(fam,src,desc);document.fonts.add(f);S.mixF.push(f);made++}catch{}};
    if(hasFont(k)){const bl=await getBlob(k.slice(2));if(bl)add(await bl.arrayBuffer(),{unicodeRange:urStr(R)})}
    else if(k==='kai')add('local("DFKai-SB"),local("BiauKai"),local("Kaiti TC"),local("TW-Kai")',{unicodeRange:urStr(R)});
    else{const fam0=GFM[k]?GFM[k][2]:k==='sans'?'Noto Sans TC':'Noto Serif TC';if(GFM[k])await gfLoad(k);
      for(const r of faceRules(fam0)){const I=r.ur?urAnd(urOf(r.ur),R):R;if(!I.length)continue;add(r.src,{unicodeRange:urStr(I),weight:r.w||'400',style:r.st||'normal'})}}
    if(made)mix.push(fam);
  }
  S.mix=mix;applyPageStyle();later('pg',300,paginate);
}
function cssFont(){
  const s=S.doc.set;
  const cjk=isFont(s.font)?ffam(s.font):BUILTIN.serif[2];
  const lat=s.latin==='same'?'':isFont(s.latin)?ffam(s.latin)+',':'KaTeX_Main,';
  return `${S.mix.map(f=>`"${f}",`).join('')}${lat}${cjk},serif`;
}

/* ---------- drawing library ---------- */
const DC={dk:'#1d1d1f',rd:'#c62828',bl:'#1565c0',gr:'#7a7a7a'};
const DF={none:'none',f1:'#e9e9e9',f2:'#dbe7fb',f3:'#fbefc8',f4:'#f8d7d7',wh:'#ffffff',k:'#1d1d1f',rdf:'#c62828'};
const TZF={f1:'cfa',f2:'cfb',f3:'cfc',f4:'cfd',wh:'white',k:'cdk',rdf:'crd'};
const TZC={dk:'cdk',rd:'crd',bl:'cbl',gr:'cgr'};
const LW={1:.4,2:.8,3:1.3};
const Pl=(pts,o)=>({p:'poly',pts,...o}),Ci=(cx,cy,r,o)=>({p:'circ',cx,cy,r,...o}),Tx=(x,y,t,o)=>({p:'text',x,y,t,...o});
const Rc=(x0,y0,x1,y1,o)=>Pl([[x0,y0],[x1,y0],[x1,y1],[x0,y1]],{closed:1,...o});
const arcPts=(cx,cy,r,a0,a1,n=16)=>Array.from({length:n+1},(_,i)=>{const a=(a0+(a1-a0)*i/n)*Math.PI/180;return[r2(cx+r*Math.cos(a)),r2(cy+r*Math.sin(a))]});
const range=(a,b,s)=>{const o=[];for(let x=a;x<=b+1e-9;x+=s)o.push(r2(x));return o};
const lens=(f)=>{const R=range(-1,1,.125),rt=R.map(y=>[r2(f(y)),y]),lt=R.slice().reverse().map(y=>[r2(-f(y)),y]);return [...rt,...lt]};
const Ln=(x1,y1,x2,y2,o)=>Pl([[x1,y1],[x2,y2]],o),Ar=(x1,y1,x2,y2,o)=>Ln(x1,y1,x2,y2,{arrow:1,...o}),Pg=(pts,o)=>Pl(pts,{closed:1,...o});
const El=(cx,cy,rx,ry,o,a0=0,a1=360,n=36)=>{const full=a1-a0>=360;const pts=Array.from({length:full?n:n+1},(_,i)=>{const a=(a0+(a1-a0)*i/n)*Math.PI/180;return[r2(cx+rx*Math.cos(a)),r2(cy+ry*Math.sin(a))]});return Pl(pts,{closed:full?1:0,...o})};
const Cv=(f,a,b,n,o)=>Pl(Array.from({length:n+1},(_,i)=>{const x=a+(b-a)*i/n;return[r2(x),r2(f(x))]}),o);
const Sec=(cx,cy,r,a0,a1,o)=>Pg([[cx,cy],...arcPts(cx,cy,r,a0,a1,Math.max(4,Math.round((a1-a0)/10)))],o);
const Gd=(x0,y0,x1,y1,st,o)=>[...range(x0,x1,st).map(x=>Ln(x,y0,x,y1,o)),...range(y0,y1,st).map(y=>Ln(x0,y,x1,y,o))];
const lead=(a,b)=>[Ln(-b,0,-a,0),Ln(a,0,b,0)];
const meter=t=>[...lead(.3,.7),Ci(0,0,.3,{fill:'wh'}),Tx(0,0,t)];
const hatch=(x0,x1,y,s=.25)=>range(x0,x1,s).map(x=>Ln(x,y,r2(x-.18),r2(y-.18),{lw:1}));
const LIB={
  '國小數學':{
    ruler:['直尺',[Rc(-3.2,0,3.2,.8,{fill:'f3'}),...range(0,60,1).map(i=>Ln(r2(-3+i*.1),.8,r2(-3+i*.1),r2(.8-(i%10===0?.32:i%5===0?.22:.13)),{lw:1})),...range(0,6,1).map(i=>Tx(r2(-3+i),.28,String(Math.round(i)),{sz:1})),Tx(2.85,.28,'cm',{sz:1})]],
    protractor:['量角器',[Pg([[-2,0],...arcPts(0,0,2,0,180,36).reverse()],{fill:'f2'}),...range(0,180,10).map(a=>{const r=a*Math.PI/180,l=a%30===0?.28:.15;return Ln(r2(2*Math.cos(r)),r2(2*Math.sin(r)),r2((2-l)*Math.cos(r)),r2((2-l)*Math.sin(r)),{lw:1})}),...[0,30,60,90,120,150,180].map(a=>{const r=a*Math.PI/180;return Tx(r2(1.5*Math.cos(r)),r2(1.5*Math.sin(r)),String(a),{sz:1})}),Ci(0,0,.05,{fill:'k'})]],
    clock:['時鐘',[Ci(0,0,1.3,{fill:'wh',lw:3}),...range(0,11,1).map(i=>{const a=i*Math.PI/6;return Ln(r2(1.3*Math.sin(a)),r2(1.3*Math.cos(a)),r2(1.12*Math.sin(a)),r2(1.12*Math.cos(a)),{lw:i%3?1:3})}),...[[12,0],[3,90],[6,180],[9,270]].map(([n,d])=>{const a=d*Math.PI/180;return Tx(r2(.88*Math.sin(a)),r2(.88*Math.cos(a)),String(n),{sz:1})}),Ln(0,0,0,.85,{lw:2}),Ln(0,0,.55,-.2,{lw:3}),Ci(0,0,.06,{fill:'k'})]],
    frbar:['分數條',[Rc(-2,0,-1,.6,{fill:'f2'}),Rc(-1,0,0,.6),Rc(0,0,1,.6),Rc(1,0,2,.6),Tx(-1.5,.3,'$\\frac14$',{sz:1})]],
    frpie:['分數圓',[Sec(0,0,1,0,90,{fill:'f2'}),Ci(0,0,1),Ln(-1,0,1,0),Ln(0,-1,0,1)]],
    hundred:['百格板',[...Gd(0,0,2,2,.2,{lw:1}),Rc(0,0,2,2,{lw:2})]],
    ten:['十條',[Rc(0,0,2,.2,{fill:'f3'}),...range(.2,1.8,.2).map(x=>Ln(x,0,x,.2,{lw:1}))]],
    grid:['方格紙',[...Gd(-2,-1.5,2,1.5,.5,{c:'gr',lw:1})]],
    dots:['點格紙',[...range(-2,2,.5).flatMap(x=>range(-1.5,1.5,.5).map(y=>Ci(x,y,.035,{fill:'k',ns:1})))]],
    square:['正方形',[Rc(-1,-1,1,1),Pl([[-1,-.75],[-.75,-.75],[-.75,-1]],{lw:1})]],
    rectangle:['長方形',[Rc(-1.5,-.9,1.5,.9)]],
    tri:['正三角形',[Pg([[-1,0],[1,0],[0,1.73]])]],
    rtri:['直角三角形',[Pg([[0,0],[2,0],[0,1.4]]),Pl([[.22,0],[.22,.22],[0,.22]],{lw:1})]],
    iso:['等腰三角形',[Pg([[-1,0],[1,0],[0,1.6]]),Ln(-.55,.75,-.4,.85,{lw:1}),Ln(.55,.75,.4,.85,{lw:1})]],
    para:['平行四邊形',[Pg([[-1.5,-.6],[1,-.6],[1.5,.6],[-1,.6]])]],
    trap:['梯形',[Pg([[-1.5,-.7],[1.5,-.7],[.8,.7],[-.8,.7]])]],
    rhombus:['菱形',[Pg([[0,-1],[1.3,0],[0,1],[-1.3,0]])]],
    pent:['正五邊形',[Pg(range(0,4,1).map(i=>{const a=(90+72*i)*Math.PI/180;return[r2(Math.cos(a)),r2(Math.sin(a))]}))]],
    hexa:['正六邊形',[Pg(range(0,5,1).map(i=>{const a=(60*i)*Math.PI/180;return[r2(Math.cos(a)),r2(Math.sin(a))]}))]],
    circle:['圓與半徑',[Ci(0,0,1),Ci(0,0,.04,{fill:'k'}),Ln(0,0,1,0),Tx(.5,.18,'$r$',{sz:1}),Tx(-.12,-.18,'$O$',{sz:1})]],
    sector:['扇形',[Sec(0,0,1.5,20,100,{fill:'f3'}),Pl(arcPts(0,0,.35,20,100,8),{lw:1})]],
    barc:['長條圖',[Ar(0,0,3.2,0),Ar(0,0,0,2.4),Rc(.3,0,.8,1.2,{fill:'f2'}),Rc(1,0,1.5,2,{fill:'f2'}),Rc(1.7,0,2.2,.8,{fill:'f2'}),Rc(2.4,0,2.9,1.6,{fill:'f2'})]],
    linec:['折線圖',[Ar(0,0,3.2,0),Ar(0,0,0,2.4),Pl([[.5,.6],[1.2,1.4],[1.9,1.1],[2.6,2]],{c:'bl'}),...[[.5,.6],[1.2,1.4],[1.9,1.1],[2.6,2]].map(([x,y])=>Ci(x,y,.06,{fill:'k',c:'bl'}))]],
    pie:['圓形圖',[Sec(0,0,1.2,0,140,{fill:'f2'}),Sec(0,0,1.2,140,250,{fill:'f3'}),Sec(0,0,1.2,250,360,{fill:'f4'})]],
  },
  '國中數學':{
    coord:['坐標平面',[...Gd(-2,-2,2,2,.5,{c:'gr',lw:1}),Ar(-2.3,0,2.4,0),Ar(0,-2.3,0,2.4),Tx(2.6,0,'$x$'),Tx(0,2.62,'$y$'),Tx(-.2,-.22,'$O$',{sz:1})]],
    parabola:['拋物線',[Ar(-2,0,2.2,0),Ar(0,-.4,0,2.6),Cv(x=>x*x*.6,-1.9,1.9,30,{c:'bl'}),Tx(2.4,0,'$x$'),Tx(0,2.82,'$y$')]],
    linear:['直線圖形',[Ar(-2,0,2.2,0),Ar(0,-1.6,0,2.2),Ln(-1.8,-1.3,1.6,2,{c:'bl'}),Tx(2.4,0,'$x$'),Tx(0,2.42,'$y$')]],
    abc:['三角形 ABC',[Pg([[-1.2,0],[1.4,0],[.3,1.5]]),Tx(-1.42,-.18,'$A$'),Tx(1.62,-.18,'$B$'),Tx(.3,1.75,'$C$')]],
    pyth:['畢氏定理',[Pg([[0,0],[2,0],[0,1.4]]),Pl([[.22,0],[.22,.22],[0,.22]],{lw:1}),Tx(1,-.25,'$a$'),Tx(-.25,.7,'$b$'),Tx(1.15,.9,'$c$')]],
    chord:['圓、弦與切線',[Ci(0,0,1.2),Ln(-1.04,-.6,1.04,-.6),Ln(-1.6,1.2,1.6,1.2,{c:'bl'}),Ci(0,1.2,.05,{fill:'k'}),Ci(0,0,.04,{fill:'k'}),Ln(0,0,0,1.2,{dash:1,lw:1})]],
    inscr:['圓內接三角形',[Ci(0,0,1.2),Pg([[-1.04,-.6],[1.04,-.6],[.3,1.16]]),Ci(0,0,.04,{fill:'k'})]],
    parl:['平行線與截線',[Ln(-2,.6,2,.6),Ln(-2,-.6,2,-.6),Ln(-1.2,-1.3,1.2,1.3,{c:'bl'}),Pl(arcPts(.55,.6,.25,0,47,6),{lw:1}),Pl(arcPts(-.55,-.6,.25,0,47,6),{lw:1})]],
    simtri:['相似三角形',[Pg([[-2,0],[-.6,0],[-1.4,1]]),Pg([[0,0],[2.1,0],[.9,1.5]])]],
    tree:['樹狀圖',[Ln(0,0,1,.8),Ln(0,0,1,-.8),Ln(1.3,.8,2.3,1.2),Ln(1.3,.8,2.3,.4),Ln(1.3,-.8,2.3,-.4),Ln(1.3,-.8,2.3,-1.2),Tx(1.15,.8,'正',{sz:1}),Tx(1.15,-.8,'反',{sz:1}),Tx(2.5,1.2,'正',{sz:1}),Tx(2.5,.4,'反',{sz:1}),Tx(2.5,-.4,'正',{sz:1}),Tx(2.5,-1.2,'反',{sz:1})]],
    boxplot:['盒狀圖',[Ln(-2,0,2,0,{lw:1}),...range(-2,2,1).map(x=>Ln(x,0,x,.1,{lw:1})),Ln(-1.6,.6,-.8,.6),Rc(-.8,.3,.9,.9,{fill:'f2'}),Ln(.2,.3,.2,.9),Ln(.9,.6,1.7,.6),Ln(-1.6,.45,-1.6,.75),Ln(1.7,.45,1.7,.75)]],
    histo:['直方圖',[Ar(0,0,3.2,0),Ar(0,0,0,2.2),Rc(.2,0,.7,.8,{fill:'f2'}),Rc(.7,0,1.2,1.6,{fill:'f2'}),Rc(1.2,0,1.7,1.9,{fill:'f2'}),Rc(1.7,0,2.2,1.1,{fill:'f2'}),Rc(2.2,0,2.7,.5,{fill:'f2'})]],
    numline2:['數線（含點）',[Ar(-2.3,0,2.4,0),...range(-2,2,1).map(x=>Ln(x,0,x,.12,{lw:1})),...range(-2,2,1).map(x=>Tx(x,-.3,'$'+Math.round(x)+'$',{sz:1})),Ci(-1.5,0,.07,{fill:'rdf',c:'rd'}),Ci(1.3,0,.07,{fill:'rdf',c:'rd'})]],
  },
  '立體幾何':{
    cube:['正方體',[Rc(0,0,1.4,1.4),Pl([[0,1.4],[.5,1.9],[1.9,1.9],[1.9,.5],[1.4,0]]),Ln(1.4,1.4,1.9,1.9),Pl([[0,0],[.5,.5],[1.9,.5]],{dash:1,lw:1}),Ln(.5,.5,.5,1.9,{dash:1,lw:1})]],
    cuboid:['長方體',[Rc(0,0,2,1),Pl([[0,1],[.6,1.5],[2.6,1.5],[2.6,.5],[2,0]]),Ln(2,1,2.6,1.5),Pl([[0,0],[.6,.5],[2.6,.5]],{dash:1,lw:1}),Ln(.6,.5,.6,1.5,{dash:1,lw:1})]],
    cylinder3:['圓柱',[El(0,1.6,.7,.2),Ln(-.7,0,-.7,1.6),Ln(.7,0,.7,1.6),El(0,0,.7,.2,{},180,360,18),El(0,0,.7,.2,{dash:1,lw:1},0,180,18)]],
    cone:['圓錐',[Ln(-.8,0,0,1.8),Ln(.8,0,0,1.8),El(0,0,.8,.22,{},180,360,18),El(0,0,.8,.22,{dash:1,lw:1},0,180,18),Ln(0,0,0,1.8,{dash:1,lw:1})]],
    sphere:['球',[Ci(0,0,1),El(0,0,1,.28,{},180,360,18),El(0,0,1,.28,{dash:1,lw:1},0,180,18)]],
    triprism:['三角柱',[Pg([[0,0],[1.4,0],[.7,1.1]]),Pl([[1.4,0],[2.4,.4],[1.7,1.5],[.7,1.1]]),Ln(1.7,1.5,.7,1.1),Pl([[0,0],[1,.4],[2.4,.4]],{dash:1,lw:1}),Ln(1,.4,1.7,1.5,{dash:1,lw:1})]],
    pyramid:['四角錐',[Pl([[0,0],[1.6,0],[2.2,.5]]),Pl([[0,0],[1,2],[1.6,0]]),Ln(1,2,2.2,.5),Pl([[0,0],[.6,.5],[2.2,.5]],{dash:1,lw:1}),Ln(.6,.5,1,2,{dash:1,lw:1})]],
    hcyl:['半圓柱（截面）',[El(0,0,1,.3,{fill:'f2'}),Ln(-1,0,-1,1.2),Ln(1,0,1,1.2),El(0,1.2,1,.3,{},180,360,18)]],
  },
  '電路':{
    battery:['電池',[Ln(-.7,0,-.1,0),Ln(-.1,-.4,-.1,.4),Ln(.1,-.2,.1,.2,{lw:3}),Ln(.1,0,.7,0),Tx(-.32,.42,'$+$',{sz:1})]],
    bpack:['電池組',[Ln(-.9,0,-.35,0),Ln(-.35,-.4,-.35,.4),Ln(-.18,-.2,-.18,.2,{lw:3}),Ln(.18,-.4,.18,.4),Ln(.35,-.2,.35,.2,{lw:3}),Ln(.35,0,.9,0),Ln(-.18,0,.18,0,{dash:1,lw:1})]],
    resistor:['電阻',[...lead(.5,.9),Pl([[-.5,0],...range(0,5,1).map(i=>[r2(-.5+(i+.5)/6),i%2?-.18:.18]),[.5,0]])]],
    rheostat:['可變電阻',[...lead(.5,.9),Pl([[-.5,0],...range(0,5,1).map(i=>[r2(-.5+(i+.5)/6),i%2?-.18:.18]),[.5,0]]),Ar(-.45,-.4,.45,.4)]],
    bulb:['燈泡',[...lead(.3,.7),Ci(0,0,.3,{fill:'wh'}),Ln(-.21,-.21,.21,.21),Ln(-.21,.21,.21,-.21)]],
    switch:['開關',[Ln(-.8,0,-.3,0),Ln(-.3,0,.25,.32),Ln(.3,0,.8,0),Ci(-.3,0,.05,{fill:'k'}),Ci(.3,0,.05,{fill:'k'})]],
    ammeter:['安培計',meter('A')],voltmeter:['伏特計',meter('V')],galvo:['檢流計',meter('G')],
    motor:['馬達',meter('M')],
    capacitor:['電容器',[...lead(.1,.7),Ln(-.1,-.35,-.1,.35,{lw:3}),Ln(.1,-.35,.1,.35,{lw:3})]],
    inductor:['線圈（電感）',[Ln(-.9,0,-.6,0),...range(0,3,1).map(i=>Pl(arcPts(r2(-.45+i*.3),0,.15,180,0,8))),Ln(.6,0,.9,0)]],
    diode:['二極體',[...lead(.2,.7),Pg([[-.2,-.22],[-.2,.22],[.2,0]],{fill:'k'}),Ln(.2,-.22,.2,.22)]],
    led:['發光二極體',[...lead(.2,.7),Pg([[-.2,-.22],[-.2,.22],[.2,0]],{fill:'k'}),Ln(.2,-.22,.2,.22),Ar(0,.3,.25,.6,{lw:1}),Ar(.15,.25,.4,.55,{lw:1})]],
    ac:['交流電源',[...lead(.3,.7),Ci(0,0,.3,{fill:'wh'}),Cv(x=>.12*Math.sin(x*Math.PI/.2),-.2,.2,16)]],
    gnd:['接地',[Ln(0,.4,0,0),Ln(-.35,0,.35,0),Ln(-.22,-.1,.22,-.1),Ln(-.1,-.2,.1,-.2)]],
    fuse:['保險絲',[...lead(.4,.8),Rc(-.4,-.12,.4,.12,{fill:'wh'}),Ln(-.4,0,.4,0,{lw:1})]],
    node:['接點',[Ci(0,0,.06,{fill:'k'})]],
    loop:['基本電路',[Pl([[-1.6,0],[-1.6,1.6],[-.3,1.6]]),Ln(-.1,1.4,-.1,1.8),Ln(.1,1.5,.1,1.7,{lw:3}),Pl([[.1,1.6],[1.6,1.6],[1.6,.3]]),Ci(1.6,0,.3,{fill:'wh'}),Ln(1.39,-.21,1.81,.21),Ln(1.39,.21,1.81,-.21),Pl([[1.6,-.3],[1.6,-1],[-1.6,-1],[-1.6,0]])]],
  },
  '力學':{
    block:['木塊',[Rc(-.6,0,.6,.6,{fill:'f3'})]],
    incline:['斜面',[Pg([[-1.6,0],[1.6,0],[1.6,1.2]],{fill:'f1'}),Pl(arcPts(-1.6,0,.55,0,20.56,8),{lw:1}),Tx(-.82,.14,'$\\theta$',{sz:1})]],
    inblock:['斜面上的木塊',[Pg([[-1.8,0],[1.8,0],[1.8,1.35]],{fill:'f1'}),Pg([[-.33,.57],[.32,.81],[.12,1.37],[-.53,1.13]],{fill:'f3'})]],
    spring:['彈簧',[Pl([[-1,0],[-.7,0],...range(0,7,1).map(i=>[r2(-.7+(i+.5)*.175),i%2?-.2:.2]),[.7,0],[1,0]])]],
    vspring:['懸掛彈簧',[Ln(-.5,0,.5,0,{lw:3}),...hatch(-.4,.5,.18).map(q=>({...q,pts:q.pts.map(([x,y])=>[x,r2(-y+.18)])})),Pl([[0,0],[0,-.25],...range(0,7,1).map(i=>[i%2?-.18:.18,r2(-.35-i*.16)]),[0,-1.5],[0,-1.7]]),Rc(-.3,-2.3,.3,-1.7,{fill:'f1'}),Tx(0,-2,'$m$',{sz:1})]],
    pulley:['滑輪',[Ln(0,0,0,.9),Ln(-.45,.9,.45,.9,{lw:3}),Ci(0,0,.4,{fill:'wh'}),Ci(0,0,.06,{fill:'k'})]],
    pulley2:['定滑輪與重物',[Ln(-.5,1.3,.5,1.3,{lw:3}),Ln(0,1.3,0,.9),Ci(0,.5,.4,{fill:'wh'}),Ln(-.4,.5,-.4,-1),Ln(.4,.5,.4,-.4),Rc(-.65,-1.5,-.15,-1,{fill:'f1'}),Ar(.4,-.4,.4,-1.1,{c:'rd'}),Tx(.62,-.8,'$F$',{c:'rd',sz:1})]],
    lever:['槓桿',[Ln(-2,.35,2,.35,{lw:3}),Pg([[0,.35],[-.3,-.15],[.3,-.15]],{fill:'f1'}),Ln(-.6,-.15,.6,-.15),Ar(-1.6,1.1,-1.6,.4,{c:'rd'}),Ar(1.3,1.1,1.3,.4,{c:'bl'})]],
    weight:['砝碼',[Pg([[-.35,0],[.35,0],[.28,.55],[-.28,.55]],{fill:'f1'}),Rc(-.08,.55,.08,.7),El(0,.82,.12,.12)]],
    cart:['小車',[Rc(-1,.25,1,.85,{fill:'f2'}),Ci(-.6,.2,.2,{fill:'wh'}),Ci(.6,.2,.2,{fill:'wh'}),Ln(-1.6,0,1.6,0)]],
    pendulum:['單擺',[Ln(-.8,0,.8,0,{lw:3}),...hatch(-.7,.8,0).map(q=>({...q,pts:q.pts.map(([x,y])=>[x,r2(-y)])})),Ln(0,0,.9,-1.8),Ln(0,0,0,-2,{dash:1,lw:1}),Ci(.9,-1.8,.18,{fill:'f2'}),Pl(arcPts(0,0,.6,-90,-63,6),{lw:1}),Tx(.18,-.82,'$\\theta$',{sz:1})]],
    scale:['彈簧秤',[Rc(-.25,-1.6,.25,0,{fill:'wh'}),...range(-1.4,-.2,.2).map(y=>Ln(-.25,y,-.1,y,{lw:1})),Ln(0,0,0,.3),El(0,.42,.12,.12),Ln(0,-1.6,0,-2),Pl([[0,-2],[.12,-2.15],[0,-2.25]],{lw:1})]],
    ground:['地面',[Ln(-1.5,0,1.5,0),...hatch(-1.35,1.45,0)]],
    wall:['牆面',[Ln(0,-1.2,0,1.2),...range(-1.05,1.15,.25).map(y=>Ln(0,y,-.18,r2(y-.18),{lw:1}))]],
    force:['力',[Ar(0,0,1.3,0,{c:'rd',lw:3}),Tx(.65,.3,'$F$',{c:'rd'})]],
    fbd:['受力圖',[Rc(-.5,-.4,.5,.4,{fill:'f3'}),Ar(0,.4,0,1.2,{c:'rd'}),Ar(0,-.4,0,-1.2,{c:'rd'}),Ar(.5,0,1.3,0,{c:'rd'}),Ar(-.5,0,-1.1,0,{c:'rd'}),Tx(.25,1.1,'$N$',{sz:1}),Tx(.3,-1.1,'$W$',{sz:1}),Tx(1.3,.25,'$F$',{sz:1}),Tx(-1.05,.25,'$f$',{sz:1})]],
    projectile:['拋體運動',[Ar(0,0,3.4,0),Ar(0,0,0,2),Cv(x=>1.6*x-.5*x*x,0,3.2,32,{dash:1,c:'bl'}),Ar(0,0,.6,.96,{c:'rd'}),Ci(1.6,1.28,.08,{fill:'k'})]],
    vec:['向量分解',[Ar(0,0,1.8,1.2,{c:'rd',lw:3}),Ar(0,0,1.8,0,{c:'bl'}),Ar(0,0,0,1.2,{c:'bl'}),Ln(1.8,0,1.8,1.2,{dash:1,lw:1}),Ln(0,1.2,1.8,1.2,{dash:1,lw:1}),Tx(1.1,.95,'$\\vec F$',{c:'rd',sz:1})]],
    ball:['小球',[Ci(0,0,.3,{fill:'f2'})]],
  },
  '電與磁':{
    magnet:['條形磁鐵',[Rc(-1,-.25,0,.25,{fill:'f4'}),Rc(0,-.25,1,.25,{fill:'f2'}),Tx(-.5,0,'N'),Tx(.5,0,'S')]],
    hshoe:['馬蹄形磁鐵',[Pg([[-.9,0],[-.9,1.1],...arcPts(0,1.1,.9,180,0,18),[.9,0],[.5,0],[.5,1.1],...arcPts(0,1.1,.5,0,180,14),[-.5,0]],{fill:'f1'}),Rc(-.9,0,-.5,.35,{fill:'f4'}),Rc(.5,0,.9,.35,{fill:'f2'}),Tx(-.7,.17,'N',{sz:1}),Tx(.7,.17,'S',{sz:1})]],
    compass:['指北針',[Ci(0,0,.5,{fill:'wh'}),Pg([[0,.4],[.09,0],[-.09,0]],{fill:'rdf',c:'rd'}),Pg([[0,-.4],[.09,0],[-.09,0]],{fill:'f1'})]],
    solenoid:['螺線管',[...range(0,6,1).map(i=>El(r2(-1.2+i*.4),0,.15,.5,{},90,270,10)),...range(0,5,1).map(i=>Ln(r2(-1.2+i*.4),.5,r2(-.8+i*.4),-.5,{lw:1,dash:1})),Ln(-1.2,-.5,-1.6,-1),Ln(1.2,.5,1.6,1)]],
    field:['磁力線',[Rc(-.6,-.15,0,.15,{fill:'f4'}),Rc(0,-.15,.6,.15,{fill:'f2'}),...[.5,.9,1.3].flatMap(h=>[El(0,0,.6+h*.6,h,{lw:1},0,180,24),El(0,0,.6+h*.6,h,{lw:1},180,360,24)])]],
    dot:['電流流出 ⊙',[Ci(0,0,.25,{fill:'wh'}),Ci(0,0,.06,{fill:'k'})]],
    cross:['電流流入 ⊗',[Ci(0,0,.25,{fill:'wh'}),Ln(-.18,-.18,.18,.18),Ln(-.18,.18,.18,-.18)]],
    wire:['載流導線',[Ln(-1.5,0,1.5,0,{lw:3}),Ar(-.3,.25,.5,.25,{c:'rd'}),Tx(.1,.5,'$I$',{c:'rd',sz:1})]],
  },
  '光學':{
    convex:['凸透鏡',[Pl(lens(y=>.16*(1-y*y)+.01),{closed:1,fill:'f2'})]],
    concave:['凹透鏡',[Pl(lens(y=>.06+.16*y*y),{closed:1,fill:'f2'})]],
    mirror:['平面鏡',[Ln(0,-1,0,1,{lw:3}),...range(-.9,.9,.3).map(y=>Ln(0,y,.16,r2(y-.13),{lw:1}))]],
    cmirror:['凹面鏡',[Pl(arcPts(-2,0,2,-30,30,16),{lw:3}),...range(-20,20,8).map(a=>{const r=a*Math.PI/180;return Ln(r2(-2+2*Math.cos(r)),r2(2*Math.sin(r)),r2(-2+2.18*Math.cos(r)),r2(2.18*Math.sin(r)-.1),{lw:1})})]],
    vmirror:['凸面鏡',[Pl(arcPts(2,0,2,150,210,16),{lw:3}),...range(160,200,8).map(a=>{const r=a*Math.PI/180;return Ln(r2(2+2*Math.cos(r)),r2(2*Math.sin(r)),r2(2+2.18*Math.cos(r)),r2(2.18*Math.sin(r)-.1),{lw:1})})]],
    prism:['三稜鏡',[Pg([[-.9,0],[.9,0],[0,1.5]],{fill:'f2'}),Ln(-2,.5,-.45,.75,{c:'rd'}),Ln(.45,.75,2,.2,{c:'rd'}),Ln(.45,.75,2,-.1,{c:'bl'})]],
    axis:['主軸',[Ln(-2.5,0,2.5,0,{dash:1,lw:1})]],
    ray:['光線',[Ln(-1,0,1,0,{c:'rd'}),Pg([[.14,0],[-.1,.09],[-.1,-.09]],{fill:'rdf',c:'rd'})]],
    candle:['蠟燭',[Rc(-.15,0,.15,1,{fill:'f3'}),Pg([[0,1.05],[.11,1.22],[0,1.5],[-.11,1.22]],{fill:'f4',c:'rd'})]],
    arrowobj:['物體（箭頭）',[Ar(0,0,0,1.2,{lw:3})]],
    screen:['屏幕',[Rc(-.08,-1,.08,1,{fill:'f1'})]],
    eye:['眼睛',[Pg([[-.5,0],[0,.28],[.5,0],[0,-.28]]),Ci(0,0,.15,{fill:'k'})]],
    focus:['焦點',[Ci(0,0,.05,{fill:'k'}),Tx(0,-.28,'$F$',{sz:1})]],
    lamp2:['光源',[Ci(0,0,.25,{fill:'f3'}),...range(0,7,1).map(i=>{const a=i*Math.PI/4;return Ln(r2(.35*Math.cos(a)),r2(.35*Math.sin(a)),r2(.6*Math.cos(a)),r2(.6*Math.sin(a)),{lw:1})})]],
    refr:['折射示意',[Ln(-1.6,0,1.6,0),Rc(-1.6,-1.2,1.6,0,{fill:'f2',ns:1}),Ln(0,-1.2,0,1.2,{dash:1,lw:1}),Ar(-1,1,0,0,{c:'rd'}),Ar(0,0,.5,-1,{c:'rd'}),Tx(-1.3,-.4,'水',{sz:1}),Tx(-1.3,.4,'空氣',{sz:1})]],
  },
  '波動與熱':{
    wave:['橫波（正弦波）',[Ar(0,0,4,0,{lw:1}),Cv(x=>.6*Math.sin(x*Math.PI/1.6*2),0,3.6,48,{c:'bl'})]],
    lwave:['縱波（疏密波）',[...[0,.08,.16,.24,.32,.6,.9,1.2,1.3,1.38,1.46,1.54,1.62,1.9,2.2,2.5,2.6,2.68,2.76,2.84,2.92].map(x=>Ln(x,-.4,x,.4,{lw:1}))]],
    fork:['音叉',[Pl([[-.25,1.8],[-.25,.4],...arcPts(0,.4,.25,180,360,8),[.25,1.8]],{lw:3}),Ln(0,.15,0,-.5,{lw:3})]],
    thermo:['溫度計',[Pl([[-.08,2.2],[-.08,.25],...arcPts(0,.15,.15,150,390,12),[.08,.25],[.08,2.2],[-.08,2.2]],{closed:1,fill:'wh'}),Ci(0,.15,.12,{fill:'rdf',ns:1}),Rc(-.04,.2,.04,1.2,{fill:'rdf',ns:1})]],
    flame:['火焰',[Pg([[0,0],[.25,.3],[.15,.8],[0,1.1],[-.15,.8],[-.25,.3]],{fill:'f4',c:'rd'})]],
    heat:['熱量箭頭',[Ar(0,0,1.2,0,{c:'rd',lw:3}),Tx(.6,.3,'$Q$',{c:'rd'})]],
    particles:['粒子模型（三態）',[Rc(0,0,1,1),Rc(1.3,0,2.3,1),Rc(2.6,0,3.6,1),...range(.17,.83,.22).flatMap(x=>range(.17,.83,.22).map(y=>Ci(x,y,.08,{fill:'f2'}))),...[[1.45,.15],[1.65,.15],[1.85,.15],[2.05,.17],[1.5,.33],[1.72,.35],[1.95,.34],[2.15,.3],[1.6,.52]].map(([x,y])=>Ci(x,y,.08,{fill:'f2'})),...[[2.8,.8],[3.3,.6],[2.9,.25],[3.4,.2]].map(([x,y])=>Ci(x,y,.08,{fill:'f2'})),Tx(.5,-.25,'固態',{sz:1}),Tx(1.8,-.25,'液態',{sz:1}),Tx(3.1,-.25,'氣態',{sz:1})]],
    graphT:['加熱曲線',[Ar(0,0,3.4,0),Ar(0,0,0,2.2),Pl([[0,.3],[.6,.8],[1.3,.8],[1.8,1.5],[2.8,1.5],[3.2,1.9]],{c:'rd'}),Tx(3.4,-.25,'時間',{sz:1}),Tx(-.35,2.2,'$T$',{sz:1})]],
  },
  '化學器材':{
    beaker:['燒杯',[Rc(-.8,0,.8,.8,{fill:'f2',ns:1}),Pl([[-.95,1.6],[-.8,1.5],[-.8,0],[.8,0],[.8,1.5]])]],
    cylinder:['量筒',[Rc(-.6,0,.6,.15,{fill:'f1'}),Rc(-.3,.15,.3,1.5,{fill:'f2',ns:1}),Pl([[-.3,2.6],[-.3,.15],[.3,.15],[.3,2.6]]),...range(0,8,1).map(i=>Ln(-.3,r2(.4+i*.25),i%2?-.2:-.12,r2(.4+i*.25),{lw:1}))]],
    flask:['錐形瓶',[Pg([[-.8,0],[.8,0],[.5,.5],[-.5,.5]],{fill:'f2',ns:1}),Pl([[-.2,1.7],[-.2,1],[-.8,0],[.8,0],[.2,1],[.2,1.7]])]],
    rflask:['圓底燒瓶',[Pg([[-.75,.75],...arcPts(0,.75,.75,180,360,18)],{fill:'f2',ns:1}),Pl([[-.18,2.1],[-.18,1.47],...arcPts(0,.75,.75,104,436,40),[.18,1.47],[.18,2.1]])]],
    tube:['試管',[Pg([[-.22,.8],...arcPts(0,.22,.22,180,360,10),[.22,.8]],{fill:'f2',ns:1}),Pl([[-.22,2],...arcPts(0,.22,.22,180,360,10),[.22,2]])]],
    burette:['滴定管',[Rc(-.12,.6,.12,3,{fill:'wh'}),Rc(-.12,1.4,.12,3,{fill:'f2',ns:1}),...range(0,8,1).map(i=>Ln(-.12,r2(.9+i*.25),0,r2(.9+i*.25),{lw:1})),Ln(-.28,.55,.28,.55,{lw:3}),Pl([[-.05,.6],[-.05,.2],[0,0],[.05,.2],[.05,.6]])]],
    pipette:['吸量管',[Pl([[-.05,2.4],[-.05,1.5],[-.18,1.3],[-.18,.7],[-.05,.5],[-.03,0],[.03,0],[.05,.5],[.18,.7],[.18,1.3],[.05,1.5],[.05,2.4]],{fill:'wh'}),Ln(-.08,2,.08,2,{lw:1})]],
    dropper:['滴管',[El(0,1.2,.18,.28,{fill:'f4'}),Pl([[-.1,.95],[-.1,.2],[0,0],[.1,.2],[.1,.95]],{fill:'wh'})]],
    funnel:['漏斗（過濾）',[Pg([[-.8,1.3],[.8,1.3],[.1,.4],[-.1,.4]],{fill:'wh'}),Pl([[-.6,1.2],[0,.5],[.6,1.2]],{lw:1,dash:1}),Rc(-.07,-.4,.07,.4)]],
    sepfun:['分液漏斗',[Pl([[-.1,2],[-.1,1.8],[-.55,1.3],[-.4,.7],[-.08,.45],[-.08,0],[.08,0],[.08,.45],[.4,.7],[.55,1.3],[.1,1.8],[.1,2]],{fill:'wh'}),Pg([[-.5,1.05],[-.4,.7],[-.08,.45],[.08,.45],[.4,.7],[.5,1.05]],{fill:'f3',ns:1}),Ln(-.2,.3,.2,.3,{lw:3})]],
    condenser:['冷凝管',[Rc(-1.6,-.25,1.6,.25),Ln(-2,-.08,2,-.08),Ln(-2,.08,2,.08),Ln(-1.2,.25,-1.2,.55),Ln(1.2,-.25,1.2,-.55)]],
    watch:['錶玻璃',[Pl(arcPts(0,1.2,1.2,235,305,16))]],
    evap:['蒸發皿',[Pg([[-.9,.5],...arcPts(0,.5,.9,180,360,18)],{fill:'wh'})]],
    crucible:['坩堝',[Pg([[-.5,.7],[.5,.7],[.35,0],[-.35,0]],{fill:'wh'}),Ln(-.6,.75,.6,.75,{lw:3})]],
    gasjar:['集氣瓶',[Pl([[-.5,1.6],[-.5,0],[.5,0],[.5,1.6]]),Ln(-.65,1.65,.65,1.65,{lw:3})]],
    trough:['水槽（排水集氣）',[Rc(-1.8,0,1.8,.8,{fill:'f2',ns:1}),Pl([[-1.8,1.2],[-1.8,0],[1.8,0],[1.8,1.2]]),Pl([[.3,.4],[.3,1.9],[1.1,1.9],[1.1,.4]]),Rc(.3,.4,1.1,1.2,{fill:'f2',ns:1}),Pl([[-2.4,1.5],[.5,1.5],[.5,.6]],{lw:1})]],
    utube:['U 形管',[Pl([[-.6,2],[-.6,.5],...arcPts(0,.5,.6,180,360,14),[.6,2]]),Pl([[-.35,2],[-.35,.5],...arcPts(0,.5,.35,180,360,12),[.35,2]])]],
    electro:['電解裝置',[Rc(-1.1,0,1.1,1,{fill:'f2',ns:1}),Pl([[-1.1,1.5],[-1.1,0],[1.1,0],[1.1,1.5]]),Rc(-.6,.2,-.45,1.3,{fill:'k'}),Rc(.45,.2,.6,1.3,{fill:'k'}),Pl([[-.53,1.3],[-.53,2],[-.1,2]],{lw:1}),Ln(-.1,1.8,-.1,2.2),Ln(.1,1.9,.1,2.1,{lw:3}),Pl([[.1,2],[.53,2],[.53,1.3]],{lw:1})]],
    balance:['天平',[Pg([[-.2,0],[.2,0],[.05,1],[-.05,1]],{fill:'f1'}),Ln(-1.3,1.05,1.3,1.05,{lw:3}),Ln(-1.1,1.05,-1.1,.6),Ln(1.1,1.05,1.1,.6),Pl(arcPts(-1.1,.8,.4,200,340,10)),Pl(arcPts(1.1,.8,.4,200,340,10)),Rc(-1.2,-.1,1.2,0,{fill:'f1'})]],
    tripod:['三腳架與陶瓷纖維網',[Rc(-.8,1.2,.8,1.28,{fill:'f1'}),Ln(-.6,1.2,-.9,0),Ln(.6,1.2,.9,0),Ln(0,1.2,0,.1,{dash:1,lw:1})]],
    lamp:['酒精燈',[Pg([[-.6,0],[.6,0],[.45,.7],[-.45,.7]],{fill:'f2'}),Rc(-.12,.7,.12,.95,{fill:'f1'}),Pg([[0,1],[.12,1.2],[0,1.5],[-.12,1.2]],{fill:'f4',c:'rd'})]],
    stand:['鐵架',[Rc(-1,0,1,.12,{fill:'f1'}),Ln(-.7,.12,-.7,2.6,{lw:3}),Ln(-.7,2,.3,2)]],
    rod:['玻璃棒',[Rc(-.05,0,.05,1.8,{fill:'wh'})]],
    rack:['試管架',[Rc(-1.3,0,1.3,.12,{fill:'f3'}),Rc(-1.3,.7,1.3,.82,{fill:'f3'}),Ln(-1.2,0,-1.2,.82),Ln(1.2,0,1.2,.82),...[-.7,0,.7].map(x=>Pl([[x-.15,1.6],[x-.15,.3],...arcPts(x,.3,.15,180,360,8),[x+.15,1.6]]))]],
  },
  '原子與分子':{
    atom:['原子模型',[Ci(0,0,.25,{fill:'f4'}),Ci(0,0,.7),Ci(0,0,1.15),Ci(.7,0,.07,{fill:'k'}),Ci(-.7,0,.07,{fill:'k'}),...[30,120,210,300].map(a=>{const r=a*Math.PI/180;return Ci(r2(1.15*Math.cos(r)),r2(1.15*Math.sin(r)),.07,{fill:'k'})})]],
    water:['水分子模型',[Ln(0,0,-.75,-.55,{lw:3}),Ln(0,0,.75,-.55,{lw:3}),Ci(-.75,-.55,.3,{fill:'wh'}),Ci(.75,-.55,.3,{fill:'wh'}),Ci(0,0,.45,{fill:'f4'}),Tx(0,0,'O',{sz:1}),Tx(-.75,-.55,'H',{sz:1}),Tx(.75,-.55,'H',{sz:1})]],
    co2:['二氧化碳模型',[Ln(-1,0,1,0,{lw:3}),Ci(-1,0,.4,{fill:'f4'}),Ci(1,0,.4,{fill:'f4'}),Ci(0,0,.4,{fill:'f1'}),Tx(-1,0,'O',{sz:1}),Tx(0,0,'C',{sz:1}),Tx(1,0,'O',{sz:1})]],
    h2:['氫分子模型',[Ci(-.3,0,.4,{fill:'wh'}),Ci(.3,0,.4,{fill:'wh'}),Tx(-.3,0,'H',{sz:1}),Tx(.3,0,'H',{sz:1})]],
    benzene:['苯環',[Pg(range(0,5,1).map(i=>{const a=(30+60*i)*Math.PI/180;return[r2(Math.cos(a)),r2(Math.sin(a))]})),Ci(0,0,.6)]],
    ion:['離子',[Ci(-.8,0,.4,{fill:'f2'}),Tx(-.8,0,'$\\mathrm{Na^+}$',{sz:1}),Ci(.8,0,.5,{fill:'f3'}),Tx(.8,0,'$\\mathrm{Cl^-}$',{sz:1})]],
    lattice:['離子晶格',[...range(0,3,1).flatMap(i=>range(0,3,1).map(j=>Ci(r2(i*.55),r2(j*.55),(i+j)%2?.16:.24,{fill:(i+j)%2?'f2':'f3'})))]],
    pt:['週期表方格',[Rc(-.7,-.8,.7,.8,{fill:'wh'}),Tx(-.4,.55,'6',{sz:1}),Tx(0,.05,'$\\mathrm{C}$',{sz:3}),Tx(0,-.5,'碳',{sz:1})]],
  },
  '圖表':{
    axes:['坐標軸',[Ar(-.3,0,3,0),Ar(0,-.3,0,2.2),Tx(3.25,0,'$x$'),Tx(0,2.45,'$y$'),Tx(-.22,-.24,'$O$',{sz:1})]],
    vt:['v-t 圖',[Ar(0,0,3.2,0),Ar(0,0,0,2.2),Ln(0,.4,2.6,1.8,{c:'bl'}),Tx(3.35,0,'$t$'),Tx(0,2.45,'$v$'),Tx(-.22,-.24,'$O$',{sz:1})]],
    xt:['x-t 圖',[Ar(0,0,3.2,0),Ar(0,0,0,2.2),Cv(x=>.25*x*x,0,2.8,20,{c:'bl'}),Tx(3.35,0,'$t$'),Tx(0,2.45,'$x$'),Tx(-.22,-.24,'$O$',{sz:1})]],
    numline:['數線',[Ar(-2.2,0,2.2,0),...range(-2,2,1).map(x=>Ln(x,0,x,.12,{lw:1})),...range(-2,2,1).map(x=>Tx(x,-.3,'$'+Math.round(x)+'$',{sz:1}))]],
    angle:['角度記號',[Ln(0,0,1.4,0),Ln(0,0,1.1,.8),Pl(arcPts(0,0,.45,0,36,8),{lw:1}),Tx(.62,.2,'$\\theta$',{sz:1})]],
    rightang:['直角記號',[Ln(0,0,1.2,0),Ln(0,0,0,1.2),Pl([[.22,0],[.22,.22],[0,.22]],{lw:1})]],
    brace:['長度標示',[Ar(-1,0,1,0,{arrow:2,lw:1}),Ln(-1,-.15,-1,.15,{lw:1}),Ln(1,-.15,1,.15,{lw:1}),Tx(0,.25,'$d$',{sz:1})]],
  }
};

/* ---- library additions (doctex) ---- */
const isoC=(x,y,a,f='wh')=>{const d=a*.42;return[Pg([[x,y+a],[x+a,y+a],[x+a+d,y+a+d],[x+d,y+a+d]],{fill:'f1'}),Pg([[x+a,y],[x+a+d,y+d],[x+a+d,y+a+d],[x+a,y+a]],{fill:'f2'}),Rc(x,y,x+a,y+a,{fill:f})]};
const axes2=(x0,x1,y0,y1,lx='$x$',ly='$y$')=>[Ar(x0,0,x1,0,{lw:1}),Ar(0,y0,0,y1,{lw:1}),Tx(r2(x1-.05),-.25,lx,{sz:1}),Tx(.25,r2(y1-.08),ly,{sz:1}),Tx(-.2,-.22,'$O$',{sz:1})];
const pipD=(cx,cy,n,s)=>{const P={1:[[0,0]],2:[[-1,-1],[1,1]],3:[[-1,-1],[0,0],[1,1]],4:[[-1,-1],[1,-1],[-1,1],[1,1]],5:[[-1,-1],[1,-1],[0,0],[-1,1],[1,1]],6:[[-1,-1],[1,-1],[-1,0],[1,0],[-1,1],[1,1]]}[n];return P.map(([a,b])=>Ci(r2(cx+a*s),r2(cy+b*s),.06,{fill:n===1?'rdf':'k',ns:1}))};
const fieldLn=(pts,o)=>Pl(pts.map(p=>[r2(p[0]),r2(p[1])]),{lw:1,...o});
const dipoleLines=()=>{const o=[];for(const c of [-.35,-1.1,-2.6]){const R=Math.hypot(1.2,c),aR=Math.atan2(-c,1.2)*180/Math.PI,aL=180-aR;const up=arcPts(0,c,R,aR,aL,28).reverse();o.push(Pl(up,{lw:1}),Pl(up.map(([x,y])=>[x,r2(-y)]),{lw:1}));const top=r2(c+R);o.push(Ar(-.06,top,.06,top,{lw:1}),Ar(-.06,-top,.06,-top,{lw:1}))}o.push(Ar(-.9,0,.9,0,{lw:1}));return o};
const distillPrims=()=>{const n=[.447,.894],k=.13,P0=[-1.3,1.12],P1=[.5,.22],off=(p,s)=>[r2(p[0]+n[0]*k*s),r2(p[1]+n[1]*k*s)];
  return[Rc(-3,-1,-1.6,-.9,{fill:'f1'}),Ln(-2.6,-.9,-2.6,2.4,{lw:3}),Ln(-2.6,1.2,-2.05,1.2,{lw:2}),
  Pg([[-2.45,.55],...arcPts(-1.9,.55,.55,180,360,16)],{fill:'f2',ns:1}),Pl([[-2.05,1.6],[-2.05,1.07],...arcPts(-1.9,.55,.55,107,433,36),[-1.75,1.07],[-1.75,1.6]]),Rc(-2.1,1.6,-1.7,1.8,{fill:'f4'}),
  Ln(-1.9,2.35,-1.9,1.36,{lw:1}),Ci(-1.9,1.33,.045,{fill:'rdf'}),
  Pg([[-2.3,-.75],[-1.5,-.75],[-1.65,-.3],[-2.15,-.3]],{fill:'f3'}),Pl([[-1.9,-.25],[-2,-.05],[-1.9,.08],[-1.8,-.05],[-1.9,-.25]],{fill:'rdf',closed:1}),
  Ln(-1.75,1.35,.75,.1),Pl([off(P0,1),off(P1,1)]),Pl([off(P0,-1),off(P1,-1)]),Ln(...off(P0,1),...off(P0,-1)),Ln(...off(P1,1),...off(P1,-1)),
  Ln(...off([.25,.345],-1),.31,.05,{lw:1}),Ln(...off([-1.05,.995],1),-1.0,1.3,{lw:1}),Tx(.47,-.05,'進水',{sz:1}),Tx(-1.0,1.5,'出水',{sz:1}),
  Pl([[.75,.1],[.95,-.05],[.95,-.4]]),Pg([[.55,-.95],[1.35,-.95],[1.1,-.55],[.8,-.55]],{fill:'f2',ns:1}),Pl([[.85,-.25],[.85,-.5],[.5,-1],[1.4,-1],[1.05,-.5],[1.05,-.25]]),Tx(.15,.85,'冷凝管',{sz:1}),Tx(-1.35,2.2,'溫度計',{sz:1})]};
Object.assign(LIB['國小數學'],{
  tri30:['三角板（30°）',[Pg([[0,0],[2.6,0],[0,1.5]],{fill:'f2'}),Pg([[.32,.3],[1.75,.3],[.32,1.12]],{fill:'wh'}),...range(0,2.4,.2).map(x=>Ln(x,0,x,Math.round(x*5)%5===0?.16:.09,{lw:1}))]],
  tri45:['三角板（45°）',[Pg([[0,0],[2.1,0],[0,2.1]],{fill:'f2'}),Pg([[.32,.32],[1.3,.32],[.32,1.3]],{fill:'wh'}),...range(0,1.8,.2).map(x=>Ln(x,0,x,Math.round(x*5)%5===0?.16:.09,{lw:1}))]],
  coins:['錢幣',[Ci(-1.05,0,.34,{fill:'f3'}),Ci(-1.05,0,.27,{lw:1}),Tx(-1.05,0,'1元',{sz:1}),Ci(0,0,.42,{fill:'f3'}),Ci(0,0,.34,{lw:1}),Tx(0,0,'5元',{sz:1}),Ci(1.15,0,.5,{fill:'f1'}),Ci(1.15,0,.41,{lw:1}),Tx(1.15,0,'10元',{sz:1})]],
  cubes:['積木（正方體堆疊）',[...isoC(-1,0,.6),...isoC(-.4,0,.6),...isoC(.2,0,.6),...isoC(-.4,.6,.6),...isoC(-.4,1.2,.6)]],
  cubenet:['正方體展開圖',[Rc(-.3,.3,.3,.9),Rc(-.9,-.3,-.3,.3),Rc(-.3,-.3,.3,.3),Rc(.3,-.3,.9,.3),Rc(.9,-.3,1.5,.3),Rc(-.3,-.9,.3,-.3)]],
  cylnet:['圓柱展開圖',[Ci(0,1.15,.42),Rc(-1.32,-.5,1.32,.73,{fill:'f2'}),Ci(0,-.92,.42),Tx(0,.12,'$2\\pi r$',{sz:1})]],
  mcup:['量杯',[Pl([[-.75,2.1],[-.62,0],[.62,0],[.75,2.1]]),Pg([[-.7,1.25],[-.62,0],[.62,0],[.7,1.25]],{fill:'f2',ns:1}),Pl([[-.75,2.1],[-.92,2.2]]),...range(0,3,1).map(i=>Ln(.34,r2(.5+i*.5),.69,r2(.5+i*.5),{lw:1})),...range(0,3,1).map(i=>Tx(.02,r2(.5+i*.5),String(100*(i+1)),{sz:1})),Tx(.02,1.95,'mL',{sz:1})]],
  dice:['骰子',[Pg([[-.6,.6],[.6,.6],[.9,.9],[-.3,.9]],{fill:'wh'}),Pg([[.6,-.6],[.9,-.3],[.9,.9],[.6,.6]],{fill:'f1'}),Rc(-.6,-.6,.6,.6,{fill:'wh'}),...pipD(0,0,5,.3),...pipD(.15,.75,1,0).map(c=>({...c,cx:.15,cy:.75})),Ci(.68,-.25,.05,{fill:'k',ns:1}),Ci(.82,.45,.05,{fill:'k',ns:1})]],
});
Object.assign(LIB['國中數學'],{
  hyper:['反比例圖形',[...axes2(-2.2,2.2,-1.8,1.8),Cv(x=>1/x,.5,2,24),Cv(x=>1/x,-2,-.5,24),Tx(1.25,1.35,'$y=\\dfrac{k}{x}$',{sz:1})]],
  absv:['絕對值圖形',[...axes2(-2,2,-.5,2),Pl([[-1.6,1.6],[0,0],[1.6,1.6]]),Tx(1.35,.95,'$y=|x|$',{sz:1})]],
  perpb:['中垂線作圖',[Ln(-1.2,0,1.2,0),Ci(-1.2,0,.05,{fill:'k'}),Ci(1.2,0,.05,{fill:'k'}),Tx(-1.42,-.2,'$A$',{sz:1}),Tx(1.42,-.2,'$B$',{sz:1}),Pl(arcPts(-1.2,0,1.6,25,55,10),{lw:1}),Pl(arcPts(-1.2,0,1.6,-55,-25,10),{lw:1}),Pl(arcPts(1.2,0,1.6,125,155,10),{lw:1}),Pl(arcPts(1.2,0,1.6,205,235,10),{lw:1}),Ln(0,-1.5,0,1.5,{dash:1}),Pl([[0,.18],[.18,.18],[.18,0]],{lw:1})]],
  centroid:['三角形重心（中線）',[Pg([[-1.5,0],[1.5,0],[.3,2]]),Ln(.3,2,0,0,{lw:1,dash:1}),Ln(-1.5,0,.9,1,{lw:1,dash:1}),Ln(1.5,0,-.6,1,{lw:1,dash:1}),Ci(.1,.667,.06,{fill:'k'}),Tx(.32,.6,'$G$',{sz:1}),Tx(-1.7,-.15,'$A$',{sz:1}),Tx(1.7,-.15,'$B$',{sz:1}),Tx(.3,2.22,'$C$',{sz:1})]],
  inscang:['圓周角與圓心角',[Ci(0,0,1.4),Ln(-1.21,-.7,0,1.4),Ln(1.21,-.7,0,1.4),Ln(-1.21,-.7,0,0),Ln(1.21,-.7,0,0),Ci(0,0,.05,{fill:'k'}),Pl(arcPts(0,0,.32,-30,210,14).filter(p=>p[1]<=0),{lw:1}),Pl(arcPts(0,1.4,.4,240,300,8),{lw:1}),Tx(0,-.48,'$2\\theta$',{sz:1}),Tx(0,.75,'$\\theta$',{sz:1}),Tx(.2,.1,'$O$',{sz:1})]],
  angbis:['角平分線作圖',[Ln(0,0,2.2,0),Ln(0,0,1.65,1.45),Ln(0,0,2.1,.95,{dash:1}),Pl(arcPts(0,0,.9,-5,46,10),{lw:1}),Pl(arcPts(.9,0,.85,40,75,8),{lw:1}),Pl(arcPts(.68,.59,.85,-30,5,8),{lw:1}),Tx(-.2,-.2,'$O$',{sz:1})]],
  scatter:['散布圖',[...axes2(-.2,3,-.2,2.2),...[[.4,.5],[.7,.6],[.9,.9],[1.2,.8],[1.4,1.2],[1.7,1.3],[1.9,1.5],[2.2,1.6],[2.5,1.9],[1.1,1.1]].map(([x,y])=>Ci(x,y,.06,{fill:'k',ns:1}))]],
});
LIB['高中數學']={
  unitc:['單位圓與三角函數',[...axes2(-1.9,1.9,-1.9,1.9),Ci(0,0,1.5),Ln(0,0,1.149,.964),Ln(1.149,.964,1.149,0,{dash:1,lw:1}),Ci(1.149,.964,.05,{fill:'k'}),Pl(arcPts(0,0,.35,0,40,8),{lw:1}),Tx(.52,.18,'$\\theta$',{sz:1}),Tx(1.42,1.2,'$P(\\cos\\theta,\\sin\\theta)$',{sz:1}),Tx(1.6,-.2,'1',{sz:1})]],
  sinc:['正弦曲線',[Ar(-.2,0,4.3,0,{lw:1}),Ar(0,-1.2,0,1.3,{lw:1}),Cv(x=>Math.sin(x*Math.PI/2),0,4,48),Ln(.04,1,-.06,1,{lw:1}),Tx(-.22,1,'1',{sz:1}),Tx(-.28,-1,'$-1$',{sz:1}),Ln(0,-1,.06,-1,{lw:1}),Tx(2,-.25,'$\\pi$',{sz:1}),Tx(4,-.25,'$2\\pi$',{sz:1}),Tx(4.3,-.25,'$x$',{sz:1}),Tx(3.2,1.05,'$y=\\sin x$',{sz:1})]],
  explog:['指數與對數曲線',[...axes2(-1.6,2.6,-1.6,2.6),Cv(x=>Math.pow(2,x),-1.6,1.3,26),Cv(x=>Math.log2(x),.33,2.5,26),Ln(-1.4,-1.4,2.4,2.4,{dash:1,lw:1}),Tx(1.05,2.45,'$y=2^x$',{sz:1}),Tx(2.4,1.65,'$y=\\log_2 x$',{sz:1})]],
  ellipse:['橢圓（焦點）',[...axes2(-2.4,2.4,-1.6,1.6),El(0,0,2,1.2),Ci(-1.6,0,.05,{fill:'k'}),Ci(1.6,0,.05,{fill:'k'}),Tx(-1.6,-.25,'$F_1$',{sz:1}),Tx(1.6,-.25,'$F_2$',{sz:1}),Ci(.8,1.1,.05,{fill:'k'}),Ln(-1.6,0,.8,1.1,{lw:1}),Ln(1.6,0,.8,1.1,{lw:1}),Tx(.9,1.35,'$P$',{sz:1})]],
  hyperb:['雙曲線（漸近線）',[...axes2(-2.4,2.4,-1.8,1.8),Pl(range(-1.2,1.2,.1).map(t=>[r2(Math.cosh(t)),r2(.75*Math.sinh(t))])),Pl(range(-1.2,1.2,.1).map(t=>[r2(-Math.cosh(t)),r2(.75*Math.sinh(t))])),Ln(-2.2,-1.65,2.2,1.65,{dash:1,lw:1}),Ln(-2.2,1.65,2.2,-1.65,{dash:1,lw:1})]],
  space3:['空間坐標軸',[Ar(0,0,2,0,{lw:1}),Ar(0,0,0,1.9,{lw:1}),Ar(0,0,-1.1,-1,{lw:1}),Tx(2.15,-.15,'$y$',{sz:1}),Tx(.2,1.95,'$z$',{sz:1}),Tx(-1.25,-1.1,'$x$',{sz:1}),Tx(.18,-.2,'$O$',{sz:1}),Pl([[1.2,0],[.6,-.55],[-.6,-.55]],{dash:1,lw:1}),Ln(.6,-.55,.6,.65,{dash:1,lw:1}),Ci(.6,.65,.05,{fill:'k'}),Tx(.85,.8,'$P$',{sz:1})]],
  normal:['常態分布曲線',[Ar(-2.4,0,2.5,0,{lw:1}),Cv(x=>1.6*Math.exp(-x*x/2),-2.3,2.3,46),Ln(0,0,0,1.6,{dash:1,lw:1}),Ln(-1,0,-1,.97,{dash:1,lw:1}),Ln(1,0,1,.97,{dash:1,lw:1}),Tx(0,-.25,'$\\mu$',{sz:1}),Tx(-1,-.25,'$\\mu-\\sigma$',{sz:1}),Tx(1,-.25,'$\\mu+\\sigma$',{sz:1})]],
  venn:['文氏圖',[Rc(-2,-1.2,2,1.2),Ci(-.5,0,.85,{fill:'f2'}),Ci(.5,0,.85),Tx(-1.75,.95,'$U$',{sz:1}),Tx(-.85,.55,'$A$',{sz:1}),Tx(.85,.55,'$B$',{sz:1})]],
  vecadd:['向量加法（平行四邊形）',[Ar(0,0,2,0),Ar(0,0,.8,1.2),Ln(2,0,2.8,1.2,{dash:1,lw:1}),Ln(.8,1.2,2.8,1.2,{dash:1,lw:1}),Ar(0,0,2.8,1.2,{c:'rd'}),Tx(1,-.22,'$\\vec a$',{sz:1}),Tx(.22,.75,'$\\vec b$',{sz:1}),Tx(1.75,.95,'$\\vec a+\\vec b$',{sz:1,c:'rd'})]],
};
Object.assign(LIB['電路'],{
  series:['串聯電路',[Pl([[-1.8,0],[-1.8,1.4],[-.15,1.4]]),Ln(-.15,1.2,-.15,1.6),Ln(.05,1.3,.05,1.5,{lw:3}),Pl([[.05,1.4],[1.8,1.4],[1.8,0]]),Pl([[1.8,0],[1.8,-1],[1.3,-1]]),Pl([[1.3,-1],[1.15,-.82],[.95,-1.18],[.75,-.82],[.55,-1.18],[.35,-.82],[.2,-1]]),Ln(.2,-1,-.2,-1),Pl([[-.2,-1],[-.35,-.82],[-.55,-1.18],[-.75,-.82],[-.95,-1.18],[-1.15,-.82],[-1.3,-1]]),Pl([[-1.3,-1],[-1.8,-1],[-1.8,0]]),Tx(.75,-.6,'$R_1$',{sz:1}),Tx(-.75,-.6,'$R_2$',{sz:1})]],
  parallel:['並聯電路',[Pl([[-1.8,-.3],[-1.8,1.4],[-.15,1.4]]),Ln(-.15,1.2,-.15,1.6),Ln(.05,1.3,.05,1.5,{lw:3}),Pl([[.05,1.4],[1.8,1.4],[1.8,-1.4],[-1.8,-1.4],[-1.8,-.3]]),Pl([[-1.8,.2],[-.6,.2]]),Pl([[-.6,.2],[-.48,.38],[-.28,.02],[-.08,.38],[.12,.02],[.32,.38],[.45,.2]]),Pl([[.45,.2],[1.8,.2]]),Pl([[-1.8,-.7],[-.6,-.7]]),Pl([[-.6,-.7],[-.48,-.52],[-.28,-.88],[-.08,-.52],[.12,-.88],[.32,-.52],[.45,-.7]]),Pl([[.45,-.7],[1.8,-.7]]),Ci(-1.8,.2,.05,{fill:'k'}),Ci(1.8,.2,.05,{fill:'k'}),Ci(-1.8,-.7,.05,{fill:'k'}),Ci(1.8,-.7,.05,{fill:'k'}),Tx(-.08,.62,'$R_1$',{sz:1}),Tx(-.08,-.28,'$R_2$',{sz:1})]],
});
Object.assign(LIB['電與磁'],{
  pcharge:['正電荷的電力線',[Ci(0,0,.3,{fill:'f4'}),Tx(0,0,'$+$'),...range(0,315,45).map(a=>{const r=a*Math.PI/180;return Ar(r2(.38*Math.cos(r)),r2(.38*Math.sin(r)),r2(1.35*Math.cos(r)),r2(1.35*Math.sin(r)),{lw:1})})]],
  dipole:['正負電荷的電力線',[...dipoleLines(),Ci(-1.2,0,.28,{fill:'f4'}),Tx(-1.2,0,'$+$'),Ci(1.2,0,.28,{fill:'f2'}),Tx(1.2,0,'$-$')]],
  pplate:['平行板電場',[Rc(-1.5,1,1.5,1.12,{fill:'f4'}),Rc(-1.5,-1.12,1.5,-1,{fill:'f2'}),...range(-1.2,1.2,.6).map(x=>Ar(x,.95,x,-.95,{lw:1})),Tx(1.75,1.06,'$+$',{sz:1}),Tx(1.75,-1.06,'$-$',{sz:1}),Tx(-1.85,0,'$E$',{sz:1})]],
});
Object.assign(LIB['力學'],{
  shm:['水平彈簧振子',[Rc(-2.2,-.3,-2,1.2,{fill:'f1'}),...hatch(-2.4,1.6,-.3),Ln(-2.2,-.3,1.8,-.3),Pl([[-2,.35],[-1.75,.35],...range(0,9,1).map(i=>[r2(-1.75+(i+.5)*.15),i%2?.18:.52]),[-.25,.35],[0,.35]]),Rc(0,-.3,.8,.95,{fill:'f3'}),Ln(.4,-.55,.4,-.75,{lw:1}),Ar(.4,-.65,1.3,-.65,{lw:1,arrow:2}),Tx(.85,-.9,'$A$',{sz:1})]],
  circular:['等速圓周運動',[Ci(0,0,1.3,{dash:1}),Ci(0,0,.05,{fill:'k'}),Ln(0,0,.92,.92,{lw:1}),Ci(.92,.92,.14,{fill:'f3'}),Ar(.92,.92,.2,1.64,{c:'bl'}),Ar(.92,.92,.45,.45,{c:'rd'}),Tx(.1,1.85,'$\\vec v$',{sz:1,c:'bl'}),Tx(.45,.2,'$\\vec F_c$',{sz:1,c:'rd'}),Tx(.35,.6,'$r$',{sz:1})]],
});
Object.assign(LIB['光學'],{
  lensray:['凸透鏡成像光路',[Ar(-3,0,3.3,0,{lw:1}),Pg(lens(y=>.16*(1-y*y)).map(([x,y])=>[x,r2(y*1.4)]),{fill:'f2'}),Ci(-1.2,0,.05,{fill:'k'}),Ci(1.2,0,.05,{fill:'k'}),Tx(-1.2,-.25,'$F$',{sz:1}),Tx(1.2,.25,"$F'$",{sz:1}),Ar(-2.2,0,-2.2,.8,{lw:3}),Pl([[-2.2,.8],[0,.8],[2.95,-1.17]],{c:'rd',lw:1}),Pl([[-2.2,.8],[2.95,-1.07]],{c:'rd',lw:1}),Pl([[-2.2,.8],[0,-.96],[2.95,-.96]],{c:'rd',lw:1}),Ar(2.64,0,2.64,-.96,{lw:3}),Tx(-2.2,1.05,'物',{sz:1}),Tx(2.64,-1.25,'像',{sz:1})]],
  dslit:['雙狹縫干涉',[Ln(-1,1.4,-1,.25,{lw:3}),Ln(-1,.15,-1,-.15,{lw:3}),Ln(-1,-.25,-1,-1.4,{lw:3}),Ln(1.8,-1.4,1.8,1.4,{lw:2}),...range(-1.2,1.2,.3).map(y=>Ln(1.85,y,2.05,y,{lw:Math.abs(y)<.01||Math.abs(Math.abs(y)-.6)<.01||Math.abs(Math.abs(y)-1.2)<.01?3:1})),Ln(-1,.2,1.8,.6,{lw:1,c:'rd'}),Ln(-1,-.2,1.8,.6,{lw:1,c:'rd'}),...range(-2,-1.3,.15).map(x=>Ln(x,-.6,x,.6,{lw:1,c:'gr'})),Tx(-1.25,.85,'$S_1$',{sz:1}),Tx(-1.25,-.85,'$S_2$',{sz:1}),Tx(2.3,1.3,'屏幕',{sz:1})]],
});
Object.assign(LIB['波動與熱'],{
  standing:['駐波',[Ln(-2,0,2,0,{lw:1,dash:1}),Cv(x=>.6*Math.sin((x+2)*Math.PI/1.3333),-2,2,72),Cv(x=>-.6*Math.sin((x+2)*Math.PI/1.3333),-2,2,72,{dash:1}),Rc(-2.12,-.75,-2,.75,{fill:'f1'}),Rc(2,-.75,2.12,.75,{fill:'f1'}),Ci(-.667,0,.05,{fill:'k'}),Ci(.667,0,.05,{fill:'k'}),Ar(-.667,-.85,-.667,-.12,{lw:1}),Tx(-.667,-1.05,'節點',{sz:1}),Ar(0,1.0,0,.68,{lw:1}),Tx(0,1.2,'腹點',{sz:1})]],
});
Object.assign(LIB['原子與分子'],{
  elevel:['能階圖',[...[[0,'$n=1$',1],[1.95,'$n=2$',1],[2.31,'$n=3$',1],[2.44,'$n=4$',0],[2.6,'$n=\\infty$',1]].flatMap(([y,t,r],i)=>[Ln(-1.2,y,1.2,y,{lw:i===4?1:2,dash:i===4?1:0}),Tx(r?1.62:-1.62,y,t,{sz:1})]),Ar(-.6,2.31,-.6,.05,{c:'rd',lw:1}),Ar(0,1.95,0,.05,{c:'bl',lw:1}),Ar(.6,2.31,.6,1.99,{lw:1})]],
  ch4:['甲烷分子模型',[Ln(0,0,0,1.05,{lw:3}),Ln(0,0,-1,-.4,{lw:3}),Ln(0,0,.95,-.45,{lw:3}),Ln(0,0,.25,-.9,{lw:3,dash:1}),Ci(0,0,.42,{fill:'k'}),Tx(0,0,'C',{c:'wh'}),Ci(0,1.2,.26,{fill:'wh'}),Tx(0,1.2,'H',{sz:1}),Ci(-1.12,-.45,.26,{fill:'wh'}),Tx(-1.12,-.45,'H',{sz:1}),Ci(1.08,-.5,.26,{fill:'wh'}),Tx(1.08,-.5,'H',{sz:1}),Ci(.3,-1.05,.26,{fill:'wh'}),Tx(.3,-1.05,'H',{sz:1})]],
  nh3:['氨分子模型',[Ln(0,.2,-.95,-.4,{lw:3}),Ln(0,.2,.95,-.4,{lw:3}),Ln(0,.2,0,-.8,{lw:3}),Ci(0,.2,.42,{fill:'f2'}),Tx(0,.2,'N'),Ci(-1.05,-.48,.26,{fill:'wh'}),Tx(-1.05,-.48,'H',{sz:1}),Ci(1.05,-.48,.26,{fill:'wh'}),Tx(1.05,-.48,'H',{sz:1}),Ci(0,-.95,.26,{fill:'wh'}),Tx(0,-.95,'H',{sz:1}),Ci(-.12,.78,.06,{fill:'k',ns:1}),Ci(.12,.78,.06,{fill:'k',ns:1})]],
  lewis:['電子點式（水）',[Tx(0,0,'O'),Tx(-.75,0,'H'),Tx(.75,0,'H'),Ci(-.38,.06,.045,{fill:'k',ns:1}),Ci(-.38,-.08,.045,{fill:'k',ns:1}),Ci(.38,.06,.045,{fill:'k',ns:1}),Ci(.38,-.08,.045,{fill:'k',ns:1}),Ci(-.07,.32,.045,{fill:'k',ns:1}),Ci(.07,.32,.045,{fill:'k',ns:1}),Ci(-.07,-.32,.045,{fill:'k',ns:1}),Ci(.07,-.32,.045,{fill:'k',ns:1})]],
});
LIB['化學裝置']={
  distill:['蒸餾裝置',distillPrims()],
  titrate:['滴定裝置',[Rc(-1.6,-1.6,.4,-1.45,{fill:'f1'}),Ln(-1.2,-1.45,-1.2,2.4,{lw:3}),Ln(-1.2,1.6,-.15,1.6,{lw:2}),Rc(-.12,-.2,.12,2.4,{fill:'wh'}),Rc(-.12,.9,.12,2.4,{fill:'f2',ns:1}),...range(0,6,1).map(i=>Ln(-.12,r2(.2+i*.35),0,r2(.2+i*.35),{lw:1})),Ln(-.28,-.25,.28,-.25,{lw:3}),Pl([[-.05,-.2],[-.05,-.55],[0,-.65],[.05,-.55],[.05,-.2]]),Pg([[-.75,-1.45],[.75,-1.45],[.45,-.95],[-.45,-.95]],{fill:'f4',ns:1}),Pl([[-.18,-.35],[-.18,-.75],[-.75,-1.45],[.75,-1.45],[.18,-.75],[.18,-.35]])]],
  gasup:['向上排空氣集氣',[Pl([[-.5,1.8],[-.5,0],[.5,0],[.5,1.8]]),Rc(-.55,1.8,.55,1.9,{fill:'f1'}),Pl([[-1.6,1.4],[-.15,1.4],[-.15,.25]]),Pl([[-1.6,1.25],[-.3,1.25],[-.3,.25]]),Tx(0,-.3,'集氣瓶口向上',{sz:1}),Tx(-1.1,1.65,'氣體',{sz:1})]],
  gasdown:['向下排空氣集氣',[Pl([[-.5,-.4],[-.5,1.4],[.5,1.4],[.5,-.4]]),Rc(-.55,-.5,.55,-.4,{fill:'f1'}),Pl([[-1.6,-1],[-.15,-1],[-.15,1.15]]),Pl([[-1.6,-.85],[-.3,-.85],[-.3,1.15]]),Tx(0,1.7,'集氣瓶口向下',{sz:1}),Tx(-1.1,-1.25,'氣體',{sz:1})]],
  daniell:['鋅銅電池（鹽橋）',[Pl([[-2.2,1.2],[-2.2,-.6],[-.8,-.6],[-.8,1.2]]),Rc(-2.2,-.6,-.8,.8,{fill:'f1',ns:1}),Pl([[.8,1.2],[.8,-.6],[2.2,-.6],[2.2,1.2]]),Rc(.8,-.6,2.2,.8,{fill:'f2',ns:1}),Rc(-1.7,-.2,-1.45,1.6,{fill:'f1'}),Rc(1.45,-.2,1.7,1.6,{fill:'f3'}),Pl([[-1.1,.3],[-1.1,1.5],[1.1,1.5],[1.1,.3]],{lw:3}),Pl([[-.95,.3],[-.95,1.35],[.95,1.35],[.95,.3]],{lw:3}),Pl([[-1.58,1.6],[-1.58,2.2],[-.3,2.2]]),Ci(0,2.2,.3,{fill:'wh'}),Tx(0,2.2,'V',{sz:1}),Pl([[.3,2.2],[1.58,2.2],[1.58,1.6]]),Tx(-1.58,-.4,'Zn',{sz:1}),Tx(1.58,-.4,'Cu',{sz:1}),Tx(0,1.0,'鹽橋',{sz:1})]],
  mortar:['研缽與杵',[Pg([[-1,.8],...arcPts(0,.8,1,180,360,20)],{fill:'f1'}),Ln(-1.1,.8,1.1,.8),Pl([[.2,.3],[1.2,1.6]],{lw:3}),El(1.25,1.68,.12,.12,{fill:'f1'})]],
};
Object.assign(LIB['圖表'],{
  solub:['溶解度曲線',[...axes2(-.1,3.2,-.1,2.6,'溫度','溶解度'),Cv(x=>.3+.55*x+.08*x*x,0,2.8,24),Cv(x=>1.15+.06*x,0,2.8,8,{dash:1}),Tx(2.65,2.35,'甲',{sz:1}),Tx(2.65,1.55,'乙',{sz:1})]],
  energy:['反應能量圖（放熱）',[...axes2(-.1,3.3,-.1,2.6,'反應進行','能量'),Pl([[.15,1.4],[.7,1.4],...Array.from({length:21},(_,i)=>{const t=i/20,sm=t*t*(3-2*t);return[r2(.7+t*1.8),r2(1.4-.7*sm+1.05*Math.pow(Math.sin(Math.PI*t),1.6))]}),[3.05,.7]]),Ln(.7,1.4,1.55,1.4,{dash:1,lw:1}),Ar(1.55,1.4,1.55,2.12,{lw:1,arrow:2}),Ln(2.5,1.4,3.05,1.4,{dash:1,lw:1}),Ar(2.85,1.4,2.85,.72,{lw:1}),Tx(1.05,1.95,'活化能',{sz:1}),Tx(3.15,1.05,'$\\Delta H$',{sz:1}),Tx(.45,1.62,'反應物',{sz:1}),Tx(2.75,.5,'生成物',{sz:1})]],
});
{const ORD=['國小數學','國中數學','高中數學','立體幾何','電路','力學','電與磁','光學','波動與熱','化學器材','化學裝置','原子與分子','圖表'];const o={};for(const k of ORD)if(LIB[k])o[k]=LIB[k];for(const k in LIB)if(!o[k])o[k]=LIB[k];for(const k in LIB)delete LIB[k];Object.assign(LIB,o)}
const SYMLIB={};for(const g in LIB)for(const k in LIB[g])SYMLIB[k]=LIB[g][k];
const MYSYM={};
function loadMyLib(){let a=[];try{a=JSON.parse(localStorage.getItem('doctex.mylib')||'[]')}catch{}for(const k in MYSYM)delete MYSYM[k];for(const m of a)MYSYM['my-'+m.id]=[m.name,m.prims];return a}
function saveMyLib(a){try{localStorage.setItem('doctex.mylib',JSON.stringify(a));return true}catch{toast('這個瀏覽器不能儲存元件');return false}}

/* ---------- drawing render ---------- */
function expand(s){
  const o={c:s.c||'dk',lw:s.lw||2,dash:s.dash,fill:s.f||'none'};
  switch(s.k){
    case 'line':return[{p:'poly',pts:[[s.x1,s.y1],[s.x2,s.y2]],arrow:s.ar||0,...o,fill:'none'}];
    case 'rect':return[{p:'poly',pts:[[s.x,s.y],[s.x+s.w,s.y],[s.x+s.w,s.y+s.h],[s.x,s.y+s.h]],closed:1,...o}];
    case 'ell':return[{p:'ell',cx:s.cx,cy:s.cy,rx:s.rx,ry:s.ry,...o}];
    case 'text':return[{p:'text',x:s.x,y:s.y,t:s.t,sz:s.sz||2,c:s.c||'dk'}];
    case 'pen':return[{p:'poly',pts:s.pts,pen:1,...o,fill:'none'}];
    case 'poly':return[{p:'poly',pts:s.pts,closed:s.closed?1:0,arrow:s.ar||0,ns:s.ns,...o,fill:s.closed?(s.f||'none'):'none'}];
    case 'pt':{const L={ne:[.24,.24],n:[0,.32],nw:[-.24,.24],e:[.32,0],w:[-.32,0],se:[.24,-.24],s:[0,-.32],sw:[-.24,-.24]}[s.pos||'ne'];const t=String(s.t??'');return[{p:'ell',cx:s.x,cy:s.y,rx:.065,ry:.065,c:s.c||'dk',lw:1,fill:s.c==='rd'?'rdf':'k'},...(t?[{p:'text',x:s.x+L[0],y:s.y+L[1],t:/^[A-Za-z][′']*\d*$/.test(t)?'$'+t.replace(/′/g,"'")+'$':t,sz:s.sz||2,c:s.c||'dk'}]:[])]}
    case 'ang':{const a1=Math.atan2(s.ay-s.oy,s.ax-s.ox),a2=Math.atan2(s.by-s.oy,s.bx-s.ox);let d=a2-a1;while(d<=-Math.PI)d+=2*Math.PI;while(d>Math.PI)d-=2*Math.PI;if(s.big)d=d>0?d-2*Math.PI:d+2*Math.PI;
      const st0=d>=0?a1:a2,sp=Math.abs(d),deg=sp*180/Math.PI,r=s.r||.45,out=[],c=s.c||'dk',right=Math.abs(deg-90)<.5&&s.sq!==false;
      if(right){const u=[Math.cos(st0),Math.sin(st0)],v=[Math.cos(st0+sp),Math.sin(st0+sp)],q=Math.min(r,.32);out.push({p:'poly',pts:[[s.ox+u[0]*q,s.oy+u[1]*q],[s.ox+(u[0]+v[0])*q,s.oy+(u[1]+v[1])*q],[s.ox+v[0]*q,s.oy+v[1]*q]].map(p=>p.map(r2)),c,lw:1,fill:'none'})}
      else{if(s.fl&&s.fl!=='none')out.push({p:'poly',pts:[[s.ox,s.oy],...Array.from({length:31},(_,i)=>{const t=st0+sp*i/30;return[r2(s.ox+r*Math.cos(t)),r2(s.oy+r*Math.sin(t))]})],closed:1,ns:1,fill:s.fl,c});
        for(let k=0;k<(s.n||1);k++){const rr=r+k*.075;out.push({p:'poly',pts:Array.from({length:31},(_,i)=>{const t=st0+sp*i/30;return[r2(s.ox+rr*Math.cos(t)),r2(s.oy+rr*Math.sin(t))]}),c,lw:1,fill:'none'})}}
      const lab=s.lab==null||s.lab==='auto'?(right?'':`$${Math.round(deg*10)/10}^\\circ$`):s.lab;
      if(lab){const m=st0+sp/2,len=String(lab).replace(/\$|\\[a-z]+|[{}^]/g,'').length,dd=r+(s.n||1)*.075+.18+Math.min(.5,len*.05);out.push({p:'text',x:r2(s.ox+dd*Math.cos(m)),y:r2(s.oy+dd*Math.sin(m)),t:/^[a-zA-Z]$|^\\/.test(lab)?'$'+lab+'$':lab,sz:s.sz||1,c})}
      return out}
    case 'tick':{const dx=s.x2-s.x1,dy=s.y2-s.y1,L=Math.hypot(dx,dy)||1,u=[dx/L,dy/L],v=[-u[1],u[0]],mx=(s.x1+s.x2)/2,my=(s.y1+s.y2)/2,n=s.n||1,c=s.c||'dk',out=[];
      for(let k=0;k<n;k++){const off=(k-(n-1)/2)*.09,cx=mx+u[0]*off,cy=my+u[1]*off;
        if(s.v==='par'){const h=.13;out.push({p:'poly',pts:[[cx-u[0]*h+v[0]*h,cy-u[1]*h+v[1]*h],[cx,cy],[cx-u[0]*h-v[0]*h,cy-u[1]*h-v[1]*h]].map(p=>p.map(r2)),c,lw:1,fill:'none'})}
        else out.push({p:'poly',pts:[[cx+v[0]*.13,cy+v[1]*.13],[cx-v[0]*.13,cy-v[1]*.13]].map(p=>p.map(r2)),c,lw:1,fill:'none'})}
      if(s.line)out.unshift({p:'poly',pts:[[s.x1,s.y1],[s.x2,s.y2]],c,lw:s.lw||2,fill:'none',dash:s.dash});return out}
    case 'dim':{const dx=s.x2-s.x1,dy=s.y2-s.y1,L=Math.hypot(dx,dy)||1,u=[dx/L,dy/L],v=[-u[1],u[0]],of=s.off??.4,c=s.c||'dk',P1=[s.x1+v[0]*of,s.y1+v[1]*of],P2=[s.x2+v[0]*of,s.y2+v[1]*of];
      const t=s.t==null?`${Math.round(L*10)/10} cm`:s.t,ext=of>=0?.1:-.1,out=[{p:'poly',pts:[[s.x1+v[0]*.08*Math.sign(of||1),s.y1+v[1]*.08*Math.sign(of||1)],[P1[0]+v[0]*ext,P1[1]+v[1]*ext]].map(p=>p.map(r2)),c,lw:1,fill:'none'},{p:'poly',pts:[[s.x2+v[0]*.08*Math.sign(of||1),s.y2+v[1]*.08*Math.sign(of||1)],[P2[0]+v[0]*ext,P2[1]+v[1]*ext]].map(p=>p.map(r2)),c,lw:1,fill:'none'}];
      if(s.v==='brace'){const pts=[];for(let i=0;i<=40;i++){const k=i/40,h=.16*(Math.pow(Math.abs(Math.sin(Math.PI*k)),.25))*(k<.5?1:1)+(Math.abs(k-.5)<.04?.08*(1-Math.abs(k-.5)/.04):0);pts.push([r2(s.x1+dx*k+v[0]*(of*.5+h*Math.sign(of||1))),r2(s.y1+dy*k+v[1]*(of*.5+h*Math.sign(of||1)))])}return[{p:'poly',pts,c,lw:1,fill:'none'},...(t?[{p:'text',x:r2((s.x1+s.x2)/2+v[0]*(of*.5+.45*Math.sign(of||1))),y:r2((s.y1+s.y2)/2+v[1]*(of*.5+.45*Math.sign(of||1))),t,sz:s.sz||1,c}]:[])]}
      out.push({p:'poly',pts:[P1,P2].map(p=>p.map(r2)),c,lw:1,fill:'none',arrow:2});
      if(t){const tm=Math.sign(of||1)*.28;out.push({p:'text',x:r2((P1[0]+P2[0])/2+v[0]*tm),y:r2((P1[1]+P2[1])/2+v[1]*tm),t,sz:s.sz||1,c})}return out}
    case 'plot':return plotPrims(s);
    case 'sym':{
      const d=SYMLIB[s.n]||MYSYM[s.n];if(!d)return[];
      const a=(s.r||0)*Math.PI/180,sc=s.s||1,cs=Math.cos(a),sn=Math.sin(a),kx=sc*(s.sx||1)*(s.fx?-1:1),ky=sc*(s.sy||1)*(s.fy?-1:1);
      const T=([x0,y0])=>{const x=x0*kx,y=y0*ky;return[s.x+(x*cs-y*sn),s.y+(x*sn+y*cs)]};let ti=-1;
      const fix=s.c&&s.c!=='dk';
      return d[1].map(q=>{
        const base={c:fix?s.c:(q.c||'dk'),lw:Math.max(1,Math.min(3,(q.lw||2)+((s.lw||2)-2))),dash:q.dash,fill:q.fill||'none',arrow:q.arrow,closed:q.closed,ns:q.ns};
        if(q.p==='poly')return{...base,p:'poly',pts:q.pts.map(T)};
        if(q.p==='circ'){const [cx,cy]=T([q.cx,q.cy]);return{...base,p:'ell',cx,cy,rx:q.r*Math.abs(kx),ry:q.r*Math.abs(ky)}}
        if(q.p==='ell'){const [cx,cy]=T([q.cx,q.cy]);return{...base,p:'ell',cx,cy,rx:q.rx*Math.abs(kx),ry:q.ry*Math.abs(ky)}}
        ti++;const [x,y]=T([q.x,q.y]);return{p:'text',x,y,t:s.tx?.[ti]??q.t,sz:q.sz||2,c:fix?s.c:(q.c||'dk')};
      });
    }
  }
  return [];
}
const PX=40,UNIT=PX/(MM*10);
function head(p,q,lw){const dx=p[0]-q[0],dy=p[1]-q[1],l=Math.hypot(dx,dy)||1,ux=dx/l,uy=dy/l,L=.2+.05*lw,W=L*.72;const bx=p[0]-ux*L,by=p[1]-uy*L;return[[p[0],p[1]],[bx-uy*W/2,by+ux*W/2],[bx+uy*W/2,by-ux*W/2]]}
function textHTML(t,sz){
  const parts=String(t||'').split('$');
  return parts.map((s,i)=>{if(i%2){try{return katex.renderToString(s,{throwOnError:false})}catch{return esc(s)}}return esc(s)}).join('');
}
function primSVG(q,H){
  const X=x=>(x*PX).toFixed(1),Y=y=>((H-y)*PX).toFixed(1);
  if(q.p==='text'&&S.plainSVG){const fs=[0,12,14,16][q.sz||2]*UNIT*(S.doc?.set.size||12)/12;return `<text x="${(q.x*PX).toFixed(1)}" y="${Y(q.y)}" text-anchor="middle" dominant-baseline="central" font-size="${fs.toFixed(1)}" font-family="Noto Serif TC,serif" fill="${DC[q.c]||DC.dk}">${esc(String(q.t||'').replace(/\$/g,'').replace(/\\(rho|theta|Delta|lambda|mu|Omega|pi|alpha|beta)/g,(m,g)=>({rho:'ρ',theta:'θ',Delta:'Δ',lambda:'λ',mu:'μ',Omega:'Ω',pi:'π',alpha:'α',beta:'β'})[g]).replace(/\\[a-zA-Z]+/g,'').replace(/[{}]/g,''))}</text>`}
  if(q.p==='text'){const fs=[0,12,14,16][q.sz||2]*UNIT*(S.doc?.set.size||12)/12;return `<foreignObject x="${(q.x*PX-150).toFixed(1)}" y="${(Y(q.y)-fs).toFixed(1)}" width="300" height="${(fs*2).toFixed(1)}" style="overflow:visible;pointer-events:none"><div xmlns="http://www.w3.org/1999/xhtml" class="ft-t" style="font-size:${fs.toFixed(2)}px;color:${DC[q.c]||DC.dk}">${textHTML(q.t)}</div></foreignObject>`}
  const sw=(q.thin?.3*PT*UNIT:LW[q.lw||2]*PT*UNIT).toFixed(2),st=q.ns?'none':q.thin?'#d3d7dd':DC[q.c]||DC.dk,fl=DF[q.fill]||'none';
  const da=q.dash?` stroke-dasharray="${(sw*4).toFixed(1)} ${(sw*3).toFixed(1)}"`:'';
  const a=`stroke="${st}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"${da}`;
  if(q.p==='ell')return `<ellipse cx="${X(q.cx)}" cy="${Y(q.cy)}" rx="${(q.rx*PX).toFixed(1)}" ry="${(q.ry*PX).toFixed(1)}" fill="${fl}" ${a}/>`;
  const pts=q.pts.map(p=>X(p[0])+','+Y(p[1])).join(' ');
  let o=q.closed?`<polygon points="${pts}" fill="${fl}"${q.fop?` fill-opacity="${q.fop}"`:''} ${a}/>`:`<polyline points="${pts}" fill="none" ${a}/>`;
  if(q.arrow&&q.pts.length>1){const n=q.pts.length,hs=[head(q.pts[n-1],q.pts[n-2],q.lw||2)];if(q.arrow===2)hs.push(head(q.pts[0],q.pts[1],q.lw||2));o+=hs.map(h=>`<polygon points="${h.map(p=>X(p[0])+','+Y(p[1])).join(' ')}" fill="${st}" stroke="${st}" stroke-width="${(sw/2).toFixed(2)}" stroke-linejoin="round"/>`).join('')}
  return o;
}
function figInner(b,edit){
  const W=b.w,H=b.h;
  let g='';
  if(edit&&E.grid){for(let x=.5;x<W;x+=.5)g+=`<line x1="${x*PX}" y1="0" x2="${x*PX}" y2="${H*PX}" stroke="${x%1?'#eef1f5':'#dfe4ea'}"/>`;for(let y=.5;y<H;y+=.5)g+=`<line x1="0" y1="${y*PX}" x2="${W*PX}" y2="${y*PX}" stroke="${y%1?'#eef1f5':'#dfe4ea'}"/>`}
  const body=b.shapes.map((s,i)=>{const pr=expand(s);return `<g data-i="${i}">${pr.map(q=>primSVG(q,H)).join('')}${edit?hitSVG(pr,H):''}</g>`}).join('');
  const empty=!b.shapes.length&&!edit?`<text x="${W*PX/2}" y="${H*PX/2}" text-anchor="middle" dominant-baseline="middle" fill="#9aa0a6" font-size="15" font-family="Noto Sans TC,sans-serif">點兩下開始畫圖</text><rect x="1" y="1" width="${W*PX-2}" height="${H*PX-2}" fill="none" stroke="#c7cbd1" stroke-dasharray="6 5"/>`:'';
  let pend='';if(edit&&E.pend?.length){const P=E.pend.concat(E.hover?[E.hover]:[]);const X=v=>(v*PX).toFixed(1),Y=v=>((H-v)*PX).toFixed(1);pend=`<polyline points="${P.map(p=>X(p[0])+','+Y(p[1])).join(' ')}" fill="none" stroke="#0a66d8" stroke-width="1.5" stroke-dasharray="5 4"/>`+E.pend.map(p=>`<circle cx="${X(p[0])}" cy="${Y(p[1])}" r="5" fill="#0a66d8"/>`).join('')}
  return g+empty+body+pend+(edit?selSVG(b,H):'');
}
function figSVG(b,edit){return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${b.w*PX} ${b.h*PX}" width="${b.w*PX}" height="${b.h*PX}">${figInner(b,edit)}</svg>`}
function hitSVG(pr,H){
  const X=x=>(x*PX).toFixed(1),Y=y=>((H-y)*PX).toFixed(1);
  return pr.map(q=>{
    if(q.p==='text')return `<rect x="${(q.x*PX-24).toFixed(1)}" y="${(Y(q.y)-12).toFixed(1)}" width="48" height="24" fill="transparent"/>`;
    if(q.p==='ell')return `<ellipse cx="${X(q.cx)}" cy="${Y(q.cy)}" rx="${(q.rx*PX).toFixed(1)}" ry="${(q.ry*PX).toFixed(1)}" fill="transparent" stroke="transparent" stroke-width="14"/>`;
    const pts=q.pts.map(p=>X(p[0])+','+Y(p[1])).join(' ');
    return `<${q.closed?'polygon':'polyline'} points="${pts}" fill="${q.closed?'transparent':'none'}" stroke="transparent" stroke-width="14"/>`;
  }).join('');
}
function bbox(pr){let a=[1e9,1e9,-1e9,-1e9];const add=(x,y)=>{a[0]=Math.min(a[0],x);a[1]=Math.min(a[1],y);a[2]=Math.max(a[2],x);a[3]=Math.max(a[3],y)};for(const q of pr){if(q.p==='poly')q.pts.forEach(p=>add(p[0],p[1]));else if(q.p==='ell'){add(q.cx-q.rx,q.cy-q.ry);add(q.cx+q.rx,q.cy+q.ry)}else{add(q.x-.3,q.y-.2);add(q.x+.3,q.y+.2)}}return a}
function selSVG(b,H){
  if(E.sel<0||!b.shapes[E.sel])return '';
  const s=b.shapes[E.sel],bb=bbox(expand(s)),Y=y=>(H-y)*PX;
  let o=`<rect x="${bb[0]*PX-5}" y="${Y(bb[3])-5}" width="${(bb[2]-bb[0])*PX+10}" height="${(bb[3]-bb[1])*PX+10}" fill="none" stroke="#0a66d8" stroke-width="1.2" stroke-dasharray="5 4" pointer-events="none"/>`;
  const hd=(x,y,k)=>`<circle data-h="${k}" cx="${x*PX}" cy="${Y(y)}" r="8" fill="#fff" stroke="#0a66d8" stroke-width="2" style="cursor:grab"/>`;
  if(s.k==='line'||s.k==='tick'||s.k==='dim')o+=hd(s.x1,s.y1,'a')+hd(s.x2,s.y2,'b');
  if(s.k==='ang')o+=hd(s.ax,s.ay,'ga')+hd(s.ox,s.oy,'go')+hd(s.bx,s.by,'gb');
  if(s.k==='plot')o+=hd(s.x+s.w,s.y,'c');
  if(s.k==='rect')o+=hd(s.x+s.w,s.y,'c');
  if(s.k==='ell')o+=hd(s.cx+s.rx,s.cy-s.ry,'c');
  if(s.k==='poly')s.pts.forEach((p,i)=>{o+=hd(p[0],p[1],'v'+i)});
  return o;
}
const f2=n=>String(r2(n));
function primTikz(q){
  if(q.p==='text'){const sz=['','\\footnotesize','\\small','\\normalsize'][q.sz||2];const t=String(q.t||'').split('$').map((s,i)=>i%2?'$'+s+'$':et(s)).join('');return `\\node[text=${TZC[q.c]||'cdk'},font=${sz},inner sep=1pt] at (${f2(q.x)},${f2(q.y)}) {${t}};`}
  const o=[];
  if(!q.ns)o.push(q.thin?'draw=black!18':'draw='+(TZC[q.c]||'cdk'),'line width='+(q.thin?.25:LW[q.lw||2])+'pt');
  if(q.fill&&q.fill!=='none')o.push('fill='+TZF[q.fill]);if(q.fop)o.push('fill opacity='+q.fop);
  if(q.dash)o.push('dashed');
  if(q.arrow===1)o.push('-{Stealth[length='+(2+.5*(q.lw||2)).toFixed(1)+'mm]}');
  if(q.arrow===2)o.push('{Stealth[length='+(2+.5*(q.lw||2)).toFixed(1)+'mm]}-{Stealth[length='+(2+.5*(q.lw||2)).toFixed(1)+'mm]}');
  if(!o.length)return '';
  const opt=`\\path[${o.join(',')}]`;
  if(q.p==='ell')return `${opt} (${f2(q.cx)},${f2(q.cy)}) ellipse [x radius=${f2(q.rx)},y radius=${f2(q.ry)}];`;
  if(q.pen){let last=null;const ps=q.pts.filter((p,i)=>{if(!last||i===q.pts.length-1||Math.hypot(p[0]-last[0],p[1]-last[1])>.12){last=p;return true}return false});return `${opt} plot[smooth,tension=.6] coordinates {${ps.map(p=>`(${f2(p[0])},${f2(p[1])})`).join(' ')}};`}
  return `${opt} ${q.pts.map(p=>`(${f2(p[0])},${f2(p[1])})`).join(' -- ')}${q.closed?' -- cycle':''};`;
}
function figPic(b){const lines=b.shapes.flatMap(expand).map(primTikz).filter(Boolean);return `\\begin{tikzpicture}[line cap=round,line join=round]\n\\useasboundingbox (0,0) rectangle (${f2(b.w)},${f2(b.h)});\n${lines.join('\n')}\n\\end{tikzpicture}`}
function capTex(b){const n=S.capn?.[b.id],c=r2t(b.cap);return n||c?`{\\small ${n?et(n)+'\\quad ':''}${c}}`:''}
function placeTex(b,inner,wd){
  const cap=capTex(b);
  const fh=(S.els.get(b.id)?.querySelector('figure')?.offsetHeight||0)/(MM*10),lh=S.doc.set.size*1.25*S.doc.set.spread*.03528,nl=Math.max(3,Math.ceil(fh/lh)+1);
  if(b.pos==='l'||b.pos==='r')return `\\begin{wrapfigure}[${nl}]{${b.pos}}{${wd}}\n\\centering\n${inner}${cap?`\n\n${cap}`:''}\n\\end{wrapfigure}`;
  if(b.pos==='free')return `\\begin{textblock*}{${wd}}(${b.x??2}cm,${b.y??3}cm)\n\\centering\n${inner}${cap?`\n\n${cap}`:''}\n\\end{textblock*}`;
  return `\\begin{center}\n${inner}${cap?`\n\n${cap}`:''}\n\\end{center}`;
}
function figTikz(b){return placeTex(b,(b.pos||'c')==='c'?`\\adjustbox{max width=\\linewidth}{${figPic(b)}}`:figPic(b),`${r2(b.w+.4)}cm`)}

/* ---------- drawing editor ---------- */
const E={b:null,shapes:[],w:8,h:5,sel:-1,tool:'sel',grid:true,stack:[],drag:null,lib:false};
function openDraw(b){
  E.b=b;E.shapes=structuredClone(b.shapes||[]);E.w=b.w;E.h=b.h;E.sel=-1;E.stack=[];E.tool='sel';
  $('#dW').value=E.w;$('#dH').value=E.h;
  setTool('sel');$('#ov-draw').classList.add('open');
  if(!$('#dlib').childElementCount)buildLib();
  showLib(innerWidth>760);
  bindSVG();requestAnimationFrame(()=>drawE());
}
function buildLib(){
  let h='<input type="search" id="dlq" placeholder="搜尋元件，例如：電阻、燒杯" aria-label="搜尋元件">';
  const my=loadMyLib();
  const icon=(pr0)=>{const pr=pr0.map(q=>q.p==='circ'?{...q,p:'ell',rx:q.r,ry:q.r}:q);const bb=bbox(pr),pad=.25;const W=bb[2]-bb[0]+2*pad,H=bb[3]-bb[1]+2*pad;const sh=pr.map(q=>q.p==='text'?{...q,x:q.x-bb[0]+pad,y:q.y-bb[1]+pad}:q.p==='ell'?{...q,cx:q.cx-bb[0]+pad,cy:q.cy-bb[1]+pad}:{...q,pts:q.pts.map(p=>[p[0]-bb[0]+pad,p[1]-bb[1]+pad])});return `<svg viewBox="0 0 ${W*PX} ${H*PX}" preserveAspectRatio="xMidYMid meet">${sh.map(q=>primSVG(q,H)).join('')}</svg>`};
  h+=`<h4>我的元件</h4><div class="g">${my.length?my.map(m=>`<span class="mysym"><button data-sym="my-${m.id}" title="${esc(m.name)}">${icon(m.prims)}${esc(m.name)}</button><button class="myx" data-mydel="${m.id}" aria-label="刪除這個元件" title="刪除">×</button></span>`).join(''):'<p class="hint" style="grid-column:1/-1;margin:0 4px">畫好的圖按「存成我的元件」就會出現在這裡。</p>'}</div>`;
  for(const g in LIB){h+=`<h4>${g}</h4><div class="g">`;for(const k in LIB[g]){const pr=expand({k:'sym',n:k,x:0,y:0,s:1});const bb=bbox(pr),pad=.25;const W=bb[2]-bb[0]+2*pad,H=bb[3]-bb[1]+2*pad;const sh=pr.map(q=>q.p==='text'?{...q,x:q.x-bb[0]+pad,y:q.y-bb[1]+pad}:q.p==='ell'?{...q,cx:q.cx-bb[0]+pad,cy:q.cy-bb[1]+pad}:{...q,pts:q.pts.map(p=>[p[0]-bb[0]+pad,p[1]-bb[1]+pad])});h+=`<button data-sym="${k}" title="${esc(LIB[g][k][0])}"><svg viewBox="0 0 ${W*PX} ${H*PX}" preserveAspectRatio="xMidYMid meet">${sh.map(q=>primSVG(q,H)).join('')}</svg>${esc(LIB[g][k][0])}</button>`}h+='</div>'}
  $('#dlib').innerHTML=h;
}
function showLib(on){E.lib=on;$('#dlib').hidden=!on;$('#dlibBtn').classList.toggle('on',on);requestAnimationFrame(()=>drawE())}
function setTool(t){if(t!==E.tool){E.pend=null;E.hover=null}E.tool=t;$$('#dtools [data-tool]').forEach(b=>b.classList.toggle('on',b.dataset.tool===t))}
function pushE(){E.stack.push(JSON.stringify(E.shapes));if(E.stack.length>80)E.stack.shift()}
function drawE(keepProps){
  const s=$('#dsvg'),st=$('#dstage'),fake={w:E.w,h:E.h,shapes:E.shapes};
  s.setAttribute('viewBox',`0 0 ${E.w*PX} ${E.h*PX}`);
  s.innerHTML=figInner(fake,true);
  const sc=Math.min((st.clientWidth-26)/(E.w*PX),(Math.max(220,st.clientHeight)-26)/(E.h*PX),2.2);
  s.style.width=(E.w*PX*sc)+'px';s.style.height=(E.h*PX*sc)+'px';
  if(!keepProps)props();
}
function ptE(e){const r=$('#dsvg').getBoundingClientRect();let x=(e.clientX-r.left)/r.width*E.w,y=E.h-(e.clientY-r.top)/r.height*E.h;return[x,y]}
const snapG=v=>E.grid?Math.round(v*4)/4:r2(v);
function bindSVG(){
  const svg=$('#dsvg');if(svg.dataset.bound)return;svg.dataset.bound=1;
  svg.addEventListener('pointerdown',e=>{
    e.preventDefault();svg.setPointerCapture(e.pointerId);
    const [x,y]=ptE(e),sx=snapG(x),sy=snapG(y);
    const h=e.target.closest('[data-h]'),gi=e.target.closest('[data-i]');
    if(E.tool==='sel'){
      if(h){pushE();E.drag={h:h.dataset.h};return}
      if(gi){E.sel=+gi.dataset.i;pushE();E.drag={mv:1,x,y,orig:structuredClone(E.shapes[E.sel])};drawE();return}
      E.sel=-1;drawE();return;
    }
    const [vx,vy]=vsnap(x,y,-1);
    if(E.tool==='pt'){pushE();const n=E.shapes.filter(q=>q.k==='pt').length;E.shapes.push({k:'pt',x:vx,y:vy,t:String.fromCharCode(65+n%26)+(n>=26?"'":''),c:E.style.c,pos:'ne'});E.sel=E.shapes.length-1;drawE();return}
    if(E.tool==='ang'||E.tool==='poly'){E.pend=E.pend||[];const p0=E.pend[0];
      if(E.tool==='poly'&&E.pend.length>=3&&Math.hypot(vx-p0[0],vy-p0[1])<.2){pushE();E.shapes.push({k:'poly',pts:E.pend,closed:1,c:E.style.c,lw:E.style.lw,dash:E.style.dash,f:E.style.f});E.pend=null;E.sel=E.shapes.length-1;setTool('sel');drawE();return}
      E.pend.push([vx,vy]);
      if(E.tool==='ang'&&E.pend.length===3){pushE();const [A,O,B]=E.pend;E.shapes.push({k:'ang',ax:A[0],ay:A[1],ox:O[0],oy:O[1],bx:B[0],by:B[1],r:.45,n:1,lab:'auto',c:E.style.c});E.pend=null;E.sel=E.shapes.length-1;drawE();return}
      drawE(true);return}
    if(E.tool==='plot'){pushE();const w=r2(Math.max(3,E.w-1)),h=r2(Math.max(2.5,E.h-1)),u=w/10;E.shapes.push({k:'plot',x:.5,y:.5,w,h,xr:[-5,5],yr:[r2(-h/u/2),r2(h/u/2)],grid:1,ticks:1,fns:[{e:'y=x^2-2x-1',c:'bl'}]});E.sel=E.shapes.length-1;setTool('sel');drawE();setTimeout(()=>$('#dprops .pl-e')?.focus(),50);return}
    pushE();
    const st={c:E.style.c,lw:E.style.lw,dash:E.style.dash};
    let s;
    if(E.tool==='line'||E.tool==='arrow')s={k:'line',x1:vx,y1:vy,x2:vx,y2:vy,ar:E.tool==='arrow'?1:0,...st};
    if(E.tool==='tick')s={k:'tick',x1:vx,y1:vy,x2:vx,y2:vy,n:1,c:E.style.c};
    if(E.tool==='dim')s={k:'dim',x1:vx,y1:vy,x2:vx,y2:vy,off:.4,c:E.style.c};
    if(E.tool==='rpoly')s={k:'poly',pts:[[sx,sy],[sx,sy]],closed:1,rc:{cx:sx,cy:sy,n:E.style.n||6},...st,f:E.style.f};
    if(E.tool==='rect')s={k:'rect',x:sx,y:sy,w:0,h:0,f:E.style.f,...st,ox:sx,oy:sy};
    if(E.tool==='ell')s={k:'ell',cx:sx,cy:sy,rx:0,ry:0,f:E.style.f,...st,ox:sx,oy:sy};
    if(E.tool==='pen')s={k:'pen',pts:[[r2(x),r2(y)]],...st};
    if(E.tool==='text'){s={k:'text',x:sx,y:sy,t:'文字',sz:2,c:E.style.c};E.shapes.push(s);E.sel=E.shapes.length-1;setTool('sel');drawE();const ti=$('#dpt');if(ti){ti.focus();ti.select()}return}
    E.shapes.push(s);E.sel=E.shapes.length-1;E.drag={draw:1};drawE();
  });
  svg.addEventListener('pointermove',e=>{
    if(!E.drag)return;const [x,y]=ptE(e),sx=snapG(x),sy=snapG(y),s=E.shapes[E.sel];if(!s)return;
    const [vx,vy]=vsnap(x,y,E.sel);
    if(E.drag.h&&E.drag.h[0]==='v'&&s.k==='poly'){s.pts[+E.drag.h.slice(1)]=[vx,vy]}
    else if(E.drag.h&&E.drag.h[0]==='g'){const k=E.drag.h[1];s[k+'x']=vx;s[k+'y']=vy}
    else if(E.drag.h==='c'&&s.k==='plot'){const W0=s.w;s.w=Math.max(1.5,r2(sx-s.x));const top=s.y+s.h;s.y=Math.min(sy,top-1.5);s.h=r2(top-s.y)}
    else if(E.drag.h&&(s.k==='tick'||s.k==='dim')){if(E.drag.h==='a'){s.x1=vx;s.y1=vy}else{s.x2=vx;s.y2=vy}}
    else if(E.drag.h){if(E.drag.h==='a'){s.x1=sx;s.y1=sy}else if(E.drag.h==='b'){s.x2=sx;s.y2=sy}else if(s.k==='rect'){s.w=Math.max(.1,sx-s.x);const top=s.y+s.h;s.y=Math.min(sy,top-.1);s.h=top-s.y}else if(s.k==='ell'){s.rx=Math.max(.05,Math.abs(sx-s.cx));s.ry=Math.max(.05,Math.abs(sy-s.cy))}}
    else if(E.drag.mv){const dx=snapG(x-E.drag.x),dy=snapG(y-E.drag.y);Object.assign(s,moved(E.drag.orig,dx,dy))}
    else if(E.drag.draw){
      if(s.k==='line'||s.k==='tick'||s.k==='dim'){const [vx,vy]=vsnap(x,y,E.sel);s.x2=vx;s.y2=vy;if(e.shiftKey&&s.k==='line'){const ang=Math.round(Math.atan2(vy-s.y1,vx-s.x1)/(Math.PI/12))*(Math.PI/12),L=Math.hypot(vx-s.x1,vy-s.y1);s.x2=r2(s.x1+L*Math.cos(ang));s.y2=r2(s.y1+L*Math.sin(ang))}}
      if(s.rc){const n=s.rc.n,r=Math.hypot(sx-s.rc.cx,sy-s.rc.cy),a0=Math.atan2(sy-s.rc.cy,sx-s.rc.cx);s.pts=Array.from({length:n},(_,i)=>[r2(s.rc.cx+r*Math.cos(a0+2*Math.PI*i/n)),r2(s.rc.cy+r*Math.sin(a0+2*Math.PI*i/n))])}
      if(s.k==='rect'){s.x=Math.min(s.ox,sx);s.y=Math.min(s.oy,sy);s.w=Math.abs(sx-s.ox);s.h=Math.abs(sy-s.oy)}
      if(s.k==='ell'){s.cx=(s.ox+sx)/2;s.cy=(s.oy+sy)/2;s.rx=Math.abs(sx-s.ox)/2;s.ry=Math.abs(sy-s.oy)/2;if(e.shiftKey)s.ry=s.rx}
      if(s.k==='pen'){const l=s.pts.at(-1);if(Math.hypot(x-l[0],y-l[1])>.05)s.pts.push([r2(x),r2(y)])}
    }
    drawE();
  });
  const up=()=>{
    if(!E.drag)return;const s=E.shapes[E.sel];
    if(E.drag.draw&&s&&s.k==='dim'){const P=E.shapes.filter(q=>q!==s).flatMap(vpts);if(P.length){const cx=P.reduce((a,p)=>a+p[0],0)/P.length,cy=P.reduce((a,p)=>a+p[1],0)/P.length,dx=s.x2-s.x1,dy=s.y2-s.y1,L=Math.hypot(dx,dy)||1,v=[-dy/L,dx/L],mx=(s.x1+s.x2)/2,my=(s.y1+s.y2)/2;if((cx-mx)*v[0]+(cy-my)*v[1]>0)s.off=-.4}}
    if(E.drag.draw&&s){delete s.ox;delete s.oy;delete s.rc;const tiny=((s.k==='line'||s.k==='tick'||s.k==='dim')&&Math.hypot(s.x2-s.x1,s.y2-s.y1)<.1)||(s.k==='poly'&&Math.hypot(s.pts[0][0]-s.pts[1][0],s.pts[0][1]-s.pts[1][1])<.1)||(s.k==='rect'&&(s.w<.1||s.h<.1))||(s.k==='ell'&&(s.rx<.05||s.ry<.05))||(s.k==='pen'&&s.pts.length<2);if(tiny){E.shapes.pop();E.sel=-1;E.stack.pop()}else setTool('sel')}
    E.drag=null;drawE();
  };
  svg.addEventListener('pointerup',up);svg.addEventListener('pointercancel',up);
  svg.addEventListener('dblclick',()=>finishPend());
  svg.addEventListener('pointermove',e=>{if(E.drag||!E.pend?.length)return;E.hover=vsnap(...ptE(e),-1);drawE(true)});
}
document.addEventListener('keydown',e=>{if(!$('#ov-draw').classList.contains('open')||!E.pend)return;if(e.key==='Enter'){e.preventDefault();finishPend()}if(e.key==='Escape'){e.preventDefault();e.stopPropagation();E.pend=null;drawE(true)}},true);
function finishPend(){if(E.tool==='poly'&&E.pend?.length>=2){pushE();const pts=E.pend.filter((p,i,a)=>!i||Math.hypot(p[0]-a[i-1][0],p[1]-a[i-1][1])>.01);if(pts.length>=2){E.shapes.push({k:'poly',pts,closed:0,c:E.style.c,lw:E.style.lw,dash:E.style.dash});E.sel=E.shapes.length-1}E.pend=null;setTool('sel');drawE()}}
function vpts(s){switch(s.k){case 'line':case 'tick':case 'dim':return[[s.x1,s.y1],[s.x2,s.y2],[(s.x1+s.x2)/2,(s.y1+s.y2)/2]];case 'poly':return s.pts.concat(s.pts.map((p,i)=>{const q=s.pts[(i+1)%s.pts.length];return[(p[0]+q[0])/2,(p[1]+q[1])/2]}));case 'rect':return[[s.x,s.y],[s.x+s.w,s.y],[s.x,s.y+s.h],[s.x+s.w,s.y+s.h]];case 'ell':return[[s.cx,s.cy],[s.cx+s.rx,s.cy],[s.cx-s.rx,s.cy],[s.cx,s.cy+s.ry],[s.cx,s.cy-s.ry]];case 'pt':return[[s.x,s.y]];case 'ang':return[[s.ox,s.oy]];default:return[]}}
function vsnap(x,y,skip){let best=null,bd=.22;E.shapes.forEach((s,i)=>{if(i===skip)return;for(const p of vpts(s)){const d=Math.hypot(p[0]-x,p[1]-y);if(d<bd){bd=d;best=p}}});return best?[r2(best[0]),r2(best[1])]:[snapG(x),snapG(y)]}
function moved(o,dx,dy){
  const s=structuredClone(o);
  if(s.k==='line'||s.k==='tick'||s.k==='dim'){s.x1+=dx;s.x2+=dx;s.y1+=dy;s.y2+=dy}
  else if(s.k==='rect'||s.k==='text'||s.k==='sym'||s.k==='pt'||s.k==='plot'){s.x+=dx;s.y+=dy}
  else if(s.k==='ang'){for(const k of ['a','o','b']){s[k+'x']=r2(s[k+'x']+dx);s[k+'y']=r2(s[k+'y']+dy)}}
  else if(s.k==='ell'){s.cx+=dx;s.cy+=dy}
  else if(s.k==='pen'||s.k==='poly')s.pts=s.pts.map(p=>[r2(p[0]+dx),r2(p[1]+dy)]);
  for(const k of ['x','y','x1','x2','y1','y2','cx','cy'])if(k in s)s[k]=r2(s[k]);
  return s;
}
E.style={c:'dk',lw:2,dash:false,f:'none'};

function plotProps(s){
  const dots=(i,c)=>Object.entries(DC).map(([k,v])=>`<button class="cdot${(c||'bl')===k?' on':''}" data-plc="${k}" data-pli="${i}" style="background:${v}" aria-label="線條顏色"></button>`).join('');
  let h=`<div class="plx"><div class="plh">輸入算式，例如 <code>y=x^2-2x</code>、<code>y=2sin(x)</code>、<code>y=1/x</code>、<code>y&gt;x+1</code>（不等式會塗色）、<code>x=3</code>、<code>(cos t, sin t)</code>、<code>r=1+cos θ</code>、點 <code>(2,3) A</code></div>`;
  s.fns.forEach((F,i)=>{let bad=false;try{parsePlot(F.e)}catch{bad=true}h+=`<div class="plr"><input type="text" class="pl-e${bad?' bad':''}" data-i="${i}" value="${esc(F.e)}" placeholder="y = …" aria-label="算式 ${i+1}" spellcheck="false" autocapitalize="off"><input type="text" class="pl-l" data-i="${i}" value="${esc(F.lab||'')}" placeholder="標籤" aria-label="曲線標籤" style="width:5em">${dots(i,F.c)}<button class="cb${F.dash?' on':''}" data-pld="${i}">虛線</button><button class="cb" data-plx="${i}" aria-label="刪除這條">✕</button></div>`});
  h+=`<div class="plr"><button class="cb" data-plx="add">＋ 加一條</button><span class="sep"></span><span>x</span><input type="number" class="pl-r dpos" data-r="x0" value="${s.xr[0]}" step="1" aria-label="x 最小值"><span>到</span><input type="number" class="pl-r dpos" data-r="x1" value="${s.xr[1]}" step="1" aria-label="x 最大值"><span>y</span><input type="number" class="pl-r dpos" data-r="y0" value="${s.yr[0]}" step="1" aria-label="y 最小值"><span>到</span><input type="number" class="pl-r dpos" data-r="y1" value="${s.yr[1]}" step="1" aria-label="y 最大值"><button class="cb" data-pleq="1" title="讓 x、y 的單位長度一樣">等比例</button><button class="cb" data-plpre="std">標準</button><button class="cb" data-plpre="trig">三角函數</button><button class="cb" data-plpre="q1">第一象限</button><button class="cb${s.grid!==0?' on':''}" data-pltog="grid">格線</button><button class="cb${s.ticks!==0?' on':''}" data-pltog="ticks">刻度</button><span class="sep"></span><button class="cb" data-pdup="1">複製</button><button class="cb" data-pdel="1">刪除</button></div></div>`;
  return h;
}
function props(){
  const p=$('#dprops'),s=E.shapes[E.sel];
  const cur=s||E.style;
  const cs=Object.entries(DC).map(([k,v])=>`<button class="cdot${(cur.c||'dk')===k?' on':''}" data-pc="${k}" style="background:${v}" aria-label="顏色"></button>`).join('');
  let h=`<span>${s?({line:'線段',rect:'矩形',ell:'圓形',text:'文字',pen:'手繪',poly:'折線／多邊形',pt:'點',ang:'角度',tick:'等長記號',dim:'長度標示',plot:'函數圖形',sym:(SYMLIB[s.n]||MYSYM[s.n])?.[0]||'元件'})[s.k]:'畫筆'}</span>${cs}`;
  if(s?.k==='plot'){h+=plotProps(s);p.innerHTML=h;return}
  if(!s&&E.tool==='rpoly')h+=`<span class="sep"></span><span>邊數</span>${[3,4,5,6,8,10,12].map(v=>`<button class="cb${(E.style.n||6)===v?' on':''}" data-pn="${v}">${v}</button>`).join('')}`;
  if(!s&&(E.tool==='poly'||E.tool==='ang'))h+=`<span class="hint" style="margin:0">${E.tool==='poly'?'逐點點擊；點回第一點會封閉成多邊形，點兩下結束成折線。會自動吸附到現有的頂點和中點。':'依序點：邊上一點 → 頂點 → 另一邊上一點。可以直接點在圖形的頂點上。'}</span>`;
  if(s?.k==='pt')h+=`<span class="sep"></span><span>名稱</span><input type="text" class="dlab" value="${esc(s.t??'')}" aria-label="點的名稱" style="width:4em"><span>位置</span>${['nw','n','ne','w','e','sw','s','se'].map(k=>`<button class="cb${(s.pos||'ne')===k?' on':''}" data-ppos="${k}">${{nw:'↖',n:'↑',ne:'↗',w:'←',e:'→',sw:'↙',s:'↓',se:'↘'}[k]}</button>`).join('')}`;
  if(s?.k==='ang'){const a1=Math.atan2(s.ay-s.oy,s.ax-s.ox),a2=Math.atan2(s.by-s.oy,s.bx-s.ox);let d=Math.abs(a2-a1)*180/Math.PI;if(d>180)d=360-d;if(s.big)d=360-d;
    h+=`<span class="sep"></span><span>量得 ${Math.round(d*10)/10}°</span><span>標示</span><input type="text" class="dlab" value="${esc(s.lab==null||s.lab==='auto'?'':s.lab)}" placeholder="自動顯示度數" aria-label="角度標示" style="width:7em"><button class="cb" data-plab="auto">度數</button><button class="cb" data-plab="θ">θ</button><button class="cb" data-plab="none">不標</button><span>弧線</span>${[1,2,3].map(v=>`<button class="cb${(s.n||1)===v?' on':''}" data-pan="${v}">${v} 條</button>`).join('')}<button class="cb" data-par2="-1">弧小</button><button class="cb" data-par2="1">弧大</button><button class="cb${s.big?' on':''}" data-pbig="1">標另一側（優角）</button><button class="cb${s.sq===false?' on':''}" data-psq="1">直角用弧線</button>${['none','f2','f3','f4'].map(k=>`<button class="cdot${(s.fl||'none')===k?' on':''}" data-pfl="${k}" style="background:${k==='none'?'linear-gradient(135deg,#fff 45%,#d93025 47%,#d93025 53%,#fff 55%)':DF[k]}" aria-label="角的底色"></button>`).join('')}`}
  if(s?.k==='tick')h+=`<span class="sep"></span>${[1,2,3].map(v=>`<button class="cb${(s.n||1)===v?' on':''}" data-pan="${v}">${'|'.repeat(v)}</button>`).join('')}<button class="cb${s.v!=='par'?' on':''}" data-pv="bar">等長</button><button class="cb${s.v==='par'?' on':''}" data-pv="par">平行 ＞</button><button class="cb${s.line?' on':''}" data-pline="1">同時畫出線段</button>`;
  if(s?.k==='dim'){const L=Math.hypot(s.x2-s.x1,s.y2-s.y1);h+=`<span class="sep"></span><span>文字</span><input type="text" class="dlab" value="${esc(s.t??'')}" placeholder="${Math.round(L*10)/10} cm" aria-label="長度標示文字" style="width:7em"><button class="cb" data-poff="-1">往內</button><button class="cb" data-poff="1">往外</button><button class="cb" data-pflip="1">換邊</button><button class="cb${s.v!=='brace'?' on':''}" data-pv="arr">箭頭</button><button class="cb${s.v==='brace'?' on':''}" data-pv="brace">大括號</button>`}
  if(!s||s.k!=='text')h+=`<span class="sep"></span>${[1,2,3].map(v=>`<button class="cb${(cur.lw||2)===v?' on':''}" data-plw="${v}">${['','細','中','粗'][v]}</button>`).join('')}`;
  if(!s||['line','rect','ell','pen','poly'].includes(s.k))h+=`<button class="cb${cur.dash?' on':''}" data-pdash="1">虛線</button>`;
  if(s?.k==='poly')h+=`<span class="sep"></span><button class="cb${s.closed?' on':''}" data-pclose="1">封閉</button>${[0,1,2].map(v=>`<button class="cb${(s.ar||0)===v?' on':''}" data-par="${v}">${['無箭頭','單箭頭','雙箭頭'][v]}</button>`).join('')}<button class="cb" data-pvadd="1">加一個點</button><button class="cb" data-pvdel="1">刪最後一點</button>`;
  if(s?.k==='line')h+=`<span class="sep"></span>${[0,1,2].map(v=>`<button class="cb${(s.ar||0)===v?' on':''}" data-par="${v}">${['無箭頭','單箭頭','雙箭頭'][v]}</button>`).join('')}`;
  if(!s||s.k==='rect'||s.k==='ell'||(s.k==='poly'&&s.closed))h+=`<span class="sep"></span><span>填色</span>${['none','f1','f2','f3','f4'].map(k=>`<button class="cdot${(cur.f||'none')===k?' on':''}" data-pf="${k}" style="background:${k==='none'?'linear-gradient(135deg,#fff 45%,#d93025 47%,#d93025 53%,#fff 55%)':DF[k]}" aria-label="填色"></button>`).join('')}`;
  if(s?.k==='text')h+=`<input type="text" id="dpt" value="${esc(s.t)}" aria-label="文字內容" placeholder="可用 $公式$">${[1,2,3].map(v=>`<button class="cb${(s.sz||2)===v?' on':''}" data-psz="${v}">${['','小','中','大'][v]}</button>`).join('')}`;
  if(s?.k==='sym'){h+=`<span class="sep"></span><button class="cb" data-prot="-15">↺ 15°</button><button class="cb" data-prot="15">↻ 15°</button><button class="cb" data-prot="90">轉 90°</button><button class="cb" data-psc="-1">縮小</button><button class="cb" data-psc="1">放大</button><span class="sep"></span><button class="cb" data-psx="1">拉寬</button><button class="cb" data-psx="-1">壓窄</button><button class="cb" data-psy="1">拉高</button><button class="cb" data-psy="-1">壓扁</button><button class="cb${s.fx?' on':''}" data-pfx="1">左右翻轉</button><button class="cb${s.fy?' on':''}" data-pfy="1">上下翻轉</button><button class="cb" data-pexp="1" title="拆成線條、圓與文字，可以逐一修改、拖動頂點">拆開編輯</button>`;
    const tl=((SYMLIB[s.n]||MYSYM[s.n])?.[1]||[]).filter(q=>q.p==='text');if(tl.length)h+=`<span class="sep"></span><span>標註</span>${tl.map((q,i)=>`<input type="text" class="dsymt" data-ti="${i}" value="${esc(s.tx?.[i]??q.t)}" aria-label="元件上的文字" style="width:${Math.min(9,Math.max(3,String(s.tx?.[i]??q.t).length+1))}em">`).join('')}`}
  if(s&&('x' in s)&&s.k!=='line')h+=`<span class="sep"></span><span>位置</span><input type="number" class="dpos" data-pk="x" step="0.25" value="${r2(s.x)}" aria-label="水平位置" style="width:5em"><input type="number" class="dpos" data-pk="y" step="0.25" value="${r2(s.y)}" aria-label="垂直位置" style="width:5em"><span>cm</span>`;
  if(s)h+=`<span class="sep"></span><button class="cb" data-pdup="1">複製</button><button class="cb" data-pz="1">移到最上層</button><button class="cb" data-pdel="1">刪除</button>`;
  else h+=`<span class="hint" style="margin:0">選工具後在畫布上拖曳；選取物件後可改顏色、粗細</span>${E.shapes.length?'<button class="cb" data-pmy="1" title="把整張圖存進元件庫的「我的元件」，之後可以重複使用">存成我的元件</button>':''}`;
  p.innerHTML=h;
}
$('#dprops').addEventListener('click',e=>{
  const t=e.target.closest('button');if(!t)return;const s=E.shapes[E.sel],tg=s||E.style;const d=t.dataset;
  if(s)pushE();
  if(d.pc)tg.c=d.pc;
  if(d.plw)tg.lw=+d.plw;
  if(d.pdash)tg.dash=!tg.dash;
  if(d.pf)tg.f=d.pf;
  if(d.par)s.ar=+d.par;
  if(d.psz)s.sz=+d.psz;
  if(d.prot)s.r=((s.r||0)+ +d.prot+360)%360;
  if(d.psc)s.s=r2(Math.max(.3,Math.min(4,(s.s||1)*(+d.psc>0?1.2:1/1.2))));
  if(d.psx)s.sx=r2(Math.max(.3,Math.min(4,(s.sx||1)*(+d.psx>0?1.15:1/1.15))));
  if(d.psy)s.sy=r2(Math.max(.3,Math.min(4,(s.sy||1)*(+d.psy>0?1.15:1/1.15))));
  if(d.pfx)s.fx=!s.fx;if(d.pfy)s.fy=!s.fy;
  if(d.pn){E.style.n=+d.pn}
  if(d.ppos)s.pos=d.ppos;
  if(d.plab)s.lab=d.plab==='none'?'':d.plab;
  if(d.pan)s.n=+d.pan;
  if(d.par2)s.r=r2(Math.max(.2,Math.min(2,(s.r||.45)+ +d.par2*.1)));
  if(d.pbig)s.big=!s.big;if(d.psq)s.sq=s.sq===false?true:false;if(d.pfl)s.fl=d.pfl;
  if(d.pv)s.v=d.pv;if(d.pline)s.line=!s.line;
  if(d.poff)s.off=r2((s.off??.4)+ +d.poff*.15*Math.sign((s.off??.4)||1));if(d.pflip)s.off=-(s.off??.4);
  if(d.plx){const F=s.fns;if(d.plx==='add')F.push({e:'',c:['bl','rd','dk','gr'][F.length%4]});else F.splice(+d.plx,1)}
  if(d.plc){s.fns[+d.pli].c=d.plc}
  if(d.pld){s.fns[+d.pld].dash=!s.fns[+d.pld].dash}
  if(d.pltog)s[d.pltog]=s[d.pltog]===0?1:0;
  if(d.plpre){const r={std:[[-5,5],null],trig:[[-6.3,6.3],[-2,2]],q1:[[-1,9],null]}[d.plpre];s.xr=r[0];const u=s.w/(s.xr[1]-s.xr[0]);s.yr=r[1]||(d.plpre==='q1'?[-1,r2(s.h/u-1)]:[r2(-s.h/u/2),r2(s.h/u/2)]);if(d.plpre==='trig'){s.xs=Math.PI/2}else delete s.xs}
  if(d.pleq){const u=s.w/(s.xr[1]-s.xr[0]),c=(s.yr[0]+s.yr[1])/2,hh=s.h/u/2;s.yr=[r2(c-hh),r2(c+hh)]}
  if(d.pclose)s.closed=!s.closed;
  if(d.pvadd){const l=s.pts.at(-1),p=s.pts.at(-2)||[l[0]-.5,l[1]];s.pts.push([r2(l[0]+(l[0]-p[0])*.5||.5),r2(l[1]+(l[1]-p[1])*.5)])}
  if(d.pvdel&&s.pts.length>2)s.pts.pop();
  if(d.pexp){const parts=expand(s).map(q=>q.p==='text'?{k:'text',x:r2(q.x),y:r2(q.y),t:q.t,sz:q.sz||2,c:q.c||'dk'}:q.p==='ell'?{k:'ell',cx:r2(q.cx),cy:r2(q.cy),rx:r2(q.rx),ry:r2(q.ry),c:q.c||'dk',lw:q.lw||2,dash:q.dash,f:q.fill||'none'}:{k:'poly',pts:q.pts.map(p=>[r2(p[0]),r2(p[1])]),closed:q.closed?1:0,ar:q.arrow||0,ns:q.ns,c:q.c||'dk',lw:q.lw||2,dash:q.dash,f:q.fill||'none'});E.shapes.splice(E.sel,1,...parts);E.sel=-1;toast(`已拆成 ${parts.length} 個物件，可以逐一選取修改`)}
  if(d.pmy){const pr=E.shapes.flatMap(expand);const bb=bbox(pr),cx=(bb[0]+bb[2])/2,cy=(bb[1]+bb[3])/2;const prims=pr.map(q=>q.p==='text'?{p:'text',x:r2(q.x-cx),y:r2(q.y-cy),t:q.t,sz:q.sz,c:q.c}:q.p==='ell'?{p:'ell',cx:r2(q.cx-cx),cy:r2(q.cy-cy),rx:r2(q.rx),ry:r2(q.ry),c:q.c,lw:q.lw,dash:q.dash,fill:q.fill,ns:q.ns}:{p:'poly',pts:q.pts.map(p=>[r2(p[0]-cx),r2(p[1]-cy)]),closed:q.closed,arrow:q.arrow,c:q.c,lw:q.lw,dash:q.dash,fill:q.fill,ns:q.ns});
    const a=loadMyLib();const nm=plainOf(E.b?.cap||'')||('我的元件 '+(a.length+1));a.unshift({id:uid(),name:nm.slice(0,16),prims});if(saveMyLib(a)){loadMyLib();buildLib();toast('已存進元件庫的「我的元件」')}return}
  if(d.pdup){const c=moved(s,.5,-.5);E.shapes.push(c);E.sel=E.shapes.length-1}
  if(d.pz){E.shapes.push(E.shapes.splice(E.sel,1)[0]);E.sel=E.shapes.length-1}
  if(d.pdel){E.shapes.splice(E.sel,1);E.sel=-1}
  if(!s&&!d.pc&&!d.plw&&!d.pdash&&!d.pf)return;
  drawE();
});
$('#dprops').addEventListener('input',e=>{const t=e.target,s=E.shapes[E.sel];if(!s)return;
  if(t.classList.contains('dlab')){if(s.k==='pt'||s.k==='dim')s.t=t.value;else s.lab=t.value||'auto';drawE(true);return}
  if(t.classList.contains('pl-e')){const F=s.fns[+t.dataset.i];F.e=t.value;let ok=true;try{parsePlot(t.value)}catch(err){ok=false;t.title=err.message}t.classList.toggle('bad',!ok);if(ok)t.title='';drawE(true);return}
  if(t.classList.contains('pl-l')){s.fns[+t.dataset.i].lab=t.value;drawE(true);return}
  if(t.classList.contains('pl-r')&&t.value!==''&&!isNaN(+t.value)){const k=t.dataset.r;const v=+t.value;if(k==='x0')s.xr=[v,s.xr[1]];if(k==='x1')s.xr=[s.xr[0],v];if(k==='y0')s.yr=[v,s.yr[1]];if(k==='y1')s.yr=[s.yr[0],v];if(s.xr[1]>s.xr[0]&&s.yr[1]>s.yr[0])drawE(true);return}
  if(t.id==='dpt'){s.t=t.value;drawE(true)}
  if(t.classList.contains('dsymt')){s.tx={...(s.tx||{}),[t.dataset.ti]:t.value};drawE(true)}
  if(t.classList.contains('dpos')&&t.value!==''&&!isNaN(+t.value)){const v=+t.value,k=t.dataset.pk;Object.assign(s,moved(s,k==='x'?v-s.x:0,k==='y'?v-s.y:0));drawE(true)}});
$('#dtools').addEventListener('click',e=>{const t=e.target.closest('[data-tool]');if(t){setTool(t.dataset.tool);if(innerWidth<=760)showLib(false)}});
$('#dlibBtn').addEventListener('click',()=>showLib(!E.lib));
$('#dlib').addEventListener('input',e=>{if(e.target.id!=='dlq')return;const q=e.target.value.trim();$$('#dlib [data-sym]').forEach(b=>b.hidden=!!q&&!b.textContent.includes(q));$$('#dlib h4').forEach(h=>{const g=h.nextElementSibling;h.hidden=g.hidden=!!q&&![...g.children].some(b=>!b.hidden)})});
$('#dlib').addEventListener('click',e=>{const x=e.target.closest('[data-mydel]');if(x){if(!x.dataset.sure){x.dataset.sure=1;x.textContent='刪?';return}saveMyLib(loadMyLib().filter(m=>m.id!==x.dataset.mydel));buildLib();return}const b=e.target.closest('[data-sym]');if(!b)return;
  if(b.dataset.sym.startsWith('my-')){const m=MYSYM[b.dataset.sym];if(!m)return;pushE();const cx=r2(E.w/2),cy=r2(E.h/2);E.shapes.push(...m[1].map(q=>q.p==='text'?{k:'text',x:r2(q.x+cx),y:r2(q.y+cy),t:q.t,sz:q.sz||2,c:q.c||'dk'}:q.p==='ell'?{k:'ell',cx:r2(q.cx+cx),cy:r2(q.cy+cy),rx:q.rx,ry:q.ry,c:q.c||'dk',lw:q.lw||2,dash:q.dash,f:q.fill||'none'}:{k:'poly',pts:q.pts.map(p=>[r2(p[0]+cx),r2(p[1]+cy)]),closed:q.closed?1:0,ar:q.arrow||0,ns:q.ns,c:q.c||'dk',lw:q.lw||2,dash:q.dash,f:q.fill||'none'}));E.sel=-1;setTool('sel');if(innerWidth<=760)showLib(false);drawE();return}
  pushE();E.shapes.push({k:'sym',n:b.dataset.sym,x:r2(E.w/2),y:r2(E.h/2),r:0,s:1,c:'dk',lw:2});E.sel=E.shapes.length-1;setTool('sel');if(innerWidth<=760)showLib(false);drawE()});
$('#dgrid').addEventListener('click',()=>{E.grid=!E.grid;$('#dgrid').classList.toggle('on',E.grid);drawE()});
$('#dundo').addEventListener('click',()=>{if(!E.stack.length)return;E.shapes=JSON.parse(E.stack.pop());E.sel=-1;drawE()});
$('#dW').addEventListener('change',()=>{E.w=Math.max(2,Math.min(18,+$('#dW').value||8));$('#dW').value=E.w;drawE()});
$('#dH').addEventListener('change',()=>{E.h=Math.max(1,Math.min(24,+$('#dH').value||5));$('#dH').value=E.h;drawE()});
$('#dok').addEventListener('click',()=>{const b=E.b;b.shapes=E.shapes;b.w=E.w;b.h=E.h;$('#ov-draw').classList.remove('open');S.cur=b.id;blockOp('rebuild')});
$('#ov-draw').addEventListener('keydown',e=>{
  if(e.target.matches('input'))return;
  const s=E.shapes[E.sel],k=e.key;
  if((k==='Delete'||k==='Backspace')&&s){e.preventDefault();pushE();E.shapes.splice(E.sel,1);E.sel=-1;drawE()}
  else if(s&&k.startsWith('Arrow')){e.preventDefault();pushE();const st=e.shiftKey?.5:.05;Object.assign(s,moved(s,k==='ArrowLeft'?-st:k==='ArrowRight'?st:0,k==='ArrowUp'?st:k==='ArrowDown'?-st:0));drawE()}
  else if((e.ctrlKey||e.metaKey)&&k.toLowerCase()==='z'){e.preventDefault();$('#dundo').click()}
  else if(!e.ctrlKey&&!e.metaKey){const m={v:'sel',l:'line',a:'arrow',r:'rect',o:'ell',t:'text',p:'pen'}[k.toLowerCase()];if(m)setTool(m)}
});

/* ---------- blocks ---------- */
function blank(t){
  const id=uid();
  switch(t){
    case 'p':return{id,type:'p',text:'',align:''};
    case 'h1':case 'h2':case 'h3':return{id,type:'h',lv:+t[1],text:'',align:''};
    case 'mc':return{id,type:'mc',stem:'',opts:['','','',''],ans:'',exp:'',cols:0};
    case 'sq':return{id,type:'sq',stem:'',ans:'',exp:'',h:3,area:'blank'};
    case 'tf':return{id,type:'tf',stem:'',ans:'',exp:''};
    case 'grp':return{id,type:'grp',n:2,title:'閱讀下列敘述，回答第 {起}～{迄} 題：',body:'',fr:1};
    case 'akt':return{id,type:'akt',per:10,title:'答案'};
    case 'grid':return{id,type:'grid',st:'zy',rows:4,cols:0,sz:1.6,text:'花(ㄏㄨㄚ)草(ㄘㄠˇ)樹(ㄕㄨˋ)木(ㄇㄨˋ)',trace:2,dir:'h',lc:'r',ff:''};
    case 'tbl':return{id,type:'tbl',head:true,bd:'all',rows:[['',''],['',''],['','']],meta:null,cap:''};
    case 'img':return{id,type:'img',src:'',w:50,cap:'',pos:'c',cn:true};
    case 'fig':return{id,type:'fig',w:8,h:4.5,shapes:[],cap:'',pos:'c',cn:true};
    case 'note':return{id,type:'note',title:'重點',body:'',v:'line',c:'k'};
    case 'eq':return{id,type:'eq',tex:'',num:true};
    case 'raw':return{id,type:'raw',code:'\\begin{center}\n\\begin{tikzpicture}\n  \n\\end{tikzpicture}\n\\end{center}'};
    case 'pb':return{id,type:'pb'};
    case 'cb':return{id,type:'cb'};
    case 'sec':return{id,type:'sec',o:'l',cols:1};
    case 'toc':return{id,type:'toc',title:'目錄',depth:2};
    case 'tbox':return{id,type:'tbox',x:12,y:4,w:6,body:'',bd:1,bg:''};
  }
}
const defSet=()=>({pw:210,ph:297,mg:{t:20,b:20,l:20,r:20},gut:0,mirror:false,colrule:false,capfmt:'n',qfmt:'d',qstart:1,olab:'A',sfstart:1,amode:'t',ak:{la:'【答案】',le:'【詳解】',ls:'【出處】',lt:'【屬性】',c:'#444444',box:false,nl:false},eo:false,hde:{l:'',c:'',r:''},fte:{l:'',c:'',r:''},hls:'thin',fls:'none',hfs:0,hshade:false,hbold:false,hgap:4,fgap:7,pstart:1,tab:{t:'',c:'#3a3a3a',y:40,h:60},fc:{},fcuc:'',paper:'a4',orient:'p',cols:1,margin:20,size:12,spread:1.3,font:'serif',latin:'lm',bracket:true,restart:true,ans:false,eqfmt:'n',hd:{l:'',c:'',r:''},ft:{l:'',c:'{頁碼}',r:''},hline:true,first:false,logo:'',logoExt:'',wm:{t:'',img:'',ext:'',op:12,rot:45,sz:60,w:10}});
const defStyles=()=>({p:{ff:'',fs:0,b:0,i:0,c:'',al:'',sb:0,sa:0},h1:{ff:'',fs:0,b:1,i:0,c:'',al:'',sb:8,sa:4},h2:{ff:'',fs:0,b:1,i:0,c:'',al:'',sb:6,sa:3},h3:{ff:'',fs:0,b:1,i:0,c:'',al:'',sb:4,sa:2},cu:[]});
function normDoc(d){
  const o=d.set||{};const s={...defSet(),...o};
  if(!o.hd){s.hd={l:'',c:'',r:o.header||''};s.hline=!!o.header}
  if(!o.ft){s.ft={l:'',c:o.pnum===false?'':'{頁碼}',r:''}}
  s.wm={...defSet().wm,...(o.wm||{})};delete s.header;delete s.pnum;
  const D0=defSet();for(const k of ['ak','tab','hde','fte'])s[k]={...D0[k],...(o[k]||{})};s.fc={...(o.fc||{})};
  if(!o.mg)s.mg={t:s.margin,b:s.margin,l:s.margin,r:s.margin};else s.mg={...o.mg};
  if(o.hls==null)s.hls=s.hline===false?'none':'thin';
  d.set=s;
  const ds=defStyles();d.styles=d.styles||{};for(const k of ['p','h1','h2','h3'])d.styles[k]={...ds[k],...(d.styles[k]||{})};d.styles.cu=d.styles.cu||[];
  if(!d.id)d.id=uid();
  return d;
}
function sample(){
  const tid=uid(),fid=uid();
  return normDoc({id:uid(),title:'2-1 密度（範例）',set:{...defSet(),hd:{l:'',c:'',r:'蘇昊理化'}},blocks:[
    {id:uid(),type:'h',lv:1,text:'2-1　密度',align:''},
    {id:uid(),type:'p',align:'',text:`物體的質量 ${M('m')} 與體積 ${M('V')} 的比值稱為<b>密度</b><span class="fn" data-t="密度的國際單位（SI）是 kg/m³。"></span>，常用希臘字母 ${M('\\rho')} 表示：`},
    {id:uid(),type:'eq',tex:'\\rho=\\dfrac{m}{V}',num:true},
    {id:uid(),type:'note',title:'重點整理',body:'<ul><li>同一種物質在相同狀態下，密度固定，與取量多寡無關。</li><li>常用單位為 g/cm<sup>3</sup> 或 kg/m<sup>3</sup>，且 1 g/cm<sup>3</sup> ＝ 1000 kg/m<sup>3</sup>。</li></ul>'},
    {id:tid,type:'tbl',head:true,bd:'three',cn:true,rows:[['物質','狀態','密度（g/cm<sup>3</sup>）'],['水（4 °C）','液態','1.00'],['冰','固態','0.92'],['鋁','','2.70'],['鐵','','7.87']],meta:[[{},{},{}],[{},{},{}],[{},{rs:3},{}],[{},{},{}],[{},{},{}]],cap:'常見物質的密度'},
    {id:uid(),type:'h',lv:2,text:'隨堂練習',align:''},
    {id:uid(),type:'mc',stem:`一個金屬塊質量 54 g，放入裝有 30 mL 水的量筒後，水面上升到 50 mL（如<span class="xr" data-to="${fid}" data-k="n"></span>）。依<span class="xr" data-to="${tid}" data-k="n"></span>判斷，這個金屬最可能是哪一種？`,opts:['鋁','鐵','冰','資料不足，無法判斷'],ans:'A',exp:`金屬體積 ＝ 50 − 30 ＝ 20 cm<sup>3</sup>，密度 ${M('\\rho=\\dfrac{54}{20}=2.7')} g/cm<sup>3</sup>，與鋁相同。`,cols:0},
    {id:fid,type:'fig',w:9,h:3.6,cap:'金屬塊放入量筒前後',cn:true,pos:'c',shapes:[{k:'sym',n:'cylinder',x:2,y:.3,r:0,s:1,c:'dk',lw:2},{k:'text',x:2,y:3.25,t:'放入前　30 mL',sz:1,c:'dk'},{k:'line',x1:3.4,y1:1.6,x2:5.4,y2:1.6,ar:1,c:'bl',lw:2},{k:'sym',n:'cylinder',x:7,y:.3,r:0,s:1,c:'dk',lw:2},{k:'rect',x:6.8,y:.5,w:.4,h:.4,f:'f1',c:'dk',lw:2},{k:'text',x:7,y:3.25,t:'放入後　50 mL',sz:1,c:'dk'}]},
    {id:uid(),type:'mc',stem:'在室溫、一大氣壓下，下列哪一種物質的密度最小？',opts:[M('H2O(l)',1),M('CO2(g)',1),M('H2(g)',1),M('Fe(s)',1)],ans:'C',exp:'氣體的密度遠小於液體與固體；同溫同壓下，分子質量越小的氣體密度越小，氫氣最小。',cols:0},
    {id:uid(),type:'p',align:'',text:'填空：同一杯水倒掉一半後，剩下的水密度<span class="bl" data-w="4" data-a="不變"></span>（填「變大」、「變小」或「不變」）。<span class="fx" data-hl="y">密度與取量無關</span>是常考觀念。'},
    {id:uid(),type:'sq',stem:'某液體 200 mL 的質量為 160 g。（1）此液體的密度是多少 g/cm<sup>3</sup>？（2）若只取 50 mL，密度又是多少？',ans:'（1）0.8 g/cm<sup>3</sup>　（2）0.8 g/cm<sup>3</sup>',exp:'160 ÷ 200 ＝ 0.8；密度與取量無關，所以仍是 0.8 g/cm<sup>3</sup>。',h:3}
  ]});
}

/* ---------- rich text ---------- */
const OK=new Set(['B','STRONG','I','EM','U','SUP','SUB','BR','SPAN','FONT','UL','OL','LI','DIV','P','INS','DEL']);
const FFRE=/^(serif|sans|kai|u:[a-z0-9]+|g:[a-z0-9]+)$/;
function clean(n){
  for(const c of [...n.childNodes]){
    if(c.nodeType===3)continue;
    if(c.nodeType!==1||c.tagName==='SCRIPT'||c.tagName==='STYLE'){c.remove();continue}
    const keep={},cl=c.classList,g=a=>c.getAttribute(a)||'';
    if(c.tagName==='SPAN'&&cl.contains('m')){keep.class='m';keep['data-tex']=g('data-tex');if(g('data-k')==='ce')keep['data-k']='ce';c.textContent=''}
    else if(c.tagName==='SPAN'&&cl.contains('bl')){keep.class='bl';keep['data-w']=String(Math.min(20,Math.max(1,parseFloat(g('data-w'))||4)));keep['data-a']=g('data-a');c.textContent=''}
    else if(c.tagName==='SPAN'&&cl.contains('sf')){keep.class='sf';c.textContent=''}
    else if(c.tagName==='SPAN'&&cl.contains('rx')){keep.class='rx';keep['data-t']=g('data-t');c.textContent=''}
    else if(c.tagName==='SPAN'&&cl.contains('lx')&&/^[A-Za-z]+$/.test(g('data-c'))){keep.class='lx';keep['data-c']=g('data-c')}
    else if(c.tagName==='SPAN'&&cl.contains('fn')){keep.class='fn';keep['data-t']=g('data-t');c.textContent=''}
    else if(c.tagName==='SPAN'&&cl.contains('xr')&&/^[a-z0-9]+$/.test(g('data-to'))){keep.class='xr';keep['data-to']=g('data-to');keep['data-k']=g('data-k')==='p'?'p':'n';c.textContent=''}
    else if(c.tagName==='SPAN'&&cl.contains('cm')&&/^[a-z0-9]+$/.test(g('data-c'))){keep.class='cm';keep['data-c']=g('data-c')}
    else if(c.tagName==='SPAN'&&cl.contains('fx')){const ff=g('data-ff'),fs=parseFloat(g('data-fs')),hl=g('data-hl');if(ff&&FFRE.test(ff))keep['data-ff']=ff;if(fs>=5&&fs<=96)keep['data-fs']=String(fs);if(hl&&HL[hl])keep['data-hl']=hl;const fe=g('data-e');if(fe&&FXE[fe])keep['data-e']=fe;if(Object.keys(keep).length)keep.class='fx'}
    if(c.tagName==='INS'||c.tagName==='DEL'){keep['data-a']=g('data-a').slice(0,40);keep['data-t']=g('data-t').replace(/[^0-9]/g,'').slice(0,15)}
    if(c.tagName==='FONT'){const col=g('color');if(/^#[0-9a-f]{3,6}$/i.test(col))keep.color=col}
    if(!OK.has(c.tagName)||(c.tagName==='SPAN'&&!keep.class)){clean(c);c.replaceWith(...c.childNodes);continue}
    for(const a of [...c.attributes])c.removeAttribute(a.name);
    for(const k in keep)c.setAttribute(k,keep[k]);
    clean(c);
  }
}
function sanitize(h){const t=document.createElement('template');t.innerHTML=h||'';clean(t.content);const d=document.createElement('div');d.append(t.content);return d.innerHTML}
function famCSS(k){if(!isFont(k))return '';return (BUILTIN[k]?'KaTeX_Main,':'')+ffam(k)+',serif'}
function styleFx(s){const d=s.dataset,e=d.e||'',st=s.style;st.fontFamily=d.ff?famCSS(d.ff):'';st.fontSize=d.fs?(d.fs*PT)+'px':'';st.backgroundColor=d.hl?HL[d.hl]:e==='shade'?'#e3e3e3':'';
  st.textEmphasis=st.webkitTextEmphasis=e==='dot'?'filled dot':'';st.textEmphasisPosition=st.webkitTextEmphasisPosition=e==='dot'?'under right':'';
  st.textDecoration=e==='wave'?'underline wavy':e==='dbl'?'underline double':e==='strike'?'line-through':'';st.textUnderlineOffset=e==='wave'||e==='dbl'?'.2em':'';
  st.border=e==='box'?'.07em solid currentColor':'';st.padding=e==='box'?'0 .1em':''}
function renderMath(root){
  root.querySelectorAll('span.m').forEach(s=>{s.contentEditable='false';const t=s.dataset.tex||'';try{katex.render(s.dataset.k==='ce'?'\\ce{'+t+'}':t,s,{throwOnError:false})}catch{s.textContent=t}});
  root.querySelectorAll('span.bl').forEach(drawBlank);
  root.querySelectorAll('span.fx').forEach(styleFx);
  root.querySelectorAll('span.rx').forEach(s=>{s.contentEditable='false';const t=s.dataset.t||'';s.title=t;s.textContent=/^%/.test(t)?'':/\\(ref|pageref|eqref)\{/.test(t)?'〔參照〕':/\\Blank\b/.test(t)?'＿＿＿':/^\\begin\{/.test(t)?'〔'+t.match(/^\\begin\{([^}]+)/)[1]+'〕':t.length>22?t.slice(0,20)+'…':t;s.classList.toggle('rxc',/^%/.test(t))});
  root.querySelectorAll('span.sf').forEach(s=>{s.contentEditable='false';if(!s.textContent)s.textContent='□'});
  root.querySelectorAll('span.fn').forEach(s=>{s.contentEditable='false';s.title=s.dataset.t||'';s.innerHTML=`<sup>${esc(s.dataset.n||S.fnn?.[fnKey(s)]||'*')}</sup>`});
  root.querySelectorAll('span.xr').forEach(s=>{s.contentEditable='false';s.textContent=xrText(s.dataset.to,s.dataset.k)});
  root.querySelectorAll('span.cm').forEach(s=>{const c=S.doc.comments?.find(x=>x.id===s.dataset.c);s.classList.toggle('done',!!c?.done)});
}
function drawBlank(s){s.contentEditable='false';s.style.width=s.dataset.w+'em';s.textContent=S.doc.set.ans?(s.dataset.a||''):''}
function setRT(el,h){el.innerHTML=sanitize(h);renderMath(el)}
function getRT(el){const c=el.cloneNode(true);c.querySelectorAll('span.m,span.bl,span.fx,span.fn,span.xr,span.cm,span.sf').forEach(s=>{if(s.matches('.m,.bl,.fn,.xr,.sf'))s.textContent='';s.removeAttribute('contenteditable');s.removeAttribute('style');s.removeAttribute('title');s.classList.remove('done')});let h=c.innerHTML;if(h==='<br>')h='';return h}
function plainLen(h){const d=document.createElement('div');d.innerHTML=h;d.querySelectorAll('span.m').forEach(s=>s.textContent='x'.repeat(Math.ceil((s.dataset.tex||'').length/2)));return [...d.textContent].reduce((n,c)=>n+(c.charCodeAt(0)>0x2e80?2:1),0)}

/* ---------- styles ---------- */
const FAC={p:1,h1:1.44,h2:1.2,h3:1.07};
function styleOf(b){const st=S.doc.styles;if(b.type==='h')return st['h'+b.lv];if(b.type==='p'){if(b.st){const c=st.cu.find(x=>x.id===b.st);if(c)return c}return st.p}return null}
function genStyles(){
  const st=S.doc.styles,size=S.doc.set.size;
  const rule=(sel,x,fac,al)=>`${sel}{${x.fs||fac!==1?`font-size:${((x.fs||size*fac)*PT).toFixed(2)}px;`:''}${x.b?'font-weight:700;':fac!==1?'font-weight:400;':''}${x.i?'font-style:italic;':''}${x.c?`color:${x.c};`:''}${x.ff?`font-family:${famCSS(x.ff)};`:''}${al&&x.al?`text-align:${AL[x.al]};`:''}}`;
  let css=rule('#pages .pb',st.p,1,0)+rule('#pages .sy-p',{al:st.p.al},1,1);
  for(const k of ['h1','h2','h3'])css+=rule('#pages .'+k,st[k],FAC[k],1);
  for(const c of st.cu)css+=rule('#pages .sy-'+c.id,c,1,1);
  let el=$('#dsty');if(!el){el=document.createElement('style');el.id='dsty';document.head.append(el)}
  el.textContent=css;
}
function fillStyleSel(){
  const cu=S.doc.styles.cu;
  $('#styleSel').innerHTML='<option value="p">內文</option><option value="h1">標題 1</option><option value="h2">標題 2</option><option value="h3">標題 3</option>'+cu.map(c=>`<option value="c:${c.id}">${esc(c.name)}</option>`).join('')+'<option value="edit">樣式設定…</option>';
}
function refreshStyles(){genStyles();S.doc.blocks.forEach(b=>{const el=S.els.get(b.id);if(el)applyPS(el,b)});fillStyleSel();mark();changed(true);later('pg',60,paginate)}

/* ---------- block DOM ---------- */
const AL={l:'left',c:'center',r:'right',j:'justify'};
const TBG={g:'#eeeeee',b:'#dbe7fb',y:'#fbefc8',r:'#f8d7d7'};
const NC={k:'#333333',g:'#7a7a7a',b:'#1f4e8c',gr:'#2e6b3a',o:'#c15a16',r:'#b3261e'};
const NV={line:'細框',gray:'灰底',bar:'左側色條',tag:'標籤框',head:'標題列'};
const rt=(f,ph,cls='')=>`<div class="rt ${cls}" contenteditable="true" data-f="${f}" data-ph="${esc(ph)}"></div>`;
const OSH={A:'ABCDEF',a:'abcdef',cA:'ⒶⒷⒸⒹⒺⒻ',n:'123456',pn:'⑴⑵⑶⑷⑸⑹',cn:'①②③④⑤⑥',tg:'甲乙丙丁戊己'};
const OL=i=>{const k=S.doc.set.olab||'A',c=[...(OSH[k]||OSH.A)][i]||L[i];return ['A','a','n','tg'].includes(k)?`(${c})`:c};
const ansShort=b=>b.type==='tf'?({O:'○',X:'×'}[b.ans]||''):[...String(b.ans||'')].map(c=>{const i=L.indexOf(c);return i<0?c:[...(OSH[S.doc.set.olab]||OSH.A)][i]}).join(['n','tg'].includes(S.doc.set.olab)?'、':'');
const qlab=n=>({c:`${n}、`,p:`(${n})`,r:`${n})`}[S.doc.set.qfmt]||`${n}.`);
const circ=n=>n>=1&&n<=20?String.fromCodePoint(0x245F+n):n>=21&&n<=35?String.fromCodePoint(0x3250+n-20):n>=36&&n<=50?String.fromCodePoint(0x32B0+n-35):`(${n})`;
const isQ=b=>b.type==='mc'||b.type==='sq'||b.type==='tf';
const sheet=()=>!!S.doc.set.ans&&S.doc.set.amode==='a';
const SHEETHIDE=new Set(['p','img','fig','tbl','note','tbox','raw','eq','grp','toc','grid']);
const akHTML=(b,kind)=>`<div class="ak"><span>答案</span>${kind==='sq'?rt('ans','輸入答案'):kind==='tf'?['O','X'].map(v=>`<button class="ab${b.ans===v?' on':''}" data-a="${v}" tabindex="-1">${v==='O'?'○':'×'}</button>`).join(''):b.opts.map((_,i)=>`<button class="ab${String(b.ans||'').includes(L[i])?' on':''}" data-a="${L[i]}" tabindex="-1">${L[i]}</button>`).join('')+`<button class="ab mt${b.multi?' on':''}" data-mt="1" tabindex="-1" title="多選題可以選好幾個答案">多選</button>`}<input class="akin" data-af="src" placeholder="出處" value="${esc(b.src||'')}" aria-label="出處"><input class="akin" data-af="tag" placeholder="屬性／難易度" value="${esc(b.tag||'')}" aria-label="屬性"><span>詳解</span>${rt('exp','輸入詳解（教師版、詳解卷才會印出）')}</div><div class="akv" contenteditable="false"></div>`;
function akView(b){
  const a=S.doc.set.ak,q=b.type!=='sq';const ans=q?esc(ansShort(b)):sanitize(b.ans||'');const P=[];
  if(ans)P.push(`<span class="akl">${esc(a.la)}</span>${ans}`);
  if(b.src)P.push(`<span class="akl">${esc(a.ls)}</span>${esc(b.src)}`);
  if(b.tag)P.push(`<span class="akl">${esc(a.lt)}</span>${esc(b.tag)}`);
  let h=P.join('\u3000');
  if(b.exp){const e=`<span class="akl">${esc(a.le)}</span>${sanitize(b.exp)}`;h+=h&&!a.nl?'\u3000'+e:`<div>${e}</div>`}
  return h;
}
function drawAk(el,b){
  const v=el.querySelector(':scope > .akv');if(!v)return;const a=S.doc.set.ak;
  v.innerHTML=akView(b);v.style.color=a.c;v.classList.toggle('box',!!a.box);renderMath(v);v.querySelectorAll('[contenteditable]').forEach(x=>x.removeAttribute('contenteditable'));
  el.style.setProperty('--qi',b.type==='tf'||(b.type==='mc'&&S.doc.set.bracket)?'4.2em':'1.8em');
  const br=el.querySelector(':scope > .q .br');if(br)br.textContent=S.doc.set.ans&&b.ans&&b.type!=='sq'?`（${ansShort(b)}）`:'（　）';
}
function aktList(){return S.doc.blocks.filter(x=>x.type==='mc'||x.type==='tf').map(x=>({n:S.nums[x.id],a:ansShort(x)}))}
function drawAkt(el,b){
  const per=b.per||10,list=aktList();el.querySelector('.aktt').textContent=b.title||'';
  let h='';for(let i=0;i<list.length;i+=per){const ch=list.slice(i,i+per);while(ch.length<per)ch.push({n:'',a:''});h+=`<table class="aktb2"><tr><th>題號</th>${ch.map(x=>`<td>${x.n}</td>`).join('')}</tr><tr><th>答案</th>${ch.map(x=>`<td style="color:${S.doc.set.ak.c}">${esc(x.a)}</td>`).join('')}</tr></table>`}
  el.querySelector('.aktb').innerHTML=h||'<p class="ph2">文件裡還沒有選擇題或是非題，加題目後這裡會自動列出答案。</p>';
}
const grpTitle=b=>{const [a,z]=S.grp?.[b.id]||[];return String(b.title||'').replace(/\{起\}/g,a??'?').replace(/\{迄\}/g,z??'?')};
function areaCSS(sp,b){const a=b.area||'blank';sp.className='space a-'+a;sp.style.backgroundImage=a==='lines'?'repeating-linear-gradient(to bottom,transparent 0,transparent calc(.9cm - .7px),#8a8f98 calc(.9cm - .7px),#8a8f98 .9cm)':a==='grid'?'linear-gradient(to right,#d5d8dd .6px,transparent .6px),linear-gradient(to bottom,#d5d8dd .6px,transparent .6px)':'';sp.style.backgroundSize=a==='grid'?'5mm 5mm':''}
function tnorm(b){
  const C=Math.max(1,...b.rows.map(r=>r.length)),R=b.rows.length;
  b.rows.forEach(r=>{while(r.length<C)r.push('')});
  b.meta=b.rows.map((r,i)=>r.map((_,j)=>{const m=b.meta?.[i]?.[j]||{},o={};if(m.rs>1)o.rs=Math.min(m.rs,R-i);if(m.cs>1)o.cs=Math.min(m.cs,C-j);if(m.bg&&TBG[m.bg])o.bg=m.bg;if(m.al&&AL[m.al])o.al=m.al;if(['t','m','b'].includes(m.va))o.va=m.va;if(m.dg)o.dg=1;return o}));
  if(b.cw&&(!Array.isArray(b.cw)||b.cw.length!==C))b.cw=null;
  b.bd=b.bd||'all';
}
function towner(b){
  const own=b.rows.map((r,i)=>r.map((_,j)=>[i,j]));
  b.rows.forEach((r,i)=>r.forEach((_,j)=>{const m=b.meta[i][j];if(own[i][j][0]!==i||own[i][j][1]!==j)return;for(let a=0;a<(m.rs||1);a++)for(let c=0;c<(m.cs||1);c++)if(own[i+a]?.[j+c])own[i+a][j+c]=[i,j]}));
  return own;
}
function tblHTML(b){
  tnorm(b);const own=towner(b);
  const cs=b.cw?b.cw.reduce((a,x)=>a+x,0):0;
  return `<table class="tb2 bd-${b.bd}${b.head?' hh':''}"${b.cw?' style="width:100%;table-layout:fixed"':''}>${b.cw?`<colgroup>${b.cw.map(w=>`<col style="width:${(100*w/cs).toFixed(2)}%">`).join('')}</colgroup>`:''}<tbody>${b.rows.map((r,i)=>`<tr>${r.map((_,j)=>{if(own[i][j][0]!==i||own[i][j][1]!==j)return '';const m=b.meta[i][j];return `<td class="rt${m.dg?' dg':''}" contenteditable="true" data-f="rows.${i}.${j}" data-r="${i}" data-c="${j}"${m.rs>1?` rowspan="${m.rs}"`:''}${m.cs>1?` colspan="${m.cs}"`:''} style="${m.bg?`background:${TBG[m.bg]};`:''}${m.al?`text-align:${AL[m.al]};`:''}${m.va?`vertical-align:${{t:'top',m:'middle',b:'bottom'}[m.va]};`:''}"></td>`}).join('')}</tr>`).join('')}</tbody></table>${rt('cap','表格標題（可留白）','cap')}`;
}
function mk(b){
  const el=document.createElement('div');
  el.className='blk t-'+b.type;el.dataset.id=b.id;
  const capw=(ph)=>`<div class="capw"><span class="capn"></span>${rt('cap',ph,'cap')}</div>`;
  let h='';
  switch(b.type){
    case 'p':h=rt('text','輸入文字，或用 $公式$','sy-'+(b.st&&S.doc.styles.cu.some(c=>c.id===b.st)?b.st:'p'));break;
    case 'h':h=rt('text','標題','h'+b.lv);break;
    case 'mc':h=`<div class="q"><span class="br">（　）</span><span class="qn"></span>${b.hard?'<span class="hardt">難</span>':''}${rt('stem','輸入題目','stem')}</div>${b.mid?`<div class="pjr pj-fig pjmid"><button class="pjl" tabindex="-1">題目附圖（TikZ 原始碼，原樣保留）</button></div>`:''}<div class="opts">${b.opts.map((_,i)=>`<div class="opt"><span class="ol">${esc(OL(i))}</span>${rt('opts.'+i,'選項')}</div>`).join('')}</div>${akHTML(b,'mc')}`;break;
    case 'sq':h=`<div class="q"><span class="qn"></span>${rt('stem','輸入題目','stem')}</div><div class="space"></div>${akHTML(b,'sq')}`;break;
    case 'tf':h=`<div class="q"><span class="br tfb">（　）</span><span class="qn"></span>${rt('stem','輸入是非題的敘述','stem')}</div>${akHTML(b,'tf')}`;break;
    case 'grp':h=`<div class="grp"><div class="grph"></div>${rt('body','題組的閱讀材料、圖表說明（可留白）','gb')}</div>`;break;
    case 'akt':h=`<div class="akt" tabindex="0"><div class="aktt"></div><div class="aktb"></div></div>`;break;
    case 'grid':h=`<div class="grdv" tabindex="0" style="text-align:${{l:'left',c:'center',r:'right'}[b.al||'c']}"></div>`;break;
    case 'tbl':h=tblHTML(b).replace(/<div class="rt cap"[^>]*><\/div>$/,'')+capw('表格標題（可留白）');break;
    case 'img':h=`<figure>${imgURL(b.src)?`<img alt="">`:`<button class="ph" data-act="img">${b.src?'這張圖片不在這個瀏覽器裡，點這裡重新選擇':'點這裡選擇圖片，或把圖片拖進來'}</button>`}${capw('圖片說明（可留白）')}</figure>`;break;
    case 'fig':h=`<figure><div class="fgv" tabindex="0" title="點兩下或按 Enter 編輯圖形"></div>${capw('圖說（可留白）')}</figure>`;break;
    case 'note':h=`<div class="nb">${rt('title','標題','nt')}<div class="bd">${rt('body','輸入內容')}</div></div>`;break;
    case 'eq':h=`<div class="eq" tabindex="0" title="點兩下或按 Enter 編輯公式"><div class="eqb"></div><span class="eqno"></span></div>`;break;
    case 'li':h=`<div class="lir"><span class="lim"></span>${rt('text','清單項目')}</div>`;break;
    case 'raw':if(b.mk){const L={head:'文件前言（版面與巨集設定）',tail:'文件結尾',inc:'引入檔案：'+(b.path||'').split('/').slice(-2).join('/'),open:'▸ '+(b.env||'')+(b.lab?'［'+plainOf(b.lab)+'］':''),close:'◂ '+(b.env||''),fig:{tikzpicture:'TikZ 圖',circuitikz:'電路圖',tabular:'表格',center:'置中內容（圖或表）',Intel:'考情表',minipage:'並排內容'}[b.env]||(b.env?b.env+' 環境':'LaTeX 指令'),cmd:'LaTeX 指令',ws:'空白'}[b.mk]||'LaTeX';h=`<div class="pjr pj-${b.mk}"><button class="pjl" tabindex="-1" title="點一下看或改原始碼">${esc(L)}${b.mk==='cmd'||b.mk==='fig'?`<code>${esc((b.code||'').replace(/\s+/g,' ').slice(0,b.mk==='fig'?0:80))}</code>`:''}</button><textarea data-f="code" spellcheck="false" rows="3" aria-label="LaTeX 原始碼" hidden></textarea></div>`;break}
      h=`<div class="raw"><div>LaTeX 原始碼區塊・原樣輸出，編譯後才看得到結果</div><textarea data-f="code" spellcheck="false" rows="3" aria-label="LaTeX 原始碼"></textarea></div>`;break;
    case 'pb':h=`<div class="pbk" tabindex="0">分頁</div>`;break;
    case 'cb':h=`<div class="pbk" tabindex="0">換欄</div>`;break;
    case 'sec':h=`<div class="pbk" tabindex="0"></div>`;break;
    case 'toc':h=`<div class="toc" tabindex="0"><h4></h4><div class="tl"></div></div>`;break;
    case 'tbox':h=`<div class="tbx"><div class="tbh">文字方塊・拖曳移動</div>${rt('body','輸入文字')}<span class="tbr" title="拖曳調整寬度"></span></div>`;break;
  }
  el.innerHTML=h;fill(el,b);return el;
}
function fill(el,b){
  el.querySelectorAll('.rt[data-f]').forEach(f=>setRT(f,getPath(b,f.dataset.f)));
  if(b.type==='p'||b.type==='h')el.querySelector('.rt').style.textAlign=b.align?AL[b.align]:'';
  if(b.type==='mc')optCols(el,b);
  if(b.type==='sq')spaceBox(el,b);
  if(isQ(b))drawAk(el,b);
  if(b.type==='grp'){el.querySelector('.grp').classList.toggle('fr',b.fr!==0);el.querySelector('.grph').textContent=grpTitle(b)}
  if(b.type==='akt')drawAkt(el,b);
  if(b.d)el.style.marginLeft=(Math.min(6,b.d)*1.1)+'em';
  if(b.type==='raw'&&b.mk){const ta=el.querySelector('textarea');if(ta){ta.value=b.code||''}el.classList.add('pjb')}
  if(b.type==='grid'){if(!b.cols){requestAnimationFrame(()=>{gridFit(b,el);drawGrid(el,b);later('pg',60,paginate)})}else drawGrid(el,b);if(isFont(b.ff))ffam(b.ff)}
  el.classList.toggle('sh',SHEETHIDE.has(b.type));
  if(b.type==='img'){const im=el.querySelector('img');if(im){im.src=imgURL(b.src);im.style.width=b.pos==='l'||b.pos==='r'||b.pos==='free'?'100%':b.w+'%';im.onload=()=>later('pg',30,paginate)}}
  if(b.type==='fig'){const v=el.querySelector('.fgv');v.style.width=b.w+'cm';v.innerHTML=figSVG(b,false)}
  if(b.type==='img'||b.type==='fig'){el.classList.toggle('wl',b.pos==='l');el.classList.toggle('wr',b.pos==='r');el.classList.toggle('pf',b.pos==='free');const fg=el.querySelector('figure');fg.style.width=b.pos&&b.pos!=='c'?(b.type==='img'?b.w*.17+'cm':b.w+'cm'):'';posFree(el,b)}
  if(b.type==='eq')drawEq(el,b);
  if(b.type==='raw'){const ta=el.querySelector('textarea');ta.value=b.code;requestAnimationFrame(()=>grow(ta))}
  if(b.type==='sec')el.querySelector('.pbk').textContent=`分節：下一頁起改為${b.o==='l'?'橫向':'直向'}・${b.cols>1?'雙欄':'單欄'}`;
  if(b.type==='toc'){el.querySelector('h4').textContent=b.title||'目錄';drawToc(el,b)}
  if(b.type==='tbox')posFree(el,b);
  if(b.type==='note'){const n=el.querySelector('.nb');n.className='nb v-'+(NV[b.v]?b.v:'line');n.style.setProperty('--nc',NC[b.c]||NC.k)}
  capNum(el,b);
  applyPS(el,b);
}
function applyPS(el,b){
  const ps=b.ps||{},st=styleOf(b);
  const sb=ps.sb??st?.sb??0,sa=ps.sa??st?.sa??0;
  el.style.paddingTop=sb?(sb*PT)+'px':'';
  el.style.paddingBottom=sa?`calc(.5em + ${sa*PT}px)`:'';
  el.style.paddingLeft=ps.ind?ps.ind+'cm':'';
  el.style.lineHeight=ps.ls?(1.25*S.doc.set.spread*ps.ls).toFixed(2):'';
  const t=el.querySelector('.rt[data-f="text"]');if(t&&b.type==='p'){t.style.textIndent=ps.hg?-ps.hg+'em':ps.fi?ps.fi+'em':'';t.style.paddingLeft=ps.hg?ps.hg+'em':''}
}
function spaceBox(el,b){const s=el.querySelector('.space');areaCSS(s,b);s.style.height=b.h+'cm';s.textContent=(b.area==='lines'?'橫線作答區 ':b.area==='grid'?'方格作答區 ':b.area==='box'?'框線作答區 ':'作答空間 ')+b.h+' cm';s.hidden=!!S.doc.set.ans}
function drawEq(el,b){const e=el.querySelector('.eqb');el.querySelector('.eqno').textContent=b.num&&S.eqn[b.id]?`(${S.eqn[b.id]})`:'';if(!b.tex){e.innerHTML='<span style="color:#9aa0a6;font:14px Noto Sans TC,sans-serif">點兩下輸入公式</span>';return}try{katex.render(b.tex,e,{displayMode:true,throwOnError:false})}catch{e.textContent=b.tex}}
function grow(ta){ta.style.height='auto';ta.style.height=ta.scrollHeight+'px'}
function autoCols(b,availEm){
  const need=Math.max(...b.opts.map(plainLen))/2+2.6;
  if(availEm==null){const sp=S.texSec||{o:S.doc.set.orient,cols:S.doc.set.cols};const [w]=paperMM(sp.o),s=S.doc.set,g=MG();const tw=(w-g.l-g.r)/10,cw=(tw-(sp.cols-1))/sp.cols;availEm=cw/(s.size*.0353)-(s.bracket?4.2:1.8)}
  const n=b.opts.length,cand=n===5?[5,3,2]:n===6?[6,3,2]:n===3?[3]:n===2?[2]:[4,2];
  for(const c of cand)if(c*need+(c-1)<=availEm)return c;
  return 1;
}
function optCols(el,b){const ow=el.querySelector('.opts')?.clientWidth||0;const pw=ow?ow+(S.doc.set.bracket?4.2:1.8)*S.doc.set.size*PT-(parseFloat(el.querySelector('.opts').style.paddingLeft)?0:0):(el.parentElement?.clientWidth||0);const c=Math.min(b.opts.length,b.cols||autoCols(b,pw?pw/(S.doc.set.size*PT)-(S.doc.set.bracket?4.2:1.8):null));const o=el.querySelector('.opts');o.style.gridTemplateColumns=`repeat(${c},minmax(0,1fr))`;o.style.paddingLeft=S.doc.set.bracket?'4.2em':'1.8em';el.querySelector('.br').hidden=!S.doc.set.bracket}
function getPath(o,p){return p.split('.').reduce((a,k)=>a?.[k],o)??''}
function setPath(o,p,v){const k=p.split('.');const last=k.pop();k.reduce((a,x)=>a[x],o)[last]=v}

/* ---------- pages & pagination ---------- */
function MG(){const s=S.doc.set,m=s.mg;return{t:+m.t,b:+m.b,l:+m.l+(+s.gut||0),r:+m.r}}
function paperMM(o){const s=S.doc.set;let [w,h]=s.paper==='custom'?[Math.max(80,+s.pw||210),Math.max(80,+s.ph||297)]:PAPER[s.paper]||PAPER.a4;if(o==='l')[w,h]=[h,w];return[w,h]}
function secSpec(o,cols){const [w,h]=paperMM(o),g=MG();return{w:w*MM,h:h*MM,m:{t:g.t*MM,b:g.b*MM,l:g.l*MM,r:g.r*MM},cols,key:`${w}x${h}x${cols}x${g.t},${g.b},${g.l},${g.r}`}}
function flowSpec(){const W=Math.max(300,Math.min(820,$('#ws').clientWidth-24)),x=Math.min(22,W*.06);return{w:W,h:0,m:{t:x,b:x,l:x,r:x},cols:1,key:'flow'+W,flow:1}}
function makePage(sp){
  const p=document.createElement('div');p.className='page';p.dataset.key=sp.key;p.style.width=sp.w+'px';
  p.innerHTML='<div class="wm"></div><div class="stab"></div><div class="hd"><span class="hl"></span><span class="hc"></span><span class="hr"></span></div><div class="pb"></div><div class="ft"><span class="hl"></span><span class="hc"></span><span class="hr"></span></div>';p._sp=sp;
  const pb=p.querySelector('.pb');for(let i=0;i<sp.cols;i++){const c=document.createElement('div');c.className='col';pb.append(c)}
  if(sp.flow){const m=sp.m;p.style.padding=`${m.t}px ${m.r}px ${m.b}px ${m.l}px`;pb.style.position='static'}
  else p.style.height=sp.h+'px';
  return p;
}
function tok(str,k,n){return String(str||'').replace(/\{頁碼\}/g,k+(+S.doc.set.pstart||0)).replace(/\{總頁數\}/g,n).replace(/\{標題\}/g,S.doc.title||'').replace(/\{換行\}/g,'\n')}
const LSTY={thin:'.6px solid #444',thick:'1.6px solid #333',double:'3px double #444'};
function posPage(p,k){
  const sp=p._sp,s=S.doc.set;if(!sp||sp.flow)return;const m=sp.m,mir=s.mirror&&k%2===1,L=mir?m.r:m.l,R=mir?m.l:m.r;
  const hg=(+s.hgap||0)*MM,fg=(+s.fgap||0)*MM;
  p.querySelector('.hd').style.cssText=`left:${L}px;right:${R}px;bottom:${sp.h-m.t+hg}px`;
  const pb=p.querySelector('.pb');pb.style.left=L+'px';pb.style.right=R+'px';pb.style.top=m.t+'px';pb.style.bottom=m.b+'px';
  p.querySelector('.ft').style.cssText=`left:${L}px;right:${R}px;top:${sp.h-m.b+fg}px`;
  const st=p.querySelector('.stab'),tb=s.tab||{};st.hidden=!tb.t;
  if(tb.t){const odd=!(s.mirror&&k%2===1);st.textContent=tb.t;st.style.cssText=`top:${(+tb.y||0)*MM}px;height:${(+tb.h||40)*MM}px;background:${tb.c};${odd?'right:0;border-radius:6px 0 0 6px':'left:0;border-radius:0 6px 6px 0'}`}
}
function applyPageStyle(){
  const s=S.doc.set,ff=cssFont(),pg=$$('.page'),n=pg.length,lu=s.logo?S.urls[s.logo]:'',wu=s.wm.img?S.urls[s.wm.img]:'';
  let fnI=0;
  pg.forEach((p,k)=>{
    p.style.setProperty('--fs',s.size*PT+'px');p.style.setProperty('--ff',ff);p.style.lineHeight=(1.25*s.spread).toFixed(2);
    const hide=s.first&&k===0,ev=s.eo&&k%2===1,H=ev?s.hde:s.hd,Fo=ev?s.fte:s.ft;
    const hd=p.querySelector('.hd'),ft=p.querySelector('.ft');posPage(p,k);
    ['l','c','r'].forEach(x=>{hd.querySelector('.h'+x).textContent=hide?'':tok(H[x],k,n);ft.querySelector('.h'+x).textContent=hide?'':tok(Fo[x],k,n)});
    if(lu&&!hide){const im=document.createElement('img');im.src=lu;im.alt='';hd.querySelector('.hl').prepend(im)}
    const any=!hide&&!!(H.l||H.c||H.r||lu);
    hd.style.borderBottom=any&&LSTY[s.hls]?LSTY[s.hls]:'';hd.style.paddingBottom=any&&LSTY[s.hls]?'2px':'';
    ft.style.borderTop=!hide&&LSTY[s.fls]?LSTY[s.fls]:'';ft.style.paddingTop=!hide&&LSTY[s.fls]?'2px':'';
    hd.classList.toggle('shade',!!s.hshade&&!hide&&!!H.c);hd.style.fontWeight=s.hbold?'700':'';
    hd.style.fontSize=ft.style.fontSize=s.hfs?(s.hfs*PT)+'px':'';
    p.querySelector('.pb').classList.toggle('rule',!!s.colrule&&p._sp?.cols>1);
    const wm=p.querySelector('.wm');wm.textContent='';
    if(wu){const im=document.createElement('img');im.src=wu;im.alt='';im.style.cssText=`width:${s.wm.w}cm;opacity:${s.wm.op/100};transform:rotate(${-s.wm.rot}deg)`;wm.append(im)}
    else if(s.wm.t){const d=document.createElement('div');d.textContent=s.wm.t;d.style.cssText=`font-size:${s.wm.sz*PT}px;color:rgba(0,0,0,${s.wm.op/100});transform:rotate(${-s.wm.rot}deg)`;wm.append(d)}
    let fa=p.querySelector('.fna');if(!fa){fa=document.createElement('div');fa.className='fna';p.append(fa)}
    fa.textContent='';
    p.querySelectorAll('.pb span.fn').forEach(f=>{fnI++;const q=document.createElement('p');q.innerHTML=`<sup>${fnI}</sup>\u2002`+textHTML(f.dataset.t||'');fa.append(q)});
    const pb=p.querySelector('.pb'),pm=p._sp?.m;
    if(p.style.height&&pm){fa.style.left=pb.style.left;fa.style.right=pb.style.right;fa.style.bottom=pm.b+'px';pb.style.bottom=(pm.b+(fa.offsetHeight?fa.offsetHeight+4:0))+'px'}
    else{fa.style.position='static';fa.style.marginTop='1em'}
  });
  $('#pages').classList.toggle('teacher',!!s.ans);
  $('#pages').classList.toggle('flow',S.flow);
}
function fnKey(s){return s.dataset.n||''}
function capNum(el,b){const c=el.querySelector(':scope .capn');if(c)c.textContent=S.capn?.[b.id]?S.capn[b.id]+'　':''}
function plan(){
  const s=S.doc.set,P=[],fs=s.size*PT;
  let sp=S.flow?flowSpec():secSpec(s.orient,s.cols||1),col=0,used=0,fr=0,fnh=0;
  const np=()=>{P.push({sp,cols:Array.from({length:sp.cols},()=>[])});col=0;used=0;fr=0;fnh=0};
  np();
  for(const b of S.doc.blocks){
    const el=S.els.get(b.id),avail=S.flow?Infinity:sp.h-sp.m.t-sp.m.b-fnh;
    if(b.type==='sec'){P.at(-1).cols[col].push(el);if(!S.flow){sp=secSpec(b.o||'p',b.cols||1);np()}continue}
    if(b.type==='tbox'||b.pos==='free'){P.at(-1).cols[col].push(el);continue}
    let h=el.offsetHeight;
    {const ak=el.querySelector(':scope > .ak');if(ak&&ak.offsetHeight)h-=ak.offsetHeight+5}
    let fh=0;const fns=el.querySelectorAll('span.fn');if(fns.length){const cw=Math.max(200,(sp.w-sp.m.l-sp.m.r)/sp.cols);fns.forEach(f=>{const len=[...(f.dataset.t||'')].length+3;fh+=Math.ceil(len*fs*.8/cw)*fs*.8*1.35+1});if(!fnh)fh+=8}
    const wrap=(b.type==='img'||b.type==='fig')&&(b.pos==='l'||b.pos==='r');
    const need=wrap?(el.querySelector('figure')?.offsetHeight||0):Math.max(h,fr);
    if(used>0&&used+need+fh>avail-(fh?0:0)+1){if(col+1<sp.cols){col++;used=0;fr=0}else np()}
    P.at(-1).cols[col].push(el);fnh+=fh;
    if(wrap){fr=Math.max(fr,need);used+=h}else{used+=h;fr=Math.max(0,fr-h)}
    if(S.flow)continue;
    if(b.type==='pb')np();
    if(b.type==='cb'){if(col+1<sp.cols){col++;used=0;fr=0}else np()}
  }
  if(P.length>1&&P.at(-1).cols.every(c=>!c.length))P.pop();
  return P;
}
function paginate(){
  if(!S.doc)return;
  const sel=getSelection(),r=sel.rangeCount?sel.getRangeAt(0).cloneRange():null,act=document.activeElement;
  let moved=false,P;
  for(let pass=0;pass<3;pass++){
    P=plan();
    const old=$$('.page'),box=$('#pages');
    const tgt=P.map((pg,k)=>old[k]&&old[k].dataset.key===pg.sp.key?old[k]:makePage(pg.sp));
    tgt.forEach((p,k)=>{if(box.children[k]!==p)box.insertBefore(p,box.children[k]||null)});
    let mv=false;
    P.forEach((pg,k)=>{const cols=tgt[k].querySelectorAll('.col');pg.cols.forEach((list,c)=>list.forEach((el,j)=>{if(cols[c].children[j]!==el){cols[c].insertBefore(el,cols[c].children[j]||null);mv=true}}))});
    $$('.page').forEach(p=>{if(!tgt.includes(p))p.remove()});
    moved=moved||mv;
    if(!mv)break;
  }
  S.pageOf={};P.forEach((pg,k)=>pg.cols.forEach(l=>l.forEach(el=>{S.pageOf[el.dataset.id]=k+1})));
  applyPageStyle();placeFree();refreshRefs();
  if(moved&&act&&act!==document.body&&act.isConnected){
    if(document.activeElement!==act)act.focus({preventScroll:true});
    if(r&&act.closest?.('.blk')){try{sel.removeAllRanges();sel.addRange(r)}catch{}}
  }
  $('#pgc').textContent=S.flow?'手機排版':P.length+' 頁';
  const txt=$$('#pages .rt').map(e=>e.textContent).join('');
  $('#wc').textContent=((txt.match(/[\u2e80-\u9fff\uf900-\ufaff]/g)||[]).length+(txt.match(/[A-Za-z0-9]+/g)||[]).length)+' 字';
}
function renderAll(){
  $('#pages').innerHTML='';S.els.clear();genStyles();fillStyleSel();
  const sp=S.flow?flowSpec():secSpec(S.doc.set.orient,S.doc.set.cols||1);
  const col=makePage(sp);$('#pages').append(col);const c=col.querySelector('.col');applyPageStyle();
  nums();
  for(const b of S.doc.blocks){const el=mk(b);S.els.set(b.id,el);c.append(el)}
  nums();paginate();nums();fit();ctx();tex();outline();
  $('#title').value=S.doc.title||'';
  $('#ck-ans').classList.toggle('on',!!S.doc.set.ans);
}
function nums(){
  const q0=(+S.doc.set.qstart||1)-1;let n=q0,ch=0,eq=0,fg=0,tb=0,fn=0;S.nums={};S.eqn={};S.capn={};S.fnn={};S.grp={};
  const chap=S.doc.set.eqfmt==='chap',cf=S.doc.set.capfmt||'n',CN='一二三四五六七八九十';
  const cnum=k=>k<=10?CN[k-1]:k<20?'十'+CN[k-11]:k%10?CN[Math.floor(k/10)-1]+'十'+CN[k%10-1]:CN[k/10-1]+'十';
  const capN=(c,k)=>cf==='cn'?`${c}（${cnum(k)}）`:cf==='chap'||chap?`${c} ${Math.max(ch,1)}-${k}`:`${c} ${k}`;
  for(const b of S.doc.blocks){
    if(b.type==='h'&&b.lv===1){ch++;if(S.doc.set.restart)n=q0;if(chap||cf==='chap'){eq=0;fg=0;tb=0}}
    if(isQ(b)){S.nums[b.id]=++n}
    if(b.type==='eq'&&b.num){eq++;S.eqn[b.id]=chap?`${Math.max(ch,1)}-${eq}`:String(eq)}
    if((b.type==='img'||b.type==='fig')&&b.cn){fg++;S.capn[b.id]=capN('圖',fg)}
    if(b.type==='tbl'&&b.cn){tb++;S.capn[b.id]=capN('表',tb)}
  }
  {const st=[];S.lim={};for(const b of S.doc.blocks){if(b.type==='raw'&&b.mk==='open')st.push({env:b.env,k:0});else if(b.type==='raw'&&b.mk==='close')st.pop();else if(b.type==='li'){const t=st.at(-1);if(t){t.k++;S.lim[b.id]=t.env==='enumerate'?t.k+'.':t.env==='arrows'?'➜':t.env==='SQ'||t.env==='SubQ'?t.k+'.':'•'}else S.lim[b.id]='•'}}}
  S.doc.blocks.forEach((b,i)=>{if(b.type!=='grp')return;const qs=S.doc.blocks.slice(i+1).filter(isQ).slice(0,Math.max(1,b.n||2));if(qs.length)S.grp[b.id]=[S.nums[qs[0].id],S.nums[qs.at(-1).id]]});
  for(const b of S.doc.blocks){
    const el=S.els.get(b.id);if(!el)continue;
    const qn=el.querySelector(':scope > .q .qn');if(qn)qn.textContent=qlab(S.nums[b.id]);
    if(b.type==='mc')optCols(el,b);
    if(isQ(b))drawAk(el,b);
    if(b.type==='grp')el.querySelector('.grph').textContent=grpTitle(b);
    if(b.type==='akt')drawAkt(el,b);
    if(b.type==='li'){const m=el.querySelector('.lim');if(m)m.textContent=S.lim?.[b.id]||'•'}
    if(b.type==='eq')el.querySelector('.eqno').textContent=b.num&&S.eqn[b.id]?`(${S.eqn[b.id]})`:'';
    capNum(el,b);
  }
  let k=0;$$('#pages span.fn').forEach(s=>{k++;s.dataset.n=k;s.innerHTML=`<sup>${k}</sup>`});
  let sfk=(+S.doc.set.sfstart||1)-1;$$('#pages span.sf').forEach(s=>{s.textContent=circ(++sfk)});
  $('#pages').classList.toggle('sheet',sheet());
  refreshRefs();
}
function fit(){
  const v=$('#zoomSel').value;
  if(S.flow){$('#pages').style.zoom=1;return}
  const w=Math.max(...$$('.page').map(p=>p.offsetWidth),1);
  const z=v==='fit'?Math.min(1,($('#ws').clientWidth-24)/w):+v;
  $('#pages').style.zoom=Math.max(.3,z);
}
function setFlow(on){S.flow=on;$('#ck-flow').classList.toggle('on',on);$('#zoomSel').value=on?'flow':'fit';const c=S.cur;renderAll();if(c&&byId(c)){S.cur=c;mark()}}
function outline(){
  if(!$('#outl').classList.contains('open'))return;
  const hs=S.doc.blocks.filter(b=>b.type==='h');
  const box=$('#olist');box.innerHTML='';
  if(!hs.length){box.innerHTML='<p class="hint" style="padding:8px 10px">把段落樣式設成「標題」，就會出現在這裡。</p>';return}
  for(const b of hs){const bt=document.createElement('button');bt.className='l'+b.lv;const d=document.createElement('div');d.innerHTML=sanitize(b.text);d.querySelectorAll('.m').forEach(m=>m.textContent=m.dataset.tex);bt.textContent=d.textContent||'（空白標題）';bt.onclick=()=>{S.els.get(b.id).scrollIntoView({block:'center',behavior:'smooth'});focusBlk(b.id,true);if(innerWidth<900)toggleSide('outl',false)};box.append(bt)}
}

/* ---------- state changes ---------- */
function changed(structural){
  later('tex',350,tex);later('pg',120,paginate);later('save',700,saveLocal);
  $('#st').textContent='編輯中…';
  if(structural){nums();snap();ctx();outline()}else{later('snap',700,snap);later('ol',500,outline)}
}
function snap(){const s=JSON.stringify(S.doc);if(s!==S.hist.at(-1)){S.hist.push(s);if(S.hist.length>150)S.hist.shift();S.fut=[]}}
async function restore(s){S.doc=normDoc(JSON.parse(s));await preload(S.doc);const c=S.cur;renderAll();if(c&&byId(c))focusBlk(c,true);else S.cur=null;ctx();later('save',300,saveLocal)}
function undo(){clearTimeout(S.timers.snap);snap();if(S.hist.length<2)return toast('沒有可以復原的動作');S.fut.push(S.hist.pop());restore(S.hist.at(-1))}
function redo(){if(!S.fut.length)return;const s=S.fut.pop();S.hist.push(s);restore(s)}
async function saveLocal(){
  S.doc.updated=Date.now();setTimeout(()=>verSave(),0);
  try{await put('docs',{id:S.doc.id,title:S.doc.title||'未命名文件',updated:S.doc.updated,data:JSON.stringify(S.doc)});try{localStorage.setItem('ltxed.last',S.doc.id)}catch{}$('#st').textContent='已儲存在這個瀏覽器 '+hhmm()}
  catch{try{localStorage.setItem('ltxed.draft',JSON.stringify(S.doc));$('#st').textContent='已暫存 '+hhmm()}catch{$('#st').textContent='這個瀏覽器無法儲存，請匯出備份'}}
}
function insert(b,after){
  const bl=S.doc.blocks;let i=after!=null?idx(after):(S.cur?idx(S.cur):bl.length-1);
  bl.splice(i+1,0,b);
  const el=mk(b);S.els.set(b.id,el);
  const ref=i>=0?S.els.get(bl[i].id):null;
  if(ref)ref.after(el);else $('.page .col').prepend(el);
  changed(true);paginate();focusBlk(b.id);
  if(b.type==='fig')openDraw(b);
}
function focusBlk(id,quiet){
  const el=S.els.get(id);if(!el)return;
  const f=el.querySelector('.rt[data-f]:not(.cap),textarea,.eq,.fgv,.ph,.pbk');
  S.cur=id;mark();ctx();
  if(f){f.focus({preventScroll:!!quiet});if(f.isContentEditable)caretEnd(f)}
  if(!quiet)el.scrollIntoView({block:'nearest'});
}
function caretEnd(f){const r=document.createRange();r.selectNodeContents(f);r.collapse(false);const s=getSelection();s.removeAllRanges();s.addRange(r)}
function mark(){$$('.blk.on').forEach(e=>e.classList.remove('on'));S.els.get(S.cur)?.classList.add('on');const b=S.cur&&byId(S.cur);$('#styleSel').value=b?.type==='h'?'h'+b.lv:b?.st&&S.doc.styles.cu.some(c=>c.id===b.st)?'c:'+b.st:'p';$('#styleSel').disabled=!(b&&(b.type==='p'||b.type==='h'))}
function blockOp(op){
  const b=S.cur&&byId(S.cur);if(!b)return toast('先點選一個區塊');
  const bl=S.doc.blocks,i=idx(b.id),el=S.els.get(b.id);
  if(op==='up'||op==='down'){const j=i+(op==='up'?-1:1);if(j<0||j>=bl.length)return;[bl[i],bl[j]]=[bl[j],bl[i]];const o=S.els.get(bl[i].id);op==='up'?o.after(el):o.before(el);changed(true);paginate();el.scrollIntoView({block:'nearest'})}
  if(op==='dup'){const c=structuredClone(b);c.id=uid();insert(c,b.id)}
  if(op==='del'){bl.splice(i,1);el.remove();S.els.delete(b.id);if(!bl.length){bl.push(blank('p'));const ne=mk(bl[0]);S.els.set(bl[0].id,ne);$('.page .col').append(ne)}S.cur=null;changed(true);paginate();focusBlk(bl[Math.max(0,i-1)].id)}
  if(op==='rebuild'){const ne=mk(b);el.replaceWith(ne);S.els.set(b.id,ne);mark();nums();changed(true);paginate()}
}

/* ---------- tables ---------- */
function trect(b){
  const t=S.tsel;if(!t||t.id!==b.id)return null;
  const own=towner(b);let r0=Math.min(t.r0,t.r1),r1=Math.max(t.r0,t.r1),c0=Math.min(t.c0,t.c1),c1=Math.max(t.c0,t.c1);
  for(let g=0;g<10;g++){let ch=false;for(let i=r0;i<=r1;i++)for(let j=c0;j<=c1;j++){const [ai,aj]=own[i][j],m=b.meta[ai][aj],ei=ai+(m.rs||1)-1,ej=aj+(m.cs||1)-1;if(ai<r0){r0=ai;ch=true}if(aj<c0){c0=aj;ch=true}if(ei>r1){r1=ei;ch=true}if(ej>c1){c1=ej;ch=true}}if(!ch)break}
  return{r0,r1,c0,c1};
}
function paintTsel(){
  $$('#pages td.tsel').forEach(t=>t.classList.remove('tsel'));
  const b=S.tsel&&byId(S.tsel.id);if(!b)return;const R=trect(b);if(!R||(R.r0===R.r1&&R.c0===R.c1&&!b.meta[R.r0][R.c0].rs&&!b.meta[R.r0][R.c0].cs))return;
  S.els.get(b.id)?.querySelectorAll('td[data-r]').forEach(td=>{const i=+td.dataset.r,j=+td.dataset.c;if(i>=R.r0&&i<=R.r1&&j>=R.c0&&j<=R.c1)td.classList.add('tsel')});
}
function tableOp(b,op,v){
  tnorm(b);const R=trect(b)||{r0:b.rows.length-1,r1:b.rows.length-1,c0:b.rows[0].length-1,c1:b.rows[0].length-1};
  const own=towner(b),anchors=[];for(let i=R.r0;i<=R.r1;i++)for(let j=R.c0;j<=R.c1;j++)if(own[i][j][0]===i&&own[i][j][1]===j)anchors.push([i,j]);
  const C=b.rows[0].length,Rn=b.rows.length;
  if(op==='merge'){
    if(R.r0===R.r1&&R.c0===R.c1)return toast('先拖曳或按 Shift 點選多個儲存格');
    const txt=anchors.map(([i,j])=>b.rows[i][j]).filter(x=>x&&x!=='<br>');
    anchors.forEach(([i,j])=>{b.rows[i][j]='';b.meta[i][j]={bg:b.meta[i][j].bg,al:b.meta[i][j].al}});
    b.rows[R.r0][R.c0]=txt.join(' ');b.meta[R.r0][R.c0]={...b.meta[R.r0][R.c0],rs:R.r1-R.r0+1,cs:R.c1-R.c0+1};
    S.tsel={id:b.id,r0:R.r0,c0:R.c0,r1:R.r0,c1:R.c0};
  }
  if(op==='split')anchors.forEach(([i,j])=>{delete b.meta[i][j].rs;delete b.meta[i][j].cs});
  if(op==='bg')anchors.forEach(([i,j])=>{if(v)b.meta[i][j].bg=v;else delete b.meta[i][j].bg});
  if(op==='al')anchors.forEach(([i,j])=>{if(v)b.meta[i][j].al=v;else delete b.meta[i][j].al});
  if(op==='va')anchors.forEach(([i,j])=>{if(v)b.meta[i][j].va=v;else delete b.meta[i][j].va});
  if(op==='dg'){const on=!b.meta[R.r0][R.c0].dg;anchors.forEach(([i,j])=>{if(on)b.meta[i][j].dg=1;else delete b.meta[i][j].dg})}
  if(op==='cw'){if(!b.cw)b.cw=Array(C).fill(10);for(let j=R.c0;j<=R.c1;j++)b.cw[j]=Math.max(3,Math.min(60,b.cw[j]+(v>0?2:-2)))}
  if(op==='cweq')b.cw=null;
  if(op==='cp'&&b.cw)b.cw.splice(R.c1+1,0,10);
  if(op==='cm'&&b.cw&&C>1)b.cw.splice(R.c0,1);
  if(op==='rp'){const at=R.r1+1;b.rows.forEach((r,i)=>r.forEach((_,j)=>{const m=b.meta[i][j];if(own[i][j][0]===i&&own[i][j][1]===j&&i<at&&i+(m.rs||1)-1>=at)m.rs++}));b.rows.splice(at,0,Array(C).fill(''));b.meta.splice(at,0,Array.from({length:C},()=>({})));}
  if(op==='rm'){if(Rn<2)return;const r=R.r0;for(let j=0;j<C;j++){const [ai,aj]=own[r][j];if(aj!==j)continue;const m=b.meta[ai][aj];if(ai<r&&(m.rs||1)>1)m.rs--;else if(ai===r&&(m.rs||1)>1&&r+1<Rn){b.rows[r+1][j]=b.rows[r][j];b.meta[r+1][j]={...m,rs:m.rs-1}}}b.rows.splice(r,1);b.meta.splice(r,1);S.tsel=null}
  if(op==='cp'){const at=R.c1+1;b.rows.forEach((r,i)=>r.forEach((_,j)=>{const m=b.meta[i][j];if(own[i][j][0]===i&&own[i][j][1]===j&&j<at&&j+(m.cs||1)-1>=at)m.cs++}));b.rows.forEach(r=>r.splice(at,0,''));b.meta.forEach(r=>r.splice(at,0,{}))}
  if(op==='cm'){if(C<2)return;const c=R.c0;for(let i=0;i<Rn;i++){const [ai,aj]=own[i][c];if(ai!==i)continue;const m=b.meta[ai][aj];if(aj<c&&(m.cs||1)>1)m.cs--;else if(aj===c&&(m.cs||1)>1&&c+1<C){b.rows[i][c+1]=b.rows[i][c];b.meta[i][c+1]={...m,cs:m.cs-1}}}b.rows.forEach(r=>r.splice(c,1));b.meta.forEach(r=>r.splice(c,1));S.tsel=null}
  tnorm(b);
  if(S.tsel){const mr=b.rows.length-1,mc=b.rows[0].length-1;for(const k of ['r0','r1'])S.tsel[k]=Math.min(S.tsel[k],mr);for(const k of ['c0','c1'])S.tsel[k]=Math.min(S.tsel[k],mc)}
  S.cur=b.id;blockOp('rebuild');paintTsel();ctx();
}

/* ---------- context bar ---------- */
function ctx(){
  const c=$('#ctx'),b=S.cur&&byId(S.cur);
  if(!b){c.innerHTML='<span>點選紙上的內容開始編輯・在文字裡輸入 $…$ 會自動變成公式</span>';return syncHH()}
  const n=S.nums[b.id];
  let h=`<b>${NAMES[b.type]}${b.type==='h'?' '+b.lv:''}${n?'・第 '+n+' 題':''}</b><button class="cb" data-act="up">上移</button><button class="cb" data-act="down">下移</button><button class="cb" data-act="dup">複製</button><button class="cb" data-act="del">刪除</button><button class="cb" data-act="para">段落…</button>`;
  if(b.type==='mc')h+=`<span class="sep"></span><button class="cb" data-act="optm">選項 −</button><button class="cb" data-act="optp">選項 ＋</button><span>排列</span>${[0,1,2,3,4,5].map(v=>`<button class="cb${(b.cols||0)===v?' on':''}" data-act="cols" data-v="${v}">${v?v+' 欄':'自動'}</button>`).join('')}`;
  if(b.type==='sq')h+=`<span class="sep"></span><span>作答空間</span><button class="cb" data-act="hm">−</button><b>${b.h} cm</b><button class="cb" data-act="hp">＋</button><span class="sep"></span>${[['blank','空白'],['lines','橫線'],['grid','方格'],['box','框線']].map(([k,t])=>`<button class="cb${(b.area||'blank')===k?' on':''}" data-act="area" data-v="${k}">${t}</button>`).join('')}`;
  if(b.type==='grp')h+=`<span class="sep"></span><span>包含</span><button class="cb" data-act="grpn" data-v="-1">−</button><b>${b.n||2} 題</b><button class="cb" data-act="grpn" data-v="1">＋</button><button class="cb${b.fr!==0?' on':''}" data-act="grpfr">外框</button><input id="grpT" value="${esc(b.title||'')}" aria-label="題組標題" title="{起}、{迄} 會自動換成題號" style="width:20em">`;
  if(b.type==='grid')h+=`<span class="sep"></span><select id="grSt" aria-label="格子樣式">${Object.entries(GSTY).map(([k,t])=>`<option value="${k}"${(b.st||'tian')===k?' selected':''}>${t}</option>`).join('')}</select><input id="grT" value="${esc(b.text||'')}" placeholder="範字，注音寫在括號：花(ㄏㄨㄚ)" aria-label="範字" style="width:14em"><span>行</span><button class="cb" data-act="grn" data-k="rows" data-v="-1">−</button><b>${b.rows}</b><button class="cb" data-act="grn" data-k="rows" data-v="1">＋</button><span>列</span><button class="cb" data-act="grn" data-k="cols" data-v="-1">−</button><b>${b.cols}</b><button class="cb" data-act="grn" data-k="cols" data-v="1">＋</button><button class="cb" data-act="grfit">填滿寬度</button><span>格寬</span><select id="grSz" aria-label="格子大小">${[0.8,1,1.2,1.4,1.6,1.8,2,2.4].map(v=>`<option value="${v}"${+b.sz===v?' selected':''}>${v} cm</option>`).join('')}</select><span>描紅</span><select id="grTr" aria-label="描紅格數">${[0,1,2,3,4,5,8].map(v=>`<option value="${v}"${(b.trace|0)===v?' selected':''}>${v} 格</option>`).join('')}</select><button class="cb${b.dir!=='v'?' on':''}" data-act="grdir" data-v="h">橫式</button><button class="cb${b.dir==='v'?' on':''}" data-act="grdir" data-v="v">直式</button><button class="cb${b.flow?' on':''}" data-act="grflow" title="範字依序填滿格子（像作文稿紙），不重複描紅">連續填字</button>${Object.entries(LCOL).map(([k,v])=>`<button class="cdot${(b.lc||'r')===k?' on':''}" data-act="grlc" data-v="${k}" style="background:${v}" aria-label="格線顏色"></button>`).join('')}<select id="grFf" aria-label="範字字型"><option value="">範字字型：楷書</option>${fontOpts('any')}</select>${['l','c','r'].map(k=>`<button class="cb${(b.al||'c')===k?' on':''}" data-act="gral" data-v="${k}">${{l:'靠左',c:'置中',r:'靠右'}[k]}</button>`).join('')}`;
  if(b.type==='akt')h+=`<span class="sep"></span><span>每列</span>${[5,10,15,20].map(v=>`<button class="cb${(b.per||10)===v?' on':''}" data-act="aktper" data-v="${v}">${v} 題</button>`).join('')}<input id="aktT" value="${esc(b.title||'')}" aria-label="答案表標題" style="width:8em">`;
  if(isQ(b))h+=`<span class="sep"></span><button class="cb" data-act="layq">題號與詳解樣式…</button>`;
  if(b.type==='tbl'){const R=trect(b);h+=`<span class="sep"></span>${R?`<span>已選 ${R.r1-R.r0+1}×${R.c1-R.c0+1}</span><button class="cb" data-act="tx" data-v="r">選取＋右</button><button class="cb" data-act="tx" data-v="d">選取＋下</button>`:'<span>點儲存格選取，拖曳或 Shift 點選可選多格</span>'}<button class="cb" data-act="tm">合併</button><button class="cb" data-act="ts">分割</button><span class="sep"></span><button class="cb" data-act="rp">＋列</button><button class="cb" data-act="rm">−列</button><button class="cb" data-act="cp">＋欄</button><button class="cb" data-act="cm">−欄</button><span class="sep"></span><span>底色</span>${['','g','b','y','r'].map(k=>`<button class="cdot" data-act="tbg" data-v="${k}" style="background:${k?TBG[k]:'linear-gradient(135deg,#fff 45%,#d93025 47%,#d93025 53%,#fff 55%)'}" aria-label="底色"></button>`).join('')}<span>對齊</span>${[['l','左'],['c','中'],['r','右']].map(([k,t])=>`<button class="cb" data-act="tal" data-v="${k}">${t}</button>`).join('')}<span class="sep"></span><span>框線</span>${[['all','全框'],['outer','外框'],['three','三線表'],['none','無']].map(([k,t])=>`<button class="cb${b.bd===k?' on':''}" data-act="tbd" data-v="${k}">${t}</button>`).join('')}<button class="cb${b.head?' on':''}" data-act="head">首列粗體</button>`}
  if(b.type==='img')h+=`<span class="sep"></span><span>寬度</span><input type="range" id="imgW" min="15" max="100" step="5" value="${b.w}" aria-label="圖片寬度"><b id="imgWv">${b.w}%</b><button class="cb" data-act="img" data-re="1">換圖</button>`;
  if(b.type==='fig')h+=`<span class="sep"></span><button class="cb on" data-act="figed">編輯圖形</button><span>${b.w} × ${b.h} cm・${b.shapes.length} 個物件</span>`;
  if(b.type==='img'||b.type==='fig')h+=`<span class="sep"></span><span>位置</span>${[['c','置中'],['l','靠左文繞圖'],['r','靠右文繞圖'],['free','自由擺放']].map(([k,t])=>`<button class="cb${(b.pos||'c')===k?' on':''}" data-act="pos" data-v="${k}">${t}</button>`).join('')}<button class="cb${b.cn?' on':''}" data-act="capnum">自動編號${S.capn[b.id]?'（'+S.capn[b.id]+'）':''}</button>`;
  if(b.type==='tbl')h+=`<span class="sep"></span><span>垂直</span>${[['t','上'],['m','中'],['b','下']].map(([k,t])=>`<button class="cb" data-act="tva" data-v="${k}">${t}</button>`).join('')}<button class="cb" data-act="tdg" title="表頭斜線：第一行字放右上、換行後的字放左下">斜線</button><span>欄寬</span><button class="cb" data-act="tcw" data-v="-1">縮窄</button><button class="cb" data-act="tcw" data-v="1">加寬</button><button class="cb" data-act="tcweq">平均</button><button class="cb${b.cn?' on':''}" data-act="capnum">自動編號${S.capn[b.id]?'（'+S.capn[b.id]+'）':''}</button>`;
  if(b.type==='toc')h+=`<span class="sep"></span><span>顯示到</span>${[1,2,3].map(v=>`<button class="cb${(b.depth||2)===v?' on':''}" data-act="tocd" data-v="${v}">標題 ${v}</button>`).join('')}`;
  if(b.type==='note')h+=`<span class="sep"></span>${Object.entries(NV).map(([k,t])=>`<button class="cb${(b.v||'line')===k?' on':''}" data-act="nv" data-v="${k}">${t}</button>`).join('')}<span class="sep"></span>${Object.entries(NC).map(([k,v])=>`<button class="cdot${(b.c||'k')===k?' on':''}" data-act="nc" data-v="${k}" style="background:${v}" aria-label="框線顏色"></button>`).join('')}`;
  if(b.type==='tbox')h+=`<span class="sep"></span><button class="cb${b.bd!==0?' on':''}" data-act="tbbd">框線</button><span>底色</span>${['','g','b','y','r'].map(k=>`<button class="cdot" data-act="tbbg" data-v="${k}" style="background:${k?TBG[k]:'#fff'}" aria-label="底色"></button>`).join('')}<span>位置 ${b.x??2}, ${b.y??3} cm・寬 ${b.w||6} cm（拖曳藍色把手移動）</span>`;
  if(b.pos==='free')h+=`<span>位置 ${b.x??2}, ${b.y??3} cm（拖曳圖片移動）</span>`;
  if(b.type==='eq')h+=`<span class="sep"></span><button class="cb" data-act="eqed">編輯公式</button><button class="cb${b.num?' on':''}" data-act="eqnum">自動編號${b.num&&S.eqn[b.id]?' ('+S.eqn[b.id]+')':''}</button>`;
  if(b.type==='sec')h+=`<span class="sep"></span><span>下一頁起</span><button class="cb${b.o!=='l'?' on':''}" data-act="seco" data-v="p">直向</button><button class="cb${b.o==='l'?' on':''}" data-act="seco" data-v="l">橫向</button><button class="cb${(b.cols||1)===1?' on':''}" data-act="secc" data-v="1">單欄</button><button class="cb${b.cols===2?' on':''}" data-act="secc" data-v="2">雙欄</button>`;
  c.innerHTML=h;syncHH();
}
function syncHH(){document.documentElement.style.setProperty('--hh',(document.body.classList.contains('focus')?-14:$('#hdr').offsetHeight)+'px');tbArrows()}
function tbArrows(){const t=$('#tb'),w=$('#tbw');if(!t||!w)return;w.classList.toggle('sl',t.scrollLeft>4);w.classList.toggle('sr',t.scrollLeft+t.clientWidth<t.scrollWidth-4)}
function setUI(k,on){document.body.classList.toggle(k,on);if(k==='tbc')$('#ck-tbc').classList.toggle('on',on);if(k==='focus')$('#ck-focus').classList.toggle('on',on);try{const u=JSON.parse(localStorage.getItem('doctex.ui')||'{}');u[k]=on;localStorage.setItem('doctex.ui',JSON.stringify(u))}catch{}syncHH();later('fit',320,()=>fit())}
for(const el of [$('#tb'),$('#ctx')])el.addEventListener('wheel',e=>{if(Math.abs(e.deltaY)>Math.abs(e.deltaX)&&el.scrollWidth>el.clientWidth+2){el.scrollLeft+=e.deltaY;e.preventDefault()}},{passive:false});
$('#tb').addEventListener('scroll',tbArrows,{passive:true});
$('#tbw').addEventListener('click',e=>{const b=e.target.closest('[data-sc]');if(b){const t=$('#tb');t.scrollBy({left:+b.dataset.sc*t.clientWidth*.7,behavior:'smooth'})}});
new ResizeObserver(syncHH).observe($('#hdr'));

/* ---------- page events ---------- */
const pages=$('#pages');
pages.addEventListener('input',e=>{
  const t=e.target,el=t.closest?.('.blk');if(!el)return;
  const b=byId(el.dataset.id);
  if(t.tagName==='TEXTAREA'){b.code=t.value;grow(t);return changed()}
  if(t.classList.contains('akin')){b[t.dataset.af]=t.value.trim();drawAk(el,b);return changed()}
  const f=t.closest('[data-f]');if(!f)return;
  if(!e.isComposing)dollars(f);
  setPath(b,f.dataset.f,getRT(f));
  if(b.type==='mc'&&f.dataset.f.startsWith('opts')&&!b.cols)optCols(el,b);
  if((f.dataset.f==='exp'||f.dataset.f==='ans')&&isQ(b))drawAk(el,b);
  changed();
});
pages.addEventListener('compositionend',e=>{const f=e.target.closest?.('[data-f]');if(f&&f.isContentEditable){dollars(f);f.dispatchEvent(new Event('input',{bubbles:true}))}});
function dollars(f){
  if(!f.textContent.includes('$'))return;
  const w=document.createTreeWalker(f,NodeFilter.SHOW_TEXT);let n;
  while(n=w.nextNode()){
    const m=n.data.match(/\$([^$\n]+)\$/);if(!m)continue;
    const a=n.splitText(m.index);const rest=a.splitText(m[0].length);
    const s=document.createElement('span');s.className='m';s.dataset.tex=m[1].trim();a.replaceWith(s);renderMath(f);
    const sp=document.createTextNode('\u00a0');s.after(sp);
    const r=document.createRange();r.setStart(sp,1);r.collapse(true);const sel=getSelection();sel.removeAllRanges();sel.addRange(r);
    if(rest.data==='')rest.remove();
    return;
  }
}
pages.addEventListener('paste',e=>{
  const f=e.target.closest?.('.rt[data-f]');if(!f)return;
  const img=[...e.clipboardData.files].find(x=>x.type.startsWith('image/'));
  e.preventDefault();
  if(img){addImage(img);return}
  const html=e.clipboardData.getData('text/html');
  if(html&&!S.doc.track&&f.dataset.f!=='code'){const c=sanitize(html.replace(/<!--[\s\S]*?-->/g,'').replace(/<(\/?)(h[1-6]|p|li|tr)\b[^>]*>/gi,(m,s)=>s?'<br>':'')).replace(/^(<br>)+|(<br>)+$/g,'').replace(/(<br>){3,}/g,'<br><br>');if(c.trim()){document.execCommand('insertHTML',false,c);renderMath(f);return}}
  document.execCommand('insertText',false,e.clipboardData.getData('text/plain'));
});
pages.addEventListener('keydown',e=>{
  if(e.key==='Enter'&&e.target.classList?.contains('eq')){e.preventDefault();return openEq()}
  if(e.key==='Enter'&&e.target.classList?.contains('fgv')){e.preventDefault();return openDraw(byId(e.target.closest('.blk').dataset.id))}
  const f=e.target.closest?.('.rt[data-f]');if(!f)return;
  const el=f.closest('.blk'),b=byId(el.dataset.id);
  if(e.isComposing||e.keyCode===229)return;
  if(e.key==='Tab'&&b.type==='tbl'&&f.tagName==='TD'){e.preventDefault();const tds=[...el.querySelectorAll('td[data-r]')];const i=tds.indexOf(f)+(e.shiftKey?-1:1);if(tds[i]){tds[i].focus();caretEnd(tds[i]);S.tsel={id:b.id,r0:+tds[i].dataset.r,c0:+tds[i].dataset.c,r1:+tds[i].dataset.r,c1:+tds[i].dataset.c};paintTsel();ctx()}else if(!e.shiftKey){tableOp(b,'rp')}return}
  if((b.type==='p'||b.type==='h')&&f.dataset.f==='text'){
    const sel=getSelection();if(!sel.rangeCount)return;const r=sel.getRangeAt(0);
    if(e.key==='Enter'&&!e.shiftKey){
      const n=r.startContainer;if((n.nodeType===1?n:n.parentElement).closest('li'))return;
      e.preventDefault();r.deleteContents();
      const t=document.createRange();t.setStart(r.startContainer,r.startOffset);t.setEnd(f,f.childNodes.length);
      const box=document.createElement('div');box.append(t.extractContents());
      b.text=getRT(f);
      const nb=blank('p');if(b.type==='p'){nb.align=b.align;if(b.st)nb.st=b.st;if(b.ps)nb.ps=structuredClone(b.ps)}nb.text=getRT(box);
      insert(nb,b.id);const ne=S.els.get(nb.id).querySelector('.rt');ne.focus();const c=document.createRange();c.setStart(ne,0);c.collapse(true);sel.removeAllRanges();sel.addRange(c);
      return;
    }
    if(e.key==='Backspace'&&r.collapsed){
      const pre=document.createRange();pre.selectNodeContents(f);pre.setEnd(r.startContainer,r.startOffset);
      if(pre.toString()===''&&!pre.cloneContents().querySelector('.m,.bl')){
        const i=idx(b.id),prev=S.doc.blocks[i-1];
        if(!prev||(prev.type!=='p'&&prev.type!=='h')){if(!f.textContent&&!f.querySelector('.m,.bl')&&prev){e.preventDefault();blockOp('del')}return}
        e.preventDefault();
        const pf=S.els.get(prev.id).querySelector('.rt');
        if(pf.lastChild?.nodeName==='BR')pf.lastChild.remove();
        const lastNode=pf.lastChild;
        const tmp=document.createElement('div');setRT(tmp,b.text);pf.append(...tmp.childNodes);
        prev.text=getRT(pf);
        S.doc.blocks.splice(i,1);el.remove();S.els.delete(b.id);
        S.cur=prev.id;mark();pf.focus();
        const c=document.createRange();if(lastNode)c.setStartAfter(lastNode);else c.setStart(pf,0);c.collapse(true);sel.removeAllRanges();sel.addRange(c);
        changed(true);paginate();return;
      }
    }
  }
});
pages.addEventListener('pointerdown',e=>{
  const td=e.target.closest('td[data-r]');if(!td){if(!e.target.closest('#ctx'))S.tsel=null;paintTsel();return}
  const id=td.closest('.blk').dataset.id,r=+td.dataset.r,c=+td.dataset.c;
  if(e.shiftKey&&S.tsel?.id===id){S.tsel.r1=r;S.tsel.c1=c;e.preventDefault()}else S.tsel={id,r0:r,c0:c,r1:r,c1:c};
  S.tdrag=true;paintTsel();if(S.cur===id)ctx();
});
pages.addEventListener('pointerover',e=>{
  if(!S.tdrag||!(e.buttons&1))return;const td=e.target.closest('td[data-r]');if(!td||td.closest('.blk').dataset.id!==S.tsel?.id)return;
  const r=+td.dataset.r,c=+td.dataset.c;if(S.tsel.r1!==r||S.tsel.c1!==c){S.tsel.r1=r;S.tsel.c1=c;paintTsel();ctx()}
});
document.addEventListener('pointerup',()=>{if(S.tdrag){S.tdrag=false;if(S.tsel&&(S.tsel.r0!==S.tsel.r1||S.tsel.c0!==S.tsel.c1)){getSelection().removeAllRanges()}ctx()}if(S.painter)setTimeout(applyPainter,0)});
pages.addEventListener('click',e=>{
  const m=e.target.closest('.m');
  if(m){openMath({span:m,field:m.closest('.rt')},m.dataset.k==='ce'?'c':'m',m.dataset.tex);return}
  const bl=e.target.closest('.bl');
  if(bl){openBlank({span:bl,field:bl.closest('.rt')});return}
  const ab=e.target.closest('.ab');
  const pl=e.target.closest('.pjl');if(pl&&!pl.closest('.pjmid')){const ta=pl.parentElement.querySelector('textarea');if(ta){ta.hidden=!ta.hidden;if(!ta.hidden){grow?.(ta);ta.focus()}later('pg',60,paginate)}return}
  if(ab){const blk=ab.closest('.blk'),b=byId(blk.dataset.id),v=ab.dataset.a;
    if(ab.dataset.mt){b.multi=!b.multi;if(!b.multi&&String(b.ans||'').length>1)b.ans=b.ans[0]}
    else if(b.type==='mc'&&b.multi){const st=new Set(b.ans||'');st.has(v)?st.delete(v):st.add(v);b.ans=[...L].filter(c=>st.has(c)).join('')}
    else b.ans=b.ans===v?'':v;
    ab.parentElement.querySelectorAll('.ab').forEach(x=>x.classList.toggle('on',x.dataset.mt?!!b.multi:!!x.dataset.a&&String(b.ans||'').includes(x.dataset.a)));
    drawAk(blk,b);$$('#pages .t-akt').forEach(x=>drawAkt(x,byId(x.dataset.id)));changed()}
  const blk=e.target.closest('.blk');if(blk&&S.cur!==blk.dataset.id){S.cur=blk.dataset.id;mark();ctx()}
});
pages.addEventListener('dblclick',e=>{
  const q=e.target.closest('.eq');if(q){S.cur=q.closest('.blk').dataset.id;return openEq()}
  const g=e.target.closest('.fgv');if(g){S.cur=g.closest('.blk').dataset.id;openDraw(byId(S.cur))}
});
document.addEventListener('focusin',e=>{const blk=e.target.closest?.('.blk');if(blk&&S.cur!==blk.dataset.id){S.cur=blk.dataset.id;mark();ctx()}});
document.addEventListener('selectionchange',()=>{const s=getSelection();if(s.rangeCount){const n=s.anchorNode;const el=n&&(n.nodeType===1?n:n.parentElement);if(el?.closest?.('#pages .rt[data-f]'))S.range=s.getRangeAt(0).cloneRange()}});
$('#ws').addEventListener('dragover',e=>{if(e.dataTransfer.types.includes('Files'))e.preventDefault()});
$('#ws').addEventListener('drop',e=>{
  const fs=[...e.dataTransfer.files];if(!fs.length)return;e.preventDefault();
  const blk=e.target.closest?.('.blk');if(blk){S.cur=blk.dataset.id;mark()}
  for(const f of fs){if(f.type.startsWith('image/'))addImage(f);else if(/\.(ttf|otf)$/i.test(f.name))addFont(f);else if(/\.(tex|zip)$/i.test(f.name))importTex(f);else if(/\.docx$/i.test(f.name))importDocx(f);else toast('不支援這種檔案：'+f.name)}
});

/* ---------- inline formatting ---------- */
function restoreRange(){if(!S.range)return false;const n=S.range.startContainer;const f=(n.nodeType===1?n:n.parentElement)?.closest('.rt[data-f]');if(!f||!f.isConnected)return false;f.focus({preventScroll:true});const s=getSelection();s.removeAllRanges();s.addRange(S.range);return f}
function exec(cmd,val){
  const f=restoreRange();if(!f)return toast('先在文字裡點一下，再套用格式');
  document.execCommand('styleWithCSS',false,false);document.execCommand(cmd,false,val);
  f.dispatchEvent(new Event('input',{bubbles:true}));
}
function wrapFx(attr,val){
  const f=restoreRange();if(!f)return toast('先選取要套用的文字');
  if(getSelection().isCollapsed)return toast('先選取要套用的文字');
  document.execCommand('styleWithCSS',false,false);document.execCommand('fontName',false,'zzfx');
  const made=[];
  f.querySelectorAll('font[face="zzfx"]').forEach(el=>{
    const s=document.createElement('span');s.className='fx';if(val)s.dataset[attr]=val;
    s.append(...el.childNodes);el.replaceWith(s);
    s.querySelectorAll('span.fx').forEach(n=>{delete n.dataset[attr];if(!n.dataset.ff&&!n.dataset.fs&&!n.dataset.hl&&!n.dataset.e)n.replaceWith(...n.childNodes)});
    if(!val){const a=s.firstChild,z=s.lastChild;s.replaceWith(...s.childNodes);if(a)made.push(a,z)}else made.push(s,s);
  });
  f.querySelectorAll('font:not([color])').forEach(el=>el.replaceWith(...el.childNodes));
  renderMath(f);
  if(made.length){const r=document.createRange();r.setStartBefore(made[0]);r.setEndAfter(made.at(-1));const sel=getSelection();sel.removeAllRanges();sel.addRange(r);S.range=r.cloneRange()}
  f.dispatchEvent(new Event('input',{bubbles:true}));
}
function clearFmt(){
  const f=restoreRange();if(!f)return toast('先選取要清除格式的文字');
  wrapFx('ff','');restoreRange();wrapFx('fs','');restoreRange();wrapFx('hl','');restoreRange();wrapFx('e','');restoreRange();
  document.execCommand('removeFormat');f.dispatchEvent(new Event('input',{bubbles:true}));
}
function capFmt(){
  const f=restoreRange(),inl={};
  if(f){for(const k of ['bold','italic','underline','superscript','subscript'])if(document.queryCommandState(k))inl[k]=1;
    let el=S.range.startContainer;el=el.nodeType===1?el:el.parentElement;
    while(el&&el!==f){if(el.tagName==='FONT'&&el.getAttribute('color')&&!inl.c)inl.c=el.getAttribute('color');if(el.classList?.contains('fx'))for(const k of ['ff','fs','hl','e'])if(el.dataset[k]&&!inl[k])inl[k]=el.dataset[k];el=el.parentElement}}
  const b=S.cur&&byId(S.cur);
  return{inl,blk:b?{ps:structuredClone(b.ps||{}),align:b.align||'',st:b.st,type:b.type}:null};
}
function applyPainter(){
  const P=S.painter;if(!P)return;const s=getSelection();if(!s.rangeCount)return;
  const n=s.anchorNode,el=n&&(n.nodeType===1?n:n.parentElement),f=el?.closest?.('#pages .rt[data-f]');if(!f)return;
  S.painter=null;$('#fpBtn').classList.remove('on');
  S.range=s.getRangeAt(0).cloneRange();
  if(!s.isCollapsed){
    clearFmt();
    for(const k of ['ff','fs','hl','e'])if(P.inl[k]){restoreRange();wrapFx(k,P.inl[k])}
    for(const k of ['bold','italic','underline','superscript','subscript'])if(P.inl[k])exec(k);
    if(P.inl.c)exec('foreColor',P.inl.c);
  }
  const blk=f.closest('.blk'),b=byId(blk.dataset.id);
  if(P.blk&&b){b.ps=structuredClone(P.blk.ps);if((b.type==='p'||b.type==='h')&&(P.blk.type==='p'||P.blk.type==='h')){b.align=P.blk.align;if(b.type==='p'&&P.blk.type==='p'){if(P.blk.st)b.st=P.blk.st;else delete b.st}}S.cur=b.id;blockOp('rebuild')}
  toast('已套用格式');
}
function insertAtCaret(node){
  const f=restoreRange();if(!f)return null;
  const r=S.range;r.deleteContents();r.insertNode(node);
  const sp=document.createTextNode('\u00a0');node.after(sp);
  const c=document.createRange();c.setStart(sp,1);c.collapse(true);const sel=getSelection();sel.removeAllRanges();sel.addRange(c);S.range=c.cloneRange();
  renderMath(f);f.dispatchEvent(new Event('input',{bubbles:true}));return f;
}


/* ---------- 數學式解析（給函數繪圖用，安全不使用 eval） ---------- */
const MFN={sin:Math.sin,cos:Math.cos,tan:Math.tan,cot:x=>1/Math.tan(x),sec:x=>1/Math.cos(x),csc:x=>1/Math.sin(x),asin:Math.asin,acos:Math.acos,atan:Math.atan,arcsin:Math.asin,arccos:Math.acos,arctan:Math.atan,sinh:Math.sinh,cosh:Math.cosh,tanh:Math.tanh,sqrt:Math.sqrt,cbrt:Math.cbrt,abs:Math.abs,ln:Math.log,log:Math.log10,log2:Math.log2,log10:Math.log10,exp:Math.exp,floor:Math.floor,ceil:Math.ceil,round:Math.round,sign:Math.sign,sgn:Math.sign};
function mathTok(s){
  s=String(s).replace(/[−–—]/g,'-').replace(/[×·∙]/g,'*').replace(/÷/g,'/').replace(/π/g,'pi').replace(/θ/g,'t').replace(/²/g,'^2').replace(/³/g,'^3').replace(/\s+/g,' ').replace(/\\left|\\right/g,'').replace(/\\cdot|\\times/g,'*').replace(/\\frac\{([^{}]*)\}\{([^{}]*)\}/g,'(($1)/($2))').replace(/\\sqrt\{([^{}]*)\}/g,'sqrt($1)').replace(/\\(pi|theta)/g,(m,g)=>g==='pi'?'pi':'t').replace(/\\([a-z]+)/g,'$1').replace(/[{]/g,'(').replace(/[}]/g,')');
  const T=[];let i=0;
  while(i<s.length){const c=s[i];
    if(c===' '){i++;continue}
    if(/[0-9.]/.test(c)){let j=i;while(j<s.length&&/[0-9.]/.test(s[j]))j++;T.push({t:'n',v:parseFloat(s.slice(i,j))});i=j;continue}
    if(/[a-zA-Z_]/.test(c)){let j=i;while(j<s.length&&/[a-zA-Z0-9_]/.test(s[j]))j++;let w=s.slice(i,j).replace(/_/g,'');
      // split glued names like "2xsin" → handled by greedy match of known names
      while(w){const f=Object.keys(MFN).concat(['pi','e','x','t','y']).sort((a,b)=>b.length-a.length).find(k=>w.startsWith(k));if(!f){T.push({t:'id',v:w[0]});w=w.slice(1);continue}T.push({t:MFN[f]?'f':'id',v:f});w=w.slice(f.length)}
      i=j;continue}
    if(c==='√'){T.push({t:'f',v:'sqrt'});i++;continue}
    if('+-*/^(),|!'.includes(c)){T.push({t:c});i++;continue}
    throw new Error('看不懂「'+c+'」');
  }
  return T;
}
function mathCompile(src,vars=['x']){
  const T=mathTok(src);let p=0,absD=0;const pk=()=>T[p],nx=()=>T[p++];
  const startsPrim=t=>t&&(t.t==='n'||t.t==='id'||t.t==='f'||t.t==='('||(t.t==='|'&&absD===0));
  const expr=()=>{let a=term();while(pk()&&(pk().t==='+'||pk().t==='-')){const o=nx().t,b=term(),A=a;a=o==='+'?e=>A(e)+b(e):e=>A(e)-b(e)}return a};
  const term=()=>{let a=unary();for(;;){const t=pk();if(t&&(t.t==='*'||t.t==='/')){nx();const b=unary(),A=a;a=t.t==='*'?e=>A(e)*b(e):e=>A(e)/b(e)}else if(startsPrim(t)){const b=power(),A=a;a=e=>A(e)*b(e)}else break}return a};
  const unary=()=>{const t=pk();if(t&&t.t==='-'){nx();const a=unary();return e=>-a(e)}if(t&&t.t==='+'){nx();return unary()}return power()};
  const power=()=>{const a=postfix();if(pk()&&pk().t==='^'){nx();const b=unary();return e=>Math.pow(a(e),b(e))}return a};
  const fact=n=>{if(n<0||n%1)return NaN;let r=1;for(let k=2;k<=n;k++)r*=k;return r};
  const postfix=()=>{let a=prim();while(pk()&&pk().t==='!'){nx();const A=a;a=e=>fact(A(e))}return a};
  const prim=()=>{const t=nx();if(!t)throw new Error('算式不完整');
    if(t.t==='n'){const v=t.v;return()=>v}
    if(t.t==='id'){if(t.v==='pi')return()=>Math.PI;if(t.v==='e')return()=>Math.E;if(vars.includes(t.v)){const k=t.v;return e=>e[k]}throw new Error('不認得「'+t.v+'」')}
    if(t.t==='f'){const f=MFN[t.v];let pw=null;if(pk()&&pk().t==='^'){nx();pw=postfix()}let a;if(pk()&&pk().t==='('){nx();a=expr();if(!pk()||pk().t!==')')throw new Error('少了右括號');nx()}else a=power();return pw?e=>Math.pow(f(a(e)),pw(e)):e=>f(a(e))}
    if(t.t==='('){const a=expr();if(!pk()||pk().t!==')')throw new Error('少了右括號');nx();return a}
    if(t.t==='|'){absD++;const a=expr();absD--;if(!pk()||pk().t!=='|')throw new Error('絕對值少了一個 |');nx();return e=>Math.abs(a(e))}
    throw new Error('算式有誤');
  };
  const f=expr();if(p<T.length)throw new Error('算式有多餘的部分');return f;
}
function parsePlot(e){
  let s=String(e||'').trim();if(!s)return null;
  let m;
  if((m=s.match(/^\(?\s*(-?[\d.]+)\s*,\s*(-?[\d.]+)\s*\)?\s*([^\d\s,()].*)?$/))&&!/[a-z]/i.test(s.replace(/[A-Za-z]+$/,'').replace(/^[^(]*\(/,'(').replace(/\).*$/,')')))return{k:'pt',x:+m[1],y:+m[2],lab:(m[3]||'').trim()};
  if((m=s.match(/^\(\s*(.+)\s*,\s*(.+)\s*\)$/)))return{k:'par',fx:mathCompile(m[1],['t']),fy:mathCompile(m[2],['t'])};
  if((m=s.match(/^r\s*=\s*(.+)$/i)))return{k:'pol',fr:mathCompile(m[1],['t'])};
  if((m=s.match(/^x\s*=\s*(.+)$/i))){if(/y/.test(m[1]))return{k:'xf',f:mathCompile(m[1],['y'])};const v=mathCompile(m[1],[])({});return{k:'vl',x:v}}
  if((m=s.match(/^(?:y|f\s*\(\s*x\s*\))\s*([<>]=?|=)\s*(.+)$/i)))return{k:'fn',f:mathCompile(m[2],['x']),ineq:m[1]==='='?'':m[1]};
  return{k:'fn',f:mathCompile(s,['x']),ineq:''};
}
function niceStep(span,target=8){const raw=span/target,p=Math.pow(10,Math.floor(Math.log10(raw))),n=raw/p;return(n<1.5?1:n<3?2:n<7?5:10)*p}
const fmtN=v=>{const r=Math.round(v*1e6)/1e6;return(r<0?'−':'')+String(Math.abs(r))};
function plotPrims(s){
  const [x0,x1]=s.xr,[y0,y1]=s.yr,W=s.w,H=s.h,X=u=>s.x+(u-x0)/(x1-x0)*W,Y=v=>s.y+(v-y0)/(y1-y0)*H,o=[];
  const sx=s.xs||niceStep(x1-x0),sy=s.ys||niceStep(y1-y0);
  if(s.grid!==0){for(let u=Math.ceil(x0/sx)*sx;u<=x1+1e-9;u+=sx)o.push({p:'poly',pts:[[X(u),s.y],[X(u),s.y+H]],c:'gr',lw:1,fill:'none',dash:0,thin:1});for(let v=Math.ceil(y0/sy)*sy;v<=y1+1e-9;v+=sy)o.push({p:'poly',pts:[[s.x,Y(v)],[s.x+W,Y(v)]],c:'gr',lw:1,fill:'none',thin:1})}
  const ax=y0<=0&&y1>=0?Y(0):s.y,ay=x0<=0&&x1>=0?X(0):s.x;
  o.push({p:'poly',pts:[[s.x-.1,ax],[s.x+W+.25,ax]],arrow:1,c:'dk',lw:1,fill:'none'},{p:'poly',pts:[[ay,s.y-.1],[ay,s.y+H+.25]],arrow:1,c:'dk',lw:1,fill:'none'});
  o.push({p:'text',x:s.x+W+.3,y:ax-.25,t:'$'+(s.axl?.[0]||'x')+'$',sz:1,c:'dk'},{p:'text',x:ay+.25,y:s.y+H+.3,t:'$'+(s.axl?.[1]||'y')+'$',sz:1,c:'dk'});
  if(s.ticks!==0){const tk=.08;
    for(let u=Math.ceil(x0/sx)*sx;u<=x1+1e-9;u+=sx){if(Math.abs(u)<1e-9)continue;o.push({p:'poly',pts:[[X(u),ax-tk],[X(u),ax+tk]],c:'dk',lw:1,fill:'none'},{p:'text',x:X(u),y:ax-.28,t:'$'+fmtN(u).replace('−','-')+'$',sz:1,c:'dk'})}
    for(let v=Math.ceil(y0/sy)*sy;v<=y1+1e-9;v+=sy){if(Math.abs(v)<1e-9)continue;o.push({p:'poly',pts:[[ay-tk,Y(v)],[ay+tk,Y(v)]],c:'dk',lw:1,fill:'none'},{p:'text',x:ay-.3-.06*String(fmtN(v)).length,y:Y(v),t:'$'+fmtN(v).replace('−','-')+'$',sz:1,c:'dk'})}
    if(ax!==s.y||ay!==s.x)o.push({p:'text',x:ay-.22,y:ax-.24,t:'$O$',sz:1,c:'dk'});}
  const inY=v=>v>=y0-1e-9&&v<=y1+1e-9,inX=u=>u>=x0-1e-9&&u<=x1+1e-9;
  const runs=(pts)=>{const segs=[];let cur=[];for(let i=0;i<pts.length;i++){const p=pts[i];const ok=p&&isFinite(p[0])&&isFinite(p[1])&&inY(p[1])&&inX(p[0]);if(ok){if(!cur.length&&i>0&&pts[i-1]&&isFinite(pts[i-1][1])){const q=pts[i-1],yb=q[1]>y1?y1:y0;if(isFinite(q[1])&&!inY(q[1])&&Math.abs(q[1]-p[1])<(y1-y0)*3){const t=(yb-q[1])/(p[1]-q[1]);cur.push([q[0]+t*(p[0]-q[0]),yb])}}cur.push(p)}else{if(cur.length&&p&&isFinite(p[1])&&Math.abs(p[1]-cur.at(-1)[1])<(y1-y0)*3&&!inY(p[1])){const q=cur.at(-1),yb=p[1]>y1?y1:y0,t=(yb-q[1])/(p[1]-q[1]);cur.push([q[0]+t*(p[0]-q[0]),yb])}if(cur.length>1)segs.push(cur);cur=[]}}if(cur.length>1)segs.push(cur);return segs};
  (s.fns||[]).forEach((F,i)=>{let P;try{P=parsePlot(F.e)}catch{return}if(!P)return;const c=F.c||['bl','rd','dk','gr'][i%4],st={c,lw:F.lw||2,dash:F.dash,fill:'none'};
    let pts=[];const N=400;
    if(P.k==='fn'){const a=F.d0??x0,b=F.d1??x1;for(let k=0;k<=N;k++){const u=a+(b-a)*k/N;let v;try{v=P.f({x:u})}catch{v=NaN}pts.push([u,v])}
      for(let k=1;k<pts.length;k++){const a2=pts[k-1][1],b2=pts[k][1];if(isFinite(a2)&&isFinite(b2)&&Math.abs(b2-a2)>(y1-y0)*.9&&Math.sign(a2)!==Math.sign(b2))pts.splice(k,0,[NaN,NaN]),k++}
      if(P.ineq){const top=P.ineq[0]==='>',area=[];for(const [u,v] of pts)if(isFinite(v))area.push([u,Math.max(y0,Math.min(y1,v))]);if(area.length>1){const poly=[...area.map(([u,v])=>[X(u),Y(v)]),[X(area.at(-1)[0]),Y(top?y1:y0)],[X(area[0][0]),Y(top?y1:y0)]];o.push({p:'poly',pts:poly,closed:1,ns:1,fill:F.c==='rd'?'f4':F.c==='gr'?'f1':'f2',fop:.55,c})}st.dash=!P.ineq.includes('=')}}
    else if(P.k==='xf'){for(let k=0;k<=N;k++){const v=y0+(y1-y0)*k/N;let u;try{u=P.f({y:v})}catch{u=NaN}pts.push([u,v])}}
    else if(P.k==='par'||P.k==='pol'){const a=F.t0??0,b=F.t1??(2*Math.PI);for(let k=0;k<=N;k++){const t=a+(b-a)*k/N;let u,v;try{if(P.k==='par'){u=P.fx({t});v=P.fy({t})}else{const r=P.fr({t});u=r*Math.cos(t);v=r*Math.sin(t)}}catch{u=v=NaN}pts.push([u,v])}}
    else if(P.k==='vl'){pts=[[P.x,y0],[P.x,y1]]}
    else if(P.k==='pt'){if(inX(P.x)&&inY(P.y)){o.push({p:'ell',cx:X(P.x),cy:Y(P.y),rx:.06,ry:.06,c,lw:1,fill:c==='rd'?'rdf':'k'});if(P.lab)o.push({p:'text',x:X(P.x)+.25,y:Y(P.y)+.25,t:/^[A-Za-z]'?\d*$/.test(P.lab)?'$'+P.lab+'$':P.lab,sz:1,c})}if(F.guide!==0&&inX(P.x)&&inY(P.y)){o.push({p:'poly',pts:[[X(P.x),Y(P.y)],[X(P.x),ax]],c:'gr',lw:1,dash:1,fill:'none'},{p:'poly',pts:[[X(P.x),Y(P.y)],[ay,Y(P.y)]],c:'gr',lw:1,dash:1,fill:'none'})}return}
    for(const seg of runs(pts))o.push({p:'poly',pts:seg.map(([u,v])=>[r2(X(u)),r2(Y(v))]),...st});
    if(F.lab){const vis=runs(pts).at(-1);if(vis){const q=vis.at(-1);o.push({p:'text',x:X(q[0])-.2,y:Y(q[1])+.3,t:F.lab,sz:1,c})}}
  });
  return o;
}
/* ---------- 練習格（生字簿、注音、稿紙、英文四線…） ---------- */
const GSTY={tian:'田字格',mi:'米字格',jiu:'九宮格',hui:'回宮格',fang:'方格',zy:'生字格＋注音',bpmf:'注音練習格',gao:'作文稿紙',en:'英文四線格',calc:'數學計算格',dot:'點格紙',line:'橫線（造句）'};
const LCOL={r:'#d9534f',g:'#3f9b5f',b:'#3d74c4',k:'#8a8a8a'};
const TONES='ˊˇˋ˙';
function gChars(t){const o=[],a=[...String(t||'').replace(/\s+/g,'')];for(let i=0;i<a.length;i++){const c=a[i];if(c==='('||c==='（'){let j=i+1,z='';while(j<a.length&&a[j]!==')'&&a[j]!=='）')z+=a[j++];if(o.length)o.at(-1).z=z;i=j;continue}o.push({c,z:''})}return o}
function gridGeo(b){
  const a=+b.sz||1.5,st=b.st||'tian',R=Math.max(1,b.rows|0),C=Math.max(1,b.cols|0),L=[],T=[],D=[];
  const zw=st==='zy'?a*.42:0,cw=a+zw,gap=st==='gao'?a*.32:st==='en'?a*.45:0;
  const ln=(x1,y1,x2,y2,w=.4,d=0)=>L.push({x1,y1,x2,y2,w,d});
  const box=(x,y,w,h,wd=.8)=>{ln(x,y,x+w,y,wd);ln(x+w,y,x+w,y+h,wd);ln(x,y+h,x+w,y+h,wd);ln(x,y,x,y+h,wd)};
  if(st==='line'){for(let r=0;r<R;r++){const y=(r+1)*a;ln(0,y,C*a,y,.6)}return{W:C*a,H:R*a,L,T,D}}
  if(st==='en'){const h=a;for(let r=0;r<R;r++){const y0=r*(h+gap);ln(0,y0,C*a,y0,.5);ln(0,y0+h/3,C*a,y0+h/3,.4,1);ln(0,y0+2*h/3,C*a,y0+2*h/3,.8);ln(0,y0+h,C*a,y0+h,.5)}
    const ch=gChars(b.text);let k=0;for(let r=0;r<R&&k<1;r++){} 
    if(b.text){const s=String(b.text);T.push({x:.15,y:2*a/3,s,fs:a*.66*28.35,an:'w',op:1,lat:1,bl:1});if(b.trace)for(let r=1;r<=Math.min(b.trace,R-1);r++)T.push({x:.15,y:r*(h+gap)+2*h/3,s,fs:a*.66*28.35,an:'w',op:.28,lat:1,bl:1})}
    return{W:C*a,H:R*h+(R-1)*gap,L,T,D}}
  if(st==='dot'){for(let r=0;r<=R;r++)for(let c=0;c<=C;c++)D.push({x:c*a,y:r*a});return{W:C*a,H:R*a,L,T,D}}
  if(st==='calc'){for(let r=0;r<=R;r++)ln(0,r*a,C*a,r*a,r%5===0||r===R?.6:.35);for(let c=0;c<=C;c++)ln(c*a,0,c*a,R*a,c%5===0||c===C?.6:.35)}
  const cell=(x,y)=>{
    if(st==='calc')return;
    const w=st==='bpmf'?a*.78:a;box(x,y,w,a,st==='gao'?.5:.8);
    const h2=a/2,m=w/2;
    if(st==='tian'||st==='mi'||st==='zy'||st==='hui'){ln(x+m,y,x+m,y+a,.35,1);ln(x,y+h2,x+w,y+h2,.35,1)}
    if(st==='mi'){ln(x,y,x+w,y+a,.35,1);ln(x+w,y,x,y+a,.35,1)}
    if(st==='jiu'){for(const f of [1/3,2/3]){ln(x+w*f,y,x+w*f,y+a,.35,1);ln(x,y+a*f,x+w,y+a*f,.35,1)}}
    if(st==='hui'){const q=a*.22;box(x+q,y+q,w-2*q,a-2*q,.35)}
    if(st==='zy'){box(x+a,y,zw,a,.8);ln(x+a+zw*.7,y,x+a+zw*.7,y+a,.3,1)}
    if(st==='bpmf'){ln(x+w*.72,y,x+w*.72,y+a,.3,1)}
  };
  const v=b.dir==='v',ch=gChars(b.text),tr=Math.max(0,b.trace|0);
  const cellW=st==='bpmf'?a*.78:cw,W=v?C*(cellW+gap)-gap:C*cellW,H=v?R*a:R*a+(R-1)*gap;
  const pos=(r,c)=>v?[W-(c+1)*cellW-c*gap,r*a]:[c*cellW,r*(a+gap)];
  for(let r=0;r<R;r++)for(let c=0;c<C;c++){const [x,y]=pos(r,c);cell(x,y)}
  if(st==='gao'){for(let k=1;k<(v?C:R);k++){if(v){const x=W-k*cellW-(k-1)*gap-gap;box(x,0,gap,H,.3)}}}
  const put=(r,c,o,op)=>{const [x,y]=pos(r,c);const lat=/^[\x20-\x7e]$/.test(o.c);
    if(st==='bpmf'){T.push({x:x+a*.39*.92,y:y+a/2,s:o.c,fs:a*.6*28.35,op,bp:1});return}
    if(/^[，。、；：？！,.;:?!]$/.test(o.c)&&st==='gao'){T.push({x:x+a*.32,y:y+a*.68,s:o.c,fs:a*.6*28.35,op,lat});return}
    T.push({x:x+a/2,y:y+a/2,s:o.c,fs:a*(lat?.6:.74)*28.35,op,lat});
    if(st==='zy'&&o.z){const zs=[...o.z].filter(c=>!TONES.includes(c)),tn=[...o.z].find(c=>TONES.includes(c)),f=Math.min(zw*.8,a*.9/Math.max(2.6,zs.length+(tn==='˙'?.6:0)));
      let y0=y+a/2-(zs.length*f)/2+f/2;if(tn==='˙'){T.push({x:x+a+zw*.36,y:y0-f*.15,s:'˙',fs:f*28.35,op,bp:1});y0+=f*.45}
      zs.forEach((z,i)=>T.push({x:x+a+zw*.36,y:y0+i*f,s:z,fs:f*.95*28.35,op,bp:1}));
      if(tn&&tn!=='˙')T.push({x:x+a+zw*.84,y:y0+(zs.length-1)*f-f*.25,s:tn,fs:f*.8*28.35,op,bp:1})}
  };
  if(st==='gao'||b.flow){let k=0;outer:for(let r=0;r<(v?C:R);r++)for(let c=0;c<(v?R:C);c++){if(k>=ch.length)break outer;v?put(c,r,ch[k++],1):put(r,c,ch[k++],1)}}
  else ch.forEach((o,i)=>{if(v){if(i>=C)return;for(let r=0;r<=tr&&r<R;r++)put(r,i,o,r?.3:1)}else{if(i>=R)return;for(let c=0;c<=tr&&c<C;c++)put(i,c,o,c?.3:1)}});
  return{W,H,L,T,D};
}
function gridFont(b){if(b.ff&&isFont(b.ff))return famCSS(b.ff);gfLoad('g:iansui');return '"Iansui","BiauKai","DFKai-SB","Kaiti TC",'+cssFont()}
function gridSVG(b,plain){
  const g=gridGeo(b),P=37.795,col=LCOL[b.lc||'r'],pad=.5;if(g.T.some(t=>t.lat))gfLoad('g:klee');
  const X=v=>((v*P)+pad).toFixed(2);
  let s=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${(g.W*P+2*pad).toFixed(1)} ${(g.H*P+2*pad).toFixed(1)}" width="${(g.W*P+2*pad).toFixed(1)}" height="${(g.H*P+2*pad).toFixed(1)}">`;
  for(const l of g.L)s+=`<line x1="${X(l.x1)}" y1="${X(l.y1)}" x2="${X(l.x2)}" y2="${X(l.y2)}" stroke="${col}" stroke-width="${(l.w*1.333).toFixed(2)}"${l.d?' stroke-dasharray="3 2.5"':''}/>`;
  for(const d of g.D)s+=`<circle cx="${X(d.x)}" cy="${X(d.y)}" r="1.2" fill="${col}"/>`;
  const ff=plain?'Noto Serif TC,serif':gridFont(b).replace(/"/g,"'");
  for(const t of g.T)s+=`<text x="${X(t.x)}" y="${X(t.y)}" font-size="${(t.fs*1.333).toFixed(1)}" text-anchor="${t.an==='w'?'start':'middle'}" dominant-baseline="${t.bl?'alphabetic':'central'}" fill="#1d1d1f" fill-opacity="${t.op}" font-family="${t.lat?'Klee One,Comic Sans MS,'+ff:ff}">${esc(t.s)}</text>`;
  return{svg:s+'</svg>',w:g.W+.03,h:g.H+.03};
}
function gridTikz(b){
  const g=gridGeo(b),col=(LCOL[b.lc||'r']).slice(1).toUpperCase(),f=v=>String(r2(v));
  const F=fcs(isFont(b.ff)?b.ff:'g:iansui'),FL=fcs('g:klee');
  const o=[`{\\definecolor{gridc}{HTML}{${col}}\\begin{tikzpicture}[x=1cm,y=-1cm,line cap=butt]`];
  for(const l of g.L)o.push(`\\draw[gridc,line width=${l.w}pt${l.d?',dash pattern=on 2.2pt off 1.8pt':''}] (${f(l.x1)},${f(l.y1)}) -- (${f(l.x2)},${f(l.y2)});`);
  for(const d of g.D)o.push(`\\fill[gridc] (${f(d.x)},${f(d.y)}) circle (0.9pt);`);
  for(const t of g.T)o.push(`\\node[anchor=${t.bl?'base west':t.an==='w'?'west':'center'},inner sep=0,text opacity=${t.op},font=\\fontsize{${r2(t.fs)}pt}{${r2(t.fs)}pt}\\selectfont ${t.lat&&b.st==='en'?FL:F}] at (${f(t.x)},${f(t.y)}) {${et(t.s)}};`);
  o.push('\\end{tikzpicture}}');return o.join('\n');
}
function gridFit(b,el){const pw=(el?.closest('.col')||el?.closest('.pb'))?.clientWidth||600;const a=+b.sz||1.5,st=b.st,cw=st==='zy'?a*1.42:st==='bpmf'?a*.78:a;const avail=pw/37.795-.1;if(b.dir==='v'){const gap=st==='gao'?a*.32:0;b.cols=Math.max(1,Math.floor((avail+gap)/(cw+gap)))}else b.cols=Math.max(1,Math.floor(avail/cw))}
function drawGrid(el,b){const h=el.querySelector('.grdv');const g=gridSVG(b);h.innerHTML=g.svg;const sv=h.firstChild;sv.style.width=(g.w*37.795)+'px';sv.style.height='auto';sv.style.maxWidth='100%'}

/* ---------- 版本紀錄、統計、整包備份、離線 ---------- */
async function verSave(label,force){
  if(!S.idb||!S.doc)return;const now=Date.now(),data=JSON.stringify(S.doc);
  try{const vs=(await all('docs')).filter(r=>r.ver&&r.doc===S.doc.id).sort((a,b)=>b.updated-a.updated);
    if(!force&&vs[0]&&(now-vs[0].updated<10*60*1000||vs[0].data===data))return;
    if(vs[0]&&vs[0].data===data&&force){toast('內容沒有變動，不用另存版本');return}
    await put('docs',{id:`ver:${S.doc.id}:${now}`,ver:1,doc:S.doc.id,title:S.doc.title||'未命名文件',label:label||'自動保存',updated:now,data});
    for(const old of vs.slice(39))await del('docs',old.id);
    if(force)toast('已存一個版本')}catch{}
}
async function openVers(){
  const ul=$('#verList');ul.innerHTML='';$('#ov-vers').classList.add('open');
  let vs=[];try{vs=(await all('docs')).filter(r=>r.ver&&r.doc===S.doc.id).sort((a,b)=>b.updated-a.updated)}catch{}
  if(!vs.length){ul.innerHTML='<li>這份文件還沒有其他版本。</li>';return}
  for(const v of vs){const li=document.createElement('li');let n=0;try{n=JSON.parse(v.data).blocks.length}catch{}
    li.innerHTML=`<span>${esc(new Date(v.updated).toLocaleString('zh-TW',{month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit'}))}</span><small>${esc(v.label)}・${n} 個區塊</small>`;
    const r=document.createElement('button');r.className='cb';r.textContent='還原';
    r.onclick=async()=>{if(!r.dataset.sure){r.dataset.sure=1;r.textContent='確定還原？';return}await verSave('還原前的內容',true);const d=normDoc(JSON.parse(v.data));d.id=S.doc.id;S.doc=d;S.hist=[];S.cur=null;await preload(d);renderAll();snap();await saveLocal();$('#ov-vers').classList.remove('open');toast('已還原到這個版本')};
    const c=document.createElement('button');c.className='cb';c.textContent='另存新文件';
    c.onclick=async()=>{const d=normDoc(JSON.parse(v.data));d.id=uid();d.title=(d.title||'未命名')+'（舊版本）';await put('docs',{id:d.id,title:d.title,updated:Date.now(),data:JSON.stringify(d)});toast('已另存，可在「我的文件」開啟')};
    li.append(r,c);ul.append(li)}
}
function docStats(){
  const d=S.doc;let cjk=0,lat=0,num=0,mc=0,sq=0,tf=0,fig=0,tbl=0,eq=0,img=0,blk=d.blocks.length;
  const tx=[];for(const b of d.blocks){if(b.type==='mc'){mc++;tx.push(b.stem,...b.opts)}else if(b.type==='sq'){sq++;tx.push(b.stem)}else if(b.type==='tf'){tf++;tx.push(b.stem)}else if(b.type==='fig')fig++;else if(b.type==='tbl'){tbl++;tx.push(...b.rows.flat())}else if(b.type==='eq')eq++;else if(b.type==='img')img++;else for(const k of ['text','title','body','cap'])if(b[k])tx.push(b[k])}
  const t=tx.map(x=>plainOf(String(x||''))).join(' ');
  cjk=(t.match(/[\u3400-\u9fff\uf900-\ufaff]/g)||[]).length;lat=(t.match(/[A-Za-z]+/g)||[]).length;num=(t.match(/\d+(\.\d+)?/g)||[]).length;
  const im=(JSON.stringify(d.blocks).match(/class=\\"m\\"/g)||[]).length;
  return{cjk,lat,num,mc,sq,tf,fig,tbl,eq:eq+im,img,blk,pages:$$('#pages .page').length,chars:t.replace(/\s/g,'').length};
}
async function openStats(){
  const s=docStats(),row=(a,b)=>`<span>${a}</span><b>${b}</b>`;
  $('#statBox').innerHTML=`<span class="sh">文字</span>${row('中文字',s.cjk)}${row('英文單字',s.lat)}${row('數字',s.num)}${row('總字元（不含空白）',s.chars)}<span class="sh">題目</span>${row('選擇題',s.mc)}${row('是非題',s.tf)}${row('非選題',s.sq)}${row('合計',s.mc+s.tf+s.sq)}<span class="sh">版面</span>${row('頁數',s.pages)}${row('區塊',s.blk)}${row('公式',s.eq)}${row('繪圖／圖片／表格',`${s.fig}／${s.img}／${s.tbl}`)}`;
  $('#storeInfo').textContent='';$('#ov-stats').classList.add('open');
  try{const e=await navigator.storage.estimate();const p=await navigator.storage.persisted?.();$('#storeInfo').textContent=`這個瀏覽器已用 ${(e.usage/1048576).toFixed(1)} MB／可用約 ${(e.quota/1073741824).toFixed(1)} GB。${p?'已設為永久保存，瀏覽器不會自動清除。':'瀏覽器空間不足時可能清除資料，請定期整包備份。'}`}catch{}
}
async function backupAll(){
  try{await saveLocal();const z=new JSZip(),rows=await all('docs'),files=await all('files');
    z.file('doctex-backup.json',JSON.stringify({app:'doctex',v:1,at:new Date().toISOString(),docs:rows,ls:Object.fromEntries(Object.keys(localStorage).filter(k=>/^(doctex|ltxed)\./.test(k)).map(k=>[k,localStorage.getItem(k)])),files:files.map(f=>({...f,blob:undefined}))}));
    for(const f of files)if(f.blob)z.file('files/'+f.id,f.blob);
    const bl=await z.generateAsync({type:'blob'});const n=rows.filter(r=>!r.tpl&&!r.ver).length;
    await dl(`doctex 整包備份 ${new Date().toISOString().slice(0,10)}.zip`,bl);toast(`已備份 ${n} 份文件、${rows.filter(r=>r.tpl).length} 個範本、${files.length} 個檔案`)}catch(e){toast('備份失敗：'+(e.message||e))}
}
async function restoreAll(file){
  try{const z=await JSZip.loadAsync(file);const j=JSON.parse(await z.file('doctex-backup.json').async('string'));if(j.app!=='doctex')throw new Error('不是 doctex 的備份檔');
    let n=0;for(const r of j.docs){await put('docs',r);if(!r.tpl&&!r.ver)n++}
    for(const f of j.files){const zf=z.file('files/'+f.id);if(zf)await put('files',{...f,blob:await zf.async('blob')})}
    for(const [k,v] of Object.entries(j.ls||{}))try{if(k!=='ltxed.last')localStorage.setItem(k,v)}catch{}
    await loadFonts();loadMyLib();$('#dlib').innerHTML='';toast(`已還原 ${n} 份文件，可在「我的文件」開啟`)}catch(e){toast('還原失敗：'+(e.message||'檔案不正確'))}
}
$('#bkIn').addEventListener('change',e=>{const f=e.target.files[0];e.target.value='';if(f)restoreAll(f)});
let installEvt=null;addEventListener('beforeinstallprompt',e=>{e.preventDefault();installEvt=e;$('#miInstall').hidden=false});
if('serviceWorker' in navigator&&location.protocol==='https:'&&document.querySelector('link[rel=manifest]')&&!/claude|anthropic/.test(location.hostname))addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
try{navigator.storage?.persist?.()}catch{}
window.doctex={get doc(){return S.doc},renderAll:()=>renderAll(),blank:t=>blank(t),version:'2026.12'};
let errT=0;const onErr=()=>{if(Date.now()-errT<4000)return;errT=Date.now();try{saveLocal()}catch{}toast('剛剛有個操作沒有完成，內容已自動保存。如果畫面怪怪的，重新整理頁面即可。')};
addEventListener('error',e=>{if(e.filename&&!/doctex|index\.html|^blob:|^$/.test(e.filename)&&e.filename!==location.href)return;onErr()});addEventListener('unhandledrejection',onErr);

/* ---------- 匯入使用者自己的 LaTeX 專案（多檔、自訂指令），編輯後照原格式匯出 ---------- */
const PJ_OPAQUE=new Set(['tikzpicture','circuitikz','tabular','tabularx','tabular*','longtable','center','minipage','figure','figure*','table','table*','align','align*','equation','equation*','gather','gather*','multline','multline*','eqnarray','eqnarray*','array','verbatim','lstlisting','scope','axis','Intel','wrapfigure','flushright','flushleft','picture','tcolorbox','multicols','multicols*','adjustbox','comment','cases','pmatrix','bmatrix','matrix','split','alignat','alignat*','flalign','flalign*']);
const PJ_HEAD={part:1,chapter:1,section:1,subsection:2,subsubsection:3,paragraph:3,Point:3,SubPoint:3};
const PJ_LX=new Set(['key','hl','emph','textbf','textit','underline','uline','textsuperscript','textsubscript','textrm','textsf','texttt','mbox','text','Key','Hl','imp','strong']);
const PJ_TAGS={textbf:'B',strong:'B',textit:'I',emph:'I',underline:'U',uline:'U',textsuperscript:'SUP',textsubscript:'SUB'};
const PJ_LIST=new Set(['enumerate','itemize','description','SQ','SubQ','arrows','Exercises','Practice','SchoolEx','ExGroup','Ex','steps','choices','tasks','questions','parts','Extra','Note','Trap','Passage','Sol','Hint']);
function pjBal(s,i){let d=0;for(let j=i;j<s.length;j++){const c=s[j];if(c==='\\'){j++;continue}if(c==='%'){const n=s.indexOf('\n',j);if(n<0)return s.length;j=n;continue}if(c==='{')d++;else if(c==='}'){d--;if(d===0)return j+1}}return s.length}
function pjBrk(s,i){let d=0;for(let j=i;j<s.length;j++){const c=s[j];if(c==='\\'){j++;continue}if(c==='{'){j=pjBal(s,j)-1;continue}if(c==='[')d++;else if(c===']'){d--;if(d===0)return j+1}}return s.length}
function pjArgs(s,i,max=9,opt=true){const args=[],opts=[];let j=i;for(;;){let k=j;while(k<s.length&&(s[k]===' '||s[k]==='\t'))k++;if(opt&&s[k]==='['){const e=pjBrk(s,k);opts.push(s.slice(k+1,e-1));j=e;continue}if(s[k]==='{'&&args.length<max){const e=pjBal(s,k);args.push(s.slice(k+1,e-1));j=e;continue}break}return{args,opts,end:j}}
function pjEnvEnd(s,i,env){const re=/\\(begin|end)\{([^}]+)\}/g;re.lastIndex=i;let d=0,m;while((m=re.exec(s))){if(m[2]!==env)continue;if(m[1]==='begin')d++;else{d--;if(d===0)return re.lastIndex}}return s.length}
function pjCmdAt(s,i){const m=/^\\([A-Za-z@]+)\*?/.exec(s.slice(i,i+60));return m?m[1]:null}
function pjLineEnd(s,i){let j=i,d=0;for(;j<s.length;j++){const c=s[j];if(c==='\\'){j++;continue}if(c==='%'){const n=s.indexOf('\n',j);j=n<0?s.length:n;if(d<=0)break;continue}if(c==='{')d++;else if(c==='}')d--;else if(c==='\n'&&d<=0)break}return Math.min(s.length,j+1)}
const pjEsc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const pjCJK=c=>/[\u2E80-\u9FFF\uF900-\uFAFF\uFF00-\uFFEF\u3000-\u303F]/.test(c||'');
function tex2html(s){
  let o='',i=0;const n=s.length;
  const rx=raw=>`<span class="rx" data-t="${pjEsc(raw)}"></span>`;
  while(i<n){const c=s[i];
    if(c==='$'){const dbl=s[i+1]==='$';const st=i+(dbl?2:1);let j=st;while(j<n){if(s[j]==='\\'){j+=2;continue}if(s[j]==='$')break;j++}const tex=s.slice(st,j);o+=`<span class="m" data-tex="${pjEsc(tex.trim())}"></span>`;i=j+(dbl?2:1);continue}
    if(c==='%'){const e=s.indexOf('\n',i);const end=e<0?n:e+1;o+=rx(s.slice(i,end));i=end;continue}
    if(c==='~'){o+='\u00a0';i++;continue}
    if(c==='{'){const e=pjBal(s,i);const inner=s.slice(i+1,e-1);if(/^\\(small|footnotesize|scriptsize|large|Large|bfseries|itshape|color)\b/.test(inner)||/\\(fontsize|selectfont)/.test(inner))o+=rx(s.slice(i,e));else o+=tex2html(inner);i=e;continue}
    if(c==='}'){i++;continue}
    if(c==='\n'){let j=i+1;while(j<n&&(s[j]===' '||s[j]==='\t'))j++;if(s[j]==='\n'){o+='<br><br>';i=j+1;while(i<n&&/\s/.test(s[i]))i++;continue}const a=o.replace(/<[^>]*>/g,'').slice(-1),b=s[j];o+=pjCJK(a)||pjCJK(b)||!a?'':' ';i=j;continue}
    if(c==='\\'){
      const nx=s[i+1];
      if(nx==='\\'){let j=i+2;if(s[j]==='*')j++;if(s[j]==='['){j=pjBrk(s,j)}o+='<br>';i=j;while(i<n&&(s[i]===' '||s[i]==='\t'))i++;if(s[i]==='\n'){i++;while(i<n&&(s[i]===' '||s[i]==='\t'))i++}continue}
      if('%&#_$'.includes(nx)){o+=pjEsc(nx);i+=2;continue}
      if(nx==='{'||nx==='}'){o+=nx;i+=2;continue}
      if(nx===','){o+='\u2009';i+=2;continue}
      if(nx===' '){o+=' ';i+=2;continue}
      if(nx==='('){const e=s.indexOf('\\)',i+2);const end=e<0?n:e;o+=`<span class="m" data-tex="${pjEsc(s.slice(i+2,end).trim())}"></span>`;i=end+2;continue}
      const cm=pjCmdAt(s,i);
      if(!cm){o+=rx(s.slice(i,i+2));i+=2;continue}
      let j=i+1+cm.length;if(s[j]==='*')j++;
      if(cm==='quad'){o+='\u2003';i=j;if(s[i]===' ')i++;continue}
      if(cm==='qquad'){o+='\u2003\u2003';i=j;if(s[i]===' ')i++;continue}
      if(cm==='begin'){const env=(s.slice(j).match(/^\{([^}]+)\}/)||[])[1];const e=pjEnvEnd(s,i,env);o+=rx(s.slice(i,e));i=e;continue}
      if(PJ_LX.has(cm)&&s[j]==='{'){const e=pjBal(s,j);const inner=tex2html(s.slice(j+1,e-1));const tg=PJ_TAGS[cm];o+=tg?`<${tg.toLowerCase()}>${inner}</${tg.toLowerCase()}>`:`<span class="lx" data-c="${cm}">${inner}</span>`;i=e;continue}
      const a=pjArgs(s,j);let e=a.end;if(!a.args.length&&!a.opts.length&&s[e]===' '&&/^[A-Za-z]/.test(cm))e++;
      o+=rx(s.slice(i,e));i=e;continue}
    let j=i;while(j<n&&!'$%~{}\n\\'.includes(s[j]))j++;o+=pjEsc(s.slice(i,j));i=j;
  }
  return o.replace(/^(\s|<br>)+|(\s|<br>)+$/g,'');
}
function pr2t(h){
  const t=document.createElement('template');t.innerHTML=h||'';
  const esc=s=>s.replace(/[\\{}$&#^_%~]/g,c=>({'\\':'\\textbackslash{}','{':'\\{','}':'\\}','$':'\\$','&':'\\&','#':'\\#','^':'\\^{}','_':'\\_','%':'\\%','~':'\\~{}'})[c]).replace(/\u2003/g,'\\quad ').replace(/\u2009/g,'\\,').replace(/\u00a0/g,'~');
  const w=n=>{if(n.nodeType===3)return esc(n.data);if(n.nodeType!==1)return '';const k=()=>[...n.childNodes].map(w).join('');
    switch(n.tagName){case 'B':case 'STRONG':return `\\textbf{${k()}}`;case 'I':case 'EM':return `\\emph{${k()}}`;case 'U':return `\\underline{${k()}}`;case 'SUP':return `\\textsuperscript{${k()}}`;case 'SUB':return `\\textsubscript{${k()}}`;case 'BR':return '\\\\\n';case 'DIV':case 'P':return '\n\n'+k();case 'DEL':return '';
      case 'SPAN':{const c=n.classList;if(c.contains('rx'))return n.dataset.t||'';if(c.contains('lx'))return `\\${n.dataset.c}{${k()}}`;if(c.contains('m'))return n.dataset.k==='ce'?`\\ce{${n.dataset.tex}}`:`$${n.dataset.tex}$`;if(c.contains('bl'))return `\\underline{\\hspace{${n.dataset.w||4}em}}`;if(c.contains('fn'))return `\\footnote{${n.dataset.t||''}}`;return k()}
      default:return k()}};
  return [...t.content.childNodes].map(w).join('').replace(/^\n+/,'');
}
const PJ_SIG={h:['text','lv'],p:['text','align'],li:['text'],mc:['stem','opts','ans','exp','src','hard','multi'],sq:['stem','exp','ans','src'],raw:['code']};
const pjSig=b=>JSON.stringify([b.type,...(PJ_SIG[b.type]||['_']).map(k=>b[k]??null)]);
function pjParse(text,sf,ctx){
  const out=[],n=text.length;let i=0,pre='';
  const push=(b,raw)=>{b.id=uid();b.sf=sf;b.pre=pre;b.src0=pre+raw;b.d=ctx.d;out.push(b);pre=''};
  while(i<n){
    if(/\s/.test(text[i])){let j=i;while(j<n&&/\s/.test(text[j]))j++;pre+=text.slice(i,j);i=j;continue}
    if(text[i]==='%'){const e=text.indexOf('\n',i);const end=e<0?n:e+1;pre+=text.slice(i,end);i=end;continue}
    const cm=text[i]==='\\'?pjCmdAt(text,i):null;
    if(cm==='begin'){
      const env=(text.slice(i).match(/^\\begin\{([^}]+)\}/)||[])[1];const e=pjEnvEnd(text,i,env);let le=e;while(le<n&&(text[le]===' '||text[le]==='\t'))le++;if(text[le]==='\n')le++;
      const whole=text.slice(i,le);
      if(PJ_OPAQUE.has(env)||!env){push({type:'raw',code:whole.replace(/\n$/,''),mk:'fig',env},whole);i=le;continue}
      const hdr=pjArgs(text,i+('\\begin{'+env+'}').length,9);let he=hdr.end;while(he<n&&(text[he]===' '||text[he]==='\t'))he++;if(text[he]==='\n')he++;
      const endTag=`\\end{${env}}`,ce=e-endTag.length;
      push({type:'raw',code:text.slice(i,he).replace(/\n$/,''),mk:'open',env,lab:hdr.opts[0]||hdr.args[0]||''},text.slice(i,he));
      const body=text.slice(he,ce);
      const sub=pjHasItem(body)?pjItems(body,sf,{d:ctx.d+1,env}):pjParse(body,sf,{...ctx,d:ctx.d+1});out.push(...sub.blocks);pre=sub.rest;
      push({type:'raw',code:endTag,mk:'close',env},text.slice(ce,le));i=le;continue}
    if(cm==='input'||cm==='include'||cm==='InputIfFileExists'){
      const a=pjArgs(text,i+1+cm.length,cm==='InputIfFileExists'?3:1,false);const le=pjLineEnd(text,a.end)>a.end&&!text.slice(a.end,pjLineEnd(text,a.end)).trim()?pjLineEnd(text,a.end):a.end;
      const p=ctx.resolve(a.args[0]||'');const ft=ctx.files[p];
      push({type:'raw',code:text.slice(i,le).replace(/\n$/,''),mk:'inc',path:p},text.slice(i,le));
      if(ft!=null&&!ctx.seen.has(p)){ctx.seen.add(p);ctx.parsed.push(p);const sub=pjParse(ft,p,{...ctx,d:ctx.d});out.push(...sub.blocks);if(sub.rest)out.push({id:uid(),type:'raw',code:sub.rest,mk:'ws',sf:p,pre:'',src0:sub.rest,d:ctx.d})}
      i=le;continue}
    if(cm&&PJ_HEAD[cm]!=null){
      const st=text[i+1+cm.length]==='*';const a=pjArgs(text,i+1+cm.length+(st?1:0),1);let le=a.end;const rest=text.slice(le,pjLineEnd(text,le));if(!rest.trim())le=pjLineEnd(text,le);
      if(a.args.length){push({type:'h',lv:PJ_HEAD[cm],text:tex2html(a.args[0]),mac:cm,star:st,hopt:a.opts[0]??null},text.slice(i,le));i=le;continue}}
    if(cm&&!PJ_LX.has(cm)&&!['quad','qquad'].includes(cm)){
      const le=pjLineEnd(text,i);const line=text.slice(i,le);
      // 只有指令的一整行（例如 \Needspace、\FigBox{…}、\SprintBegin）保留成原始碼
      const stripped=line.replace(/\\[A-Za-z@]+\*?(\s*(\[[^\]]*\]|\{(?:[^{}]|\{(?:[^{}]|\{[^{}]*\})*\})*\}))*/g,'').replace(/%.*$/gm,'').trim();
      if(!stripped||!/[\u3400-\u9fffA-Za-z0-9]/.test(stripped)){push({type:'raw',code:line.replace(/\n$/,''),mk:'cmd'},line);i=le;continue}
    }
    // 段落：到空行或下一個結構為止
    let j=i;
    for(;;){const le=pjLineEnd(text,j);j=le;if(j>=n)break;let k=j;while(k<n&&(text[k]===' '||text[k]==='\t'))k++;if(text[k]==='\n'||text[k]==='%')break;const c2=text[k]==='\\'?pjCmdAt(text,k):null;if(c2&&(c2==='begin'||c2==='input'||c2==='include'||PJ_HEAD[c2]!=null||c2==='item'||c2==='end'))break;
      if(c2&&!PJ_LX.has(c2)){const l2=text.slice(k,pjLineEnd(text,k)).replace(/\\[A-Za-z@]+\*?(\s*(\[[^\]]*\]|\{(?:[^{}]|\{(?:[^{}]|\{[^{}]*\})*\})*\}))*/g,'').replace(/%.*$/gm,'').trim();if(!l2)break}}
    const para=text.slice(i,j);
    if(/\\(begin|end)\{/.test(para.replace(/^[^\n]*/,''))||!para.trim()){push({type:'raw',code:para.replace(/\n$/,''),mk:'cmd'},para)}
    else push({type:'p',text:tex2html(para.trim()),align:''},para);
    i=j;
  }
  return{blocks:out,rest:pre};
}
function pjHasItem(body){let d=0;const re=/\\(begin|end)\{[^}]+\}|\\item\b|[{}]/g;let m;while((m=re.exec(body))){const t=m[0];if(t==='{')d++;else if(t==='}')d--;else if(t.startsWith('\\begin'))d++;else if(t.startsWith('\\end'))d--;else if(d===0)return true}return false}
function pjSplitItems(body){const idx=[];let d=0;const re=/\\(begin|end)\{[^}]+\}|\\item\b|[{}]|\\[\\{}%$]|%[^\n]*/g;let m;while((m=re.exec(body))){const t=m[0];if(t[0]==='%'||(t[0]==='\\'&&t.length===2))continue;if(t==='{')d++;else if(t==='}')d--;else if(t.startsWith('\\begin'))d++;else if(t.startsWith('\\end'))d--;else if(d===0)idx.push(m.index)}return idx}
const PJ_TAIL=/(\n[ \t]*(\\(Needspace|vspace\*?|vfill|newpage|clearpage|columnbreak|pagebreak|smallskip|medskip|bigskip|noindent)(\{[^}]*\}|\[[^\]]*\])?[ \t]*|%[^\n]*)?)+\s*$/;
function pjItems(body,sf,ctx){
  const out=[];const idx=pjSplitItems(body);let pre=body.slice(0,idx[0]??body.length);
  for(let q=0;q<idx.length;q++){
    let chunk=body.slice(idx[q],q+1<idx.length?idx[q+1]:body.length);
    let tail='';const m=chunk.match(PJ_TAIL);if(m&&m.index>5){tail=chunk.slice(m.index);chunk=chunk.slice(0,m.index)}
    const blocks=pjItem(chunk,sf,ctx);blocks[0].pre=pre+blocks[0].pre;blocks[0].src0=pre+blocks[0].src0;out.push(...blocks);pre=tail;
  }
  return{blocks:out,rest:pre};
}
function pjTop(s,re){let d=0;for(let j=0;j<s.length;j++){const c=s[j];if(c==='\\'){if(d===0){const m=re.exec(s.slice(j));if(m&&m.index===0)return j}if(s.startsWith('\\begin{',j))d++;else if(s.startsWith('\\end{',j))d--;j++;continue}if(c==='%'){const e=s.indexOf('\n',j);j=e<0?s.length:e;continue}if(c==='{')d++;else if(c==='}')d--}return -1}
function pjItem(chunk,sf,ctx){
  const mk=(b)=>({id:uid(),sf,d:ctx.d,pre:'',src0:chunk,...b});
  let j=5;let il=null;if(chunk[j]==='['){const e=pjBrk(chunk,j);il=chunk.slice(j,e);j=e}
  const body=chunk.slice(j);
  const sol=pjTop(body,/^\\begin\{Sol\}/);
  if(/^\s*\\Pick\b/.test(body)){
    const p0=body.indexOf('\\Pick');const pa=pjArgs(body,p0+5,1,false);let k=pa.end;let hard=false;const hm=body.slice(k).match(/^\s*\\HardTag\b\s*/);if(hm){hard=true;k+=hm[0].length}
    const rest=body.slice(k);const ro=pjTop(rest,/^\\Opts\b/),rs=pjTop(rest,/^\\begin\{Sol\}/);
    let stemEnd=ro>=0?ro:(rs>=0?rs:rest.length);let stemPart=rest.slice(0,stemEnd);
    let mid='';const fo=pjTop(stemPart,/^\\begin\{(center|tikzpicture|circuitikz|tabular|minipage|figure|adjustbox|enumerate|itemize|arrows)\}|^\\(FigBox|includegraphics|SciTabSetup)\b/);
    if(fo>=0){mid=stemPart.slice(fo);stemPart=stemPart.slice(0,fo)}
    let src='';const si=pjTop(stemPart,/^\\Src\{/);let srcOk=true;if(si>=0){const e=pjBal(stemPart,si+4);src=stemPart.slice(si+5,e-1);if(stemPart.slice(e).trim()){srcOk=false;src=''}else stemPart=stemPart.slice(0,si)}
    let opts=[],mid2='',exp='',solo='',post='';let after=rest.slice(stemEnd);
    if(ro>=0){const oa=pjArgs(after,5,9,false);opts=oa.args;after=after.slice(oa.end)}
    const s2=pjTop(after,/^\\begin\{Sol\}/);
    if(s2>=0){mid2=after.slice(0,s2);const e=pjEnvEnd(after,s2,'Sol');const so=after.slice(s2,e);const h=pjArgs(so,11,0,true);solo=so.slice(11,h.end);exp=so.slice(h.end,so.length-9);post=after.slice(e)}else mid2=after;
    if(!srcOk)return[mk({type:'li',text:tex2html(body.trim()),il})];
    return[mk({type:'mc',stem:tex2html(stemPart.trim()),opts:opts.map(o=>tex2html(o.trim())),ans:pa.args[0]||'',multi:(pa.args[0]||'').length>1,hard,src:src.trim(),exp:tex2html(exp.trim()),mid:mid.replace(/\s+$/,''),mid2:mid2.trim()?mid2:'',solo,post,il,cols:0})];
  }
  if(sol>=0){const e=pjEnvEnd(body,sol,'Sol');const so=body.slice(sol,e);const h=pjArgs(so,11,0,true);let stem=body.slice(0,sol);let src='';const si=pjTop(stem,/^\\Src\{/);if(si>=0){const e2=pjBal(stem,si+4);if(!stem.slice(e2).trim()){src=stem.slice(si+5,e2-1);stem=stem.slice(0,si)}}
    return[mk({type:'sq',stem:tex2html(stem.trim()),exp:tex2html(so.slice(h.end,so.length-9).trim()),solo:so.slice(11,h.end),post:body.slice(e),src:src.trim(),ans:'',h:0,il,area:'blank'})]}
  // 一般清單項目；遇到巢狀清單就拆開
  const ne=pjTop(body,/^\\begin\{([A-Za-z*]+)\}/);
  if(ne>=0){const env=body.slice(ne).match(/^\\begin\{([^}]+)\}/)[1];
    if(!PJ_OPAQUE.has(env)){const head=body.slice(0,ne);const first=mk({type:'li',text:tex2html(head.trim()),il});first.src0='\\item'+(il||'')+head;const sub=pjParse(body.slice(ne),sf,{...ctx,d:ctx.d});const bl=[first,...sub.blocks];if(sub.rest)bl.push({id:uid(),type:'raw',code:sub.rest,mk:'ws',sf,pre:'',src0:sub.rest,d:ctx.d});return bl}}
  return[mk({type:'li',text:tex2html(body.trim()),il})];
}
async function pjOpen(zip,mainPath,blobId,zname){
  const files={};for(const e of zip.file(/\.(tex|ans|sty|cls)$/i))files[e.name]=await e.async('string');
  const main=files[mainPath];const dir=mainPath.slice(0,mainPath.lastIndexOf('/')+1);
  const resolve=rel=>{let p=rel.trim();if(!/\.[a-z]+$/i.test(p))p+='.tex';const o=[];for(const x of (dir+p).split('/')){if(x==='..')o.pop();else if(x&&x!=='.')o.push(x)}return o.join('/')};
  const bi=main.indexOf('\\begin{document}'),ei=main.lastIndexOf('\\end{document}');
  let he=bi+'\\begin{document}'.length;if(main[he]==='\n')he++;
  const ctx={d:0,resolve,files,seen:new Set([mainPath]),parsed:[mainPath]};
  const blocks=[{id:uid(),type:'raw',code:main.slice(0,he).replace(/\n$/,''),mk:'head',sf:mainPath,pre:'',src0:main.slice(0,he),d:0}];
  const r=pjParse(main.slice(he,ei),mainPath,ctx);blocks.push(...r.blocks);
  blocks.push({id:uid(),type:'raw',code:main.slice(ei),mk:'tail',sf:mainPath,pre:'',src0:r.rest+main.slice(ei),d:0});
  for(const b of blocks){for(const k of ['text','stem','exp'])if(b[k]!=null)b[k]=sanitize(b[k]);if(b.opts)b.opts=b.opts.map(sanitize);if(b.type==='raw'&&b.mk==='cmd'&&/^\\(FigBox|includegraphics|Fig[A-Z])/.test(b.code))b.mk='fig'}
  for(let k=blocks.length-1;k>0;k--){const a=blocks[k-1],b=blocks[k];if(a.type==='raw'&&b.type==='raw'&&a.mk==='cmd'&&b.mk==='cmd'&&a.sf===b.sf&&a.d===b.d){a.src0+=b.src0;a.code=a.src0.slice(a.pre.length).replace(/\n$/,'');blocks.splice(k,1)}}
  const title=(main.match(/\\newcommand\{\\BookTitle\}\{([^}]*)\}/)||main.match(/\\newcommand\{\\BookShort\}\{([^}]*)\}/)||[])[1]||mainPath.split('/').pop().replace(/\.tex$/,'');
  const set={...defSet(),ans:true,amode:'t',bracket:true,ak:{...defSet().ak,c:'#c62828'}};
  const d={title:plainOf(title.replace(/\\\\/g,' ')),set,blocks,proj:{zipId:blobId,main:mainPath,files:ctx.parsed,zname,at:Date.now()}};
  return d;
}
function pjMainCands(names,files){
  return names.filter(n=>/\.tex$/i.test(n)&&/\\documentclass/.test(files[n])&&/\\begin\{document\}/.test(files[n])).map(n=>{const t=files[n];const title=(t.match(/\\newcommand\{\\BookShort\}\{([^}]*)\}/)||t.match(/\\newcommand\{\\BookTitle\}\{([^}]*)\}/)||t.match(/^%\s*(.+)$/m)||[])[1]||'';return{n,title:plainOf(String(title).replace(/\\\\/g,' ').replace(/[=]+/g,'').trim()),size:t.length}}).sort((a,b)=>a.n.localeCompare(b.n,'zh-Hant',{numeric:true}));
}
async function pjImportZip(f,z){
  const tex={};for(const e of z.file(/\.tex$/i))tex[e.name]=await e.async('string');
  if(Object.values(tex).some(t=>/^%@/m.test(t)&&/%@sum:/.test(t)))return false;
  const cands=pjMainCands(Object.keys(tex),tex);if(!cands.length)return false;
  const pick=cands.length===1?cands[0].n:await new Promise(res=>{const ul=$('#pjList');ul.innerHTML='';for(const c of cands){const li=document.createElement('li');li.innerHTML=`<span>${esc(c.n.split('/').slice(-2).join('/'))}</span><small>${esc(c.title)}</small>`;const b=document.createElement('button');b.className='cb';b.textContent='開啟';b.onclick=()=>{$('#ov-pj').classList.remove('open');res(c.n)};li.append(b);ul.append(li)}$('#ov-pj').classList.add('open');$('#ov-pj [data-close]').onclick=()=>res(null)});
  if(!pick)return true;
  toast('正在讀取專案，題目很多的話要等一下…');
  const blobId='proj-'+uid();await storeFile({id:blobId,kind:'proj',blob:f,type:'application/zip'});
  const d=await pjOpen(z,pick,blobId,f.name);
  let fi={fontKey:null,missing:[]};try{const all={};for(const e of z.file(/\.(tex|sty)$/i))all[e.name]=await e.async('string');fi=await pjFonts(z,all)}catch{}
  if(fi.fontKey){d.set.font=fi.fontKey;d.set.latin='same'}
  const nQ=d.blocks.filter(b=>b.type==='mc'||b.type==='sq').length,nR=d.blocks.filter(b=>b.type==='raw'&&b.mk==='fig').length;
  await loadDoc(d,`已開啟「${d.title}」：${nQ} 題可以直接編輯，${nR} 張圖表保留原始碼${fi.fontKey?'，已套用教材字型':''}`);
  if(fi.missing.length)setTimeout(()=>toast(`注意：壓縮檔裡少了字型 ${fi.missing.slice(0,3).join('、')}${fi.missing.length>3?' 等':''}，編譯前要放回 common/fonts`),3500);
  for(const b of S.doc.blocks)if(b.src0!=null)b.sig0=pjSig(b);
  saveLocal();
  return true;
}
function pjGen(b){
  if(b.src0!=null&&b.sig0&&pjSig(b)===b.sig0)return b.src0;
  const pre=b.pre||'',keepNl=b.src0==null||/\n$/.test(b.src0),nl=s=>(s=s.replace(/\n+$/,''),keepNl?s+'\n':s);
  const solo=b.solo||(S.pjSolo??=(()=>{const c={};for(const x of S.doc.blocks)if(x.solo)c[x.solo]=(c[x.solo]||0)+1;return Object.entries(c).sort((a,b)=>b[1]-a[1])[0]?.[0]||''})());
  switch(b.type){
    case 'h':return nl(pre+`\\${b.mac||['section','section','subsection','subsubsection'][b.lv||1]}${b.star?'*':''}${b.hopt!=null?`[${b.hopt}]`:''}{${pr2t(b.text)}}`);
    case 'p':return nl(pre+pr2t(b.text))+(b.src0!=null&&/\n\s*\n$/.test(b.src0)?'\n':'');
    case 'li':return nl(pre+`\\item${b.il||''} ${pr2t(b.text)}`);
    case 'mc':{const o=b.opts.map(x=>`{${pr2t(x)}}`).join('');const exp=pr2t(b.exp||'');
      return nl(pre+`\\item${b.il||''} \\Pick{${b.ans||''}}${b.hard?'\\HardTag ':''}${pr2t(b.stem)}${b.src?`\\Src{${b.src}}`:''}${b.mid?'\n'+b.mid:''}\n  \\Opts${o}${b.mid2?'\n'+b.mid2.trim():''}${exp?`\n  \\begin{Sol}${solo}\n  ${exp}\n  \\end{Sol}`:''}${b.post&&b.post.trim()?b.post:''}`)}
    case 'sq':{const exp=pr2t(b.exp||'');return nl(pre+`\\item${b.il||''} ${pr2t(b.stem)}${b.src?`\\Src{${b.src}}`:''}${exp?`\n  \\begin{Sol}${solo}\n  ${exp}\n  \\end{Sol}`:''}${b.post&&b.post.trim()?b.post:''}`)}
    case 'raw':return nl(pre+(b.code||''));
    default:{try{return nl(pre+blockTex(b,[]))}catch{return ''}}
  }
}
function pjFiles(){const p=S.doc.proj,map={};S.pjSolo=null;for(const f of p.files)map[f]='';let last=p.main;for(const b of S.doc.blocks){const f=b.sf||last;last=f;const g=pjGen(b);const cur=map[f]||'';map[f]=cur+(g!==b.src0&&cur&&!/\n[ \t]*$/.test(cur)&&!g.startsWith('\n')?'\n':'')+g}return map}
async function pjExport(onlyTex){
  const p=S.doc.proj;
  try{
    const map=pjFiles();let z;
    if(onlyTex){z=new JSZip();for(const [f,t] of Object.entries(map))z.file(f,t)}
    else{const bl=await getBlob(p.zipId);if(!bl)return toast('找不到原始專案檔，請改用「只下載 .tex 檔」，或重新匯入專案');toast('正在打包整個專案，請稍候…');z=await JSZip.loadAsync(bl);for(const [f,t] of Object.entries(map))z.file(f,t)}
    const nv=pjVecFiles(z,map);
    const out=await z.generateAsync({type:'blob',compression:'DEFLATE',compressionOptions:{level:onlyTex?6:1}});
    const base=(p.zname||S.doc.title||'專案').replace(/\.zip$/i,'');
    await dl(`${base}${onlyTex?'（tex 檔）':''}（doctex 編輯）.zip`,out);if(nv)setTimeout(()=>toast(`另外輸出 ${nv} 張圖的獨立向量檔（向量圖_001.tex…），用 XeLaTeX 編譯就是 PDF 向量圖`),1800);
  }catch(e){toast('匯出失敗：'+(e.message||e))}
}

function vecFiles(z){
  let k=0;const pad=n=>String(n).padStart(2,'0');
  for(const b of S.doc.blocks){
    let svg=null,name='';
    if(b.type==='fig'&&b.shapes?.length){S.plainSVG=true;try{svg=figSVG(b,false)}finally{S.plainSVG=false}name=plainOf(b.cap||'')||'繪圖'}
    else if(b.type==='grid'){svg=gridSVG(b,true).svg;name=GSTY[b.st]||'練習格'}
    if(!svg)continue;k++;
    const safe=name.replace(/[\\/:*?"<>|\s]+/g,'_').slice(0,24);
    z.file(`向量圖/${pad(k)}_${safe}.svg`,'<?xml version="1.0" encoding="UTF-8"?>\n'+svg.replace('<svg ','<svg xmlns:xlink="http://www.w3.org/1999/xlink" '));
  }
  if(k)z.file('向量圖/說明.txt','每張圖都是 SVG 向量檔，可以直接拖進 Word、PowerPoint、Canva、Illustrator 或 Inkscape，放大不會模糊。\n文件裡的公式在 SVG 中以一般文字顯示；需要完整公式排版時，請用 XeLaTeX 編譯 main.tex 取得 PDF。\n');
  return k;
}
function pjVecFiles(z,map){
  const p=S.doc.proj,main=map[p.main]||'';const dir=p.main.slice(0,p.main.lastIndexOf('/')+1);
  const head=main.slice(0,main.indexOf('\\begin{document}')).replace(/\\documentclass(\[[^\]]*\])?\{[^}]+\}/,'\\documentclass[12pt,border=4pt]{standalone}');
  const pics=[];const grab=s=>{const re=/\\begin\{(tikzpicture|circuitikz)\}/g;let m;while((m=re.exec(s||''))){const e=pjEnvEnd(s,m.index,m[1]);pics.push(s.slice(m.index,e));re.lastIndex=e}};
  for(const b of S.doc.blocks){if(b.type==='raw'&&b.mk==='fig'){grab(b.code);for(const m of String(b.code).matchAll(/\\(Fig(?!Box|Cap|Row|Pair|Grid)[A-Za-z]+)\b/g))if(!/\\begin\{(tikzpicture|circuitikz)\}/.test(b.code))pics.push('\\'+m[1])}for(const x of [b.mid,b.mid2]){if(!x)continue;grab(x);for(const m of String(x).matchAll(/\\(Fig(?!Box|Cap|Row|Pair|Grid)[A-Za-z]+)\b/g))if(!/\\begin\{(tikzpicture|circuitikz)\}/.test(x))pics.push('\\'+m[1])}}
  if(!pics.length)return 0;
  pics.forEach((t,i)=>z.file(`${dir}向量圖_${String(i+1).padStart(3,'0')}.tex`,`% doctex：第 ${i+1} 張圖的獨立檔，用 XeLaTeX 編譯就得到這張圖的向量 PDF\n${head}\\begin{document}\n${t}\n\\end{document}\n`));
  z.file(`${dir}向量圖_全部編譯.sh`,'#!/bin/sh\n# 在這個資料夾執行：sh 向量圖_全部編譯.sh\nfor f in 向量圖_*.tex; do xelatex -interaction=nonstopmode "$f" >/dev/null && echo "完成 $f"; done\n# 想要 SVG：pdf2svg 向量圖_001.pdf 向量圖_001.svg（或用 Inkscape 開 PDF 另存）\n');
  z.file(`${dir}向量圖_全部編譯.bat`,'@echo off\r\nchcp 65001 >nul\r\nfor %%f in (向量圖_*.tex) do xelatex -interaction=nonstopmode "%%f"\r\necho 完成\r\npause\r\n');
  return pics.length;
}
async function pjFonts(z,files){
  const all=Object.values(files).join('\n');const pick=re=>{const m=all.match(re);return m?m[1].trim():null};
  const main=pick(/\\setCJKmainfont(?:\[[^\]]*\])?\{([^}]+)\}/)||pick(/\\setmainfont(?:\[[^\]]*\])?\{([^}]+)\}/);
  const refd=[...new Set([...all.matchAll(/\{([^{}\s]+\.(?:ttf|otf|ttc))\}|=\s*([^,\]\s]+\.(?:ttf|otf|ttc))/gi)].map(m=>(m[1]||m[2]).split('/').pop()))];
  const have=new Map(z.file(/\.(ttf|otf|ttc)$/i).map(e=>[e.name.split('/').pop(),e]));
  const missing=refd.filter(n=>!have.has(n)&&!/^(latinmodern|lm[a-z]|texgyre|stix|xits|libertinus|asana|newcm|dejavu(?!sans-bold)|fira(math)?|garamond-math|noto(serif|sans)cjk)/i.test(n));
  let fontKey=null;
  if(main&&have.has(main.split('/').pop())){const e=have.get(main.split('/').pop());const id='pf'+Math.abs([...e.name].reduce((a,c)=>(a*31+c.charCodeAt(0))|0,7)).toString(36);const ext=main.split('.').pop().toLowerCase();await addFontBlob(id,main.replace(/\.[^.]+$/,''),ext==='otf'?'otf':'ttf',await e.async('blob'));if(S.fonts.some(f=>f.id===id))fontKey='u:'+id;fillFfSel()}
  return{fontKey,missing};
}
function pjTexView(){const map=pjFiles();return Object.entries(map).map(([f,t])=>`% ===== ${f} =====\n${t}`).join('\n')}
/* ---------- toolbar & menus ---------- */
document.addEventListener('mousedown',e=>{if(e.target.closest('.tbb,.mi,.cb,.cdot')&&!e.target.closest('.dlg'))e.preventDefault()});
document.addEventListener('click',e=>{
  const mb=e.target.closest('[data-menu]');if(mb){toggleMenu(mb);return}
  if(!e.target.closest('.menu'))closeMenus();
  const c=e.target.closest('[data-cmd]');if(c){closeMenus();exec(c.dataset.cmd);return}
  const col=e.target.closest('[data-color]');if(col){exec('foreColor',col.dataset.color);return}
  const hl=e.target.closest('[data-hl]');if(hl){wrapFx('hl',hl.dataset.hl);return}
  const al=e.target.closest('[data-align]');if(al){const b=S.cur&&byId(S.cur);if(!b||(b.type!=='p'&&b.type!=='h'))return toast('對齊只用在段落與標題');b.align=al.dataset.align;S.els.get(b.id).querySelector('.rt').style.textAlign=AL[b.align];changed();return}
  const st=e.target.closest('[data-style]');if(st){closeMenus();setStyle(st.dataset.style);return}
  if(e.target.closest('[data-close]')){const o=e.target.closest('.ov');o.classList.remove('open');if(o.contains(document.activeElement))document.activeElement.blur();if(o.id==='ov-find')clearFind();return}
  if(e.target.classList.contains('ov')&&e.target.id!=='ov-draw'){e.target.classList.remove('open');if(e.target.id==='ov-find')clearFind();return}
  const a=e.target.closest('[data-act]');if(!a)return;
  closeMenus();act(a.dataset.act,a);
});
function act(k,a){
  const b=S.cur&&byId(S.cur);
  switch(k){
    case 'undo':return undo();
    case 'redo':return redo();
    case 'add':return insert(blank(a.dataset.t));
    case 'math':return openMathInline('m');
    case 'chem':return openMathInline('c');
    case 'blank':if(!restoreRange())return toast('先在文字裡點一下要放填空格的位置');return openBlank({range:S.range.cloneRange()});
    case 'sym':if(!S.range)return toast('先在文字裡點一下要插入符號的位置');return $('#ov-sym').classList.add('open');
    case 'img':S.imgTarget=a.classList.contains('ph')?a.closest('.blk').dataset.id:a.dataset.re?S.cur:null;$('#imgIn').value='';return $('#imgIn').click();
    case 'font':$('#fontIn').value='';return $('#fontIn').click();
    case 'aux':S.auxKind=a.dataset.k;$('#auxIn').value='';return $('#auxIn').click();
    case 'auxdel':if(a.dataset.k==='logo')S.doc.set.logo='';else S.doc.set.wm.img='';layoutInfo();applyPageStyle();return changed(true);
    case 'up':case 'down':case 'dup':case 'del':return blockOp(k);
    case 'tex':toggleSide('texp');return tex();
    case 'outline':toggleSide('outl');return outline();
    case 'ans':S.doc.set.ans=!S.doc.set.ans;$('#ck-ans').classList.toggle('on',S.doc.set.ans);$$('#pages .bl').forEach(drawBlank);S.doc.blocks.filter(x=>x.type==='sq').forEach(x=>spaceBox(S.els.get(x.id),x));applyPageStyle();return changed();
    case 'flow':return setFlow(!S.flow);
    case 'copy':return copyTex();
    case 'zip':if(S.doc.proj)return pjExport(false);return zip();
    case 'json':return backup();
    case 'import':$('#jsonIn').value='';return $('#jsonIn').click();
    case 'itex':$('#texIn').value='';return $('#texIn').click();
    case 'open':return openList();
    case 'new':$$('.ov.open').forEach(o=>o.classList.remove('open'));return newDoc(normDoc({title:'未命名文件',set:{...structuredClone(S.doc.set),ans:false},styles:structuredClone(S.doc.styles),blocks:[blank('p')]}));
    case 'saveas':{const d=structuredClone(S.doc);d.title=(d.title||'未命名文件')+' 的副本';return newDoc(d)}
    case 'layout':return openLayout();
    case 'help':return $('#ov-help').classList.add('open');
    case 'find':return openFind();
    case 'para':return openPara();
    case 'styles':return openStyles();
    case 'clearfmt':return clearFmt();
    case 'painter':if(S.painter){S.painter=null;$('#fpBtn').classList.remove('on');return}S.painter=capFmt();$('#fpBtn').classList.add('on');return toast('格式已複製，選取要套用的文字（或點一下段落）');
    case 'indp':case 'indm':{if(!b)return toast('先點選一個段落');b.ps=b.ps||{};b.ps.ind=Math.max(0,r2((b.ps.ind||0)+(k==='indp'?.75:-.75)));applyPS(S.els.get(b.id),b);return changed()}
    case 'eqed':return openEq();
    case 'eqnum':b.num=!b.num;nums();changed(true);return ctx();
    case 'figed':return openDraw(b);
    case 'seco':b.o=a.dataset.v;blockOp('rebuild');return ctx();
    case 'secc':b.cols=+a.dataset.v;blockOp('rebuild');return ctx();
    case 'optm':if(b.opts.length>2){b.opts.pop();if(b.ans===L[b.opts.length])b.ans=''}blockOp('rebuild');return ctx();
    case 'optp':if(b.opts.length<6)b.opts.push('');blockOp('rebuild');return ctx();
    case 'grn':b[a.dataset.k]=Math.max(1,Math.min(60,(b[a.dataset.k]||1)+ +a.dataset.v));drawGrid(S.els.get(b.id),b);changed(true);later('pg',60,paginate);return ctx();
    case 'grfit':gridFit(b,S.els.get(b.id));drawGrid(S.els.get(b.id),b);changed(true);return ctx();
    case 'grdir':b.dir=a.dataset.v;b.cols=0;fill(S.els.get(b.id),b);changed(true);later('pg',60,paginate);return ctx();
    case 'grflow':b.flow=!b.flow;drawGrid(S.els.get(b.id),b);changed(true);return ctx();
    case 'grlc':b.lc=a.dataset.v;drawGrid(S.els.get(b.id),b);changed(true);return ctx();
    case 'gral':b.al=a.dataset.v;fill(S.els.get(b.id),b);changed(true);return ctx();
    case 'area':b.area=a.dataset.v;spaceBox(S.els.get(b.id),b);changed();return ctx();
    case 'grpn':b.n=Math.max(1,Math.min(30,(b.n||2)+ +a.dataset.v));nums();changed(true);return ctx();
    case 'grpfr':b.fr=b.fr===0?1:0;fill(S.els.get(b.id),b);changed(true);return ctx();
    case 'aktper':b.per=+a.dataset.v;fill(S.els.get(b.id),b);changed(true);return ctx();
    case 'layq':return openLayout('q');
    case 'sf':{if(!restoreRange())return toast('先在題目文字裡點一下要放選填格的位置');const sp=document.createElement('span');sp.className='sf';insertAtCaret(sp);nums();return changed(true)}
    case 'tbtog':return setUI('tbc',!document.body.classList.contains('tbc'));
    case 'focus':return setUI('focus',!document.body.classList.contains('focus'));
    case 'savetpl':return saveTpl();
    case 'pjtex':if(!S.doc.proj)return toast('這份文件不是從自己的 LaTeX 專案匯入的');return pjExport(true);
    case 'vers':return openVers();
    case 'vernow':return verSave('手動保存',true).then(openVers);
    case 'stats':return openStats();
    case 'bkall':return backupAll();
    case 'rsall':return $('#bkIn').click();
    case 'install':if(installEvt){installEvt.prompt();installEvt=null;$('#miInstall').hidden=true}return;
    case 'cols':b.cols=+a.dataset.v;optCols(S.els.get(b.id),b);changed();return ctx();
    case 'hm':case 'hp':b.h=Math.max(.5,Math.min(20,b.h+(k==='hp'?.5:-.5)));spaceBox(S.els.get(b.id),b);changed();return ctx();
    case 'rp':case 'rm':case 'cp':case 'cm':return tableOp(b,k);
    case 'tm':return tableOp(b,'merge');
    case 'ts':return tableOp(b,'split');
    case 'tbg':return tableOp(b,'bg',a.dataset.v);
    case 'tal':return tableOp(b,'al',a.dataset.v);
    case 'tva':return tableOp(b,'va',a.dataset.v);
    case 'tdg':return tableOp(b,'dg');
    case 'tcw':return tableOp(b,'cw',+a.dataset.v);
    case 'tcweq':return tableOp(b,'cweq');
    case 'tbd':b.bd=a.dataset.v;blockOp('rebuild');paintTsel();return ctx();
    case 'tx':{if(!S.tsel)return;const t=S.tsel,R=trect(b);if(a.dataset.v==='r'){t.c1=Math.min(b.rows[0].length-1,R.c1+1);t.c0=R.c0}else{t.r1=Math.min(b.rows.length-1,R.r1+1);t.r0=R.r0}paintTsel();return ctx()}
    case 'head':b.head=!b.head;blockOp('rebuild');return ctx();
    case 'pos':b.pos=a.dataset.v;if(b.pos==='free'&&b.x==null){b.x=3;b.y=4}blockOp('rebuild');return ctx();
    case 'capnum':b.cn=!b.cn;nums();changed(true);return ctx();
    case 'tocd':b.depth=+a.dataset.v;blockOp('rebuild');return ctx();
    case 'tbbd':b.bd=b.bd===0?1:0;posFree(S.els.get(b.id),b);changed();return ctx();
    case 'nv':b.v=a.dataset.v;fill(S.els.get(b.id),b);changed(true);later('pg',60,paginate);return ctx();
    case 'nc':b.c=a.dataset.v;fill(S.els.get(b.id),b);changed(true);return ctx();
    case 'tbbg':b.bg=a.dataset.v;posFree(S.els.get(b.id),b);return changed();
    case 'fn':if(!restoreRange())return toast('先在文字裡點一下要放註腳的位置');return openFn({range:S.range.cloneRange()});
    case 'xref':return openXref();
    case 'comment':return addComment();
    case 'track':return setTrack(!S.doc.track);
    case 'review':{const on=!$('#rvp').classList.contains('open');toggleSide('rvp',on);$('#ck-rv').classList.toggle('on',on);if(on)setRv('c');return}
    case 'tpl':return openTpl();
    case 'docx':return exportDocx();
    case 'idocx':$('#docxIn').value='';return $('#docxIn').click();
    case 'bpdf':return openBPDF();
    case 'pdfgo':return runBPDF();
    case 'pdfadd':$('#pdfAddIn').value='';return $('#pdfAddIn').click();
    case 'pdflog':return BP.log&&dl(BP.name.replace(/\.pdf$/,'')+'.log',new Blob([BP.log],{type:'text/plain'}));
    case 'pdfany':return BP.pdf&&dl(BP.name,new Blob([BP.pdf],{type:'application/pdf'}));
    case 'print':$('#ov-pdf').classList.remove('open');return printPDF();
    case 'rpdf':return rasterPDF();
  }
}
function toggleSide(id,force){
  const el=$('#'+id),on=force??!el.classList.contains('open');
  el.classList.toggle('open',on);
  if(id==='texp'){$('#texBtn').classList.toggle('on',on);$('#ck-tex').classList.toggle('on',on)}
  if(id==='outl')$('#ck-out').classList.toggle('on',on);
  if(on&&innerWidth<900)$$('.side.open').forEach(s=>{if(s.id!==id)toggleSide(s.id,false)});
}
async function newDoc(d){d.id=uid();d.blocks.forEach(b=>b.id=uid());S.doc=normDoc(d);S.hist=[];S.fut=[];S.cur=null;await preload(S.doc);renderAll();snap();await saveLocal();focusBlk(S.doc.blocks[0].id,true)}
function setStyle(v){
  if(v==='edit'){mark();return openStyles()}
  const b=S.cur&&byId(S.cur);if(!b||(b.type!=='p'&&b.type!=='h')){mark();return toast('樣式只用在段落與標題')}
  if(v.startsWith('c:')){b.type='p';delete b.lv;b.st=v.slice(2)}
  else if(v==='p'){b.type='p';delete b.lv;delete b.st}
  else{b.type='h';b.lv=+v[1];delete b.st}
  blockOp('rebuild');focusBlk(b.id,true);
}
$('#styleSel').addEventListener('change',e=>setStyle(e.target.value));
$('#ffSel').addEventListener('change',e=>{const v=e.target.value;e.target.value='';if(v)wrapFx('ff',v==='x'?'':v)});
$('#fxSel').addEventListener('change',e=>{const v=e.target.value;e.target.value='';if(v)wrapFx('e',v==='x'?'':v)});
$('#fsSel').addEventListener('change',e=>{const v=e.target.value;e.target.value='';if(v)wrapFx('fs',v==='x'?'':v)});
$('#lsSel').addEventListener('change',e=>{const v=e.target.value;e.target.value='';const b=S.cur&&byId(S.cur);if(!b||!v)return;b.ps=b.ps||{};if(v==='x')delete b.ps.ls;else b.ps.ls=+v;applyPS(S.els.get(b.id),b);changed()});
function fillFfSel(){$('#ffSel').innerHTML='<option value="">字型</option>'+fontOpts('any')+'<option value="x">預設字型</option>'}
$('#zoomSel').addEventListener('change',e=>{const v=e.target.value;if(v==='flow')return setFlow(true);if(S.flow)setFlow(false);$('#zoomSel').value=v;fit()});
addEventListener('resize',()=>later('fit',120,()=>{if(S.flow)renderAll();else fit();if($('#ov-draw').classList.contains('open'))drawE()}));
$('#title').addEventListener('input',e=>{S.doc.title=e.target.value;applyPageStyle();changed()});
$('#ctx').addEventListener('change',e=>{const id=e.target.id;if(!['grSt','grSz','grTr','grFf'].includes(id))return;const b=byId(S.cur);if(!b)return;const v=e.target.value;if(id==='grSt'){b.st=v;b.cols=0;if(v==='bpmf'&&/^[\u4e00-\u9fff]/.test(b.text||''))b.text='ㄅㄆㄇㄈ';if(['calc','dot','line'].includes(v))b.text='';if(v==='en'&&/[^\x20-\x7e]/.test(b.text||''))b.text='apple';if(v==='gao'){b.flow=true}}if(id==='grSz'){b.sz=+v;b.cols=0}if(id==='grTr')b.trace=+v;if(id==='grFf'){b.ff=v}fill(S.els.get(b.id),b);changed(true);later('pg',60,paginate);ctx()});
$('#ctx').addEventListener('input',e=>{if(e.target.id==='grT'){const b=byId(S.cur);b.text=e.target.value;drawGrid(S.els.get(b.id),b);changed();return}if(e.target.id==='grpT'||e.target.id==='aktT'){const b=byId(S.cur);b.title=e.target.value;fill(S.els.get(b.id),b);changed();return}if(e.target.id==='imgW'){const b=byId(S.cur);b.w=+e.target.value;$('#imgWv').textContent=b.w+'%';const im=S.els.get(b.id).querySelector('img');if(im)im.style.width=b.w+'%';changed()}});
function toggleMenu(btn){const pt=$('#miPjTex');if(pt)pt.hidden=!S.doc?.proj;const m=$('#m-'+btn.dataset.menu),open=m.classList.contains('open');closeMenus();if(open)return;const r=btn.getBoundingClientRect();m.style.left=Math.max(6,Math.min(r.left,innerWidth-250))+'px';m.style.top=r.bottom+6+'px';m.style.maxHeight=Math.max(160,innerHeight-r.bottom-18)+'px';m.scrollTop=0;m.classList.add('open');btn.classList.add('open')}
function closeMenus(){$$('.menu.open').forEach(m=>m.classList.remove('open'));$$('.mb.open').forEach(m=>m.classList.remove('open'))}
document.addEventListener('keydown',e=>{
  const mod=e.ctrlKey||e.metaKey,k=e.key.toLowerCase();
  if(mod&&e.shiftKey&&k==='c'){e.preventDefault();return openStats()}
  if(mod&&(k==='/'||e.key==='?')){e.preventDefault();return $('#ov-help').classList.add('open')}
  if(mod&&e.shiftKey&&k==='h'){e.preventDefault();return setUI('tbc',!document.body.classList.contains('tbc'))}
  if(e.key==='Escape'&&document.body.classList.contains('focus')&&!$('.ov.open'))setUI('focus',false);
  if(e.key==='Escape'){closeMenus();if(S.painter){S.painter=null;$('#fpBtn').classList.remove('on')}$$('.ov.open').forEach(o=>{if(o.id!=='ov-draw'){o.classList.remove('open');if(o.contains(document.activeElement))document.activeElement.blur()}});clearFind()}
  if(e.target.closest?.('.ov.open'))return;
  if(mod&&k==='z'&&!e.target.matches('textarea,input')){e.preventDefault();e.shiftKey?redo():undo()}
  else if(mod&&k==='y'){e.preventDefault();redo()}
  else if(mod&&k==='s'){e.preventDefault();saveLocal();toast('已儲存在這個瀏覽器')}
  else if(mod&&k==='f'){e.preventDefault();openFind()}
  else if((mod&&k==='m')||(e.altKey&&e.key==='=')){e.preventDefault();openMathInline('m')}
  else if(mod&&e.altKey&&['1','2','3','0'].includes(e.key)){e.preventDefault();setStyle(e.key==='0'?'p':'h'+e.key)}
  else if(e.altKey&&(e.key==='ArrowUp'||e.key==='ArrowDown')&&S.cur){e.preventDefault();blockOp(e.key==='ArrowUp'?'up':'down')}
});

/* ---------- paragraph dialog ---------- */
function openPara(){
  const b=S.cur&&byId(S.cur);if(!b)return toast('先點選一個區塊');
  const ps=b.ps||{};$('#pp-al').value=b.align||'';$('#pp-al').disabled=!(b.type==='p'||b.type==='h');
  $('#pp-ind').value=ps.ind||0;$('#pp-fi').value=ps.fi||0;$('#pp-hg').value=ps.hg||0;$('#pp-ls').value=ps.ls?String(ps.ls):'';$('#pp-sb').value=ps.sb??'';$('#pp-sa').value=ps.sa??'';
  $('#ov-para').classList.add('open');
}
$('#ov-para').addEventListener('input',()=>{
  const b=S.cur&&byId(S.cur);if(!b)return;const ps=b.ps=b.ps||{};
  const num=(id)=>{const v=$(id).value;return v===''?undefined:Math.max(0,+v)};
  ps.ind=num('#pp-ind')||0;ps.fi=num('#pp-fi')||0;ps.hg=num('#pp-hg')||0;ps.ls=$('#pp-ls').value?+$('#pp-ls').value:undefined;ps.sb=num('#pp-sb');ps.sa=num('#pp-sa');
  for(const k in ps)if(ps[k]===undefined||ps[k]===0&&(k==='ind'||k==='fi'||k==='hg'))delete ps[k];
  if(b.type==='p'||b.type==='h'){b.align=$('#pp-al').value;S.els.get(b.id).querySelector('.rt').style.textAlign=b.align?AL[b.align]:''}
  applyPS(S.els.get(b.id),b);changed();
});
$('#pp-reset').addEventListener('click',()=>{const b=S.cur&&byId(S.cur);if(!b)return;delete b.ps;if(b.type==='p'||b.type==='h')b.align='';blockOp('rebuild');openPara()});

/* ---------- styles dialog ---------- */
let syKey='p';
function syObj(k){return k.startsWith('c:')?S.doc.styles.cu.find(c=>c.id===k.slice(2)):S.doc.styles[k]}
function openStyles(){
  const b=S.cur&&byId(S.cur);syKey=b?.type==='h'?'h'+b.lv:b?.st&&syObj('c:'+b.st)?'c:'+b.st:'p';
  fillSy();$('#ov-sty').classList.add('open');
}
function fillSy(){
  const cu=S.doc.styles.cu;
  $('#sy-sel').innerHTML=[['p','內文'],['h1','標題 1'],['h2','標題 2'],['h3','標題 3'],...cu.map(c=>['c:'+c.id,c.name])].map(([k,n])=>`<option value="${k}">${esc(n)}</option>`).join('');
  $('#sy-sel').value=syKey;const x=syObj(syKey);if(!x){syKey='p';return fillSy()}
  $('#sy-ff').innerHTML='<option value="">跟內文相同</option>'+Object.entries(BUILTIN).map(([k,v])=>`<option value="${k}">${esc(v[0])}</option>`).join('')+S.fonts.map(f=>`<option value="u:${f.id}">${esc(f.name)}</option>`).join('');
  $('#sy-name').value=syKey.startsWith('c:')?x.name:$('#sy-sel').selectedOptions[0].textContent;$('#sy-name').disabled=!syKey.startsWith('c:');
  $('#sy-ff').value=x.ff||'';$('#sy-fs').value=x.fs||'';$('#sy-fs').placeholder=String(r2(S.doc.set.size*(FAC[syKey]||1)));$('#sy-b').checked=!!x.b;$('#sy-i').checked=!!x.i;$('#sy-c').value=x.c||'';$('#sy-al').value=x.al||'';$('#sy-sb').value=x.sb||0;$('#sy-sa').value=x.sa||0;
  $('#sy-del').hidden=!syKey.startsWith('c:');syPrev();
}
function syPrev(){const x=syObj(syKey),p=$('#sy-prev');p.style.fontFamily=x.ff?famCSS(x.ff):cssFont();p.style.fontSize=((x.fs||S.doc.set.size*(FAC[syKey]||1))*PT)+'px';p.style.fontWeight=x.b?700:400;p.style.fontStyle=x.i?'italic':'normal';p.style.color=x.c||'#111';p.style.textAlign=x.al?AL[x.al]:'left'}
$('#sy-sel').addEventListener('change',e=>{syKey=e.target.value;fillSy()});
$('#ov-sty').addEventListener('input',e=>{
  if(e.target.id==='sy-sel')return;
  const x=syObj(syKey);if(!x)return;
  if(syKey.startsWith('c:'))x.name=$('#sy-name').value||'自訂樣式';
  x.ff=$('#sy-ff').value;x.fs=+$('#sy-fs').value||0;x.b=$('#sy-b').checked?1:0;x.i=$('#sy-i').checked?1:0;x.c=$('#sy-c').value;x.al=$('#sy-al').value;x.sb=+$('#sy-sb').value||0;x.sa=+$('#sy-sa').value||0;
  syPrev();if(e.target.id==='sy-name')$('#sy-sel').selectedOptions[0].textContent=x.name;refreshStyles();
});
$('#sy-new').addEventListener('click',()=>{const c={id:uid(),name:'自訂樣式 '+(S.doc.styles.cu.length+1),ff:'',fs:0,b:0,i:0,c:'',al:'',sb:0,sa:0};S.doc.styles.cu.push(c);syKey='c:'+c.id;fillSy();refreshStyles();$('#sy-name').focus();$('#sy-name').select()});
$('#sy-del').addEventListener('click',()=>{const id=syKey.slice(2);S.doc.styles.cu=S.doc.styles.cu.filter(c=>c.id!==id);S.doc.blocks.forEach(b=>{if(b.st===id){delete b.st;const el=S.els.get(b.id);if(el){const ne=mk(b);el.replaceWith(ne);S.els.set(b.id,ne)}}});syKey='p';fillSy();refreshStyles()});
/* ---------- math dialog ---------- */
const PAL=[['選填格','\\fillin{#?}','\\fillin{⑫}'],['分數','\\frac{#?}{#?}','\\dfrac{a}{b}'],['根號','\\sqrt{#?}','\\sqrt{x}'],['上標','#@^{#?}','x^2'],['下標','#@_{#?}','x_1'],['×','\\times','\\times'],['÷','\\div','\\div'],['±','\\pm','\\pm'],['≈','\\approx','\\approx'],['≠','\\ne','\\ne'],['≤','\\le','\\le'],['≥','\\ge','\\ge'],['°','^\\circ','^\\circ'],['→','\\rightarrow','\\rightarrow'],['∝','\\propto','\\propto'],['ρ','\\rho','\\rho'],['Δ','\\Delta','\\Delta'],['θ','\\theta','\\theta'],['λ','\\lambda','\\lambda'],['μ','\\mu','\\mu'],['Ω','\\Omega','\\Omega'],['π','\\pi','\\pi'],['向量','\\vec{#?}','\\vec{F}'],['單位','\\mathrm{#?}','\\mathrm{cm}'],['∠','\\angle','\\angle'],['△','\\triangle','\\triangle']];
let mf=null,mtab='m';
$('#pal').innerHTML=PAL.map((p,i)=>`<button data-p="${i}" title="${esc(p[2])}">${esc(p[0])}</button>`).join('');
$('#pal').addEventListener('click',e=>{const i=e.target.closest('[data-p]')?.dataset.p;if(i==null)return;const p=PAL[i];if(mf){mf.focus();mf.insert(p[1],{format:'latex',selectionMode:'placeholder'});$('#mtex').value=mf.value;mprev()}else{const t=$('#mtex');t.value+=p[2];t.focus();mprev()}});
function ensureMF(){
  if(mf||!window.MathfieldElement)return;
  try{MathfieldElement.fontsDirectory='https://cdn.jsdelivr.net/npm/mathlive@0.109.2/fonts/';MathfieldElement.soundsDirectory=null}catch{}
  mf=new MathfieldElement();mf.smartFence=true;$('#mfHost').append(mf);try{mf.macros={...mf.macros,fillin:{args:1,def:'\\boxed{\\text{#1}}'}}}catch{}
  mf.addEventListener('input',()=>{$('#mtex').value=mf.value;mprev()});
}
function mprev(){const t=$('#mtex').value;try{katex.render(t||'\\square',$('#mprev'),{displayMode:true,throwOnError:true});$('#merr').textContent=''}catch(er){$('#merr').textContent='公式有誤：'+er.message.replace(/^KaTeX parse error: /,'')}}
function cprev(){const t=$('#ctex').value;try{katex.render('\\ce{'+(t||'H2O')+'}',$('#cprev'),{displayMode:true,throwOnError:true});$('#merr').textContent=''}catch{$('#merr').textContent='化學式有誤'}}
$('#mtex').addEventListener('input',()=>{if(mf)mf.value=$('#mtex').value;mprev()});
$('#ctex').addEventListener('input',cprev);
$$('[data-mt]').forEach(b=>b.addEventListener('click',()=>setMT(b.dataset.mt)));
function setMT(t){mtab=t;$$('[data-mt]').forEach(b=>b.classList.toggle('on',b.dataset.mt===t));$('#mpane').hidden=t!=='m';$('#cpane').hidden=t!=='c';$('#merr').textContent='';t==='m'?mprev():cprev()}
function openMath(target,tab,val){
  S.math=target;ensureMF();
  $('#mtex').value=tab==='m'?(val||''):'';$('#ctex').value=tab==='c'?(val||''):'';
  if(mf)mf.value=$('#mtex').value;
  $('#mdel').hidden=!target.span;$('#mseg').hidden=!!target.eq;
  setMT(tab);$('#ov-math').classList.add('open');
  setTimeout(()=>{tab==='c'?$('#ctex').focus():(mf||$('#mtex')).focus()},60);
}
function openMathInline(tab){if(!restoreRange())return toast('先在文字裡點一下要插入公式的位置');openMath({range:S.range.cloneRange()},tab,'')}
function openEq(){const b=S.cur&&byId(S.cur);if(!b||b.type!=='eq')return;openMath({eq:b},'m',b.tex)}
$('#mok').addEventListener('click',()=>{
  const t=S.math,val=(mtab==='m'?$('#mtex').value:$('#ctex').value).trim();
  if($('#merr').textContent)return;
  $('#ov-math').classList.remove('open');
  if(t.eq){t.eq.tex=val;drawEq(S.els.get(t.eq.id),t.eq);changed();return paginate()}
  if(!val)return;
  let s=t.span;
  if(s){s.dataset.tex=val;if(mtab==='c')s.dataset.k='ce';else delete s.dataset.k;renderMath(t.field);t.field.dispatchEvent(new Event('input',{bubbles:true}));return}
  s=document.createElement('span');s.className='m';s.dataset.tex=val;if(mtab==='c')s.dataset.k='ce';
  S.range=t.range;insertAtCaret(s);
});
$('#mdel').addEventListener('click',()=>{const t=S.math;t.span.remove();$('#ov-math').classList.remove('open');t.field.dispatchEvent(new Event('input',{bubbles:true}))});
$('#ov-math').addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.tagName==='INPUT'){e.preventDefault();$('#mok').click()}});

/* ---------- blanks & symbols ---------- */
function openBlank(t){S.blank=t;$('#bw').value=t.span?.dataset.w||4;$('#ba').value=t.span?.dataset.a||'';$('#bdel').hidden=!t.span;$('#ov-blank').classList.add('open');setTimeout(()=>$('#ba').focus(),60)}
$('#bok').addEventListener('click',()=>{
  const t=S.blank,w=Math.min(20,Math.max(1,parseFloat($('#bw').value)||4));$('#ov-blank').classList.remove('open');
  if(t.span){t.span.dataset.w=w;t.span.dataset.a=$('#ba').value;drawBlank(t.span);t.field.dispatchEvent(new Event('input',{bubbles:true}));return}
  const s=document.createElement('span');s.className='bl';s.dataset.w=w;s.dataset.a=$('#ba').value;S.range=t.range;insertAtCaret(s);
});
$('#bdel').addEventListener('click',()=>{const t=S.blank;t.span.remove();$('#ov-blank').classList.remove('open');t.field.dispatchEvent(new Event('input',{bubbles:true}))});
$('#ov-blank').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();$('#bok').click()}});
$('#syms').innerHTML=SYMS.map(c=>`<button data-s="${esc(c)}">${esc(c)}</button>`).join('');
$('#syms').addEventListener('click',e=>{const c=e.target.closest('[data-s]')?.dataset.s;if(!c)return;const f=restoreRange();if(!f)return;document.execCommand('insertText',false,c);S.range=getSelection().getRangeAt(0).cloneRange();toast('已插入 '+c)});

/* ---------- find & replace ---------- */
function openFind(){$('#ov-find').classList.add('open');const s=getSelection().toString();if(s&&s.length<40)$('#fq').value=s;setTimeout(()=>{$('#fq').focus();$('#fq').select()},50);runFind()}
function runFind(){
  const qq=$('#fq').value,out=[];
  if(qq)for(const f of $$('#pages .rt[data-f]')){const w=document.createTreeWalker(f,NodeFilter.SHOW_TEXT,{acceptNode:n=>n.parentElement.closest('.m,.bl')?2:1});let n;while(n=w.nextNode()){let i=0;while((i=n.data.indexOf(qq,i))>=0){const r=new Range();r.setStart(n,i);r.setEnd(n,i+qq.length);out.push(r);i+=qq.length}}}
  S.find.list=out;if(S.find.i>=out.length)S.find.i=out.length-1;if(S.find.i<0&&out.length)S.find.i=0;
  paintFind();
}
function paintFind(){
  const {list,i}=S.find;
  $('#fcount').textContent=$('#fq').value?(list.length?`第 ${i+1} 個，共 ${list.length} 個`:'找不到'):'輸入文字開始尋找（公式內的文字不會被取代）';
  if(window.CSS?.highlights&&window.Highlight){CSS.highlights.set('find',new Highlight(...list));CSS.highlights.set('findcur',list[i]?new Highlight(list[i]):new Highlight())}
  list[i]?.startContainer.parentElement?.scrollIntoView({block:'center'});
}
function clearFind(){if(window.CSS?.highlights){CSS.highlights.delete('find');CSS.highlights.delete('findcur')}}
$('#fq').addEventListener('input',()=>{S.find.i=0;runFind()});
$('#fnext').addEventListener('click',()=>{const n=S.find.list.length;if(n){S.find.i=(S.find.i+1)%n;paintFind()}});
$('#fprev').addEventListener('click',()=>{const n=S.find.list.length;if(n){S.find.i=(S.find.i-1+n)%n;paintFind()}});
$('#fone').addEventListener('click',()=>{const r=S.find.list[S.find.i];if(!r)return;const f=r.startContainer.parentElement.closest('.rt[data-f]');r.deleteContents();r.insertNode(document.createTextNode($('#fr').value));f.normalize();f.dispatchEvent(new Event('input',{bubbles:true}));runFind()});
$('#fall').addEventListener('click',()=>{
  const qq=$('#fq').value,rp=$('#fr').value;if(!qq)return;let n=0;const touched=new Set(S.find.list.map(r=>r.startContainer));
  for(const t of touched){const parts=t.data.split(qq);n+=parts.length-1;t.data=parts.join(rp)}
  new Set([...touched].map(t=>t.parentElement.closest('.rt[data-f]'))).forEach(f=>f&&f.dispatchEvent(new Event('input',{bubbles:true})));
  runFind();toast(`已取代 ${n} 處`);
});
$('#ov-find').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();$('#fnext').click()}});

/* ---------- layout dialog ---------- */
function layoutInfo(){const s=S.doc.set;$('#logoInfo').textContent='頁首 logo：'+(s.logo?'已設定':'未設定');$('#wmInfo').textContent='浮水印圖片：'+(s.wm.img?'已設定（優先於文字）':'未設定')}
function layoutVis(){const s=S.doc.set;$('#lcustom').hidden=s.paper!=='custom';$('#leo').hidden=!s.eo;$('#hfLab1').textContent=s.eo?'奇數頁首':'頁首';$('#hfLab2').textContent=s.eo?'奇數頁尾':'頁尾'}
function openLayout(tab){
  const s=S.doc.set;fillFontSelects();
  $$('#ov-layout [data-k]').forEach(el=>{const v=getPath(s,el.dataset.k);if(el.type==='checkbox')el.checked=!!v;else el.value=v??''});
  if(tab)$$('#ltabs [data-lt]').forEach(b=>b.classList.toggle('on',b.dataset.lt===tab)),$$('#ov-layout .lt').forEach(x=>x.classList.toggle('on',x.dataset.lt===tab));
  layoutInfo();layoutVis();$('#ov-layout').classList.add('open');
}
$('#ltabs').addEventListener('click',e=>{const b=e.target.closest('[data-lt]');if(!b)return;$$('#ltabs [data-lt]').forEach(x=>x.classList.toggle('on',x===b));$$('#ov-layout .lt').forEach(x=>x.classList.toggle('on',x.dataset.lt===b.dataset.lt));$('#ov-layout .dlg').scrollTop=0});
const GEO=/^(paper|pw|ph|orient|cols|mg\.|gut|size|qfmt|qstart|olab|sfstart|amode|bracket|restart|capfmt|eqfmt)/;
$('#ov-layout').addEventListener('input',e=>{
  const el=e.target.closest('[data-k]');if(!el)return;const s=S.doc.set,k=el.dataset.k;
  let v=el.type==='checkbox'?el.checked:el.type==='number'||el.type==='range'||el.dataset.n?+el.value:el.value;
  if(el.type==='number'&&(isNaN(v)||el.value===''))return;
  if(k==='font'&&!v)v='serif';
  setPath(s,k,v);layoutVis();
  if(/^(font|latin|fc\.|fcuc)/.test(k)){buildMix();changed(true);return}
  if(GEO.test(k)){if(e.type==='input'&&el.type==='number'){later('lgeo',400,()=>{const c=S.cur;renderAll();if(c&&byId(c)){S.cur=c;mark()}})}else{const c=S.cur;renderAll();if(c&&byId(c)){S.cur=c;mark()}}}
  else{genStyles();applyPageStyle();nums();S.doc.blocks.forEach(b=>{const el=S.els.get(b.id);if(el&&b.type==='eq')drawEq(el,b)});later('pg',60,paginate)}
  changed(true);
});
$('#auxIn').addEventListener('change',async e=>{
  const f=e.target.files[0];if(!f)return;const ext={'image/png':'png','image/jpeg':'jpg'}[f.type];if(!ext)return toast('請用 PNG 或 JPG 圖片');
  const id=uid();await storeFile({id,kind:'img',blob:f,type:f.type});S.urls[id]=URL.createObjectURL(f);
  const s=S.doc.set;if(S.auxKind==='logo'){s.logo=id;s.logoExt=ext}else{s.wm.img=id;s.wm.ext=ext}
  layoutInfo();applyPageStyle();changed(true);
});

/* ---------- LaTeX ---------- */
const TX={'\\':'\\textbackslash{}','{':'\\{','}':'\\}','$':'\\$','&':'\\&','#':'\\#','^':'\\textasciicircum{}','_':'\\_','%':'\\%','~':'\\textasciitilde{}'};
const et=s=>s.replace(/[\\{}$&#^_%~]/g,c=>TX[c]).replace(/\u00a0/g,' ');
const csn=id=>id.replace(/\d/g,d=>'ABCDEFGHIJ'[d]);
const fcsName=k=>csn(k.replace(/[^a-z0-9]/g,''));
function fcs(k){if(!isFont(k))return '';S.tf.add(k);const n=fcsName(k);return `\\ffc${n}\\ffl${n} `}
function fspec(k,files,cjk){
  if(hasFont(k)){const f=S.fonts.find(x=>x.id===k.slice(2));const fn=`font-${f.id}.${f.ext}`;pushFile(files,'fonts/'+fn,'idb:'+f.id);return ['Path=fonts/'+(cjk?',AutoFakeBold=2.5':`,BoldFont=${fn},BoldFeatures={FakeBold=2.5}`),fn,f.name]}
  if(BUILTIN[k]){if(S.bc)return bcFont(k,files,cjk);return ['',BUILTIN[k][1],BUILTIN[k][0]]}
  const g=GFM[k];if(!g)return null;
  if(g[6])return ['',g[6],g[1]];
  const fn=`gf-${g[0]}.ttf`;pushFile(files,'fonts/'+fn,'gf:'+g[0]);let o='Path=fonts/';
  if(g[5]){const bn=`gf-${g[0]}-bold.ttf`;pushFile(files,'fonts/'+bn,'gfb:'+g[0]);o+=`,BoldFont=${bn}`}else o+=cjk?',AutoFakeBold=2.5':`,BoldFont=${fn},BoldFeatures={FakeBold=2.5}`;
  return [o,fn,g[1]];
}
const hexList=cps=>cps.map(c=>'"'+c.toString(16).toUpperCase()).join(',');
function fontPre(files){
  const s=S.doc.set,fc=s.fc||{},o=[];
  const m=fspec(s.font,files,1)||fspec('serif',files,1),sub=[],decl=[];
  if(isFont(fc.bpm)){const f=fspec(fc.bpm,files,1);decl.push('\\xeCJKDeclareCharClass{CJK}{"02C7,"02C9 -> "02CB,"02D9}','\\xeCJKDeclareSubCJKBlock{Bpm}{"3100 -> "312F,"31A0 -> "31BF,"02C7,"02C9 -> "02CB,"02D9}');sub.push(`Bpm={[${f[0]}]${f[1]}}`)}
  const cp=cusCps(s);if(isFont(fc.cus)&&cp.length){const f=fspec(fc.cus,files,1);decl.push(`\\xeCJKDeclareCharClass{CJK}{${hexList(cp)}}`,`\\xeCJKDeclareSubCJKBlock{Cus}{${hexList(cp)}}`);sub.push(`Cus={[${f[0]}]${f[1]}}`)}
  o.push(...decl,`\\setCJKmainfont[${[m[0],...sub].filter(Boolean).join(',')}]{${m[1]}}  % ${m[2]}`);
  if(isFont(fc.pun)){const f=fspec(fc.pun,files,1);o.push(`\\setCJKfamilyfont{dxpun}[${f[0]}]{${f[1]}}`,'\\xeCJKsetup{PunctFamily=dxpun}')}
  if(s.latin==='same'){const f=fspec(s.font,files,0)||m;o.push(`\\setmainfont[${f[0]}]{${f[1]}}`)}
  else if(s.latin!=='lm'&&isFont(s.latin)){const f=fspec(s.latin,files,0);o.push(`\\setmainfont[${f[0]}]{${f[1]}}  % ${f[2]}`)}
  if(isFont(fc.dig)){const f=fspec(fc.dig,files,0);o.push(`\\newfontfamily\\dxdig[${f[0]}]{${f[1]}}`,'\\XeTeXinterchartokenstate=1','\\newXeTeXintercharclass\\DxDig','\\count255=`0 \\loop\\XeTeXcharclass\\count255=\\DxDig \\ifnum\\count255<`9 \\advance\\count255 1 \\repeat','\\makeatletter\\newcommand\\dxon{\\let\\dx@fam\\f@family\\dxdig}\\newcommand\\dxoff{\\ifdefined\\dx@fam\\fontfamily{\\dx@fam}\\selectfont\\fi}\\makeatother','\\XeTeXinterchartoks 0 \\DxDig {\\dxon}\\XeTeXinterchartoks 4095 \\DxDig {\\dxon}','\\XeTeXinterchartoks \\DxDig 0 {\\dxoff}\\XeTeXinterchartoks \\DxDig 4095 {\\dxoff}')}
  return o.join('\n');
}
function pushFile(files,name,src){if(!files.some(x=>x[0]===name))files.push([name,src])}
const FXT={dot:x=>`\\CJKunderdot{${x}}`,wave:x=>`\\CJKunderwave{${x}}`,dbl:x=>`\\CJKunderdblline{${x}}`,strike:x=>`\\CJKsout{${x}}`,box:x=>`\\fbox{${x}}`,shade:x=>`\\colorbox{black!12}{\\strut ${x}}`};
function r2t(h,cell){
  const t=document.createElement('template');t.innerHTML=h||'';
  const w=(n,first)=>{
    if(n.nodeType===3)return et(n.data);
    if(n.nodeType!==1)return '';
    const kids=()=>[...n.childNodes].map((c,i)=>w(c,i===0)).join('');
    switch(n.tagName){
      case 'B':case 'STRONG':return `\\textbf{${kids()}}`;
      case 'I':case 'EM':return `\\textit{${kids()}}`;
      case 'U':return `\\uline{${kids()}}`;
      case 'SUP':return `\\textsuperscript{${kids()}}`;
      case 'SUB':return `\\textsubscript{${kids()}}`;
      case 'FONT':{let c=(n.getAttribute('color')||'').replace('#','');if(c.length===3)c=[...c].map(x=>x+x).join('');return /^[0-9a-f]{6}$/i.test(c)?`\\textcolor[HTML]{${c.toUpperCase()}}{${kids()}}`:kids()}
      case 'SPAN':
        if(n.classList.contains('bl')){const wd=n.dataset.w||4,a=n.dataset.a;return S.doc.set.ans&&a?`\\underline{\\makebox[${wd}em]{\\textcolor{red}{${et(a)}}}}`:`\\underline{\\hspace{${wd}em}}`}
        if(n.classList.contains('sf'))return `\\sfbox{${circ(++S.sfc)}}`;
        if(n.classList.contains('fn'))return `\\footnote{${String(n.dataset.t||'').split('$').map((x,i)=>i%2?'$'+x+'$':et(x)).join('')}}`;
        if(n.classList.contains('xr'))return n.dataset.k==='p'?`第~\\pageref{b${n.dataset.to}}~頁`:et(xrText(n.dataset.to,'n'));
        if(n.classList.contains('cm'))return kids();
        if(n.classList.contains('fx')){const d=n.dataset;let x=kids(),pre='';if(d.ff)pre+=fcs(d.ff);if(d.fs)pre+=`\\fontsize{${d.fs}pt}{${r2(d.fs*1.25*S.doc.set.spread)}pt}\\selectfont `;x=pre?`{${pre}${x}}`:x;if(d.e&&FXT[d.e])x=FXT[d.e](x);if(d.hl&&HL[d.hl])x=`\\colorbox[HTML]{${HL[d.hl].slice(1).toUpperCase()}}{\\strut ${x}}`;return x}
        return n.dataset.k==='ce'?`\\ce{${n.dataset.tex}}`:`$${n.dataset.tex}$`;
      case 'INS':return kids();
      case 'DEL':return '';
      case 'BR':return cell?'\\\\':(n.nextSibling?'\\newline ':'');
      case 'DIV':case 'P':return (first?'':(cell?'\\\\':'\n\n'))+kids();
      case 'UL':case 'OL':{if(cell)return kids();const e=n.tagName==='UL'?'itemize':'enumerate';return `\n\\begin{${e}}[leftmargin=2em,itemsep=2pt,topsep=3pt]\n${kids()}\\end{${e}}\n`}
      case 'LI':return cell?kids()+' ':`  \\item ${kids()}\n`;
      default:return kids();
    }
  };
  let o=[...t.content.childNodes].map((c,i)=>w(c,i===0)).join('').trim();
  if(cell){o=o.replace(/(\\\\)+$/,'');if(o.includes('\\\\'))o=`\\makecell{${o}}`}
  return o;
}
function styCmd(x,fac){
  let c='';if(!x)return c;
  if(x.ff)c+=fcs(x.ff);
  const fs=x.fs||(fac!==1?S.doc.set.size*fac:0);if(fs)c+=`\\fontsize{${r2(fs)}pt}{${r2(fs*1.25*S.doc.set.spread)}pt}\\selectfont `;
  if(x.b)c+='\\bfseries ';if(x.i)c+='\\itshape ';if(x.c)c+=`\\color[HTML]{${x.c.slice(1).toUpperCase()}}`;
  return c;
}
const ENV={c:'center',r:'flushright'};
function psTex(b,x){
  const ps=b.ps||{},st=b.type==='p'?styleOf(b):null;
  const sb=ps.sb??st?.sb??0,sa=ps.sa??st?.sa??0;
  if(b.type==='h'&&ps.sb==null&&ps.sa==null&&!ps.ls&&!ps.ind)return x;
  if(!sb&&!sa&&!ps.ls&&!ps.ind&&!ps.fi&&!ps.hg)return x;
  return `\\par${sb?`\\vspace{${sb}pt}`:''}{${ps.ind||ps.hg?`\\setlength{\\leftskip}{\\dimexpr${ps.ind||0}cm+${ps.hg||0}em\\relax}`:''}${ps.hg?`\\setlength{\\parindent}{-${ps.hg}em}`:''}${ps.ls?`\\linespread{${r2(S.doc.set.spread*ps.ls)}}\\selectfont `:''}${ps.fi&&!ps.hg?`\\setlength{\\parindent}{${ps.fi}em}`:''}\n${x}\\par}${sa?`\\vspace{${sa}pt}`:''}`;
}
function tblTex(b){
  tnorm(b);const own=towner(b),R=b.rows.length,C=b.rows[0].length,bd=b.bd;
  const cwS=b.cw?b.cw.reduce((x,y)=>x+y,0):0;
  const spec=(j,cs,al,va)=>{let a=al||'c';if(b.cw){const f=b.cw.slice(j,j+cs).reduce((x,y)=>x+y,0)/cwS;a=`>{${{l:'\\raggedright',c:'\\centering',r:'\\raggedleft',j:''}[al||'c']}\\arraybackslash}${{t:'p',m:'m',b:'b'}[va||'m']}{\\dimexpr${r2(f*0.94)}\\linewidth-2\\tabcolsep\\relax}`}const l=(bd==='all'||bd==='outer')&&j===0?'|':'';const r=bd==='all'||(bd==='outer'&&j+cs===C)?'|':'';return l+a+r};
  const lines=[];
  if(bd==='all'||bd==='outer')lines.push('\\hline');else if(bd==='three')lines.push('\\toprule');
  for(let i=0;i<R;i++){
    const cells=[];
    for(let j=0;j<C;){
      const [ai,aj]=own[i][j],m=b.meta[ai][aj],cs=m.cs||1;
      if(ai!==i||aj!==j){if(ai===i){j++;continue}cells.push(`\\multicolumn{${cs}}{${spec(j,cs,m.al,m.va)}}{${m.bg?`\\cellcolor[HTML]{${TBG[m.bg].slice(1).toUpperCase()}}`:''}}`);j+=cs;continue}
      let x=r2t(b.rows[i][j],1);
      if(m.dg){const p=String(b.rows[i][j]||'').split(/<br\s*\/?>|<\/div><div>|<div>/).map(s=>r2t(s,1)).filter(Boolean);x=`\\diagbox[height=2.2em]{${p[1]||''}}{${p[0]||''}}`}
      if(b.head&&i===0&&x)x=`\\textbf{${x}}`;
      if((m.rs||1)>1)x=`\\multirow{${m.rs}}{*}{${x}}`;
      if(m.bg)x=`\\cellcolor[HTML]{${TBG[m.bg].slice(1).toUpperCase()}}${x}`;
      cells.push(`\\multicolumn{${cs}}{${m.dg?(spec(j,cs,'c',m.va).replace(/^\|?/,s=>s+'@{}').replace(/\|?$/,s=>'@{}'+s)):spec(j,cs,m.al,m.va)}}{${x}}`);j+=cs;
    }
    let ln='';
    if(bd==='all'){const segs=[];let st=-1;for(let j=0;j<C;j++){const [ai,aj]=own[i][j],m=b.meta[ai][aj],end=ai+(m.rs||1)-1===i;if(end&&st<0)st=j;if(!end&&st>=0){segs.push([st,j-1]);st=-1}}if(st>=0)segs.push([st,C-1]);ln=segs.length===1&&segs[0][0]===0&&segs[0][1]===C-1?'\\hline':segs.map(([a,z])=>`\\cline{${a+1}-${z+1}}`).join('')}
    else if(bd==='outer'&&i===R-1)ln='\\hline';
    else if(bd==='three'){if(i===R-1)ln='\\bottomrule';else if(b.head&&i===0)ln='\\midrule'}
    lines.push(cells.join(' & ')+' \\\\'+ln);
  }
  return `\\begin{center}\n\\renewcommand{\\arraystretch}{1.35}\n\\begin{tabular}{${b.cw?Array.from({length:C},(_,j)=>spec(j,1,'c').replace(/\|/g,'')).join(''):'c'.repeat(C)}}\n${lines.join('\n')}\n\\end{tabular}${capTex(b)?`\n\n\\smallskip${capTex(b)}`:''}\n\\end{center}`;
}
function akTex(b,inline){
  const a=S.doc.set.ak,ansT=b.type==='sq'?r2t(b.ans):et(ansShort(b)),P=[];
  if(ansT)P.push(`\\textbf{${et(a.la)}}${ansT}`);if(b.src)P.push(`\\textbf{${et(a.ls)}}${et(b.src)}`);if(b.tag)P.push(`\\textbf{${et(a.lt)}}${et(b.tag)}`);
  let x=P.join('\\quad ');const ex=r2t(b.exp);if(ex)x+=(x?(a.nl?(inline?'\\newline ':'\\par '):'\\quad '):'')+`\\textbf{${et(a.le)}}${ex}`;
  if(!x)return '';
  if(a.box)return `${inline?'\\par':''}\\begin{tcolorbox}[enhanced,colback=white,colframe=akc,coltext=akc,boxrule=0.5pt,arc=1pt,left=4pt,right=4pt,top=2pt,bottom=2pt,before skip=2pt,after skip=4pt${inline?'':`,left skip=${b.type==='sq'||!(b.type==='tf'||S.doc.set.bracket)?'1.8em':'4.2em'}`}]
${x}
\\end{tcolorbox}`;
  return inline?`{\\color{akc}${x}}`:`\\par{\\leftskip=${b.type==='sq'||!(b.type==='tf'||S.doc.set.bracket)?'1.8em':'4.2em'}\\color{akc}${x}\\par}`;
}
function blockTex(b,files){
  const s=S.doc.set,ans=s.ans,ind=s.bracket?'4.2em':'1.8em';
  if(sheet()&&SHEETHIDE.has(b.type))return '';
  switch(b.type){
    case 'p':{
      let x=r2t(b.text);if(!x)return '\\medskip';
      const st=b.st&&S.doc.styles.cu.find(c=>c.id===b.st);
      if(st)x=`{\\styC${csn(st.id)} ${x}\\par}`;
      const al=b.align||st?.al||(st?'':S.doc.styles.p.al)||'';
      if(al==='j')return x;
      return ENV[al]?`\\begin{${ENV[al]}}\n${x}\n\\end{${ENV[al]}}`:x;
    }
    case 'h':{const x=r2t(b.text,1),nm=['section','subsection','subsubsection'][b.lv-1],acl=S.hasToc?`\\addcontentsline{toc}{${nm}}{${x}}`:'';if(b.align==='c'||b.align==='r'){const env=ENV[b.align];return `\\begin{${env}}{\\styH${'abc'[b.lv-1]} ${x}}\\end{${env}}${acl}`}return `\\${nm}*{${x}}${acl}`}
    case 'toc':return `{\\renewcommand{\\contentsname}{${et(b.title||'目錄')}}\\setcounter{tocdepth}{${b.depth||2}}\\tableofcontents}`;
    case 'tbox':{const bg={g:'tbgg',b:'tbgb',y:'tbgy',r:'tbgr'}[b.bg]||'white';const box=b.bd!==0;return `\\begin{textblock*}{${b.w||6}cm}(${b.x??2}cm,${b.y??3}cm)\n${box?`\\begin{tcolorbox}[colback=${bg},colframe=black!80,boxrule=0.5pt,arc=1pt,left=4pt,right=4pt,top=3pt,bottom=3pt]`:`\\noindent\\colorbox{${bg}}{\\begin{minipage}{\\dimexpr${b.w||6}cm-2\\fboxsep}`}\n${r2t(b.body)}\n${box?'\\end{tcolorbox}':'\\end{minipage}}'}\n\\end{textblock*}`}
    case 'mc':case 'tf':{
      const n=S.nums[b.id],br=b.type==='tf'||s.bracket,qw='1.8em',iw=br?'4.2em':qw;
      if(sheet())return `\\qitem{${qw}}{${et(qlab(n))}}${akTex(b,1)}`;
      const lab=(br?(ans&&b.ans?`（\\textcolor{akc}{${et(ansShort(b))}}）`:'（\\quad\\,）'):'')+et(qlab(n));
      let o=`\\qitem{${iw}}{${lab}}${r2t(b.stem)}`;
      if(b.type==='mc'){const c=Math.min(b.opts.length,b.cols||autoCols(b));
        const cells=b.opts.map((x,i)=>`\\oitem{${et(OL(i))}}${r2t(x,1)}`);
        const rows=[];for(let k=0;k<cells.length;k+=c){const row=cells.slice(k,k+c);while(row.length<c)row.push('');rows.push(row.join(' & '))}
        o+=`\n\\par\\noindent\\hspace*{${iw}}\\begin{tabularx}{\\dimexpr\\linewidth-${iw}\\relax}{@{}*{${c}}{X}@{}}\n${rows.join(' \\\\\n')}\n\\end{tabularx}`}
      if(ans){const a=akTex(b);if(a)o+='\n'+a}
      return o;
    }
    case 'sq':{const n=S.nums[b.id],qw='1.8em';
      if(sheet())return `\\qitem{${qw}}{${et(qlab(n))}}${akTex(b,1)}`;
      const o=`\\qitem{${qw}}{${et(qlab(n))}}${r2t(b.stem)}`;
      if(ans)return o+'\n'+akTex(b);
      const h=b.h,W=`\\linewidth-${qw}`;
      switch(b.area){
        case 'lines':return o+`\n\\par\\vspace{2pt}\\noindent\\hspace*{${qw}}\\begin{tikzpicture}\\useasboundingbox (0,0) rectangle (${W},-${h});\\foreach \\i in {1,...,${Math.max(1,Math.floor(h/0.9))}}\\draw[black!55,line width=0.4pt] (0,-\\i*0.9) -- (${W},-\\i*0.9);\\end{tikzpicture}\\par`;
        case 'grid':return o+`\n\\par\\vspace{2pt}\\noindent\\hspace*{${qw}}\\begin{tikzpicture}\\clip (0,0) rectangle (${W},${h});\\draw[step=5mm,black!30,line width=0.3pt] (0,0) grid (${W},${h});\\end{tikzpicture}\\par`;
        case 'box':return o+`\n\\par\\vspace{2pt}\\noindent\\hspace*{${qw}}\\tikz\\draw[black!80,line width=0.5pt] (0,0) rectangle (${W}-1pt,${h});\\par`;
        default:return o+`\n\\par\\vspace{${h}cm}`;
      }
    }
    case 'grid':{if(!b.cols)gridFit(b,S.els.get(b.id));return `\\par\\smallskip\\noindent${(b.al||'c')==='c'?'\\hfill':''}${(b.al)==='r'?'\\hfill':''}\\adjustbox{max width=\\linewidth}{${gridTikz(b)}}${(b.al||'c')==='c'?'\\hfill\\null':''}\\par\\smallskip`}
    case 'grp':{if(sheet())return '';const body=r2t(b.body);return `\\par\\medskip\\noindent{\\bfseries ${et(grpTitle(b))}}\\par`+(body?(b.fr!==0?`\n\\begin{tcolorbox}[colback=white,colframe=black!75,boxrule=0.5pt,arc=1pt,left=5pt,right=5pt,top=3pt,bottom=3pt,before skip=3pt,after skip=4pt]\n${body}\n\\end{tcolorbox}`:`\n${body}\\par`):'')}
    case 'akt':{const LL=aktList();if(!LL.length)return '';const per=b.per||10,rows=[];for(let k=0;k<LL.length;k+=per){const ch=LL.slice(k,k+per);while(ch.length<per)ch.push({n:'',a:''});rows.push(`\\hline \\cellcolor{black!8}題號 & ${ch.map(x=>x.n).join(' & ')} \\\\\\hline \\cellcolor{black!8}答案 & ${ch.map(x=>`\\textcolor{akc}{${et(x.a)}}`).join(' & ')} \\\\\\hline`)}return `${b.title?`\\par\\noindent{\\bfseries ${et(b.title)}}\\par\\smallskip`:''}\\begin{center}\\renewcommand{\\arraystretch}{1.3}\n${rows.map(r=>`\\begin{tabular}{|c|${'p{1.6em}<{\\centering}|'.repeat(per)}}\n${r}\n\\end{tabular}`).join('\\\\[5pt]\n')}\n\\end{center}`}
    case 'tbl':return tblTex(b);
    case 'img':{
      if(!b.src)return '% （這裡有一個還沒選圖片的圖片區塊）';
      const name=`figs/img-${b.src.startsWith('idb:')?b.src.slice(4):b.id}.${b.ext||'png'}`;pushFile(files,name,b.src);
      const wd=b.pos&&b.pos!=='c'?`${r2(b.w*.17)}cm`:'';
      return placeTex(b,`\\includegraphics[width=${wd?'\\linewidth':(b.w/100).toFixed(2)+'\\linewidth'}]{${name}}`,wd);
    }
    case 'fig':return figTikz(b);
    case 'note':{const t=r2t(b.title,1).replace(/^\\makecell\{|\}$/g,''),bd=r2t(b.body),v=NV[b.v]?b.v:'line',c=(NC[b.c]||NC.k).slice(1).toUpperCase();
      const O={line:'colback=white,colframe=nc,boxrule=0.6pt,arc=1pt',gray:'colback=black!6,colframe=black!6,boxrule=0pt,arc=0pt',bar:'enhanced,colback=white,frame hidden,boxrule=0pt,borderline west={2.5pt}{0pt}{nc},left=9pt',tag:`enhanced,colback=white,colframe=nc,boxrule=0.6pt,arc=1pt,attach boxed title to top left={xshift=8pt,yshift=-\\tcboxedtitleheight/2},boxed title style={colback=nc,colframe=nc,arc=1pt,boxrule=0pt},coltitle=white,fonttitle=\\bfseries\\small,title={${t}},top=9pt`,head:`colback=nc!4,colframe=nc,coltitle=white,fonttitle=\\bfseries,title={${t}},arc=2pt,boxrule=0.8pt`}[v];
      const inT=v==='tag'||v==='head'?'':`{\\bfseries\\color{${v==='gray'?'black':'nc'}}${t}}\\par\\smallskip\n`;
      return `{\\definecolor{nc}{HTML}{${c}}\\begin{tcolorbox}[${O},left=${v==='bar'?9:7}pt,right=7pt,top=${v==='tag'?9:4}pt,bottom=4pt,before skip=6pt,after skip=6pt]\n${inT}${bd}\n\\end{tcolorbox}}`}
    case 'eq':return b.tex?`\\[\n${b.tex}${b.num&&S.eqn[b.id]?` \\tag{${S.eqn[b.id]}}`:''}\n\\]`:'';
    case 'raw':return b.code;
  }
  return '';
}
function pageSw(o){
  const [w,h]=paperMM(o),g=MG();
  return `\\pdfpagewidth=${w}mm \\pdfpageheight=${h}mm \\paperwidth=${w}mm \\paperheight=${h}mm\n\\textwidth=\\dimexpr\\paperwidth-${r2(g.l+g.r)}mm\\relax \\textheight=\\dimexpr\\paperheight-${r2(g.t+g.b)}mm\\relax\n\\linewidth=\\textwidth \\columnwidth=\\textwidth \\hsize=\\textwidth \\vsize=\\textheight\n\\makeatletter\\@colht=\\textheight \\@colroom=\\textheight\\makeatother\n\\headwidth=\\textwidth`;
}
function bodyTex(files){
  const s=S.doc.set,out=[];let cur={o:s.orient||'p',cols:s.cols||1};
  const mo=c=>c.cols>1?`\\begin{multicols*}{${c.cols}}`:'',mc=c=>c.cols>1?'\\end{multicols*}':'';
  const js=JSON.stringify(S.doc.blocks);S.refd=new Set([...js.matchAll(/data-to=\\"([a-z0-9]+)\\" data-k=\\"p\\"/g)].map(m=>m[1]));S.hasToc=S.doc.blocks.some(b=>b.type==='toc');
  S.texSec=cur;S.sfc=(+s.sfstart||1)-1;if(mo(cur))out.push(mo(cur));
  for(const b of S.doc.blocks){
    if(b.type==='sec'){const nx={o:b.o||'p',cols:b.cols||1};if(mc(cur))out.push(mc(cur));out.push('\\clearpage');if(nx.o!==cur.o)out.push(pageSw(nx.o));cur=nx;S.texSec=cur;if(mo(cur))out.push(mo(cur));continue}
    if(b.type==='pb'){out.push(cur.cols>1?`${mc(cur)}\n\\clearpage\n${mo(cur)}`:'\\newpage');continue}
    if(b.type==='cb'){out.push(cur.cols>1?'\\par\\columnbreak':'\\newpage');continue}
    let x=blockTex(b,files);if(x&&S.refd.has(b.id))x=`\\label{b${b.id}}`+x;if(x)out.push(psTex(b,x));
  }
  if(mc(cur))out.push(mc(cur));
  S.texSec=null;
  return out.join('\n\n');
}
function tokTex(str,al='l'){const x=String(str||'').split(/(\{頁碼\}|\{總頁數\}|\{標題\}|\{換行\})/).map(p=>p==='{頁碼}'?'\\thepage{}':p==='{總頁數}'?'\\pageref{LastPage}':p==='{標題}'?et(S.doc.title||''):p==='{換行}'?'\\\\':et(p)).join('');return x.includes('\\\\')?`\\shortstack[${al}]{${x}}`:x}
function texSrc(files=[],embed=true){
  const s=S.doc.set,st=S.doc.styles,[pw,ph]=paperMM(s.orient),g=MG();S.tf=new Set();
  const fpre=fontPre(files);
  const body=bodyTex(files);
  const sty=[['P',st.p,1],['Ha',st.h1,FAC.h1],['Hb',st.h2,FAC.h2],['Hc',st.h3,FAC.h3]].map(([n,x,f])=>`\\newcommand{\\sty${n}}{${styCmd(x,f)}}`).concat(st.cu.map(c=>`\\newcommand{\\styC${csn(c.id)}}{${styCmd(c,1)}}`));
  const tsec=['h1','h2','h3'].map((k,i)=>{const x=st[k],nm=['section','subsection','subsubsection'][i],fil=x.al==='c'?'\\filcenter':x.al==='r'?'\\filleft':'';return `\\titleformat{\\${nm}}{${fil}\\normalfont\\sty${['Ha','Hb','Hc'][i]}}{}{0pt}{}\n\\titlespacing*{\\${nm}}{0pt}{${x.sb||0}pt}{${x.sa||0}pt}`});
  const fdefs=[...S.tf].map(k=>{const n=fcsName(k),a=fspec(k,files,1),b=fspec(k,files,0);return `\\newCJKfontfamily\\ffc${n}[${a[0]}]{${a[1]}}\n\\newfontfamily\\ffl${n}[${b[0]}]{${b[1]}}`});
  const lu=s.logo&&s.logoExt?`figs/img-${s.logo}.${s.logoExt}`:'';if(lu)pushFile(files,lu,'idb:'+s.logo);
  const wu=s.wm.img&&s.wm.ext?`figs/img-${s.wm.img}.${s.wm.ext}`:'';if(wu)pushFile(files,wu,'idb:'+s.wm.img);
  const anyHd=s.hd.l||s.hd.c||s.hd.r||lu||(s.eo&&(s.hde.l||s.hde.c||s.hde.r));
  const head=[
'% 由 doctex（https://suuuuuhaooooo.github.io/doctex/）產生，請用 XeLaTeX 編譯',
`\\documentclass[${[10,11,12].includes(+s.size)?s.size:(s.size<11?10:12)}pt${s.mirror||s.eo?',twoside':''}]{article}`,
`\\usepackage[paperwidth=${pw}mm,paperheight=${ph}mm,top=${g.t}mm,bottom=${g.b}mm,left=${+s.mg.l}mm,right=${g.r}mm,bindingoffset=${+s.gut||0}mm,headsep=${+s.hgap||0}mm,footskip=${r2((+s.fgap||0)+3)}mm${s.eo&&!s.mirror?',asymmetric':''}]{geometry}`,
'\\usepackage{xeCJK}','\\xeCJKDeclareCharClass{CJK}{"2190 -> "21FF,"2200 -> "22FF,"2460 -> "24FF,"2500 -> "27BF,"203B,"3251 -> "325F,"32B1 -> "32BF}',fpre,...fdefs,
'\\usepackage{amsmath,amssymb}',
'\\usepackage[version=4]{mhchem}',
'\\usepackage{graphicx,array,tabularx,xcolor,tikz,colortbl,multirow,makecell,booktabs,multicol,lastpage,eso-pic,titlesec}',
'\\usetikzlibrary{arrows.meta}',
'\\usepackage{wrapfig}','\\usepackage{adjustbox}','\\usepackage{diagbox}',
'\\usepackage[absolute,overlay]{textpos}',
'\\definecolor{tbgg}{HTML}{EEEEEE}\\definecolor{tbgb}{HTML}{DBE7FB}\\definecolor{tbgy}{HTML}{FBEFC8}\\definecolor{tbgr}{HTML}{F8D7D7}',
'\\definecolor{cdk}{HTML}{1D1D1F}\\definecolor{crd}{HTML}{C62828}\\definecolor{cbl}{HTML}{1565C0}\\definecolor{cgr}{HTML}{7A7A7A}',
'\\definecolor{cfa}{HTML}{E9E9E9}\\definecolor{cfb}{HTML}{DBE7FB}\\definecolor{cfc}{HTML}{FBEFC8}\\definecolor{cfd}{HTML}{F8D7D7}',
'\\usepackage[normalem]{ulem}','\\usepackage{xeCJKfntef}',
'\\usepackage{enumitem}',
'\\usepackage[most]{tcolorbox}',
'\\usepackage{fancyhdr}',
`\\linespread{${s.spread}}`,
'\\setlength{\\parindent}{0pt}',
'\\setlength{\\parskip}{0.45em}',
'\\setlength{\\columnsep}{1cm}',
'\\setlength{\\fboxsep}{1pt}',
...sty,...tsec,
'\\pagestyle{fancy}\\fancyhf{}',
`\\setlength{\\headheight}{${lu?30:Math.max(16,Math.ceil((s.hfs||s.size*.8)*1.4*(1+Math.max(...[s.hd,s.hde].flatMap(o=>Object.values(o)).map(t=>(String(t).match(/\{換行\}/g)||[]).length)))))}pt}`,
`\\renewcommand{\\headrulewidth}{${anyHd&&s.hls==='thick'?'1.2pt':anyHd&&s.hls!=='none'?'0.4pt':'0pt'}}`,anyHd&&s.hls==='double'?'\\renewcommand{\\headrule}{\\hrule width\\headwidth height 0.4pt\\vskip 1.5pt\\hrule width\\headwidth height 0.4pt}':'',
`\\renewcommand{\\footrulewidth}{${s.fls==='thick'?'1.2pt':s.fls!=='none'?'0.4pt':'0pt'}}`,s.fls==='double'?'\\renewcommand{\\footrule}{\\hrule width\\headwidth height 0.4pt\\vskip 1.5pt\\hrule width\\headwidth height 0.4pt\\vskip 2pt}':'',
`\\newcommand{\\hfsz}{${s.hfs?`\\fontsize{${s.hfs}pt}{${r2(s.hfs*1.25)}pt}\\selectfont`:'\\small'}${s.hbold?'\\bfseries':''}}`,
...((()=>{const sides=s.eo?[['O',s.hd,s.ft],['E',s.hde,s.fte]]:[['',s.hd,s.ft]];return sides.flatMap(([q,H,Fo])=>[
`\\fancyhead[L${q}]{\\hfsz ${lu?`\\raisebox{-0.3\\height}{\\includegraphics[height=0.75cm]{${lu}}}\\ `:''}${tokTex(H.l,'l')}}`,
`\\fancyhead[C${q}]{\\hfsz ${s.hshade&&H.c?`\\colorbox{black!12}{\\hspace{1em}${tokTex(H.c,'c')}\\hspace{1em}}`:tokTex(H.c,'c')}}`,`\\fancyhead[R${q}]{\\hfsz ${tokTex(H.r,'r')}}`,
`\\fancyfoot[L${q}]{\\hfsz ${tokTex(Fo.l,'l')}}`,`\\fancyfoot[C${q}]{\\hfsz ${tokTex(Fo.c,'c')}}`,`\\fancyfoot[R${q}]{\\hfsz ${tokTex(Fo.r,'r')}}`])})()),
s.colrule&&(s.cols>1||S.doc.blocks.some(b=>b.type==='sec'&&b.cols>1))?'\\setlength{\\columnseprule}{0.4pt}':'',
s.tab?.t?`\\definecolor{tabc}{HTML}{${s.tab.c.slice(1).toUpperCase()}}\\newcommand{\\sidetab}{\\begin{tikzpicture}\\node[fill=tabc,text=white,minimum width=9mm,minimum height=${+s.tab.h||60}mm,inner sep=0,anchor=south west,font=\\bfseries\\small] at (0,0) {\\parbox{1em}{\\centering ${[...s.tab.t].filter(c=>c.trim()).map(et).join('\\\\')}}};\\end{tikzpicture}}\n\\AddToShipoutPictureBG{\\AtPageUpperLeft{${s.mirror?'\\ifodd\\value{page}':''}\\put(\\LenToUnit{\\paperwidth-9mm},\\LenToUnit{-${(+s.tab.y||0)+(+s.tab.h||60)}mm}){\\sidetab}${s.mirror?`\\else\\put(0,\\LenToUnit{-${(+s.tab.y||0)+(+s.tab.h||60)}mm}){\\sidetab}\\fi`:''}}}`:'',
'\\fancypagestyle{firstpg}{\\fancyhf{}\\renewcommand{\\headrulewidth}{0pt}}',
wu?`\\AddToShipoutPictureBG{\\AtPageCenter{\\makebox(0,0){\\tikz\\node[opacity=${r2(s.wm.op/100)},rotate=${s.wm.rot},inner sep=0]{\\includegraphics[width=${s.wm.w}cm]{${wu}}};}}}`:s.wm.t?`\\AddToShipoutPictureBG{\\AtPageCenter{\\makebox(0,0){\\rotatebox[origin=c]{${s.wm.rot}}{\\textcolor{black!${s.wm.op}}{\\fontsize{${s.wm.sz}pt}{${s.wm.sz}pt}\\selectfont ${et(s.wm.t)}}}}}}`:'',
'\\newcommand{\\qitem}[2]{\\par\\noindent\\hangindent=#1\\hangafter=1\\makebox[#1][l]{#2}\\ignorespaces}',
`\\definecolor{akc}{HTML}{${(s.ak?.c||'#1f4e8c').slice(1).toUpperCase()}}`,
'\\newlength{\\olw}\\newcommand{\\oitem}[1]{\\settowidth{\\olw}{#1\\ }\\hangindent=\\olw\\hangafter=1\\noindent#1\\ \\ignorespaces}',
'\\newcommand{\\sfbox}[1]{\\tikz[baseline=(X.base)]\\node[draw,rounded corners=1.5pt,line width=0.5pt,inner sep=1pt,minimum width=1.25em,minimum height=1.25em](X){\\footnotesize #1};}',
'\\newcommand{\\fillin}[1]{\\boxed{\\text{#1}}}',
'\\newcommand{\\answerbox}[2]{\\par\\smallskip{\\small\\color{blue!55!black}【答案】#1\\quad【詳解】#2\\par}}',
'\\newtcolorbox{notebox}[1]{enhanced,colback=blue!3,colframe=blue!50!black,fonttitle=\\bfseries,title={#1},arc=2pt,boxrule=0.8pt}',
'\\begin{document}',
'\\styP',
s.first?'\\thispagestyle{firstpg}':'',[10,11,12].includes(+s.size)?'':`\\fontsize{${s.size}pt}{${r2(s.size*1.2)}pt}\\selectfont`,(+s.pstart||1)!==1?`\\setcounter{page}{${+s.pstart||0}}`:''].filter(Boolean).join('\n');
  const src=head+'\n\n'+body+'\n\n\\end{document}\n';
  if(!embed)return src+'\n% （下載的 .tex／.zip 會在這裡附上編輯資料，之後可以匯入繼續編輯）\n';
  return src+embedData(src);
}
function hash(s){let h=5381;for(let i=0;i<s.length;i++)h=(h*33+s.charCodeAt(i))>>>0;return h.toString(36)}
function b64(bytes){let s='';for(let i=0;i<bytes.length;i+=0x8000)s+=String.fromCharCode(...bytes.subarray(i,i+0x8000));return btoa(s)}
function unb64(t){const b=atob(t),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u}
function usedFontIds(doc){const ids=new Set();const j=JSON.stringify({b:doc.blocks,s:doc.set,st:doc.styles});for(const m of j.matchAll(/u:([a-z0-9]{6,12})/g))if(S.fonts.some(f=>f.id===m[1]))ids.add(m[1]);return [...ids]}
function embedData(src){
  const d=structuredClone(S.doc);d.fontNames=Object.fromEntries(usedFontIds(S.doc).map(id=>[id,S.fonts.find(f=>f.id===id)?.name||id]));
  const data=b64(new TextEncoder().encode(JSON.stringify(d)));
  return `\n% ==== 編輯器資料（請勿修改這一段，用來把這份檔案匯入編輯器繼續編輯）====\n%@sum:${hash(src)}\n`+data.match(/.{1,96}/g).map(l=>'%@'+l).join('\n')+'\n';
}
function extractDoc(text){
  const lines=text.split(/\r?\n/),data=lines.filter(l=>l.startsWith('%@')&&!l.startsWith('%@sum:')).map(l=>l.slice(2).trim()).join('');
  if(!data)return null;
  const sum=lines.find(l=>l.startsWith('%@sum:'))?.slice(6).trim();
  const i=text.indexOf('\n% ==== 編輯器資料');const src=i>=0?text.slice(0,i):text;
  try{return{doc:JSON.parse(new TextDecoder().decode(unb64(data))),edited:sum&&hash(src)!==sum}}catch{return null}
}
function tex(){if($('#texp').classList.contains('open'))$('#texCode').textContent=S.doc.proj?pjTexView():texSrc([],false)}
async function copyTex(){try{await navigator.clipboard.writeText(S.doc.proj?pjTexView():texSrc());toast('已複製 LaTeX 原始碼')}catch{toggleSide('texp',true);tex();const r=document.createRange();r.selectNodeContents($('#texCode'));getSelection().removeAllRanges();getSelection().addRange(r);toast('無法直接複製，已幫你選取原始碼')}}
const fname=()=>(S.doc.title||'未命名文件').replace(/[\\/:*?"<>|#&'%()]/g,' ').replace(/\s+/g,' ').trim()||'document';
async function gfBlob(id,bold){const key='gf-'+id+(bold?'-b':'');let bl=await getBlob(key);if(bl)return bl;const g=GF.find(x=>x[0]===id);if(!g)return null;try{const r=await fetch(GH+(bold?g[5]:g[4]));if(!r.ok)throw 0;bl=await r.blob();await storeFile({id:key,kind:'gfont',blob:bl});return bl}catch{return null}}
async function srcBlob(src){if(src.startsWith('noto:'))return notoBlob(src.slice(5));if(src.startsWith('gf:'))return gfBlob(src.slice(3));if(src.startsWith('gfb:'))return gfBlob(src.slice(4),1);if(src.startsWith('font:')||src.startsWith('idb:'))return getBlob(src.split(':')[1]);if(src.startsWith('data:'))return dataBlob(src);return null}
function dataBlob(src){const [m,d]=src.split(',');return new Blob([unb64(d)],{type:m.slice(5).split(';')[0]})}
const blobData=b=>new Promise(r=>{const fr=new FileReader();fr.onload=()=>r(fr.result);fr.readAsDataURL(b)});
async function zip(){
  if(!window.JSZip)return toast('壓縮功能沒有載入，請重新整理後再試');
  const files=[],z=new JSZip();z.file('main.tex',texSrc(files));let miss=0;
  const gmiss=[];if(files.some(f=>f[1].startsWith('gf')))toast('正在下載字型檔，請稍候…');
  for(const [n,src] of files){const bl=await srcBlob(src);if(bl)z.file(n,bl);else if(src.startsWith('gf')){const g=GF.find(x=>x[0]===src.split(':')[1]);gmiss.push(`${n}　←　${GH}${src.startsWith('gfb')?g[5]:g[4]}`)}else miss++}
  if(gmiss.length)z.file('fonts/README-fonts.txt','這些 Google 開源字型無法自動放進壓縮檔（可能是網路被擋），請下載後改成左邊的檔名放進 fonts 資料夾：\n\n'+gmiss.join('\n')+'\n');
  z.file('README.txt','用 XeLaTeX 編譯 main.tex（要編譯兩次，總頁數才會正確；Overleaf 會自動處理）。\n\nOverleaf：新建專案 → 上傳專案 → 選這個 zip，再到選單把 Compiler 改成 XeLaTeX。\n本機：xelatex main.tex\n\n想回到編輯器繼續改：在編輯器選「檔案 → 匯入 LaTeX」，選這個 zip 或 main.tex。\n');
  const nv=vecFiles(z);
  if(miss)toast(`有 ${miss} 個檔案找不到，已略過`);else if(gmiss.length)toast(`有 ${gmiss.length} 個字型檔要自己下載，說明在 zip 的 fonts 資料夾`);
  dl(fname()+'.zip',await z.generateAsync({type:'blob'}));if(nv&&!miss&&!gmiss.length)setTimeout(()=>toast(`已一起輸出 ${nv} 張向量圖（SVG），在 zip 的「向量圖」資料夾`),1600);
}
async function backup(){
  const ids=new Set(usedFontIds(S.doc));S.doc.blocks.forEach(b=>{if(b.type==='img'&&b.src?.startsWith('idb:'))ids.add(b.src.slice(4))});
  if(S.doc.set.logo)ids.add(S.doc.set.logo);if(S.doc.set.wm.img)ids.add(S.doc.set.wm.img);
  const files=[];
  for(const id of ids){const bl=await getBlob(id);if(!bl)continue;const f=S.fonts.find(x=>x.id===id);files.push({id,kind:f?'font':'img',name:f?.name||'',ext:f?.ext||'',type:bl.type,data:await blobData(bl)})}
  dl(fname()+'.json',JSON.stringify({app:'ltxed',v:3,doc:S.doc,files}));
}
async function dl(name,data){
  if(!S.dl){if(window.claude?.use)return toast('這個檢視無法下載檔案，請改用「複製 LaTeX 原始碼」');return saveBlobLink(name,data)}
  try{await S.dl.save({filename:name,data});toast('已下載 '+name)}catch(e){if(e?.code!=='declined')toast(e?.code==='host_unavailable'?'這個 App 無法存檔，請改用瀏覽器開啟':'下載失敗：'+(e?.message||e?.code||''))}
}

/* ---------- images & imports ---------- */
async function addImage(f,target){
  const ext=({'image/png':'png','image/jpeg':'jpg','image/webp':'webp','image/gif':'gif'})[f.type];
  if(!ext)return toast('請用 PNG、JPG、WebP 或 GIF 圖片');
  if(ext==='webp'||ext==='gif')toast('提醒：XeLaTeX 不支援 WebP／GIF，下載前請換成 PNG 或 JPG');
  const id=uid();await storeFile({id,kind:'img',blob:f,type:f.type});S.urls[id]=URL.createObjectURL(f);
  let b=target&&byId(target);
  if(b&&b.type==='img'){b.src='idb:'+id;b.ext=ext;S.cur=b.id;blockOp('rebuild')}else{b=blank('img');b.src='idb:'+id;b.ext=ext;insert(b)}
  ctx();
}
async function loadDoc(d,msg){d=normDoc(d);d.id=uid();delete d.fontNames;S.doc=d;S.hist=[];S.fut=[];S.cur=null;await preload(d);renderAll();snap();await saveLocal();if(msg)toast(msg)}
async function addFontBlob(id,name,ext,blob){if(S.fonts.some(z=>z.id===id))return;await storeFile({id,kind:'font',name,ext,blob});if(await registerFont({id,blob}))S.fonts.push({id,name,ext})}
async function importTex(f){
  try{
    let text,z=null;
    if(/\.zip$/i.test(f.name)){if(!window.JSZip)return toast('壓縮功能沒有載入');z=await JSZip.loadAsync(f);if(await pjImportZip(f,z))return;const m=z.file('main.tex')||z.file(/\.tex$/i)[0];if(!m)return toast('壓縮檔裡找不到 .tex 檔');text=await m.async('string')}
    else text=await f.text();
    const r=extractDoc(text);
    if(!r){const body=(text.match(/\\begin\{document\}([\s\S]*)\\end\{document\}/)||[,text])[1].trim();const d={title:f.name.replace(/\.[^.]+$/,''),set:defSet(),blocks:[{id:uid(),type:'raw',code:body}]};await loadDoc(d,'這不是本編輯器產生的檔案，內容已放進「LaTeX 原始碼區塊」');return}
    const d=r.doc;
    if(z){
      for(const e of z.file(/^figs\/img-[a-z0-9]+\.[a-z]+$/i)){const [,id,ext]=e.name.match(/img-([a-z0-9]+)\.([a-z]+)$/i);if(await getBlob(id))continue;const blob=await e.async('blob');const type={png:'image/png',jpg:'image/jpeg',jpeg:'image/jpeg',webp:'image/webp',gif:'image/gif'}[ext.toLowerCase()]||'image/png';await storeFile({id,kind:'img',blob:new Blob([blob],{type}),type})}
      for(const e of z.file(/^fonts\/font-[a-z0-9]+\.(ttf|otf)$/i)){const [,id,ext]=e.name.match(/font-([a-z0-9]+)\.(ttf|otf)$/i);await addFontBlob(id,d.fontNames?.[id]||id,ext.toLowerCase(),await e.async('blob'))}
    }
    fillFfSel();
    await loadDoc(d,r.edited?'已匯入。注意：這個檔案在編輯器外被改過，匯入的是上次從編輯器下載時的內容':'已匯入「'+(d.title||'未命名文件')+'」，可以接著編輯');
  }catch(e){toast('匯入失敗：'+(e?.message||'檔案無法讀取'))}
}
$('#imgIn').addEventListener('change',e=>{const f=e.target.files[0];if(f)addImage(f,S.imgTarget)});
$('#fontIn').addEventListener('change',e=>{const f=e.target.files[0];if(f)addFont(f)});
$('#texIn').addEventListener('change',e=>{const f=e.target.files[0];if(f)importTex(f)});
$('#docxIn').addEventListener('change',e=>{const f=e.target.files[0];if(f)importDocx(f)});
$('#jsonIn').addEventListener('change',async e=>{
  const f=e.target.files[0];if(!f)return;
  try{
    const j=JSON.parse(await f.text());const d=j.doc||j;if(!Array.isArray(d.blocks)||!d.set)throw 0;
    for(const x of j.files||[]){const bl=dataBlob(x.data);if(x.kind==='font')await addFontBlob(x.id,x.name,x.ext,bl);else await storeFile({id:x.id,kind:x.kind,type:x.type,blob:bl})}
    fillFfSel();await loadDoc(d,'已匯入「'+(d.title||'未命名文件')+'」');
  }catch{toast('這不是本編輯器匯出的備份檔')}
});

/* ---------- my documents ---------- */
async function openList(){
  const ul=$('#docList');$('#ov-open').classList.add('open');ul.innerHTML='';
  let rows=[];try{rows=(await all('docs')).filter(r=>!r.tpl&&!r.ver).sort((a,b)=>b.updated-a.updated)}catch{const li=document.createElement('li');li.textContent='這個瀏覽器不能儲存多份文件，請用匯出備份保存。';ul.append(li);return}
  if(!rows.length){ul.innerHTML='<li>還沒有存過文件。</li>';return}
  for(const r of rows){
    const li=document.createElement('li');if(r.id===S.doc.id)li.className='cur';
    const sp=document.createElement('span');sp.textContent=(r.title||'未命名文件')+(r.id===S.doc.id?'（目前）':'');
    const sm=document.createElement('small');sm.textContent=new Date(r.updated).toLocaleString('zh-TW',{month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit'});
    const o=document.createElement('button');o.className='cb';o.textContent='開啟';
    o.onclick=async()=>{try{await saveLocal();const d=normDoc(JSON.parse(r.data));S.doc=d;S.hist=[];S.cur=null;await preload(d);renderAll();snap();try{localStorage.setItem('ltxed.last',d.id)}catch{}$('#ov-open').classList.remove('open')}catch{toast('這份文件讀取失敗')}};
    const x=document.createElement('button');x.className='cb';x.textContent='刪除';
    x.onclick=async()=>{if(r.id===S.doc.id)return toast('目前開著的文件不能刪除');if(!x.dataset.sure){x.dataset.sure=1;x.textContent='確定刪除？';return}try{await del('docs',r.id);li.remove();toast('已刪除')}catch{toast('刪除失敗')}};
    li.dataset.q=((r.title||'')+' '+plainOf(String(r.data||'').slice(0,20000))).toLowerCase();
    li.append(sp,sm,o,x);ul.append(li);
  }
  $('#docQ').value='';
}
$('#docQ').addEventListener('input',e=>{const q=e.target.value.trim().toLowerCase();$$('#docList li').forEach(li=>li.hidden=!!q&&!(li.dataset.q||'').includes(q))});

/* ---------- references, toc, footnotes, positioned objects ---------- */
function plainOf(h){const d=document.createElement('div');d.innerHTML=sanitize(h||'');d.querySelectorAll('.m').forEach(m=>m.textContent=m.dataset.tex);d.querySelectorAll('.fn,.xr').forEach(x=>x.remove());return d.textContent.trim()}
function xrText(id,k){
  const b=S.doc&&byId(id);if(!b)return '??';
  if(k==='p')return `第 ${S.pageOf?.[id]||'?'} 頁`;
  if(b.type==='h')return plainOf(b.text)||'（標題）';
  if(b.type==='eq')return S.eqn?.[id]?`(${S.eqn[id]})`:'(?)';
  if(b.type==='mc'||b.type==='sq')return `第 ${S.nums?.[id]||'?'} 題`;
  if(S.capn?.[id])return S.capn[id];
  return '??';
}
function refreshRefs(){$$('#pages span.xr').forEach(s=>{s.textContent=xrText(s.dataset.to,s.dataset.k)});S.doc.blocks.forEach(b=>{if(b.type==='toc'){const el=S.els.get(b.id);if(el)drawToc(el,b)}})}
function drawToc(el,b){
  const box=el.querySelector('.tl');if(!box)return;const dep=b.depth||2;box.textContent='';
  const hs=S.doc.blocks.filter(x=>x.type==='h'&&x.lv<=dep);
  if(!hs.length){box.innerHTML='<p style="color:#9aa0a6;font:13px Noto Sans TC,sans-serif">文件中還沒有標題。把段落樣式設成「標題 1～3」就會列在這裡。</p>';return}
  for(const h of hs){const d=document.createElement('div');d.className='te l'+h.lv;const a=document.createElement('span');a.textContent=plainOf(h.text)||'（空白標題）';const i=document.createElement('i');const p=document.createElement('span');p.textContent=S.pageOf?.[h.id]||'';d.append(a,i,p);box.append(d)}
}
function posFree(el,b){
  const t=b.type==='tbox'?el.querySelector('.tbx'):b.pos==='free'?el.querySelector('figure'):null;if(!t)return;
  const pb=el.closest('.pb'),m=S.flow||!pb||pb.style.position==='static'?0:parseFloat(pb.style.left)||0;
  const x=(b.x??2)*MM*10-m,y=(b.y??3)*MM*10-m;
  t.style.left=x+'px';t.style.top=y+'px';if(b.type==='tbox')t.style.width=(b.w||6)+'cm';
  if(b.type==='tbox'){t.classList.toggle('bd',b.bd!==0);t.style.background=b.bg?TBG[b.bg]:'#fff'}
}
function placeFree(){S.doc.blocks.forEach(b=>{if(b.type==='tbox'||b.pos==='free'){const el=S.els.get(b.id);if(el)posFree(el,b)}})}
pages.addEventListener('pointerdown',e=>{
  const h=e.target.closest('.tbh,.tbr'),fg=e.target.closest('.blk.pf.on figure');
  if(!h&&!fg)return;
  const el=e.target.closest('.blk'),b=byId(el.dataset.id);e.preventDefault();
  const z=parseFloat($('#pages').style.zoom)||1,cm=MM*10*z,x0=e.clientX,y0=e.clientY,ox=b.x??2,oy=b.y??3,ow=b.w||6,rs=h?.classList.contains('tbr');
  const mv=ev=>{const dx=(ev.clientX-x0)/cm,dy=(ev.clientY-y0)/cm;if(rs)b.w=Math.max(1.5,r2(ow+dx));else{b.x=Math.max(0,r2(ox+dx));b.y=Math.max(0,r2(oy+dy))}posFree(el,b)};
  const up=()=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up);changed(true);ctx()};
  addEventListener('pointermove',mv);addEventListener('pointerup',up);
},true);

/* footnote & xref dialogs */
function openFn(t){S.fnT=t;$('#fnt').value=t.span?.dataset.t||'';$('#fndel').hidden=!t.span;$('#ov-fn').classList.add('open');setTimeout(()=>$('#fnt').focus(),60)}
$('#fnok').addEventListener('click',()=>{const t=S.fnT,v=$('#fnt').value.trim();$('#ov-fn').classList.remove('open');if(!v)return;
  if(t.span){t.span.dataset.t=v;t.span.title=v;t.field.dispatchEvent(new Event('input',{bubbles:true}));nums();return}
  const s=document.createElement('span');s.className='fn';s.dataset.t=v;S.range=t.range;insertAtCaret(s);nums();changed(true)});
$('#fndel').addEventListener('click',()=>{const t=S.fnT;t.span.remove();$('#ov-fn').classList.remove('open');t.field.dispatchEvent(new Event('input',{bubbles:true}));nums()});
$('#ov-fn').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();$('#fnok').click()}});
function openXref(){
  if(!restoreRange())return toast('先在文字裡點一下要放參照的位置');
  const rg=S.range.cloneRange(),ul=$('#xlist');ul.innerHTML='';
  const items=S.doc.blocks.filter(b=>b.type==='h'||(b.type==='eq'&&b.num)||S.capn[b.id]||b.type==='mc'||b.type==='sq');
  if(!items.length)ul.innerHTML='<li>文件中還沒有可以參照的標題、公式、圖表或題目。</li>';
  for(const b of items){const li=document.createElement('li');const sp=document.createElement('span');const kind={h:'標題',eq:'公式',mc:'題目',sq:'題目',img:'圖',fig:'圖',tbl:'表'}[b.type];sp.textContent=`${kind}　${xrText(b.id,'n')}`+(b.type==='mc'||b.type==='sq'?'　'+plainOf(b.stem).slice(0,18):S.capn[b.id]?'　'+plainOf(b.cap).slice(0,18):'');const bt=document.createElement('button');bt.className='cb';bt.textContent='插入';bt.onclick=()=>{$('#ov-xref').classList.remove('open');const s=document.createElement('span');s.className='xr';s.dataset.to=b.id;s.dataset.k=$('#xk').value;S.range=rg;insertAtCaret(s)};li.append(sp,bt);ul.append(li)}
  $('#ov-xref').classList.add('open');
}

/* ---------- comments ---------- */
const who=()=>{try{return localStorage.getItem('ltxed.name')||''}catch{return ''}};
$('#rvname').value=who();$('#rvname').addEventListener('input',e=>{try{localStorage.setItem('ltxed.name',e.target.value)}catch{}});
function addComment(){
  const f=restoreRange();if(!f||getSelection().isCollapsed)return toast('先選取要加註解的文字');
  const id=uid();document.execCommand('styleWithCSS',false,false);document.execCommand('fontName',false,'zzcm');
  f.querySelectorAll('font[face="zzcm"]').forEach(el=>{const s=document.createElement('span');s.className='cm';s.dataset.c=id;s.append(...el.childNodes);el.replaceWith(s)});
  S.doc.comments=S.doc.comments||[];S.doc.comments.push({id,t:'',a:who(),time:Date.now(),done:false,re:[]});
  f.dispatchEvent(new Event('input',{bubbles:true}));toggleSide('rvp',true);$('#ck-rv').classList.add('on');setRv('c');drawComments(id);
}
function cmText(id){return $$(`#pages span.cm[data-c="${id}"]`).map(s=>s.textContent).join('')}
function drawComments(focusId){
  const box=$('#rvc');box.textContent='';const cs=(S.doc.comments||[]).filter(c=>$(`#pages span.cm[data-c="${c.id}"]`));
  if(!cs.length){box.innerHTML='<p class="hint">選取文字後按工具列的「註解」，就能在這裡留言。</p>';return}
  for(const c of cs){
    const d=document.createElement('div');d.className='cmc'+(c.done?' done':'');d.dataset.c=c.id;
    const q=document.createElement('q');q.textContent=cmText(c.id);d.append(q);
    const ta=document.createElement('textarea');ta.value=c.t;ta.placeholder='輸入註解…';ta.oninput=()=>{c.t=ta.value;changed()};d.append(ta);
    const meta=document.createElement('div');meta.className='meta';meta.textContent=(c.a||'匿名')+'・'+new Date(c.time).toLocaleString('zh-TW',{month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit'});d.append(meta);
    for(const r of c.re||[]){const rp=document.createElement('div');rp.className='rep';rp.textContent=(r.a||'匿名')+'：'+r.t;d.append(rp)}
    const ac=document.createElement('div');ac.className='acts2';
    const mkb=(t,f)=>{const b=document.createElement('button');b.className='cb';b.textContent=t;b.onclick=f;ac.append(b)};
    mkb('回覆',()=>{const r=document.createElement('textarea');r.placeholder='回覆…';d.insertBefore(r,ac);r.focus();r.onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();if(r.value.trim()){c.re.push({a:who(),t:r.value.trim(),time:Date.now()});changed();drawComments(c.id)}}}});
    mkb(c.done?'重新開啟':'已解決',()=>{c.done=!c.done;renderMath($('#pages'));changed();drawComments()});
    mkb('刪除',()=>{$$(`#pages span.cm[data-c="${c.id}"]`).forEach(s=>{const f=s.closest('.rt[data-f]');s.replaceWith(...s.childNodes);f?.dispatchEvent(new Event('input',{bubbles:true}))});S.doc.comments=S.doc.comments.filter(x=>x!==c);changed(true);drawComments()});
    d.append(ac);
    d.onclick=e=>{if(e.target.closest('button,textarea'))return;const sp=$(`#pages span.cm[data-c="${c.id}"]`);sp?.scrollIntoView({block:'center',behavior:'smooth'});$$('.cmc.hot').forEach(x=>x.classList.remove('hot'));d.classList.add('hot')};
    box.append(d);
    if(c.id===focusId){setTimeout(()=>{ta.focus();d.scrollIntoView({block:'nearest'})},50)}
  }
}
pages.addEventListener('click',e=>{const c=e.target.closest('span.cm');if(!c||e.target.closest('.m,.bl,.fn,.xr'))return;toggleSide('rvp',true);$('#ck-rv').classList.add('on');setRv('c');drawComments();const d=$(`.cmc[data-c="${c.dataset.c}"]`);if(d){$$('.cmc.hot').forEach(x=>x.classList.remove('hot'));d.classList.add('hot');d.scrollIntoView({block:'nearest'})}});
function setRv(k){$$('#rvseg button').forEach(b=>b.classList.toggle('on',b.dataset.rv===k));$('#rvc').hidden=k!=='c';$('#rvt').hidden=k!=='t';k==='c'?drawComments():drawChanges()}
$$('#rvseg button').forEach(b=>b.addEventListener('click',()=>setRv(b.dataset.rv)));

/* ---------- track changes ---------- */
function setTrack(on){S.doc.track=on;$('#trkBtn').classList.toggle('on',on);$('#ck-trk').classList.toggle('on',on);changed();toast(on?'追蹤修訂已開啟：新增與刪除都會留下標記':'追蹤修訂已關閉')}
function trkEl(tag){const e=document.createElement(tag);e.dataset.a=who()||'作者';e.dataset.t=String(Date.now());return e}
function inOwnIns(n){const el=(n.nodeType===1?n:n.parentElement)?.closest('ins');return el&&el.dataset.a===(who()||'作者')?el:null}
function trkDelete(r,f,back=true){
  const root=r.commonAncestorContainer.nodeType===1?r.commonAncestorContainer:r.commonAncestorContainer.parentNode;
  const segs=[];const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT|NodeFilter.SHOW_ELEMENT,{acceptNode:n=>{if(!r.intersectsNode(n))return NodeFilter.FILTER_REJECT;if(n.nodeType===1)return n.matches('.m,.bl,.fn,.xr')?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_SKIP;return n.parentElement.closest('.m,.bl,.fn,.xr')?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT}});
  let n;while(n=w.nextNode())segs.push(n);
  const out=[];
  for(let n of segs){
    if(n.nodeType===3){const st=n===r.startContainer?r.startOffset:0,en=n===r.endContainer?r.endOffset:n.length;if(st>=en)continue;if(en<n.length)n.splitText(en);if(st>0)n=n.splitText(st)}
    if(inOwnIns(n)){out.push({gone:n.previousSibling||n.parentNode});n.remove();continue}
    if((n.nodeType===1?n:n.parentElement).closest('del')){out.push({el:(n.nodeType===1?n:n.parentElement).closest('del')});continue}
    const d=trkEl('del');n.before(d);d.append(n);
    const pv=d.previousSibling;if(pv?.tagName==='DEL'&&pv.dataset.a===d.dataset.a){pv.append(...d.childNodes);d.remove();out.push({el:pv})}else out.push({el:d});
  }
  f.querySelectorAll('ins:empty').forEach(x=>x.remove());
  const nr=document.createRange(),t=back?out[0]:out.at(-1);
  if(t?.el?.isConnected){back?nr.setStartBefore(t.el):nr.setStartAfter(t.el)}else{nr.setStart(r.startContainer.isConnected?r.startContainer:f,r.startContainer.isConnected?Math.min(r.startOffset,r.startContainer.length??r.startContainer.childNodes.length):0)}
  nr.collapse(true);return nr;
}
function trkInsert(r,text){
  const own=inOwnIns(r.startContainer);
  if(own){const t=document.createTextNode(text);r.insertNode(t);r.setStartAfter(t);r.collapse(true);t.parentElement.normalize();return r}
  const prev=r.startContainer.nodeType===3&&r.startOffset===r.startContainer.length?r.startContainer.nextSibling:null;
  const i=trkEl('ins');i.textContent=text;r.insertNode(i);const nr=document.createRange();nr.setStart(i.firstChild,text.length);nr.collapse(true);return nr;
}
pages.addEventListener('beforeinput',e=>{
  if(!S.doc.track)return;const f=e.target.closest?.('.rt[data-f]');if(!f)return;
  const t=e.inputType;if(t.startsWith('format')||t==='insertCompositionText'||t==='historyUndo'||t==='historyRedo')return;
  const sel=getSelection();if(!sel.rangeCount)return;
  if(t.startsWith('delete')){
    e.preventDefault();let r=sel.getRangeAt(0).cloneRange();
    if(r.collapsed){sel.modify('extend',t.includes('Backward')?'backward':'forward',t.includes('Word')?'word':'character');r=sel.getRangeAt(0).cloneRange();if(!f.contains(r.commonAncestorContainer))return}
    const back=t.includes('Backward');const nr=trkDelete(r,f,back);sel.removeAllRanges();sel.addRange(nr);
    f.dispatchEvent(new Event('input',{bubbles:true}));return;
  }
  if(t==='insertText'||t==='insertReplacementText'){
    e.preventDefault();const text=e.data??e.dataTransfer?.getData('text/plain')??'';let r=sel.getRangeAt(0);
    if(!r.collapsed){r=trkDelete(r.cloneRange(),f,false)}
    const nr=trkInsert(r,text);sel.removeAllRanges();sel.addRange(nr);f.dispatchEvent(new Event('input',{bubbles:true}));
  }
},true);
pages.addEventListener('compositionend',e=>{
  if(!S.doc.track||!e.data)return;const sel=getSelection();if(!sel.rangeCount)return;const r=sel.getRangeAt(0),n=r.startContainer;
  if(n.nodeType!==3||inOwnIns(n)||r.startOffset<e.data.length)return;
  const rr=document.createRange();rr.setStart(n,r.startOffset-e.data.length);rr.setEnd(n,r.startOffset);if(rr.toString()!==e.data)return;
  const i=trkEl('ins');rr.surroundContents(i);const c=document.createRange();c.setStartAfter(i);c.collapse(true);sel.removeAllRanges();sel.addRange(c);
  i.closest('.rt[data-f]')?.dispatchEvent(new Event('input',{bubbles:true}));
},true);
function resolveChange(el,accept){const f=el.closest('.rt[data-f]');if((el.tagName==='INS')===accept)el.replaceWith(...el.childNodes);else el.remove();f?.dispatchEvent(new Event('input',{bubbles:true}))}
function drawChanges(){
  const box=$('#rvt');box.textContent='';const ch=$$('#pages ins,#pages del');
  const top=document.createElement('div');top.className='acts2';
  const mk2=(t,f)=>{const b=document.createElement('button');b.className='cb';b.textContent=t;b.onclick=f;top.append(b)};
  mk2(S.doc.track?'關閉追蹤修訂':'開啟追蹤修訂',()=>{setTrack(!S.doc.track);drawChanges()});
  mk2('全部接受',()=>{$$('#pages ins,#pages del').forEach(x=>resolveChange(x,true));drawChanges()});
  mk2('全部拒絕',()=>{$$('#pages ins,#pages del').forEach(x=>resolveChange(x,false));drawChanges()});
  box.append(top);
  if(!ch.length){const p=document.createElement('p');p.className='hint';p.textContent='目前沒有修訂。開啟追蹤修訂後，新增的字會標綠色底線，刪除的字會加刪除線。';box.append(p);return}
  for(const x of ch){const d=document.createElement('div');d.className='chg';const s=document.createElement('span');s.textContent=(x.tagName==='INS'?'新增：':'刪除：')+x.textContent+'（'+(x.dataset.a||'')+'）';const a=document.createElement('button');a.className='cb';a.textContent='接受';a.onclick=()=>{resolveChange(x,true);drawChanges()};const r=document.createElement('button');r.className='cb';r.textContent='拒絕';r.onclick=()=>{resolveChange(x,false);drawChanges()};s.onclick=()=>x.scrollIntoView({block:'center',behavior:'smooth'});d.append(s,a,r);box.append(d)}
}

/* ---------- templates ---------- */
const T=(t,a='')=>({id:uid(),type:'p',align:a,text:t});
const H=(lv,t,a='')=>({id:uid(),type:'h',lv,text:t,align:a});
const MC=(stem,opts,ans,exp='')=>({id:uid(),type:'mc',stem,opts,ans,exp,cols:0});
const SQ=(stem,h=3,ans='',exp='',area='blank')=>({id:uid(),type:'sq',stem,ans,exp,h,area});
const MCM=(stem,opts,ans,exp='')=>({...MC(stem,opts,ans,exp),multi:true});
const GRP=(n,body='',title='閱讀下列敘述，回答第 {起}～{迄} 題：')=>({id:uid(),type:'grp',n,title,body,fr:1});
const NOTE=(title,body)=>({id:uid(),type:'note',title,body});
const SF=()=>'<span class="sf"></span>';
const BL=w=>`<span class="bl" data-w="${w}" data-a=""></span>`;
const TPL=[
  {k:'blank',n:'空白文件',d:'A4 直向，單欄',f:()=>({title:'未命名文件',set:defSet(),blocks:[blank('p')]})},
  {k:'handout',n:'講義',d:'章節、重點框、例題與練習',f:()=>({title:'講義範本',set:{...defSet(),hd:{l:'',c:'',r:'蘇昊數理'},hline:true,eqfmt:'chap'},blocks:[
    H(1,'第 1 章　章節名稱'),{...blank('toc'),depth:2},H(2,'1-1　小節名稱'),
    {id:uid(),type:'note',title:'學習重點',body:'<ul><li>重點一（請改成本節的觀念）</li><li>重點二</li></ul>'},
    T('在這裡寫觀念說明。可以直接輸入 $公式$，或從工具列插入化學式、圖表與繪圖。'),
    {...blank('eq'),tex:'v=\\dfrac{\\Delta x}{\\Delta t}'},
    H(3,'範例 1'),MC('範例題目（請改成你的題目）',['選項一','選項二','選項三','選項四'],'A','詳解寫在這裡，只會出現在教師版。'),
    H(2,'1-1　隨堂練習'),MC('練習題 1',['','','',''],''),MC('練習題 2',['','','',''],''),SQ('非選題：請寫出計算過程。',3)]})},
  {k:'exam',n:'平時測驗卷',d:'A4 單欄，含作答欄與題型分區',f:()=>({title:'平時測驗卷',set:{...defSet(),ft:{l:'',c:'第 {頁碼} 頁／共 {總頁數} 頁',r:''},hd:{l:'',c:'',r:''}},blocks:[
    H(1,'○○國中　自然科　平時測驗','c'),T(`範圍：＿＿＿＿　班級：${BL(3)}　座號：${BL(2)}　姓名：${BL(5)}　得分：${BL(3)}`,'c'),
    H(2,'一、單選題（每題 5 分）'),...Array.from({length:6},(_,i)=>MC(`第 ${i+1} 題題目`,['','','',''],'')),
    H(2,'二、非選題（每題 10 分）'),SQ('第 1 題題目',3.5),SQ('第 2 題題目',3.5)]})},
  {k:'exam2',n:'B4 雙欄考卷',d:'B4 橫向雙欄，段考常用版面',f:()=>({title:'段考試卷',set:{...defSet(),paper:'b4',orient:'l',cols:2,margin:15,size:11,ft:{l:'',c:'第 {頁碼} 頁',r:''}},blocks:[
    H(1,'○○國中　第一次段考　自然科試題','c'),T(`年　班　座號：${BL(2)}　姓名：${BL(5)}`,'c'),
    H(2,'一、單選題'),...Array.from({length:12},(_,i)=>MC(`第 ${i+1} 題題目`,['','','',''],'')),{...blank('cb')},
    H(2,'二、題組'),T('閱讀下列敘述，回答第 13～14 題：'),MC('第 13 題題目',['','','',''],''),MC('第 14 題題目',['','','',''],''),H(2,'三、非選題'),SQ('第 1 題題目',4)]})},
  {k:'sheet',n:'學習單',d:'學習目標、紀錄表與作答區',f:()=>({title:'學習單',set:defSet(),blocks:[
    H(1,'學習單：單元名稱','c'),T(`班級：${BL(3)}　姓名：${BL(5)}`,'r'),
    {id:uid(),type:'note',title:'學習目標',body:'<ol><li>目標一</li><li>目標二</li></ol>'},
    H(2,'一、觀察與紀錄'),{id:uid(),type:'tbl',head:true,bd:'all',cn:true,rows:[['次數','測量值','備註'],['1','',''],['2',''],['3','','']],meta:null,cap:'實驗紀錄'},
    H(2,'二、想一想'),SQ('你觀察到什麼現象？為什麼？',3),SQ('如果改變條件，結果會怎樣？',3)]})},
  {k:'gsat',n:'學測／分科模考',d:'封面注意事項、單選多選選填、混合題',f:()=>({title:'學測模擬考 數學A',set:{...defSet(),mg:{t:18,b:18,l:20,r:20},size:11,bracket:false,qfmt:'d',hd:{l:'',c:'115 學年度學科能力測驗模擬考',r:'數學A考科'},hls:'thin',hshade:true,ft:{l:'',c:'第 {頁碼} 頁{換行}共 {總頁數} 頁',r:''},first:true,sfstart:13},blocks:[
    H(1,'115 學年度學科能力測驗模擬考','c'),H(1,'數學 A 考科','c'),
    NOTE('作答注意事項','<ol><li>考試時間：100 分鐘。</li><li>題型題數：單選題 6 題、多選題 6 題、選填題 5 題、混合題或非選擇題 1 題組。</li><li>作答方式：選擇題用 2B 鉛筆在答題卷上作答；非選擇題用黑色墨水的筆在答題卷上作答。</li><li>選填題的題號從 13 開始，作答時請對照答題卷上的選填格號碼。</li></ol>'),
    {id:uid(),type:'pb'},H(2,'第壹部分、選擇（填）題（占 85 分）'),H(3,'一、單選題（占 30 分）'),
    T('說明：第 1 題至第 6 題，每題 5 分。'),...Array.from({length:3},(_,i)=>MC(`單選題第 ${i+1} 題`,['','','','',''],'')),
    H(3,'二、多選題（占 30 分）'),T('說明：每題至少有一個選項是正確的，各選項獨立判定，所有選項均答對者得 5 分；答錯 1 個選項者得 3 分；答錯 2 個選項者得 1 分。'),MCM('多選題第 1 題',['','','','',''],''),MCM('多選題第 2 題',['','','','',''],''),
    H(3,'三、選填題（占 25 分）'),T('說明：每題完全答對才給分，答案填入答題卷對應的選填格。'),T(`13. 設 ${M('a')}、${M('b')} 為實數，則 ${M('a+b=')} ${SF()}${SF()}。`),T(`14. 所求的機率為 ${M('\\dfrac{\\fillin{⑮}}{\\fillin{⑯⑰}}')}（化為最簡分數）。`),
    H(2,'第貳部分、混合題或非選擇題（占 15 分）'),GRP(2,'閱讀材料或圖表寫在這裡。'),MC('混合題第 1 題（單選）',['','','','',''],''),SQ('混合題第 2 題（非選）：寫出完整的計算過程。',5,'','','box')]})},
  {k:'quiz',n:'隨堂測驗',d:'表頭欄位、單元名稱、題型分區',f:()=>({title:'隨堂測驗',set:{...defSet(),mg:{t:15,b:15,l:18,r:18},hd:{l:'蘇昊理化',c:'',r:'隨堂測驗'},ft:{l:'',c:'第 {頁碼} 頁',r:''}},blocks:[
    H(1,'第六冊　隨堂測驗　第 01 回','c'),T('範圍：1-1 電流的熱效應','c'),
    {id:uid(),type:'tbl',head:false,bd:'all',cn:false,rows:[['班級','','座號','','姓名','','得分','']],meta:[[{bg:'g'},{},{bg:'g'},{},{bg:'g'},{},{bg:'g'},{}]],cap:''},
    H(2,'一、單選題（每題 6 分）'),...Array.from({length:5},(_,i)=>MC(`第 ${i+1} 題題目`,['','','',''],'')),
    H(2,'二、是非題（每題 4 分）'),{...blank('tf'),stem:'電流通過電阻時，電能會轉換成熱能。'},{...blank('tf')},
    H(2,'三、非選題（每題 10 分）'),SQ('計算題：寫出計算過程。',4,'','','lines')]})},
  {k:'sol',n:'詳解卷',d:'答案表＋逐題詳解，只印答案與解析',f:()=>({title:'詳解卷',set:{...defSet(),ans:true,amode:'a',hd:{l:'',c:'',r:'詳解'},ak:{...defSet().ak,nl:true}},blocks:[
    H(1,'隨堂測驗　詳解','c'),{...blank('akt'),title:'答案'},H(2,'一、單選題'),
    MC('（題目會被隱藏，只印答案與詳解）',['','','',''],'B','寫出解題觀念與計算過程。'),MC('第 2 題',['','','',''],'D','詳解寫在這裡。'),H(2,'二、非選題'),SQ('非選題',3,'答案寫在這裡','詳解寫在這裡')]})},
  {k:'cap',n:'會考題型練習',d:'無作答括號、題組、答案表',f:()=>({title:'會考題型練習',set:{...defSet(),bracket:false,size:11,mg:{t:18,b:18,l:18,r:18},ft:{l:'',c:'第 {頁碼} 頁／共 {總頁數} 頁',r:''}},blocks:[
    H(1,'國中教育會考　自然科　題型練習','c'),T('作答說明：本卷共 10 題，每題只有一個正確答案，請將答案畫記在答案卡上。'),
    ...Array.from({length:3},(_,i)=>MC(`第 ${i+1} 題題目`,['','','',''],'')),GRP(2,'閱讀下列短文與圖表，回答問題。'),MC('題組第 1 題',['','','',''],''),MC('題組第 2 題',['','','',''],''),{id:uid(),type:'pb'},{...blank('akt'),title:'參考答案'}]})},
  {k:'bpmf',n:'國小注音學習單',d:'注音字型、大字級、填空',f:()=>({title:'國小注音學習單',set:{...defSet(),font:'g:bzihi',size:14,spread:1.5},blocks:[
    H(1,'數學學習單：認識時鐘','c'),T(`班級：${BL(3)}　姓名：${BL(5)}`,'r'),
    NOTE('學習目標','<ol><li>會看整點和半點。</li><li>知道 1 小時等於 60 分鐘。</li></ol>'),
    H(2,'一、看一看，寫一寫'),T(`時鐘的長針指著 12，短針指著 3，現在是 ${BL(3)} 點。`),T(`1 小時等於 ${BL(3)} 分鐘。`),H(2,'二、想一想'),SQ('小明 8 點出門，走了半小時到學校，到學校時是幾點幾分？',3,'','','lines')]})},
  {k:'chap',n:'講義章首頁',d:'書口側標、章名、學習地圖、目錄',f:()=>({title:'第一章 講義',set:{...defSet(),tab:{t:'第一章',c:'#3a3a3a',y:40,h:60},hd:{l:'',c:'',r:'{標題}'},first:true,eqfmt:'chap',capfmt:'chap'},blocks:[
    {id:uid(),type:'p',align:'c',text:'<span class="fx" data-fs="14">CHAPTER 1</span>'},H(1,'第一章　直線運動','c'),
    NOTE('本章學習地圖','<ol><li>1-1　時間的測量</li><li>1-2　位移與速度</li><li>1-3　加速度與等加速運動</li></ol>'),{...blank('toc'),depth:2},{id:uid(),type:'pb'},
    H(2,'1-1　時間的測量'),T('從這裡開始寫內容。')]})},
  {k:'elem',n:'國小練習簿',d:'生字格附注音、注音、造句、英文四線、計算格、稿紙',f:()=>({title:'國小練習簿',set:{...defSet(),mg:{t:15,b:15,l:15,r:15},size:12,hd:{l:'',c:'',r:'班級＿＿　座號＿＿　姓名＿＿＿＿'},ft:{l:'',c:'{頁碼}',r:''}},blocks:[
    H(1,'第三課　春天來了','c'),H(2,'一、生字練習'),{...blank('grid'),st:'zy',rows:4,text:'春(ㄔㄨㄣ)花(ㄏㄨㄚ)草(ㄘㄠˇ)開(ㄎㄞ)',trace:2},
    H(2,'二、注音練習'),{...blank('grid'),st:'bpmf',rows:2,sz:1.4,text:'ㄔㄨ',trace:3},
    H(2,'三、造句'),T('用「因為……所以……」造一個句子：'),{...blank('grid'),st:'line',rows:3,sz:1.1,text:''},
    {id:uid(),type:'pb'},H(2,'四、英文練習'),{...blank('grid'),st:'en',rows:3,sz:1.2,text:'spring',trace:2},
    H(2,'五、數學計算'),T(`${M('238+157=')}（用直式算算看）`),{...blank('grid'),st:'calc',rows:5,sz:.8,text:''},
    H(2,'六、短文寫作'),{...blank('grid'),st:'gao',rows:5,sz:.9,text:'',flow:true}]})},
  {k:'answers',n:'詳解本',d:'教師版：顯示答案與詳解',f:()=>({title:'詳解本',set:{...defSet(),ans:true,hd:{l:'',c:'',r:'詳解'}},blocks:[H(1,'詳解'),MC('題目',['','','',''],'A','詳解寫在這裡。')]})},
];
function tplThumb(k){if(k.startsWith('my:'))return `<svg viewBox="0 0 100 82"><rect x="20" y="8" width="60" height="5" rx="1" fill="#2f4fd8"/><rect x="20" y="20" width="60" height="3" rx="1" fill="#c9ced6"/><rect x="20" y="28" width="52" height="3" rx="1" fill="#c9ced6"/><rect x="20" y="40" width="60" height="18" rx="2" fill="#dbe7fb"/><rect x="20" y="64" width="44" height="3" rx="1" fill="#c9ced6"/></svg>`;const L2=(y,w,h=4,c='#c9ced6')=>`<rect x="${(100-w)/2}" y="${y}" width="${w}" height="${h}" rx="1" fill="${c}"/>`;
  const m={blank:L2(16,40,3),handout:L2(10,50,5,'#5a7fd6')+L2(20,70)+`<rect x="15" y="28" width="70" height="14" rx="2" fill="#dbe7fb" stroke="#1f3f73"/>`+L2(48,70)+L2(56,60)+L2(66,70)+L2(74,50),exam:L2(8,64,5,'#333')+L2(16,54,3)+L2(26,70)+L2(34,64)+L2(42,70)+L2(50,64)+L2(60,70)+L2(68,64),exam2:`<rect x="8" y="8" width="40" height="5" fill="#333"/><rect x="52" y="8" width="40" height="4" fill="#c9ced6"/>`+[18,26,34,42,50,58,66,74].map(y=>`<rect x="8" y="${y}" width="40" height="4" fill="#c9ced6"/><rect x="52" y="${y}" width="40" height="4" fill="#c9ced6"/>`).join(''),sheet:L2(8,56,5,'#333')+`<rect x="15" y="20" width="70" height="12" rx="2" fill="#dbe7fb"/>`+[38,46,54].map(y=>`<rect x="15" y="${y}" width="70" height="8" fill="none" stroke="#999"/>`).join('')+L2(70,70),answers:L2(8,40,5,'#333')+L2(18,70)+`<rect x="15" y="26" width="70" height="10" fill="#eef4fd"/>`+L2(44,70)+`<rect x="15" y="52" width="70" height="10" fill="#eef4fd"/>`};
  const X={elem:`<g fill="none" stroke="#d9534f" stroke-width=".8">${[0,1,2,3,4].map(i=>`<rect x="${12+i*15}" y="10" width="13" height="13"/>`).join('')}${[0,1,2,3,4].map(i=>`<rect x="${12+i*15}" y="30" width="13" height="13"/>`).join('')}</g><text x="18.5" y="20" font-size="9" text-anchor="middle">春</text>`+L2(52,70,1,'#d9534f')+L2(60,70,1,'#d9534f')+L2(68,70,1,'#d9534f'),gsat:L2(6,60,4,'#333')+`<rect x="30" y="13" width="40" height="4" fill="#ddd"/>`+L2(24,70,10,'#eef1f6')+L2(40,50,3,'#5a7fd6')+L2(47,70)+L2(54,64)+L2(61,70)+`<rect x="22" y="70" width="8" height="6" rx="1.5" fill="none" stroke="#333"/><rect x="32" y="70" width="8" height="6" rx="1.5" fill="none" stroke="#333"/>`,quiz:L2(6,60,5,'#333')+`<g fill="none" stroke="#555"><rect x="12" y="16" width="76" height="7"/><line x1="31" y1="16" x2="31" y2="23"/><line x1="50" y1="16" x2="50" y2="23"/><line x1="69" y1="16" x2="69" y2="23"/></g>`+L2(30,70)+L2(38,64)+L2(46,70)+L2(54,64)+L2(62,70),sol:L2(6,50,5,'#333')+`<g fill="none" stroke="#555"><rect x="14" y="16" width="72" height="12"/><line x1="14" y1="22" x2="86" y2="22"/></g>`+L2(34,70,3,'#1f4e8c')+L2(41,60)+L2(50,70,3,'#1f4e8c')+L2(57,60),cap:L2(6,64,5,'#333')+L2(16,70)+L2(24,64)+L2(32,70)+`<rect x="15" y="42" width="70" height="14" fill="none" stroke="#333"/>`+L2(62,70),bpmf:L2(8,56,6,'#333')+[22,34,46,58].map(y=>L2(y,70,6,'#c9ced6')).join(''),chap:`<rect x="92" y="14" width="8" height="28" fill="#1f4e8c"/>`+L2(16,34,3,'#888')+L2(24,60,7,'#333')+`<rect x="15" y="38" width="70" height="24" rx="2" fill="#dbe7fb"/>`+L2(68,50)};
  return `<svg viewBox="0 0 100 82">${X[k]||m[k]||''}</svg>`}
async function openTpl(){const b=$('#tplList');b.innerHTML=TPL.map((t,i)=>`<button data-tp="${i}">${tplThumb(t.k)}<b>${esc(t.n)}</b><small>${esc(t.d)}</small></button>`).join('');
  let my=[];try{my=(await all('docs')).filter(r=>r.tpl).sort((a,b)=>b.updated-a.updated)}catch{}
  $('#myTpl').innerHTML=my.length?my.map(r=>`<div class="mytp"><button data-my="${esc(r.id)}">${tplThumb('my:')}<b>${esc(r.title||'我的範本')}</b><small>${new Date(r.updated).toLocaleDateString('zh-TW')}</small></button><button class="cb" data-mydel="${esc(r.id)}">刪除</button></div>`).join(''):'<p class="hint">還沒有自己的範本。把排好版面的文件用「檔案 → 把這份文件存成我的範本」存起來，之後就能從這裡開新檔。</p>';
  $('#ov-tpl').classList.add('open')}
$('#tplList').addEventListener('click',e=>{const i=e.target.closest('[data-tp]')?.dataset.tp;if(i==null)return;$('#ov-tpl').classList.remove('open');const d=TPL[i].f();if((!d.set.font||d.set.font==='serif')&&GFM[S.doc.set.font]?.[3]!=='注音')d.set={...d.set,font:S.doc.set.font,latin:S.doc.set.latin};newDoc(d)});
$('#myTpl').addEventListener('click',async e=>{const o=e.target.closest('[data-my]'),x=e.target.closest('[data-mydel]');
  if(x){if(!x.dataset.sure){x.dataset.sure=1;x.textContent='確定刪除？';return}try{await del('docs',x.dataset.mydel);x.parentElement.remove();toast('已刪除範本')}catch{toast('刪除失敗')}return}
  if(!o)return;try{const r=await get('docs',o.dataset.my);const d=JSON.parse(r.data);delete d.tpl;$('#ov-tpl').classList.remove('open');await preload(normDoc(d));newDoc(d)}catch{toast('範本讀取失敗')}});
async function saveTpl(){try{const d=structuredClone(S.doc);d.id='tpl-'+uid();d.set.ans=false;await put('docs',{id:d.id,tpl:1,title:(S.doc.title||'未命名')+'（範本）',updated:Date.now(),data:JSON.stringify(d)});toast('已存成我的範本，可在「檔案 → 從範本新增」找到')}catch{toast('這個瀏覽器不能儲存範本')}}

/* ---------- download fallback ---------- */
function saveBlobLink(name,data){const blob=data instanceof Blob?data:new Blob([data]);const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),5000);toast('已下載 '+name)}
function loadScript(src,test){return new Promise((res,rej)=>{if(test())return res();const s=document.createElement('script');s.src=src;s.onload=()=>test()?res():rej(new Error('load'));s.onerror=()=>rej(new Error('無法載入 '+src));document.head.append(s)})}

/* ---------- Word (.docx) export ---------- */
const xe=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const NS='xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing" xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture" xmlns:m="http://schemas.openxmlformats.org/officeDocument/2006/math"';
const TW=mm=>Math.round(mm*56.693);
function fontNameOf(k){if(BUILTIN[k])return BUILTIN[k][1];if(GFM[k])return GFM[k][2];const f=hasFont(k)&&S.fonts.find(x=>x.id===k.slice(2));return f?f.name:''}
function rPrX(st){let o='';if(st.ff){const n=xe(fontNameOf(st.ff));if(n)o+=`<w:rFonts w:ascii="${n}" w:hAnsi="${n}" w:eastAsia="${n}"/>`}if(st.b)o+='<w:b/>';if(st.i)o+='<w:i/>';if(st.e==='strike')o+='<w:strike/>';if(st.c)o+=`<w:color w:val="${st.c}"/>`;if(st.fs)o+=`<w:sz w:val="${Math.round(st.fs*2)}"/><w:szCs w:val="${Math.round(st.fs*2)}"/>`;{const u=st.e==='wave'?'wave':st.e==='dbl'?'double':st.u?'single':'';if(u)o+=`<w:u w:val="${u}"/>`}if(st.e==='box')o+='<w:bdr w:val="single" w:sz="4" w:space="0" w:color="000000"/>';if(st.hl)o+=`<w:shd w:val="clear" w:color="auto" w:fill="${st.hl}"/>`;if(st.sup)o+='<w:vertAlign w:val="superscript"/>';else if(st.sub)o+='<w:vertAlign w:val="subscript"/>';if(st.e==='dot')o+='<w:em w:val="underDot"/>';return o?`<w:rPr>${o}</w:rPr>`:''}
const runX=(t,st={},del)=>t?`<w:r>${rPrX(st)}<w:${del?'delText':'t'} xml:space="preserve">${xe(t)}</w:${del?'delText':'t'}></w:r>`:'';
function ommlOf(tex,ce){
  try{let mml=katex.renderToString(ce?'\\ce{'+tex+'}':tex,{output:'mathml',throwOnError:false});mml=(mml.match(/<math[\s\S]*<\/math>/)||[''])[0].replace(/<annotation[\s\S]*?<\/annotation>/g,'');if(!mml)throw 0;return M2O.mml2omml(mml)}
  catch{return runX(tex,{i:1})}
}
function mathRuns(t,st){return String(t||'').split('$').map((x,i)=>i%2?ommlOf(x):runX(x,st)).join('')}
function richX(html,base,X){
  const paras=[{items:[]}],cur=()=>paras.at(-1),lists=[];
  const t=document.createElement('template');t.innerHTML=html||'';
  const w=(n,st,first,del)=>{
    if(n.nodeType===3){if(n.data)cur().items.push(runX(n.data.replace(/\u00a0/g,' '),st,del));return}
    if(n.nodeType!==1)return;
    const tg=n.tagName,s={...st},kids=()=>[...n.childNodes].forEach((c,i)=>w(c,s,i===0,del));
    switch(tg){
      case 'B':case 'STRONG':s.b=1;break;case 'I':case 'EM':s.i=1;break;case 'U':s.u=1;break;case 'SUP':s.sup=1;break;case 'SUB':s.sub=1;break;
      case 'FONT':{let c=(n.getAttribute('color')||'').replace('#','');if(c.length===3)c=[...c].map(x=>x+x).join('');if(/^[0-9a-f]{6}$/i.test(c))s.c=c.toUpperCase();break}
      case 'BR':cur().items.push('<w:r><w:br/></w:r>');return;
      case 'DIV':case 'P':if(!first)paras.push({items:[],ind:cur().ind});break;
      case 'UL':case 'OL':lists.push(tg==='OL'?0:-1);kids();lists.pop();paras.push({items:[]});return;
      case 'LI':{const k=lists.length-1;let pre='•\u2002';if(lists[k]>=0){lists[k]++;pre=lists[k]+'.\u2002'}paras.push({items:[runX(pre,s)],ind:lists.length});kids();return}
      case 'INS':case 'DEL':{const tag=tg.toLowerCase(),id=X.rid++,start=cur().items.length,p0=paras.length;[...n.childNodes].forEach((c,i)=>w(c,s,i===0,tag==='del'));if(paras.length===p0){const added=cur().items.splice(start);cur().items.push(`<w:${tag} w:id="${id}" w:author="${xe(n.dataset.a||'作者')}" w:date="${new Date(+n.dataset.t||Date.now()).toISOString().slice(0,19)}Z">${added.join('')}</w:${tag}>`)}return}
      case 'SPAN':{
        const c=n.classList;
        if(c.contains('m')){cur().items.push(ommlOf(n.dataset.tex,n.dataset.k==='ce'));return}
        if(c.contains('bl')){const a=S.doc.set.ans&&n.dataset.a;cur().items.push(runX(a?`\u2002${a}\u2002`:'\u3000'.repeat(Math.round(+n.dataset.w||4)),{...s,u:1,c:a?'C62828':s.c}));return}
        if(c.contains('sf')){cur().items.push(runX(circ(++S.sfc),{...s,e:'box'}));return}
        if(c.contains('fn')){X.fns.push(n.dataset.t||'');cur().items.push(`<w:r><w:rPr><w:vertAlign w:val="superscript"/></w:rPr><w:footnoteReference w:id="${X.fns.length}"/></w:r>`);return}
        if(c.contains('xr')){cur().items.push(runX(xrText(n.dataset.to,n.dataset.k),s));return}
        if(c.contains('cm')){const i=X.cmap(n.dataset.c);if(i<0){kids();return}cur().items.push(`<w:commentRangeStart w:id="${i}"/>`);kids();cur().items.push(`<w:commentRangeEnd w:id="${i}"/><w:r><w:commentReference w:id="${i}"/></w:r>`);return}
        if(c.contains('fx')){const d=n.dataset;if(d.ff)s.ff=d.ff;if(d.fs)s.fs=+d.fs;if(d.hl)s.hl=HL[d.hl].slice(1).toUpperCase();if(d.e){s.e=d.e;if(d.e==='shade'&&!s.hl)s.hl='E3E3E3'}}
        break;
      }
    }
    kids();
  };
  [...t.content.childNodes].forEach((c,i)=>w(c,base||{},i===0,false));
  const ps=paras.filter(p=>p.items.length);return ps.length?ps:[{items:[]}];
}
function pPrX(o){let x='';if(o.style)x+=`<w:pStyle w:val="${o.style}"/>`;if(o.keep)x+='<w:keepNext/>';if(o.frame)x+=o.frame;if(o.bdr)x+=o.bdr;if(o.shd)x+=`<w:shd w:val="clear" w:color="auto" w:fill="${o.shd}"/>`;if(o.tabs)x+=o.tabs;if(o.before!=null||o.after!=null||o.line)x+=`<w:spacing${o.before!=null?` w:before="${Math.round(o.before)}"`:''}${o.after!=null?` w:after="${Math.round(o.after)}"`:''}${o.line?` w:line="${Math.round(o.line)}" w:lineRule="auto"`:''}/>`;if(o.left||o.hang||o.first)x+=`<w:ind w:left="${Math.round(o.left||0)}"${o.hang?` w:hanging="${Math.round(o.hang)}"`:''}${o.first?` w:firstLine="${Math.round(o.first)}"`:''}/>`;if(o.jc)x+=`<w:jc w:val="${o.jc}"/>`;if(o.sect)x+=o.sect;return x?`<w:pPr>${x}</w:pPr>`:''}
const parX=(items,o={})=>`<w:p>${pPrX(o)}${items}</w:p>`;
const JC={l:'left',c:'center',r:'right',j:'both'};
async function imgInfo(blob){try{const bm=await createImageBitmap(blob);const r={w:bm.width,h:bm.height};bm.close?.();return r}catch{return{w:4,h:3}}}
async function svgPng(svg,wcm,hcm){
  const url=URL.createObjectURL(new Blob([svg],{type:'image/svg+xml'}));
  try{const im=new Image();await new Promise((r,j)=>{im.onload=r;im.onerror=j;im.src=url});const c=document.createElement('canvas'),k=118*1.2;c.width=Math.round(wcm*k);c.height=Math.round(hcm*k);const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.drawImage(im,0,0,c.width,c.height);return await new Promise(r=>c.toBlob(r,'image/png'))}finally{URL.revokeObjectURL(url)}
}
function drawingX(rid,n,wcm,hcm){const cx=Math.round(wcm*360000),cy=Math.round(hcm*360000);return `<w:r><w:drawing><wp:inline distT="0" distB="0" distL="0" distR="0"><wp:extent cx="${cx}" cy="${cy}"/><wp:docPr id="${n}" name="圖片 ${n}"/><wp:cNvGraphicFramePr><a:graphicFrameLocks noChangeAspect="1"/></wp:cNvGraphicFramePr><a:graphic><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:pic><pic:nvPicPr><pic:cNvPr id="${n}" name="img${n}"/><pic:cNvPicPr/></pic:nvPicPr><pic:blipFill><a:blip r:embed="${rid}"/><a:stretch><a:fillRect/></a:stretch></pic:blipFill><pic:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="${cx}" cy="${cy}"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></pic:spPr></pic:pic></a:graphicData></a:graphic></wp:inline></w:drawing></w:r>`}
function borders(kind,sz=4,color='333333'){const e=k=>`<w:${k} w:val="single" w:sz="${sz}" w:space="0" w:color="${color}"/>`;if(kind==='all')return `<w:tblBorders>${['top','left','bottom','right','insideH','insideV'].map(e).join('')}</w:tblBorders>`;if(kind==='outer')return `<w:tblBorders>${['top','left','bottom','right'].map(e).join('')}</w:tblBorders>`;if(kind==='three')return `<w:tblBorders><w:top w:val="single" w:sz="12" w:space="0" w:color="222222"/><w:bottom w:val="single" w:sz="12" w:space="0" w:color="222222"/></w:tblBorders>`;return '<w:tblBorders><w:top w:val="nil"/><w:left w:val="nil"/><w:bottom w:val="nil"/><w:right w:val="nil"/><w:insideH w:val="nil"/><w:insideV w:val="nil"/></w:tblBorders>'}
async function exportDocx(){
  if(!window.JSZip)return toast('壓縮功能沒有載入');
  toast('正在產生 Word 檔…');
  const s=S.doc.set,st=S.doc.styles;nums();
  const X={rid:100,fns:[],media:[],rels:[],cms:[],n:1};
  X.cmap=id=>{const c=(S.doc.comments||[]).find(x=>x.id===id);if(!c)return -1;let i=X.cms.indexOf(c);if(i<0){X.cms.push(c);i=X.cms.length-1}return i};
  const addMedia=async(blob,ext)=>{const n=X.media.length+1,name=`image${n}.${ext}`,rid='rIdM'+n;X.media.push([name,blob]);X.rels.push(`<Relationship Id="${rid}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="media/${name}"/>`);return rid};
  let sec={o:s.orient||'p',cols:s.cols||1};
  const G=MG();const twOf=sc=>{const [w]=paperMM(sc.o);const t=TW(w-G.l-G.r);return Math.round((t-(sc.cols-1)*567)/sc.cols)};
  const sectX=sc=>{const [w,h]=paperMM(sc.o);return `<w:sectPr><w:headerReference w:type="default" r:id="rIdH1"/><w:footerReference w:type="default" r:id="rIdF1"/>${s.eo?'<w:headerReference w:type="even" r:id="rIdH3"/><w:footerReference w:type="even" r:id="rIdF3"/>':''}${s.first?'<w:headerReference w:type="first" r:id="rIdH2"/><w:footerReference w:type="first" r:id="rIdF2"/>':''}<w:pgSz w:w="${TW(w)}" w:h="${TW(h)}"${sc.o==='l'?' w:orient="landscape"':''}/><w:pgMar w:top="${TW(G.t)}" w:right="${TW(G.r)}" w:bottom="${TW(G.b)}" w:left="${TW(+s.mg.l)}" w:header="${Math.max(200,TW(G.t-(+s.hgap||0)-5))}" w:footer="${Math.max(200,TW(G.b-(+s.fgap||0)-3))}" w:gutter="${TW(+s.gut||0)}"/><w:pgNumType w:start="${+s.pstart||0}"/><w:cols w:num="${sc.cols}" w:space="567"${s.colrule?' w:sep="1"':''}/>${s.first?'<w:titlePg/>':''}</w:sectPr>`};
  const psO=(b,extra={})=>{const ps=b.ps||{},sy=styleOf(b);const o={...extra};const sb=ps.sb??(b.type==='p'?sy?.sb:null),sa=ps.sa??(b.type==='p'?sy?.sa:null);if(sb)o.before=sb*20;if(sa)o.after=sa*20;if(ps.ind)o.left=(o.left||0)+ps.ind*567;if(ps.hg){o.left=(o.left||0)+ps.hg*s.size*20;o.hang=ps.hg*s.size*20}else if(ps.fi)o.first=ps.fi*s.size*20;if(ps.ls)o.line=240*ps.ls;return o};
  const paras=(html,o,base,prefix)=>richX(html,base,X).map((p,i)=>parX((i===0&&prefix?prefix:'')+p.items.join(''),{...o,left:(o.left||0)+(p.ind?p.ind*425:0)})).join('');
  const out=[];
  S.sfc=(+s.sfstart||1)-1;
  for(const b of S.doc.blocks){
    const tw=twOf(sec);if(sheet()&&SHEETHIDE.has(b.type))continue;
    switch(b.type){
      case 'p':{const cu=b.st&&st.cu.find(c=>c.id===b.st);const al=b.align||(cu?cu.al:st.p.al);out.push(paras(b.text,psO(b,{style:cu?'Cu'+b.st:undefined,jc:JC[al]})));break}
      case 'h':out.push(paras(b.text,psO(b,{style:'Heading'+b.lv,jc:JC[b.align],keep:1})));break;
      case 'mc':case 'tf':case 'sq':{
        const n=S.nums[b.id],br=b.type!=='sq'&&(b.type==='tf'||s.bracket),iT=Math.round((br?4.2:1.8)*s.size*20);
        const akX=()=>{const a=s.ak,c=(a.c||'#1f4e8c').slice(1).toUpperCase(),lb=t=>runX(t,{b:1,c}),P=[];
          if(b.type==='sq'?b.ans:ansShort(b))P.push(lb(a.la)+(b.type==='sq'?richX(b.ans,{c},X).map(p=>p.items.join('')).join(''):runX(ansShort(b),{c})));
          if(b.src)P.push(lb(a.ls)+runX(b.src,{c}));if(b.tag)P.push(lb(a.lt)+runX(b.tag,{c}));
          let it=P.join(runX('\u3000'));const ex=b.exp?lb(a.le)+richX(b.exp,{c},X).map(p=>p.items.join('')).join('<w:r><w:br/></w:r>'):'';if(ex)it+=it?(a.nl?'<w:r><w:br/></w:r>':runX('\u3000'))+ex:ex;
          return it?parX(it,{left:sheet()?0:iT,bdr:a.box?`<w:pBdr>${['top','left','bottom','right'].map(k=>`<w:${k} w:val="single" w:sz="4" w:space="3" w:color="${c}"/>`).join('')}</w:pBdr>`:undefined}):''};
        if(sheet()){out.push(parX(runX(qlab(n),{b:1}),{keep:1}),akX());break}
        const pre=runX((br?(s.ans&&b.ans?`（${ansShort(b)}）`:'（\u3000\u3000）'):'')+qlab(n)+'\u2002');
        const after=b.type==='sq'&&!s.ans&&(b.area||'blank')==='blank'?Math.min(31680,b.h*567):undefined;
        out.push(paras(b.stem,psO(b,{left:iT,hang:iT,after}),{},pre));
        if(b.type==='mc'){const c=Math.min(b.opts.length,b.cols||autoCols(b)),cw=Math.floor((tw-iT)/c);let rows='';
          for(let k=0;k<b.opts.length;k+=c){rows+='<w:tr>'+Array.from({length:c},(_,q)=>{const o=b.opts[k+q];const lw=Math.round(s.size*20*1.9);return `<w:tc><w:tcPr><w:tcW w:w="${cw}" w:type="dxa"/></w:tcPr>${o==null?'<w:p/>':paras(o,{left:lw,hang:lw},{},runX(OL(k+q)+'\u2002'))}</w:tc>`}).join('')+'</w:tr>'}
          out.push(`<w:tbl><w:tblPr><w:tblW w:w="${cw*c}" w:type="dxa"/><w:tblInd w:w="${iT}" w:type="dxa"/>${borders('none')}<w:tblLayout w:type="fixed"/><w:tblCellMar><w:left w:w="0" w:type="dxa"/><w:right w:w="57" w:type="dxa"/></w:tblCellMar></w:tblPr><w:tblGrid>${`<w:gridCol w:w="${cw}"/>`.repeat(c)}</w:tblGrid>${rows}</w:tbl>`)}
        if(s.ans){const a=akX();if(a)out.push(a)}
        else if(b.type==='sq'&&b.area==='lines'){for(let k=0;k<Math.max(1,Math.floor(b.h/0.9));k++)out.push(parX('',{left:iT,bdr:'<w:pBdr><w:bottom w:val="single" w:sz="4" w:space="1" w:color="8A8F98"/></w:pBdr>',line:240*1.6}))}
        else if(b.type==='sq'&&(b.area==='box'||b.area==='grid')){out.push(`<w:tbl><w:tblPr><w:tblW w:w="${tw-iT}" w:type="dxa"/><w:tblInd w:w="${iT}" w:type="dxa"/>${borders('outer',6,'333333')}</w:tblPr><w:tblGrid><w:gridCol w:w="${tw-iT}"/></w:tblGrid><w:tr><w:trPr><w:trHeight w:val="${Math.round(b.h*567)}" w:hRule="exact"/></w:trPr><w:tc><w:tcPr><w:tcW w:w="${tw-iT}" w:type="dxa"/></w:tcPr><w:p/></w:tc></w:tr></w:tbl>`,parX(''))}
        break}
      case 'grid':{if(!b.cols)gridFit(b,S.els.get(b.id));const g=gridSVG(b,true);let wcm=g.w,hcm=g.h;const mx=tw/567;if(wcm>mx){hcm*=mx/wcm;wcm=mx}const blob=await svgPng(g.svg,g.w,g.h);const rid=await addMedia(blob,'png');out.push(parX(drawingX(rid,X.n++,wcm,hcm),{jc:{l:'left',r:'right'}[b.al]||'center',keep:1}));break}
      case 'grp':{if(sheet())break;out.push(parX(runX(grpTitle(b),{b:1}),{keep:1}));if(b.body)out.push(paras(b.body,{bdr:b.fr!==0?`<w:pBdr>${['top','left','bottom','right'].map(k=>`<w:${k} w:val="single" w:sz="4" w:space="4" w:color="333333"/>`).join('')}</w:pBdr>`:undefined}));break}
      case 'akt':{const LL=aktList();if(!LL.length)break;const per=b.per||10,cw=Math.floor(Math.min(tw,(per+1)*620)/(per+1));if(b.title)out.push(parX(runX(b.title,{b:1}),{keep:1}));
        for(let k=0;k<LL.length;k+=per){const ch=LL.slice(k,k+per);while(ch.length<per)ch.push({n:'',a:''});const cell=(t,st,fill)=>`<w:tc><w:tcPr><w:tcW w:w="${cw}" w:type="dxa"/>${fill?'<w:shd w:val="clear" w:color="auto" w:fill="EDEDED"/>':''}</w:tcPr>${parX(runX(String(t),st),{jc:'center',after:0})}</w:tc>`;
          out.push(`<w:tbl><w:tblPr><w:tblW w:w="${cw*(per+1)}" w:type="dxa"/><w:jc w:val="center"/>${borders('all')}<w:tblLayout w:type="fixed"/></w:tblPr><w:tblGrid>${`<w:gridCol w:w="${cw}"/>`.repeat(per+1)}</w:tblGrid><w:tr>${cell('題號',{},1)}${ch.map(x=>cell(x.n,{})).join('')}</w:tr><w:tr>${cell('答案',{},1)}${ch.map(x=>cell(x.a,{c:(s.ak.c||'#1f4e8c').slice(1).toUpperCase()})).join('')}</w:tr></w:tbl>`,parX(''))}
        break}
      case 'tbl':{tnorm(b);const own=towner(b),R=b.rows.length,C=b.rows[0].length,cw0=Math.floor(Math.min(tw,C*2400)/C),cwS=b.cw?b.cw.reduce((x,y)=>x+y,0):0,CW=j=>b.cw?Math.floor(tw*0.94*b.cw[j]/cwS):cw0,cw=cw0;let rows='';
        for(let i=0;i<R;i++){rows+='<w:tr>';for(let j=0;j<C;){const [ai,aj]=own[i][j],m=b.meta[ai][aj],cs=m.cs||1;
          const tcp=(vm)=>`<w:tcPr><w:tcW w:w="${Array.from({length:cs},(_,q)=>CW(j+q)).reduce((x,y)=>x+y,0)}" w:type="dxa"/>${cs>1?`<w:gridSpan w:val="${cs}"/>`:''}${vm?`<w:vMerge${vm==='r'?' w:val="restart"':''}/>`:''}${b.bd==='three'&&b.head&&i===0?'<w:tcBorders><w:bottom w:val="single" w:sz="6" w:space="0" w:color="222222"/></w:tcBorders>':''}${m.dg?'<w:tcBorders><w:tl2br w:val="single" w:sz="4" w:space="0" w:color="333333"/></w:tcBorders>':''}${m.bg?`<w:shd w:val="clear" w:color="auto" w:fill="${TBG[m.bg].slice(1).toUpperCase()}"/>`:''}<w:vAlign w:val="${{t:'top',b:'bottom'}[m.va]||'center'}"/></w:tcPr>`;
          if(ai!==i||aj!==j){if(ai<i&&aj===j)rows+=`<w:tc>${tcp('c')}<w:p/></w:tc>`;j+=ai<i&&aj===j?cs:1;continue}
          rows+=`<w:tc>${tcp((m.rs||1)>1?'r':'')}${paras(b.rows[i][j],{jc:JC[m.al||'c']},b.head&&i===0?{b:1}:{})}</w:tc>`;j+=cs}
          rows+='</w:tr>'}
        out.push(`<w:tbl><w:tblPr><w:tblW w:w="${Array.from({length:C},(_,j)=>CW(j)).reduce((x,y)=>x+y,0)}" w:type="dxa"/><w:jc w:val="center"/>${borders(b.bd)}<w:tblLayout w:type="fixed"/></w:tblPr><w:tblGrid>${Array.from({length:C},(_,j)=>`<w:gridCol w:w="${CW(j)}"/>`).join('')}</w:tblGrid>${rows}</w:tbl>`);
        if(b.cap||S.capn[b.id])out.push(parX(runX(S.capn[b.id]?S.capn[b.id]+'\u3000':'',{fs:s.size-1})+richX(b.cap,{fs:s.size-1},X).map(p=>p.items.join('')).join(''),{jc:'center'}));break}
      case 'img':case 'fig':{
        let blob,ext='png',wcm,hcm;
        if(b.type==='img'){if(!b.src)break;blob=await srcBlob(b.src);if(!blob)break;ext=blob.type==='image/jpeg'?'jpeg':'png';if(!/png|jpe?g/.test(blob.type)){const bm=await createImageBitmap(blob);const c=document.createElement('canvas');c.width=bm.width;c.height=bm.height;c.getContext('2d').drawImage(bm,0,0);blob=await new Promise(r=>c.toBlob(r,'image/png'));ext='png'}const d=await imgInfo(blob);wcm=b.pos&&b.pos!=='c'?b.w*.17:tw/567*b.w/100;hcm=wcm*d.h/d.w}
        else{wcm=b.w;hcm=b.h;S.plainSVG=true;const svg=figSVG(b,false);S.plainSVG=false;blob=await svgPng(svg,wcm,hcm)}
        const rid=await addMedia(blob,ext);out.push(parX(drawingX(rid,X.n++,wcm,hcm),{jc:b.pos==='l'?'left':b.pos==='r'?'right':'center',keep:1}));
        if(b.cap||S.capn[b.id])out.push(parX(runX(S.capn[b.id]?S.capn[b.id]+'\u3000':'',{fs:s.size-1})+richX(b.cap,{fs:s.size-1},X).map(p=>p.items.join('')).join(''),{jc:'center'}));break}
      case 'note':{const v=NV[b.v]?b.v:'line',c=(NC[b.c]||NC.k).slice(1).toUpperCase();
        if(v==='head'||v==='tag'){out.push(`<w:tbl><w:tblPr><w:tblW w:w="${tw}" w:type="dxa"/>${borders('outer',6,c)}</w:tblPr><w:tblGrid><w:gridCol w:w="${tw}"/></w:tblGrid><w:tr><w:tc><w:tcPr><w:tcW w:w="${tw}" w:type="dxa"/><w:shd w:val="clear" w:color="auto" w:fill="${c}"/></w:tcPr>${paras(b.title,{},{b:1,c:'FFFFFF'})}</w:tc></w:tr><w:tr><w:tc><w:tcPr><w:tcW w:w="${tw}" w:type="dxa"/></w:tcPr>${paras(b.body,{})}</w:tc></w:tr></w:tbl>`,parX(''));break}
        const bdr=v==='line'?`<w:tblBorders>${['top','left','bottom','right'].map(k=>`<w:${k} w:val="single" w:sz="5" w:space="0" w:color="${c}"/>`).join('')}</w:tblBorders>`:v==='bar'?`<w:tblBorders><w:left w:val="single" w:sz="24" w:space="0" w:color="${c}"/></w:tblBorders>`:borders('none');
        out.push(`<w:tbl><w:tblPr><w:tblW w:w="${tw}" w:type="dxa"/>${bdr}</w:tblPr><w:tblGrid><w:gridCol w:w="${tw}"/></w:tblGrid><w:tr><w:tc><w:tcPr><w:tcW w:w="${tw}" w:type="dxa"/>${v==='gray'?'<w:shd w:val="clear" w:color="auto" w:fill="F0F0F0"/>':''}</w:tcPr>${paras(b.title,{},{b:1,c:v==='gray'?'111111':c})}${paras(b.body,{})}</w:tc></w:tr></w:tbl>`,parX(''));break}
      case 'eq':if(b.tex){const om=ommlOf(b.tex);out.push(b.num&&S.eqn[b.id]?parX('<w:r><w:tab/></w:r>'+om+'<w:r><w:tab/></w:r>'+runX(`(${S.eqn[b.id]})`),{tabs:`<w:tabs><w:tab w:val="center" w:pos="${Math.round(tw/2)}"/><w:tab w:val="right" w:pos="${tw}"/></w:tabs>`}):parX(om,{jc:'center'}))}break;
      case 'raw':out.push(parX(runX('〔LaTeX 原始碼區塊：Word 無法顯示，請參考 LaTeX 輸出〕',{c:'888888',fs:9})));break;
      case 'pb':out.push(parX('<w:r><w:br w:type="page"/></w:r>'));break;
      case 'cb':out.push(parX(`<w:r><w:br w:type="${sec.cols>1?'column':'page'}"/></w:r>`));break;
      case 'sec':out.push(parX('',{sect:sectX(sec)}));sec={o:b.o||'p',cols:b.cols||1};break;
      case 'toc':out.push(parX(runX(b.title||'目錄',{b:1,fs:s.size*1.3}),{jc:'center'}),parX(`<w:r><w:fldChar w:fldCharType="begin"/></w:r><w:r><w:instrText xml:space="preserve"> TOC \\o "1-${b.depth||2}" \\h \\z \\u </w:instrText></w:r><w:r><w:fldChar w:fldCharType="separate"/></w:r>`+runX('（在 Word 按右鍵選「更新功能變數」即可產生目錄）',{c:'888888'})+'<w:r><w:fldChar w:fldCharType="end"/></w:r>'));X.toc=1;break;
      case 'tbox':{const fr=`<w:framePr w:w="${Math.round((b.w||6)*567)}" w:hSpace="142" w:wrap="around" w:vAnchor="page" w:hAnchor="page" w:x="${Math.round((b.x??2)*567)}" w:y="${Math.round((b.y??3)*567)}"/>`;const bd=b.bd!==0?`<w:pBdr>${['top','left','bottom','right'].map(k=>`<w:${k} w:val="single" w:sz="4" w:space="4" w:color="333333"/>`).join('')}</w:pBdr>`:'';out.push(paras(b.body,{frame:fr,bdr:bd,shd:b.bg?TBG[b.bg].slice(1).toUpperCase():undefined}));break}
    }
  }
  const body=out.join('')+sectX(sec);
  const hst={fs:s.hfs||Math.round(s.size*.8*2)/2,b:s.hbold?1:0};
  const tokX=(str,extra={})=>String(str||'').split(/(\{頁碼\}|\{總頁數\}|\{標題\}|\{換行\})/).map(p=>p==='{頁碼}'?'<w:fldSimple w:instr=" PAGE "><w:r><w:t>1</w:t></w:r></w:fldSimple>':p==='{總頁數}'?'<w:fldSimple w:instr=" NUMPAGES "><w:r><w:t>1</w:t></w:r></w:fldSimple>':p==='{換行}'?'<w:r><w:br/></w:r>':p==='{標題}'?runX(S.doc.title,{...hst,...extra}):runX(p,{...hst,...extra})).join('');
  const tw0=twOf({o:s.orient||'p',cols:1});
  const tabs=`<w:tabs><w:tab w:val="center" w:pos="${Math.round(tw0/2)}"/><w:tab w:val="right" w:pos="${tw0}"/></w:tabs>`;
  const hrels=[];let logo='';
  if(s.logo){const bl=await getBlob(s.logo);if(bl){const d=await imgInfo(bl);hrels.push('<Relationship Id="rIdL1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="media/logo.'+(bl.type==='image/jpeg'?'jpeg':'png')+'"/>');X.media.push(['logo.'+(bl.type==='image/jpeg'?'jpeg':'png'),bl]);logo=drawingX('rIdL1',900,.75*d.w/d.h,.75)}}
  const LB={thin:'w:val="single" w:sz="4"',thick:'w:val="single" w:sz="12"',double:'w:val="double" w:sz="4"'};
  const hf=(tag,o,ls)=>`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:${tag} ${NS}><w:p><w:pPr>${LB[ls]?`<w:pBdr><w:${tag==='hdr'?'bottom':'top'} ${LB[ls]} w:space="1" w:color="444444"/></w:pBdr>`:''}${tabs}</w:pPr>${tag==='hdr'?logo:''}${tokX(o.l)}<w:r><w:tab/></w:r>${tokX(o.c,tag==='hdr'&&s.hshade?{hl:'E3E3E3'}:{})}<w:r><w:tab/></w:r>${tokX(o.r)}</w:p></w:${tag}>`;
  const empty=tag=>`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:${tag} ${NS}><w:p/></w:${tag}>`;
  const cjk=xe(BUILTIN[s.font]?.[1]||fontNameOf(s.font)||'Noto Serif CJK TC'),lat=xe(s.latin==='lm'?'Times New Roman':s.latin==='same'?cjk:fontNameOf(s.latin)||'Times New Roman');
  const styX=(id,name,x,fac,lvl)=>{const fs=x.fs||s.size*fac;return `<w:style w:type="paragraph" w:styleId="${id}"><w:name w:val="${name}"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:qFormat/><w:pPr>${lvl!=null?'<w:keepNext/>':''}<w:spacing w:before="${(x.sb||0)*20}" w:after="${(x.sa||0)*20}"/>${x.al?`<w:jc w:val="${JC[x.al]}"/>`:''}${lvl!=null?`<w:outlineLvl w:val="${lvl}"/>`:''}</w:pPr><w:rPr>${x.ff?`<w:rFonts w:ascii="${xe(fontNameOf(x.ff))}" w:hAnsi="${xe(fontNameOf(x.ff))}" w:eastAsia="${xe(fontNameOf(x.ff))}"/>`:''}${x.b?'<w:b/>':''}${x.i?'<w:i/>':''}${x.c?`<w:color w:val="${x.c.slice(1).toUpperCase()}"/>`:''}<w:sz w:val="${Math.round(fs*2)}"/><w:szCs w:val="${Math.round(fs*2)}"/></w:rPr></w:style>`};
  const styles=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:styles ${NS}><w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="${lat}" w:hAnsi="${lat}" w:eastAsia="${cjk}" w:cs="${lat}"/><w:sz w:val="${s.size*2}"/><w:szCs w:val="${s.size*2}"/><w:lang w:val="en-US" w:eastAsia="zh-TW"/></w:rPr></w:rPrDefault><w:pPrDefault><w:pPr><w:spacing w:after="${Math.round(s.size*20*.45)}" w:line="${Math.round(240*s.spread*.92)}" w:lineRule="auto"/></w:pPr></w:pPrDefault></w:docDefaults><w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/><w:qFormat/></w:style>${styX('Heading1','heading 1',st.h1,FAC.h1,0)}${styX('Heading2','heading 2',st.h2,FAC.h2,1)}${styX('Heading3','heading 3',st.h3,FAC.h3,2)}${st.cu.map(c=>styX('Cu'+c.id,c.name,c,1)).join('')}<w:style w:type="paragraph" w:styleId="FootnoteText"><w:name w:val="footnote text"/><w:basedOn w:val="Normal"/><w:pPr><w:spacing w:after="0"/></w:pPr><w:rPr><w:sz w:val="${(s.size-2)*2}"/></w:rPr></w:style><w:style w:type="table" w:default="1" w:styleId="TableNormal"><w:name w:val="Normal Table"/><w:tblPr><w:tblCellMar><w:top w:w="40" w:type="dxa"/><w:left w:w="108" w:type="dxa"/><w:bottom w:w="40" w:type="dxa"/><w:right w:w="108" w:type="dxa"/></w:tblCellMar></w:tblPr></w:style></w:styles>`;
  const fnx=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:footnotes ${NS}><w:footnote w:type="separator" w:id="-1"><w:p><w:r><w:separator/></w:r></w:p></w:footnote><w:footnote w:type="continuationSeparator" w:id="0"><w:p><w:r><w:continuationSeparator/></w:r></w:p></w:footnote>${X.fns.map((t,i)=>`<w:footnote w:id="${i+1}"><w:p><w:pPr><w:pStyle w:val="FootnoteText"/></w:pPr><w:r><w:rPr><w:vertAlign w:val="superscript"/></w:rPr><w:footnoteRef/></w:r>${runX(' ')}${mathRuns(t)}</w:p></w:footnote>`).join('')}</w:footnotes>`;
  const cmx=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:comments ${NS}>${X.cms.map((c,i)=>`<w:comment w:id="${i}" w:author="${xe(c.a||'作者')}" w:date="${new Date(c.time).toISOString().slice(0,19)}Z" w:initials="${xe((c.a||'作').slice(0,1))}"><w:p>${runX(c.t||'（空白註解）')}</w:p>${(c.re||[]).map(r=>`<w:p>${runX((r.a||'')+'：'+r.t)}</w:p>`).join('')}</w:comment>`).join('')}</w:comments>`;
  const settings=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:settings ${NS}>${X.toc||/NUMPAGES/.test(JSON.stringify(s.hd)+JSON.stringify(s.ft))?'<w:updateFields w:val="true"/>':''}${s.mirror?'<w:mirrorMargins/>':''}${s.eo?'<w:evenAndOddHeaders/>':''}<w:defaultTabStop w:val="480"/><w:footnotePr><w:footnote w:id="-1"/><w:footnote w:id="0"/></w:footnotePr><w:compat><w:compatSetting w:name="compatibilityMode" w:uri="http://schemas.microsoft.com/office/word" w:val="15"/></w:compat></w:settings>`;
  const z=new JSZip();
  z.file('[Content_Types].xml',`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Default Extension="png" ContentType="image/png"/><Default Extension="jpeg" ContentType="image/jpeg"/><Default Extension="json" ContentType="application/json"/><Default Extension="ttf" ContentType="application/octet-stream"/><Default Extension="otf" ContentType="application/octet-stream"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/><Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/><Override PartName="/word/settings.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.settings+xml"/><Override PartName="/word/footnotes.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.footnotes+xml"/><Override PartName="/word/comments.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.comments+xml"/><Override PartName="/word/header1.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.header+xml"/><Override PartName="/word/header2.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.header+xml"/><Override PartName="/word/header3.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.header+xml"/><Override PartName="/word/footer3.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.footer+xml"/><Override PartName="/word/footer1.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.footer+xml"/><Override PartName="/word/footer2.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.footer+xml"/><Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/></Types>`);
  z.file('_rels/.rels','<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties" Target="docProps/core.xml"/></Relationships>');
  z.file('docProps/core.xml',`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:dcterms="http://purl.org/dc/terms/" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"><dc:title>${xe(S.doc.title)}</dc:title><dc:creator>${xe(who()||'doctex')}</dc:creator><dcterms:created xsi:type="dcterms:W3CDTF">${new Date().toISOString().slice(0,19)}Z</dcterms:created></cp:coreProperties>`);
  z.file('word/document.xml',`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:document ${NS}><w:body>${body}</w:body></w:document>`);
  z.file('word/styles.xml',styles);z.file('word/settings.xml',settings);z.file('word/footnotes.xml',fnx);z.file('word/comments.xml',cmx);
  z.file('word/header1.xml',hf('hdr',s.hd,(s.hd.l||s.hd.c||s.hd.r||logo)?s.hls:''));z.file('word/footer1.xml',hf('ftr',s.ft,s.fls));
  z.file('word/header3.xml',hf('hdr',s.eo?s.hde:s.hd,s.hls));z.file('word/footer3.xml',hf('ftr',s.eo?s.fte:s.ft,s.fls));if(hrels.length)z.file('word/_rels/header3.xml.rels',`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${hrels.join('')}</Relationships>`);z.file('word/header2.xml',empty('hdr'));z.file('word/footer2.xml',empty('ftr'));
  if(hrels.length)z.file('word/_rels/header1.xml.rels',`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${hrels.join('')}</Relationships>`);
  z.file('word/_rels/document.xml.rels',`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rIdS" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/><Relationship Id="rIdT" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/settings" Target="settings.xml"/><Relationship Id="rIdN" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/footnotes" Target="footnotes.xml"/><Relationship Id="rIdC" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/comments" Target="comments.xml"/><Relationship Id="rIdH1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/header" Target="header1.xml"/><Relationship Id="rIdH2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/header" Target="header2.xml"/><Relationship Id="rIdF1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/footer" Target="footer1.xml"/><Relationship Id="rIdF2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/footer" Target="footer2.xml"/><Relationship Id="rIdH3" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/header" Target="header3.xml"/><Relationship Id="rIdF3" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/footer" Target="footer3.xml"/>${X.rels.join('')}</Relationships>`);
  for(const [n,bl] of X.media)z.file('word/media/'+n,bl);
  const d=structuredClone(S.doc);d.fontNames=Object.fromEntries(usedFontIds(S.doc).map(id=>[id,S.fonts.find(f=>f.id===id)?.name||id]));
  z.file('ltxed/doc.json',JSON.stringify(d));
  const ids=new Set();S.doc.blocks.forEach(b=>{if(b.type==='img'&&b.src?.startsWith('idb:'))ids.add(b.src.slice(4))});if(s.logo)ids.add(s.logo);if(s.wm.img)ids.add(s.wm.img);
  for(const id of ids){const bl=await getBlob(id);if(bl)z.file(`ltxed/files/img-${id}`,bl)}
  for(const id of usedFontIds(S.doc)){const bl=await getBlob(id);const f=S.fonts.find(x=>x.id===id);if(bl&&f)z.file(`ltxed/files/font-${id}.${f.ext}`,bl)}
  dl(fname()+'.docx',await z.generateAsync({type:'blob',mimeType:'application/vnd.openxmlformats-officedocument.wordprocessingml.document'}));
}

/* ---------- Word (.docx) import ---------- */
async function importDocx(f){
  try{
    toast('正在讀取 Word 檔…');
    const ab=await f.arrayBuffer();
    if(window.JSZip){const z=await JSZip.loadAsync(ab);const j=z.file('ltxed/doc.json');if(j){const d=JSON.parse(await j.async('string'));
      for(const e of z.file(/^ltxed\/files\/img-[a-z0-9]+$/)){const id=e.name.split('img-')[1];if(!(await getBlob(id))){const bl=await e.async('blob');const head=new Uint8Array(await bl.slice(0,4).arrayBuffer());const type=head[0]===0x89?'image/png':'image/jpeg';await storeFile({id,kind:'img',blob:new Blob([bl],{type}),type})}}
      for(const e of z.file(/^ltxed\/files\/font-[a-z0-9]+\.(ttf|otf)$/)){const [,id,ext]=e.name.match(/font-([a-z0-9]+)\.(ttf|otf)$/);await addFontBlob(id,d.fontNames?.[id]||id,ext,await e.async('blob'))}
      fillFfSel();return loadDoc(d,'已匯入「'+(d.title||'未命名文件')+'」（完整還原）')}}
    await loadScript('https://cdn.jsdelivr.net/npm/mammoth@1.8.0/mammoth.browser.min.js',()=>window.mammoth);
    const r=await mammoth.convertToHtml({arrayBuffer:ab});
    const blocks=await htmlToBlocks(r.value);
    const hasMath=/<m:oMath/.test(await (await JSZip.loadAsync(ab)).file('word/document.xml')?.async('string')||'');
    await loadDoc({title:f.name.replace(/\.docx$/i,''),set:defSet(),blocks:blocks.length?blocks:[blank('p')]},'已匯入 Word 檔'+(hasMath?'。注意：Word 方程式無法轉換，請用公式工具重新輸入':''));
  }catch(e){toast('Word 檔匯入失敗：'+(e?.message||''))}
}
async function htmlToBlocks(html){
  const doc=new DOMParser().parseFromString('<body>'+html+'</body>','text/html'),body=doc.body,out=[];
  const fnmap={};body.querySelectorAll('li[id^="footnote-"]').forEach(li=>{li.querySelectorAll('a[href^="#footnote-ref"]').forEach(a=>a.remove());fnmap[li.id]=li.textContent.trim()});
  body.querySelectorAll('li[id^="footnote-"]').forEach(li=>{const ol=li.parentElement;li.remove();if(ol&&!ol.children.length)ol.remove()});
  body.querySelectorAll('sup').forEach(s=>{const a=s.querySelector('a[href^="#footnote-"]');if(a){const sp=doc.createElement('span');sp.className='fn';sp.setAttribute('data-t',fnmap[a.getAttribute('href').slice(1)]||'');s.replaceWith(sp)}});
  body.querySelectorAll('a').forEach(a=>a.replaceWith(...a.childNodes));
  const takeImgs=async el=>{const res=[];for(const im of [...el.querySelectorAll('img')]){const src=im.getAttribute('src')||'';im.remove();if(!src.startsWith('data:'))continue;const bl=dataBlob(src);const id=uid();await storeFile({id,kind:'img',blob:bl,type:bl.type});const b=blank('img');b.src='idb:'+id;b.ext=bl.type==='image/jpeg'?'jpg':'png';b.w=60;res.push(b)}return res};
  for(const n of [...body.children]){
    const tg=n.tagName;
    if(/^H[1-6]$/.test(tg)){const imgs=await takeImgs(n);const t=sanitize(n.innerHTML).trim();if(t)out.push({id:uid(),type:'h',lv:Math.min(3,+tg[1]),text:t,align:''});out.push(...imgs);continue}
    if(tg==='TABLE'){
      const trs=[...n.querySelectorAll(':scope > tbody > tr, :scope > thead > tr, :scope > tr')];const grid=[],meta=[];
      trs.forEach((tr,i)=>{grid[i]=grid[i]||[];meta[i]=meta[i]||[];let j=0;for(const td of tr.children){while(grid[i][j]!==undefined)j++;const cs=+td.getAttribute('colspan')||1,rs=+td.getAttribute('rowspan')||1;const html=[...td.children].length?[...td.childNodes].map(c=>c.nodeType===1&&c.tagName==='P'?c.innerHTML:c.textContent).filter(Boolean).join('<br>'):td.innerHTML;grid[i][j]=sanitize(html);meta[i][j]={...(rs>1?{rs}:{}),...(cs>1?{cs}:{})};for(let a=0;a<rs;a++)for(let c=0;c<cs;c++)if(a||c){grid[i+a]=grid[i+a]||[];meta[i+a]=meta[i+a]||[];grid[i+a][j+c]='';meta[i+a][j+c]={}}j+=cs}});
      const C=Math.max(...grid.map(r=>r.length));const rows=grid.map(r=>Array.from({length:C},(_,j)=>r[j]??''));
      out.push({id:uid(),type:'tbl',head:!!n.querySelector('th'),bd:'all',rows,meta:meta.map(r=>Array.from({length:C},(_,j)=>r[j]||{})),cap:''});continue}
    if(tg==='UL'||tg==='OL'){out.push({id:uid(),type:'p',align:'',text:sanitize(n.outerHTML)});continue}
    const imgs=await takeImgs(n);const t=sanitize(n.innerHTML).trim();
    if(t&&t!=='<br>')out.push({id:uid(),type:'p',align:'',text:t});
    out.push(...imgs);
  }
  return out;
}

/* ---------- PDF：瀏覽器裡的 XeLaTeX ---------- */
const NOTO='https://raw.githubusercontent.com/notofonts/noto-cjk/main/';
const NOTOF={SerifR:'Serif/SubsetOTF/TC/NotoSerifTC-Regular.otf',SerifB:'Serif/SubsetOTF/TC/NotoSerifTC-Bold.otf',SansR:'Sans/SubsetOTF/TC/NotoSansTC-Regular.otf',SansB:'Sans/SubsetOTF/TC/NotoSansTC-Bold.otf'};
async function notoBlob(k){const key='noto-'+k;let bl=await getBlob(key);if(bl)return bl;try{const r=await fetch(NOTO+NOTOF[k]);if(!r.ok)throw 0;bl=await r.blob();await storeFile({id:key,kind:'gfont',blob:bl});return bl}catch{return null}}
function bcFont(k,files,cjk){
  if(k==='kai'){S.bcKai=1;const g=GFM['g:lxgw'];pushFile(files,'fonts/gf-lxgw.ttf','gf:lxgw');pushFile(files,'fonts/gf-lxgw-bold.ttf','gfb:lxgw');return ['Path=fonts/,BoldFont=gf-lxgw-bold.ttf','gf-lxgw.ttf',g?g[1]:'霞鶩文楷']}
  const f=k==='sans'?'Sans':'Serif';const R=`Noto${f}TC-Regular.otf`,B=`Noto${f}TC-Bold.otf`;
  pushFile(files,'fonts/'+R,'noto:'+f+'R');pushFile(files,'fonts/'+B,'noto:'+f+'B');return [`Path=fonts/,BoldFont=${B}`,R,BUILTIN[k][0]];
}
const BP={w:null,busy:false,id:0,pdf:null,log:'',name:'document.pdf',cb:null};
function bpWorker(){
  if(BP.w)return BP.w;
  BP.w=new Worker('tex/worker.js');
  BP.w.onmessage=({data:d})=>{
    if(d.dl){const p=d.total?Math.min(100,Math.round(d.got/d.total*100)):0;bpSt(`第一次使用，正在下載${d.label||d.dl}… ${(d.got/1048576).toFixed(1)}${d.total?' / '+(d.total/1048576).toFixed(1):''} MB`,p);return}
    if(d.phase){({index:()=>bpSt('正在連線排版引擎…',-1),engine:()=>bpSt('正在載入排版引擎…',-1),start:()=>bpSt('正在啟動 XeLaTeX…',-1),compile:()=>{BP.pass=0;bpSt('開始排版…',-1)}})[d.phase]?.();return}
    if(d.status){const m=d.status;if(/^\$ busytex xelatex/.test(m)){BP.pass++;bpSt(`排版中（第 ${BP.pass} 次）…頁數多的話要等一下`,-1)}else if(/^\$ busytex xdvipdfmx/.test(m))bpSt('正在產生 PDF…',-1);return}
    if(d.done&&BP.cb){const cb=BP.cb;BP.cb=null;cb(d)}
  };
  BP.w.onerror=e=>{if(BP.cb){const cb=BP.cb;BP.cb=null;cb({error:'排版引擎無法啟動（'+(e.message||'找不到 tex 資料夾或瀏覽器不支援')+'）。請用放在 GitHub Pages 上的 doctex，並確認 tex 資料夾有一起上傳。'})}BP.w=null};
  return BP.w;
}
function bpSt(t,p){$('#pdfSt').textContent=t;const bar=$('#pdfBar').parentNode;bar.classList.toggle('busy',p<0);$('#pdfBar').style.width=(p<0?35:p)+'%'}
async function openBPDF(){
  $('#pdfErr').hidden=true;$('#pdfLogBtn').hidden=true;$('#pdfAny').hidden=true;$('#pdfGo').hidden=true;
  const p=S.doc.proj,sel=$('#pdfMain');$('#pdfMainRow').hidden=!p;
  if(p){
    const dir=p.main.slice(0,p.main.lastIndexOf('/')+1),map=pjFiles();let names=[],texts={};
    try{const z=await JSZip.loadAsync(await getBlob(p.zipId));for(const e of z.file(/\.tex$/i)){if(!e.name.startsWith(dir)||e.name.slice(dir.length).includes('/'))continue;names.push(e.name);texts[e.name]=map[e.name]??await e.async('string')}}catch{}
    const c=pjMainCands(names,texts);if(!c.some(x=>x.n===p.main))c.unshift({n:p.main,title:''});
    const mb=p.main.split('/').pop().replace(/\.tex$/i,'').replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),wr=new RegExp('\\\\input\\s*\\{?\\s*'+mb+'(\\.tex)?\\s*\\}?');
    for(const n of names)if(!c.some(x=>x.n===n)&&wr.test(texts[n]))c.push({n,title:((texts[n].match(/^%\s*(.+)$/m)||[])[1]||'').trim()});
    const ttl=n=>{for(const l of (texts[n]||'').split('\n').slice(0,15)){const m=l.match(/^\s*%+\s*(.*)$/);if(!m)break;const s=m[1].replace(/^[=\-*#\s]+|[=\-*#\s]+$/g,'').replace(/^[\w.-]+\.tex\s*[—–-]+\s*/,'');if(/[\u4e00-\u9fffA-Za-z]/.test(s))return s.slice(0,30)}return ''};
    sel.innerHTML=c.map(x=>{const t=ttl(x.n)||(/[\u4e00-\u9fffA-Za-z]/.test(x.title||'')?x.title:'');return `<option value="${esc(x.n)}">${esc(x.n.slice(dir.length))}${t?'　'+esc(t):''}</option>`}).join('');sel.value=BP.main&&c.some(x=>x.n===BP.main)?BP.main:p.main;
  }
  $('#ov-pdf').classList.add('open');runBPDF();
}
$('#pdfMain').addEventListener('change',()=>{BP.main=$('#pdfMain').value;runBPDF()});
const pjNorm=p=>{const o=[];for(const s of p.split('/')){if(s==='..')o.pop();else if(s&&s!=='.')o.push(s)}return o.join('/')};
$('#pdfAddIn').addEventListener('change',async e=>{
  const fs=[...e.target.files],p=S.doc.proj;if(!fs.length||!p)return;
  try{
    const bl=await getBlob(p.zipId),z=await JSZip.loadAsync(bl),main=$('#pdfMain').value||p.main,dir=main.slice(0,main.lastIndexOf('/')+1);
    const texts=[];for(const f of [main,...z.file(/\.tex$/i).map(x=>x.name).filter(n=>n!==main)]){const m=pjFiles()[f]??(z.file(f)&&await z.file(f).async('string'));if(m)texts.push(m)}
    let fd=null;for(const t of texts){const m=t.match(/\\(?:provide|new|renew)command\s*\{?\\FontDir\}?\s*\{([^}]*)\}/)||t.match(/Path\s*=\s*([^,\]\\\s][^,\]]*)/);if(m){fd=m[1].trim();break}}
    let fontDir;
    if(fd)fontDir=pjNorm(dir+fd)+'/';
    else{const c={};for(const n of z.file(/\.(ttf|otf|ttc)$/i).map(x=>x.name)){const d=n.slice(0,n.lastIndexOf('/')+1);c[d]=(c[d]||0)+1}const best=Object.entries(c).sort((a,b)=>b[1]-a[1])[0];fontDir=best?best[0]:dir+'fonts/'}
    if(fontDir==='/')fontDir='';
    const want=(BP.missing||[]).map(m=>pjNorm(dir+m));let k=0;
    for(const f of fs){
      let path;if(/\.(ttf|otf|ttc)$/i.test(f.name))path=fontDir+f.name;
      else{path=want.find(w=>w.split('/').pop()===f.name);
        const ext=f.name.split('.').pop().toLowerCase(),sib=want.find(w=>w.toLowerCase().endsWith('.'+ext))||want[0];
        if(!path&&sib)path=sib.slice(0,sib.lastIndexOf('/')+1)+f.name;
        if(!path){const nm=f.name.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),base=nm.replace(/\\\.[a-z0-9]+$/i,'');const re=new RegExp('\\{([^{}\\s]*/)?('+nm+'|'+base+')\\}');for(const t of texts){const m=t.match(re);if(m&&m[1]){path=pjNorm(dir+m[1]+f.name);break}}}
        if(!path)path=dir+f.name}
      z.file(path,f);k++;
    }
    const nb=await z.generateAsync({type:'blob',compression:'STORE'});await storeFile({id:p.zipId,kind:'proj',blob:nb,type:'application/zip'});
    toast(`已把 ${k} 個檔案加進專案，重新排版中…`);runBPDF();
  }catch(err){toast('加入失敗：'+(err.message||err))}
});
async function bpFiles(){
  const p=S.doc.proj;
  if(p){
    const bl=await getBlob(p.zipId);if(!bl)throw new Error('找不到原始專案檔，請重新匯入專案');
    const z=await JSZip.loadAsync(bl),map=pjFiles(),out=[],main=$('#pdfMain').value||p.main;
    const texBase=new Set(z.file(/\.tex$/i).map(e=>e.name.replace(/\.tex$/i,'')));
    for(const e of Object.values(z.files)){
      if(e.dir)continue;const n=e.name;
      if(/\.(log|aux|xdv|out|toc|fls|fdb_latexmk|synctex\.gz)$/i.test(n)||/(^|\/)(__MACOSX|\.DS_Store)/.test(n))continue;
      if(/\.pdf$/i.test(n)&&texBase.has(n.replace(/\.pdf$/i,'')))continue;
      if(map[n]!=null){out.push({path:n,text:map[n]});continue}
      out.push({path:n,data:await e.async('arraybuffer')});
    }
    for(const [n,t] of Object.entries(map))if(!out.some(f=>f.path===n))out.push({path:n,text:t});
    const fx=await bpFontFix(out,z,map,main);
    return {files:fx.files,main,name:main.split('/').pop().replace(/\.tex$/i,'')+'.pdf',miss:[],fallbacks:fx.fallbacks,notes:fx.notes};
  }
  const files=[];let tex;S.bc=1;S.bcKai=0;try{tex=texSrc(files)}finally{S.bc=0}
  const out=[{path:'main.tex',text:tex}],miss=[];
  if(files.some(f=>/^(gf|noto)/.test(f[1])))bpSt('正在準備字型檔…',-1);
  for(const [n,src] of files){const b=await srcBlob(src);if(b)out.push({path:n,data:await b.arrayBuffer()});else miss.push(n)}
  return {files:out,main:'main.tex',name:fname()+'.pdf',miss};
}
function bpErrors(log){
  const L=log.split('\n'),out=[];BP.missing=[];
  const xf=log.match(/xdvipdfmx:fatal: ([^\n]*)/);
  if(xf){const vf=log.match(/xdvipdfmx:warning:[^\n]*?([^\/\n]+\.(?:ttf|otf|ttc))\s*$/m);out.push((vf?`字型「${vf[1]}」沒辦法放進 PDF（多半是可變字型，檔名常有 VF 或 Variable），請改用一般的靜態字型檔。\n`:'')+'xdvipdfmx: '+xf[1])}
  for(let i=0;i<L.length&&out.length<4;i++){
    if(!L[i].startsWith('! '))continue;
    let msg=L[i].slice(2),j=i+1;while(j<L.length&&j<i+6&&!/^l\.\d+/.test(L[j])){if(/^\(\w+\)\s/.test(L[j]))msg+=' '+L[j].replace(/^\(\w+\)\s+/,'');j++}
    const at=(L[j]||'').match(/^l\.(\d+)\s?(.*)/);
    let nice='';const f=msg.match(/File `([^']+)' not found/);if(f)BP.missing.push(f[1]);if(f)nice=`找不到「${f[1]}」這個檔案，請把它放進專案（或改掉引用它的那一行）。`;
    const ft=msg.match(/The font "([^"]+)" cannot be found/);if(ft)nice=`找不到字型「${ft[1]}」。瀏覽器裡沒有電腦上安裝的字型，請把字型檔放進專案，或在 doctex 上傳後改用它。`;
    const pic=msg.match(/Unable to load picture or PDF file '([^']+)'/);if(pic)BP.missing.push(pic[1]);if(pic)nice=`找不到圖片「${pic[1]}」，請確認它在專案壓縮檔裡。`;
    out.push((nice?nice+'\n':'')+msg.trim()+(at?`\n（第 ${at[1]} 行：${at[2].trim().slice(0,80)}）`:''));
  }
  return out;
}
async function runBPDF(){
  if(BP.busy)return;BP.busy=true;BP.pdf=null;BP.log='';
  $('#pdfErr').hidden=true;$('#pdfErr').classList.remove('pnote');$('#pdfLogBtn').hidden=true;$('#pdfAny').hidden=true;$('#pdfGo').hidden=true;$('#pdfAdd').hidden=true;
  try{
    if(typeof Worker==='undefined'||typeof WebAssembly==='undefined')throw new Error('這個瀏覽器不支援瀏覽器排版，請改用電腦版 Chrome、Edge 或 Firefox');
    bpSt('正在整理要排版的檔案…',-1);
    const job=await bpFiles();BP.name=job.name;
    if(job.miss.length)toast(`有 ${job.miss.length} 個字型或圖片抓不到，排版時可能會出錯`);
    const w=bpWorker(),t0=Date.now();
    const d=await new Promise(res=>{BP.cb=res;const tr=job.files.filter(f=>f.data).map(f=>f.data);for(const f of job.fallbacks||[])if(f.data)tr.push(f.data);w.postMessage({compile:1,id:++BP.id,files:job.files,main:job.main,fallbacks:job.fallbacks||[]},tr)});
    if(d.error)throw new Error(d.error);
    BP.log=d.log||'';const errs=bpErrors(BP.log);
    if(d.pdf&&!errs.length){BP.pdf=d.pdf;bpSt(`排版完成（${Math.round((Date.now()-t0)/1000)} 秒），已下載 ${BP.name}`,100);if(job.notes&&job.notes.length){const box=$('#pdfErr');box.hidden=false;box.classList.add('pnote');box.textContent=job.notes.join('\n');$('#pdfAdd').hidden=!S.doc.proj}await dl(BP.name,new Blob([d.pdf],{type:'application/pdf'}));if(S.bcKai)toast('標楷體是 Windows 的授權字型，瀏覽器排版時改用霞鶩文楷；要標楷體請上傳字型檔')}
    else{
      BP.pdf=d.pdf;bpSt(d.pdf?'排版有錯誤，PDF 可能不完整':'排版失敗，沒有產生 PDF',100);
      const box=$('#pdfErr');box.hidden=false;box.textContent=(job.notes&&job.notes.length?job.notes.join('\n')+'\n\n':'')+(job.miss.length?`這些檔案下載不到，可能是網路擋住了字型網站：${job.miss.map(n=>n.split('/').pop()).join('、')}\n\n`:'')+(errs.length?errs.join('\n\n'):'XeLaTeX 沒有說明原因，請下載排版記錄查看。');
      $('#pdfLogBtn').hidden=false;$('#pdfAny').hidden=!d.pdf;$('#pdfAdd').hidden=!S.doc.proj;
    }
  }catch(e){bpSt('沒有完成排版',0);const box=$('#pdfErr');box.hidden=false;box.textContent=String(e.message||e)+(location.protocol==='file:'?'\n（直接開啟 index.html 時不能排版，請用 GitHub Pages 上的網址開啟）':'');}
  finally{BP.busy=false;$('#pdfGo').hidden=false}
}

/* 專案字型：找出用名字指定、但專案裡沒有的字型，改用開源替代字型；可變字型不能放進 PDF，先拿掉 */
function sfntTables(u){const v=new DataView(u.buffer,u.byteOffset,u.byteLength);let o=0;if(v.getUint32(0)===0x74746366)o=v.getUint32(12);const n=v.getUint16(o+4),t={};for(let i=0;i<n;i++){const r=o+12+16*i;t[String.fromCharCode(u[r],u[r+1],u[r+2],u[r+3])]=[v.getUint32(r+8),v.getUint32(r+12)]}return t}
function sfntFamilies(u){const out=new Set();try{const t=sfntTables(u),nm=t.name;if(!nm)return out;const v=new DataView(u.buffer,u.byteOffset,u.byteLength),b=nm[0],cnt=v.getUint16(b+2),so=b+v.getUint16(b+4);
  for(let i=0;i<cnt;i++){const r=b+6+12*i,pid=v.getUint16(r),id=v.getUint16(r+6),len=v.getUint16(r+8),off=v.getUint16(r+10);if(![1,4,6,16].includes(id))continue;let s='';
    if(pid===3||pid===0){for(let k=0;k+1<len;k+=2)s+=String.fromCharCode(v.getUint16(so+off+k))}else s=String.fromCharCode(...u.subarray(so+off,so+off+len));s=s.trim().toLowerCase();if(s)out.add(s)}}catch{}return out}
const FBG=[
 {k:'serif',lab:'思源宋體（Noto Serif TC）',n:['noto serif cjk tc','noto serif tc','source han serif tc','source han serif','思源宋體','pmingliu','新細明體','mingliu','細明體','tw-sung','全字庫正宋體','apple lisung','lisong pro','songti tc','noto serif cjk jp','noto serif cjk sc'],f:[['noto:SerifR','Regular'],['noto:SerifB','Bold']]},
 {k:'sans',lab:'思源黑體（Noto Sans TC）',n:['noto sans cjk tc','noto sans tc','source han sans tc','source han sans','思源黑體','microsoft jhenghei','微軟正黑體','pingfang tc','heiti tc','noto sans cjk jp','noto sans cjk sc'],f:[['noto:SansR','Regular'],['noto:SansB','Bold']]},
 {k:'kai',lab:'霞鶩文楷（楷書替代）',n:['dfkai-sb','標楷體','biaukai','tw-kai','tw-moe-std-kai','全字庫正楷體','kaiti tc','kaiti','stkaiti'],f:[['gf:lxgw','Regular'],['gfb:lxgw','Bold']]},
 {k:'rm',lab:'TeX Gyre Termes（Times 替代）',n:['times new roman','liberation serif','times','nimbus roman'],f:[['tl:texgyretermes-regular.otf','Regular'],['tl:texgyretermes-bold.otf','Bold'],['tl:texgyretermes-italic.otf','Italic'],['tl:texgyretermes-bolditalic.otf','Bold Italic']]},
 {k:'sf',lab:'TeX Gyre Heros（Arial 替代）',n:['arial','liberation sans','helvetica','nimbus sans'],f:[['tl:texgyreheros-regular.otf','Regular'],['tl:texgyreheros-bold.otf','Bold'],['tl:texgyreheros-italic.otf','Italic'],['tl:texgyreheros-bolditalic.otf','Bold Italic']]},
 {k:'tt',lab:'TeX Gyre Cursor（Courier 替代）',n:['courier new','liberation mono','courier','nimbus mono'],f:[['tl:texgyrecursor-regular.otf','Regular'],['tl:texgyrecursor-bold.otf','Bold'],['tl:texgyrecursor-italic.otf','Italic'],['tl:texgyrecursor-bolditalic.otf','Bold Italic']]},
];
async function bpFontFix(files,z,map,main){
  const notes=[],fams=new Set(),keep=[],vfs=[];
  for(const f of files){
    if(f.data&&/\.(ttf|otf|ttc)$/i.test(f.path)){const u=new Uint8Array(f.data);let t={};try{t=sfntTables(u)}catch{}
      if(t.fvar){vfs.push(f.path.split('/').pop());continue}
      for(const s of sfntFamilies(u))fams.add(s)}
    keep.push(f);
  }
  if(vfs.length)notes.push(`已略過可變字型：${vfs.join('、')}（XeLaTeX 不能把可變字型放進 PDF，請改用一般的靜態字型檔）`);
  const FRE=/\\(?:setCJK(?:main|sans|mono)font|setCJKfamilyfont\s*\{[^}]*\}|newCJKfontfamily\s*(?:\[[^\]]*\])?\s*\\[A-Za-z@]+|set(?:main|sans|mono|math)font|newfontfamily\s*\\[A-Za-z@]+|setmathsfont\s*\([^)]*\)|setmathrm|IfFontExistsTF|fontspec)\s*(?:\[[^\]]*\])?\s*\{([^{}\\#]+)\}/g;
  const refs=[];
  for(const f of keep){const t=f.text!=null?f.text:(/\.(tex|sty|cls)$/i.test(f.path)?new TextDecoder().decode(new Uint8Array(f.data)):null);if(!t||(f.path!==main&&/\\documentclass/.test(t)))continue;
    for(const m of t.replace(/(^|[^\\])%.*$/gm,'$1').matchAll(FRE)){const nm=m[1].trim();if(nm&&!/\.\w{2,4}$/.test(nm)&&!refs.includes(nm))refs.push(nm)}}
  const fallbacks=[];
  for(const g of FBG){
    const used=refs.filter(r=>g.n.includes(r.toLowerCase()));if(!used.length)continue;
    if(used.some(r=>fams.has(r.toLowerCase())))continue;
    let ok=0;
    for(const [src,style] of g.f){
      const ext=(src.match(/\.(otf|ttf)$/)||[,src.startsWith('gf')?'ttf':'otf'])[1],path=`doctex-fonts/${g.k}-${style.replace(' ','')}.${ext}`;
      if(src.startsWith('tl:')){fallbacks.push({names:used,style,tl:src.slice(3),path});ok=1;continue}
      const bl=src.startsWith('noto:')?await notoBlob(src.slice(5)):await gfBlob(src.split(':')[1],src.startsWith('gfb'));
      if(bl){fallbacks.push({names:used,style,data:await bl.arrayBuffer(),path});ok=1}
    }
    if(ok)notes.push(`專案沒有附「${used[0]}」字型，這次排版改用${g.lab}；要原本的字型，請用「加入缺少的檔案」把字型檔加進專案。`);
  }
  return {files:keep,fallbacks,notes};
}

/* ---------- PDF（列印／圖片式） ---------- */
function prepPrint(on){
  $('#pages').classList.toggle('printing',on);
  if(on){S.cur=null;mark();S.tsel=null;paintTsel()}
}
async function printPDF(){
  const wasFlow=S.flow;if(wasFlow)setFlow(false);
  const keys=[...new Set($$('.page').map(p=>p.dataset.key))];
  let st=$('#prst');if(!st){st=document.createElement('style');st.id='prst';document.head.append(st)}
  st.textContent=keys.map((k,i)=>{const [w,h]=k.split('x');return `@page pg${i}{size:${w}mm ${h}mm;margin:0}`}).join('')+`@page{size:${keys[0].split('x')[0]}mm ${keys[0].split('x')[1]}mm;margin:0}`;
  $$('.page').forEach(p=>p.style.page='pg'+keys.indexOf(p.dataset.key));
  prepPrint(true);await document.fonts?.ready;
  const done=()=>{removeEventListener('afterprint',done);prepPrint(false);if(wasFlow)setFlow(true)};
  addEventListener('afterprint',done);
  try{window.print()}catch{}
  setTimeout(()=>{if(window.claude)toast('如果沒有出現列印視窗，請改用「下載 PDF（圖片式）」，或到 GitHub 上的版本列印')},1200);
}
async function rasterPDF(){
  try{
    toast('正在載入 PDF 工具…');
    await loadScript('https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js',()=>window.html2canvas);
    await loadScript('https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js',()=>window.jspdf);
  }catch(e){return toast('PDF 工具載入失敗：'+e.message)}
  const wasFlow=S.flow;if(wasFlow)setFlow(false);
  const z=$('#pages').style.zoom;$('#pages').style.zoom=1;prepPrint(true);
  S.plainSVG=true;S.doc.blocks.filter(b=>b.type==='fig').forEach(b=>{const v=S.els.get(b.id)?.querySelector('.fgv');if(v)v.innerHTML=figSVG(b,false)});
  let pdf=null;const pg=$$('.page');
  try{
    for(let k=0;k<pg.length;k++){
      toast(`正在產生 PDF：第 ${k+1}／${pg.length} 頁`);
      const [w,h]=pg[k].dataset.key.split('x').map(Number);
      const c=await html2canvas(pg[k],{scale:2.2,backgroundColor:'#ffffff',logging:false,useCORS:true});
      if(!pdf)pdf=new jspdf.jsPDF({unit:'mm',format:[w,h],orientation:w>h?'l':'p'});else pdf.addPage([w,h],w>h?'l':'p');
      pdf.addImage(c.toDataURL('image/jpeg',.92),'JPEG',0,0,w,h);
    }
  }finally{
    S.plainSVG=false;S.doc.blocks.filter(b=>b.type==='fig').forEach(b=>{const v=S.els.get(b.id)?.querySelector('.fgv');if(v)v.innerHTML=figSVG(b,false)});
    prepPrint(false);$('#pages').style.zoom=z;if(wasFlow)setFlow(true);
  }
  if(pdf)dl(fname()+'.pdf',pdf.output('blob'));
}

/* ---------- boot ---------- */
async function start(data){
  try{S.idb=await openDB()}catch{S.idb=null}
  await loadFonts();fillFfSel();
  let d=data?.doc;
  if(!d&&S.idb){try{const last=localStorage.getItem('ltxed.last');const r=last&&await get('docs',last);if(r)d=JSON.parse(r.data)}catch{}}
  if(!d){try{d=JSON.parse(localStorage.getItem('ltxed.draft')||'null')}catch{}}
  if(!d||!Array.isArray(d.blocks))d=sample();
  S.doc=normDoc(d);S.flow=innerWidth<620;$('#ck-flow').classList.toggle('on',S.flow);if(S.flow)$('#zoomSel').value='flow';
  await preload(S.doc);renderAll();snap();
  if(innerWidth>=1280){toggleSide('outl',true);outline()}
  $('#trkBtn').classList.toggle('on',!!S.doc.track);$('#ck-trk').classList.toggle('on',!!S.doc.track);
  if(!S.idb)$('#st').textContent='這個瀏覽器無法長期儲存';
  try{const u=JSON.parse(localStorage.getItem('doctex.ui')||'{}');if(u.tbc)setUI('tbc',true);if(u.focus)setUI('focus',true)}catch{}
  buildMix();tbArrows();
  requestAnimationFrame(()=>setTimeout(()=>$('#splash')?.classList.add('done'),250));
  document.fonts?.ready.then(()=>later('pg',50,()=>{paginate();fit()}));
}
window.claude?.hot?.snapshot?.(()=>({doc:S.doc}));
window.claude?.hot?.ready?window.claude.hot.ready(start):start(window.claude?.hot?.data??{});
window.claude?.use?.('downloads').then(x=>{S.dl=x}).catch(()=>{});
}
