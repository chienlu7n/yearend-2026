/* 回顧夜：照片和影片按照程序分類。要加照片，把檔案放進 recap/（大圖 編號.jpg、小圖 編號_s.jpg），再把 [編號,寬,高] 加到下面。 */
(()=>{
const {$,torn,stopBgm}=window.RC;
const DIR='recap/',FIRST=12;
const DATA=[
{"k":"open","t":"20:30","n":"活動開場","s":"","c":"pink","v":[["v-open","開場"]],"p":[["8488",1600,1067],["8489",1600,1067],["8487",1600,1067],["8491",1600,1067],["8492",1600,1067]]},
{"k":"prep","t":"20:35","n":"比賽準備","s":"發材料","c":"blue","v":[],"p":[["8495",1600,1067],["8494",1600,1067]]},
{"k":"cup","t":"20:40","n":"違建盃","s":"限時 20 分鐘做薑餅屋","c":"#b08a5a","v":[["v-fun","組裝中"],["v-build","擠糖霜"],["v-house","完成的薑餅屋"]],"p":[["8553",1600,1067],["8517",1600,1067],["8542",1600,1067],["8531",1600,1067],["8541",1600,1067],["8537",1600,1067],["8519",1600,1067],["8556",1067,1600],["8498",1600,1067],["8509",1600,1067],["8502",1600,1067],["8510",1600,1067],["8533",1600,1067],["8538",1600,1067],["8558",1067,1600],["8527",1600,1067],["8528",1600,1067],["8500",1067,1600],["8503",1600,1067],["8505",1600,1067],["8507",1600,1067],["8501",1600,1067],["8513",1600,1067],["8515",1600,1067],["8520",1600,1067],["8522",1600,1067],["8523",1600,1067],["8552",1600,1067],["8574",1600,1067],["8544",1600,1067],["8546",1600,1067],["8551",1600,1067],["8563",1600,1067],["8564",1600,1067],["8565",1600,1067],["8567",1600,1067],["8568",1600,1067],["8571",1600,1067]]},
{"k":"award","t":"21:00","n":"評選及頒獎","s":"五大獎項","c":"yel","v":[["v-award","等待公布"]],"p":[["8584",1600,1067,"最佳違建獎"],["8586",1600,1067,"最佳糖霜獎"],["8588",1600,1067,"最佳裝飾獎"],["8592",1600,1067,"最佳安全獎"],["8594",1600,1067,"最佳薑薑薑薑"],["8602",1600,1067],["d0315",1600,900],["8577",1600,1067],["8585",1600,1067],["8599",1600,1067],["8608",1600,1067]]},
{"k":"gift","t":"21:10","n":"交換禮物","s":"抽籤、拆禮物","c":"grn","v":[["v-wheel","抽籤轉盤"],["v-gift1","拆禮物 1"],["v-gift2","拆禮物 2"],["v-gift3","拆禮物 3"],["v-gift4","拆禮物 4"],["v-gift5","拆禮物 5"]],"p":[["8687",1600,1067],["8748",1600,1067],["8757",1600,1067],["8644",1600,1067],["8655",1600,1067],["8685",1600,1067],["8688",1600,1067],["8739",1600,1067],["8706",1600,1067],["8768",1600,1067],["8698",1600,1067],["8619",1600,1067],["8625",1600,1067],["8632",1600,1067],["8634",1600,1067],["8637",1600,1067],["8641",1600,1067],["8646",1600,1067],["8649",1600,1067],["8653",1600,1067],["8659",1600,1067],["8663",1600,1067],["8670",1600,1067],["8672",1600,1067],["8673",1600,1067],["8679",1600,1067],["8681",1600,1067],["8693",1600,1067],["8697",1600,1067],["8705",1600,1067],["8711",1600,1067],["8713",1600,1067],["8718",1600,1067],["8721",1600,1067],["8725",1600,1067],["8727",1600,1067],["8730",1600,1067],["8732",1600,1067],["8735",1600,1067],["8737",1600,1067],["8741",1600,1067],["8744",1600,1067],["8752",1600,1067],["8753",1600,1067],["8759",1600,1067],["8761",1600,1067],["8765",1600,1067],["8769",1600,1067],["8773",1600,1067],["8777",1600,1067],["8781",1600,1067],["8788",1600,1067],["8793",1600,1067]]},
{"k":"wrap","t":"21:30","n":"活動總結","s":"","c":"blue","v":[["v-wrap","結語（沒有聲音）"]],"p":[["8795",1600,1067],["8797",1600,1067],["8796",1600,1067],["8800",1600,1067],["8803",1600,1067],["8805",1600,1067],["8807",1600,1067],["8814",1600,1067]]},
{"k":"talk","t":"21:45","n":"大家談","s":"影片沒有聲音","c":"pink","v":[["v-talk1","分組聊天"],["v-talk2","聽大家分享"]],"p":[["8852",1600,1067],["8848",1600,1067],["8862",1600,1067],["8874",1600,1067],["8850",1600,1067],["8818",1600,1067],["8845",1600,1067],["8822",1600,1067],["8833",1600,1067],["8841",1600,1067],["8866",1600,1067],["8870",1600,1067],["8877",1600,1067],["8816",1600,1067],["8817",1600,1067],["8819",1600,1067],["8820",1600,1067],["8825",1600,1067],["8826",1600,1067],["8832",1600,1067],["8835",1600,1067],["8840",1600,1067],["8844",1600,1067],["8854",1600,1067],["8858",1600,1067],["8867",1600,1067],["8873",1600,1067],["8876",1600,1067]]},
{"k":"card","t":"22:25","n":"祝福卡","s":"","c":"yel","v":[],"p":[["8880",1600,1067],["8881",1600,1067],["8882",1600,1067],["8884",1600,1067],["8887",1600,1067]]},
{"k":"group","t":"22:35","n":"大合照","s":"","c":"grn","v":[["v-group","拍大合照"]],"p":[["group",1600,1067],["8893",1600,1067],["8898",1600,1067]]}
];
const root=$('#recap');let built=false,list=[],at=0,back=null;
const np=DATA.reduce((a,d)=>a+d.p.length,0),nv=DATA.reduce((a,d)=>a+d.v.length,0)+1;
const vid=(f,cap,cls='')=>`<figure class="rcV ${cls}"><video controls playsinline preload="none" poster="${DIR+f}.jpg" src="${DIR+f}.mp4" aria-label="${cap}"></video><figcaption>${cap}</figcaption></figure>`;
function build(){if(built)return;built=true;
 root.innerHTML=`<div class="rcTop"><div><h2>回顧夜</h2><p class="lead">12.29 那一晚的照片和影片，按照程序排好了。點照片可以放大和下載。</p><p class="rcN">${np} 張照片　${nv} 段影片</p>
 <div class="rcJump" role="group" aria-label="跳到程序">${DATA.map(d=>`<button type="button" data-torn="${d.c}" data-j="${d.k}">${d.n}</button>`).join('')}</div></div>${vid('story','32 秒回顧影片','rcStory')}</div>`+
 DATA.map((d,i)=>`<div class="rcSec" id="rc-${d.k}"><div class="rcH"><span class="rcT">${d.t}</span><h3 data-torn="${d.c}">${d.n}</h3>${d.s?`<span class="rcS">${d.s}</span>`:''}</div>${d.v.length?`<div class="rcVs">${d.v.map(v=>vid(v[0],v[1])).join('')}</div>`:''}<div class="rcG">${d.p.map((p,j)=>`<button type="button" class="rcP" data-s="${i}" data-i="${j}"${j>=FIRST?' hidden':''} style="--r:${(p[1]/p[2]).toFixed(3)}" aria-label="放大：${p[3]||d.n+' 第 '+(j+1)+' 張'}"><img loading="lazy" decoding="async" src="${DIR+p[0]}_s.jpg" width="${p[1]}" height="${p[2]}" alt="">${p[3]?`<span>${p[3]}</span>`:''}</button>`).join('')}</div>${d.p.length>FIRST?`<button type="button" class="rcMore" data-torn="paper" data-m="${i}">看全部 ${d.p.length} 張</button>`:''}</div>`).join('');
 torn(root);
 root.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
  if(b.dataset.j)$('#rc-'+b.dataset.j).scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});
  else if(b.dataset.m){b.parentNode.querySelectorAll('.rcP[hidden]').forEach(x=>x.hidden=false);b.remove()}
  else if(b.dataset.i){back=b;open(+b.dataset.s,+b.dataset.i)}});
 root.addEventListener('play',e=>{root.querySelectorAll('video').forEach(v=>{if(v!=e.target)v.pause()});stopBgm()},true)}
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
function sync(){if(root.classList.contains('on'))build();else{root.querySelectorAll('video').forEach(v=>v.pause());if(dl.open)dl.close()}}
new MutationObserver(sync).observe(root,{attributes:true,attributeFilter:['class']});sync();
})();
