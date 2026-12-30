/* 回顧夜：照片按照程序分類。要加照片，把檔案放進 recap/（大圖 編號.jpg、小圖 編號_s.jpg），再把 [編號,寬,高] 加到下面。 */
(()=>{
const {$,torn,send,ready}=window.RC;
const DIR='recap/',FIRST=12;
const DATA=[
{"k":"open","t":"20:30","n":"活動開場","s":"","c":"pink","p":[["8488",1600,1067],["8489",1600,1067],["8492",1600,1067]]},
{"k":"prep","t":"20:35","n":"比賽準備","s":"發材料","c":"blue","p":[["8495",1600,1067],["8494",1600,1067]]},
{"k":"cup","t":"20:40","n":"違建盃","s":"限時 20 分鐘做薑餅屋","c":"#b08a5a","p":[["8553",1600,1067],["8517",1600,1067],["8531",1600,1067],["8537",1600,1067],["8519",1600,1067],["8556",1067,1600],["8509",1600,1067],["8515",1600,1067],["8523",1600,1067],["8552",1600,1067],["8544",1600,1067],["8546",1600,1067],["8551",1600,1067],["8563",1600,1067],["8564",1600,1067],["8565",1600,1067],["8567",1600,1067],["8568",1600,1067],["8571",1600,1067]]},
{"k":"award","t":"21:00","n":"評選及頒獎","s":"五大獎項","c":"yel","p":[["8584",1600,1067,"最佳違建獎"],["8586",1600,1067,"最佳糖霜獎"],["8588",1600,1067,"最佳裝飾獎"],["8592",1600,1067,"最佳安全獎"],["8594",1600,1067,"最佳薑薑薑薑"],["8602",1600,1067],["d0315",1600,900]]},
{"k":"gift","t":"21:10","n":"交換禮物","s":"抽籤、拆禮物","c":"grn","p":[["8687",1600,1067],["8748",1600,1067],["8757",1600,1067],["8644",1600,1067],["8655",1600,1067],["8685",1600,1067],["8688",1600,1067],["8706",1600,1067],["8768",1600,1067],["8625",1600,1067],["8632",1600,1067],["8634",1600,1067],["8637",1600,1067],["8641",1600,1067],["8646",1600,1067],["8693",1600,1067],["8697",1600,1067],["8705",1600,1067],["8711",1600,1067],["8718",1600,1067],["8725",1600,1067],["8737",1600,1067],["8753",1600,1067],["8765",1600,1067],["8769",1600,1067],["8773",1600,1067],["8793",1600,1067]]},
{"k":"wrap","t":"21:30","n":"活動總結","s":"","c":"blue","p":[["8797",1600,1067],["8796",1600,1067]]},
{"k":"talk","t":"21:45","n":"大家談","s":"分組聊天","c":"pink","p":[["8852",1600,1067],["8848",1600,1067],["8850",1600,1067],["8845",1600,1067],["8833",1600,1067],["8816",1600,1067],["8825",1600,1067],["8844",1600,1067],["8854",1600,1067],["8858",1600,1067],["8876",1600,1067]]},
{"k":"card","t":"22:25","n":"祝福卡","s":"","c":"yel","p":[["8880",1600,1067],["8881",1600,1067],["8882",1600,1067],["8884",1600,1067],["8887",1600,1067]]},
{"k":"group","t":"22:35","n":"大合照","s":"","c":"grn","p":[["group",1600,1067],["8893",1600,1067],["8898",1600,1067]]}
];
const UP=`<div class="rcSec" id="rc-up"><div class="rcH"><h3 data-torn="yel">投稿照片和影片</h3></div>
 <p class="lead">你也有拍嗎？傳上來，我們整理後會放到這一頁。</p>
 <form class="rcUp" id="rcUpF"><label for="rcWho">你的名字（可以不填）</label><input id="rcWho" maxlength="12" autocomplete="off">
 <div class="rcUpB"><button type="button" data-torn="blue" id="rcPick">選照片或影片</button><button type="submit" data-torn="pink" id="rcSend" disabled>送出</button></div>
 <input type="file" id="rcFile" accept="image/*,video/*" multiple hidden>
 <p class="rcHint">一次最多 20 個，影片一支最多 30 MB。</p><ul class="rcList" id="rcList"></ul><p id="rcMsg" role="status"></p></form></div>`;
const MAXV=30*1048576,MAXN=20,ST={wait:'等待送出',up:'上傳中…',ok:'傳好了',fail:'沒有傳成功',big:'檔案太大'};
let files=[],busy=false;
/* photos: resized and re-encoded, which also drops the location stored in the file */
async function shrink(f){if(!f.type.startsWith('image/')||f.type=='image/gif')return f;
 let b;try{b=await createImageBitmap(f,{imageOrientation:'from-image'})}catch(e){return f}
 const k=Math.min(1,3000/Math.max(b.width,b.height)),c=document.createElement('canvas');c.width=Math.round(b.width*k);c.height=Math.round(b.height*k);c.getContext('2d').drawImage(b,0,0,c.width,c.height);b.close();
 return await new Promise(r=>c.toBlob(x=>r(x||f),'image/jpeg',.9))}
const upName=(x,b)=>{const p=n=>String(n).padStart(2,'0'),d=x.d,who=x.who.replace(/[\\/:*?"<>|\s]/g,'')||'沒有留名字',e=b.type=='image/jpeg'?'jpg':(x.f.name.match(/\.([a-z0-9]{1,5})$/i)||[,x.vid?'mp4':'jpg'])[1].toLowerCase();return `投稿_${who}_${p(d.getMonth()+1)}${p(d.getDate())}-${p(d.getHours())}${p(d.getMinutes())}${p(d.getSeconds())}_${x.n}.${e}`};
function upPaint(){const l=$('#rcList');l.textContent='';for(const x of files){const li=document.createElement('li'),n=document.createElement('span'),s=document.createElement('b');li.className='rc_'+x.st;n.textContent=x.f.name;s.textContent=ST[x.st];li.append(n,s);
  if(!busy&&(x.st=='wait'||x.st=='big'||x.st=='fail')){const b=document.createElement('button');b.type='button';b.textContent='拿掉';b.setAttribute('aria-label','拿掉 '+x.f.name);b.onclick=()=>{files=files.filter(y=>y!=x);upPaint()};li.append(b)}l.append(li)}
 const todo=files.filter(x=>x.st=='wait'||x.st=='fail').length;$('#rcSend').disabled=busy||!todo;$('#rcSend').textContent=busy?'上傳中…':todo?`送出 ${todo} 個`:'送出';$('#rcPick').disabled=busy}
let seq=0;
function upInit(){const f=$('#rcFile'),m=$('#rcMsg');$('#rcPick').onclick=()=>f.click();
 f.onchange=()=>{const add=[...f.files].filter(x=>/^(image|video)\//.test(x.type)||/\.(heic|heif|mov|mp4)$/i.test(x.name));f.value='';files=files.filter(x=>x.st!='ok');const room=MAXN-files.length;m.textContent=add.length>room?'一次最多 20 個，後面的先沒有放進來。':'';
  for(const x of add.slice(0,Math.max(0,room)))files.push({f:x,vid:x.type.startsWith('video/')||/\.(mov|mp4)$/i.test(x.name),n:++seq,st:x.size>MAXV&&!x.type.startsWith('image/')?'big':'wait'});
  if(files.some(x=>x.st=='big'))m.textContent='有影片超過 30 MB，請先剪短再傳。';upPaint()};
 $('#rcUpF').onsubmit=async e=>{e.preventDefault();if(busy)return;const todo=files.filter(x=>x.st=='wait'||x.st=='fail');if(!todo.length)return;
  if(!ready()){m.textContent='現在還不能投稿，請晚一點再試。';return}
  busy=true;m.textContent='上傳中，請先不要關掉這一頁。';
  for(const x of todo){x.st='up';upPaint();try{const b=await shrink(x.f);if(b.size>MAXV){x.st='big';continue}x.who??=$('#rcWho').value;x.d??=new Date();await send(b,upName(x,b),240000);x.st='ok'}catch(err){x.st='fail'}}
  busy=false;const bad=files.filter(x=>x.st=='fail').length,ok=todo.filter(x=>x.st=='ok').length;m.textContent=bad?`傳好 ${ok} 個，有 ${bad} 個沒有成功，請確認網路後再按一次送出。`:ok?`謝謝你！傳好 ${ok} 個了。`:'檔案太大，沒有傳出去。';upPaint()}}
addEventListener('beforeunload',e=>{if(busy){e.preventDefault();e.returnValue=''}});
const root=$('#recap');let built=false,list=[],at=0,back=null;
const np=DATA.reduce((a,d)=>a+d.p.length,0);
function build(){if(built)return;built=true;
 root.innerHTML=`<div class="rcTop"><div><h2>回顧夜</h2><p class="lead">點照片可以放大和下載。</p><p class="rcN">${np} 張照片</p>
 <div class="rcJump" role="group" aria-label="跳到程序">${DATA.map(d=>`<button type="button" data-torn="${d.c}" data-j="${d.k}">${d.n}</button>`).join('')}<button type="button" data-torn="paper" data-j="up">我要投稿</button></div></div></div>`+
 DATA.map((d,i)=>`<div class="rcSec" id="rc-${d.k}"><div class="rcH"><span class="rcT">${d.t}</span><h3 data-torn="${d.c}">${d.n}</h3>${d.s?`<span class="rcS">${d.s}</span>`:''}</div><div class="rcG">${d.p.map((p,j)=>`<button type="button" class="rcP" data-s="${i}" data-i="${j}"${j>=FIRST?' hidden':''} style="--r:${(p[1]/p[2]).toFixed(3)}" aria-label="放大：${p[3]||d.n+' 第 '+(j+1)+' 張'}"><img loading="lazy" decoding="async" src="${DIR+p[0]}_s.jpg" width="${p[1]}" height="${p[2]}" alt="">${p[3]?`<span>${p[3]}</span>`:''}</button>`).join('')}</div>${d.p.length>FIRST?`<button type="button" class="rcMore" data-torn="paper" data-m="${i}">看全部 ${d.p.length} 張</button>`:''}</div>`).join('')+UP;
 torn(root);upInit();
 root.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
  if(b.dataset.j)$('#rc-'+b.dataset.j).scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});
  else if(b.dataset.m){b.parentNode.querySelectorAll('.rcP[hidden]').forEach(x=>x.hidden=false);b.remove()}
  else if(b.dataset.i){back=b;open(+b.dataset.s,+b.dataset.i)}});}
const dl=document.createElement('dialog');dl.id='rcBox';dl.setAttribute('aria-label','放大照片');
dl.innerHTML='<img id="rcImg" alt=""><div class="rcBar"><button type="button" data-torn="paper" id="rcPrev">上一張</button><span id="rcCap"></span><button type="button" data-torn="paper" id="rcNext">下一張</button><a class="btn" data-torn="yel" id="rcDl" download>下載</a><button type="button" data-torn="pink" id="rcX">關閉</button></div>';
document.body.append(dl);torn(dl);
let sec=0;
function paintBox(){const d=DATA[sec],p=d.p[at],t=p[3]||d.n,u=DIR+p[0]+'.jpg';$('#rcImg').src=u;$('#rcImg').alt=t+' 第 '+(at+1)+' 張';$('#rcCap').textContent=t+'　'+(at+1)+' / '+d.p.length;$('#rcDl').href=u;$('#rcDl').download='年末晚聚_'+d.n+'_'+(at+1)+'.jpg';const n=d.p[(at+1)%d.p.length];new Image().src=DIR+n[0]+'.jpg'}
function open(s,i){sec=s;at=i;paintBox();dl.showModal()}
function go(n){const l=DATA[sec].p.length;at=(at+n+l)%l;paintBox()}
$('#rcPrev').onclick=()=>go(-1);$('#rcNext').onclick=()=>go(1);$('#rcX').onclick=()=>dl.close();
dl.onclick=e=>{if(e.target==dl)dl.close()};dl.onclose=()=>{$('#rcImg').removeAttribute('src');back&&back.focus({preventScroll:true})};
dl.onkeydown=e=>{if(e.key=='ArrowLeft'){e.preventDefault();go(-1)}else if(e.key=='ArrowRight'){e.preventDefault();go(1)}};
let sx=null,sy=0;dl.addEventListener('touchstart',e=>{sx=e.touches.length==1?e.touches[0].clientX:null;sy=e.touches[0].clientY},{passive:true});
dl.addEventListener('touchend',e=>{if(sx===null)return;const x=e.changedTouches[0].clientX-sx,y=e.changedTouches[0].clientY-sy;sx=null;if(Math.abs(x)>50&&Math.abs(x)>Math.abs(y)*1.5)go(x<0?1:-1)},{passive:true});
function sync(){if(root.classList.contains('on'))build();else{if(dl.open)dl.close()}}
new MutationObserver(sync).observe(root,{attributes:true,attributeFilter:['class']});sync();
})();
