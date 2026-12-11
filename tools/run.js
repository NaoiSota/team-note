// ===== ラン（速さ・切り返し・持久） =====
// ty: go=完走型（ゴールをタップしてタイム記録） time=秒数型  rest=1本ごとの休み  est=1本の目安秒  react=lr|4 合図  rec=タイムを記録
const RUNCAT=[["sp","速さ","⚡","疲れていないうちに。1本ずつ全力、休みはしっかり取る"],["cd","切り返し","↩","止まる・切り返す・合図に反応する"],["en","持久","🔥","最後に行う。タイムの落ち方を見る"]];
const RUN=[
 {id:"s2",yt:"Xar2Zk1R_oA",ytn:"加速〜トップスピードの重心移動（陸上）",c:"sp",n:"20mスプリント",ty:"time",reps:4,work:60,rest:0,fix:"4本・1分ごとにスタート（約4分）",subs:["立った姿勢から","立った姿勢から","バスケの構えから","バスケの構えから"],set:"コーンを20m間隔で2つ。人数が多いときは2〜3人ずつの組に分け、組ごとに順番にスタート",note:"合図で全力20m。走り終えたら歩いて戻り、次の1分のスタートを待つ"},
 {id:"s3",yt:"pj6KmKQXeoY",ytn:"バスケ向けラダートレーニング（①〜⑥を行う）",c:"sp",n:"ラダー（6種目）",unit:"種目",ty:"time",reps:6,work:60,rest:20,fix:"6種目×60秒・入れ替え20秒（約8分）",subs:["1マス1歩","1マス2歩","グーパーグーパーステップ","ケンパケンパステップ","カズダンス風ステップ","カズダンス風ステップ（前バージョン）"],set:"ラダー1本。部員は列に並び、順番に入る",note:"抜けたら歩いて列の後ろへ。足運びは正確さが先、速さは後。60秒で1人2〜3回通る"},
 {id:"c2",yt:"xCI93j1q13I",ytn:"プロアジリティのコーンの置き方と測り方",c:"cd",n:"5-10-5（プロアジリティ）",ty:"time",reps:12,work:20,rest:0,rot:3,fix:"2人ずつ3組・20秒ごとに交代・各組4本（約4分）",set:"コーンを横一列に5m間隔で3つ。6人を2人ずつ3組に分ける（2人同時に走るなら、コースを2本つくる）",note:"中央からスタート→5m先のラインにタッチ→反転して10m→反転して中央を走り抜ける。各組、1・2本目は最初に右へ、3・4本目は左へ"},
 {id:"e1",c:"en",n:"11周走（350mトラック）",ty:"time",reps:1,work:600,rest:0,laps:11,fix:"10分で11周",set:"350mのトラック",note:"350mを11周、10分以内で走り切る。1周の目安は約54.5秒。音が鳴るたびに、その周回数に届いているかを確認"},
 {id:"e2",c:"en",n:"トラックインターバル（350m）",ty:"time",reps:12,work:60,rest:0,cyc:[47,45,43,41,39,37],fix:"47→37秒（2秒ずつ）・A/B交互・12分",set:"350mのトラック。部員をAとBの2チームに分ける",note:"1分ごとにAチームとBチームが交互にスタート。350mを目標タイム以内で走り、残りは次の自分の番まで休む"},
 {id:"e3",c:"en",n:"セブンティーン",ty:"go",reps:3,rest:180,est:70,target:70,rec:1,set:"サイドラインからサイドラインへ",note:"サイドライン間のダッシュを17本。70秒以内が目標"}
];
const RUNPRE=[["通常の日",["s2","s3","c2","e2"]],["疲れが残る・試合前",["s3","c2"]],["持久を強化",["s2","c2","e1","e2"]]];
const rnLoad=()=>{try{return JSON.parse(localStorage.getItem("tn-run-cfg")||"null")}catch(e){return null}};
let rn=Object.assign({sel:[],cfg:{},gap:90},rnLoad()||{});rn.s=null;rn.tab="menu";
const rnSave=()=>{try{localStorage.setItem("tn-run-cfg",JSON.stringify({sel:rn.sel,cfg:rn.cfg,gap:rn.gap}))}catch(e){}};
const rnLog=()=>{try{return JSON.parse(localStorage.getItem("tn-run-log")||"[]")}catch(e){return[]}};
const rnSaveLog=l=>{try{localStorage.setItem("tn-run-log",JSON.stringify(l.slice(-30)))}catch(e){}};
const rnGet=id=>RUN.find(x=>x.id===id);
const rnC=ex=>Object.assign({reps:ex.reps,rest:ex.rest},ex.fix?{}:rn.cfg[ex.id]||{});
const rnSub=st=>st.ex.subs?st.ex.subs[st.r-1]:"";
const rnRot=st=>{const g=(st.r-1)%st.ex.rot+1,k=Math.ceil(st.r/st.ex.rot);return{g,k,side:k<=2?"右":"左"}};
const rnCyc=st=>({team:["A","B"][(st.r-1)%2],tg:st.ex.cyc[Math.floor((st.r-1)/2)]});
const rnOrder=()=>RUN.filter(x=>rn.sel.includes(x.id));
const sec2=v=>v<60?v.toFixed(2)+"秒":Math.floor(v/60)+"分"+(v%60).toFixed(1)+"秒";
const swatch=v=>v<60?v.toFixed(1):Math.floor(v/60)+":"+(v%60).toFixed(1).padStart(4,"0");
const rnSide=(ex,r,n)=>ex.side?(r<=Math.ceil(n/2)?"最初は右へ":"最初は左へ"):"";
const rnVid=ex=>ex.yt?`<div class="trvid"><button data-rn="video" data-id="${ex.id}">▶ 参考動画：${esc(ex.ytn)}</button><a href="${YT(ex.yt)}" target="_blank" rel="noopener">YouTubeで開く</a></div>`:"";
const rnAmt=(ex,c)=>ex.fix?ex.fix:`${ex.ty==="time"?ex.work+"秒×":""}${c.reps}本・休み${c.rest}秒`;

function rnSteps(){
  const out=[];
  rnOrder().forEach((ex,ei)=>{const c=rnC(ex);
    out.push({k:"rest",sec:ei?rn.gap:10,why:ei?"次の種目へ":"準備"});
    for(let r=1;r<=c.reps;r++){out.push({k:"work",ex,r,n:c.reps,sec:ex.ty==="time"?ex.work:null});if(r<c.reps&&c.rest)out.push({k:"rest",sec:c.rest})}});
  for(let i=0;i<out.length;i++)if(out[i].k==="rest")out[i].next=out.slice(i+1).find(x=>x.k==="work");
  out.forEach(x=>x.est=x.sec||x.ex.est);
  return out;
}
const rnTotal=st=>st.reduce((a,x)=>a+x.est,0);

function run(){
  if(rn.s&&!rn.s.done)return rnRun();
  const st=rnSteps(),ord=rnOrder(),log=rnLog().slice(-5).reverse();
  const stepper=(ex,key,lbl,unit,v)=>`<span>${lbl}<button data-rn="adj" data-id="${ex.id}" data-k="${key}" data-d="-1" aria-label="${lbl}を減らす">−</button><output>${v}${unit}</output><button data-rn="adj" data-id="${ex.id}" data-k="${key}" data-d="1" aria-label="${lbl}を増やす">＋</button></span>`;
  const tabs=seg("rntab",[["menu","メニュー"],["video","動画で確認"]],rn.tab).replace(/data-tr=/g,"data-rn=");
  if(rn.tab==="video"){view.innerHTML=`<h2>ラン</h2>${tabs}<p>種目ごとの動きを動画で確認できます。メニューの実行中も、画面の「▶ 参考動画」から同じ動画を開けます（開いている間はタイマーが止まります）。</p>
   ${RUNCAT.map(([k,name,icon])=>`<section class="trblk"><div class="trbh"><b>${icon} ${name}</b></div>${RUN.filter(x=>x.c===k).map(ex=>`<div class="rnitem" style="padding-top:8px"><b style="font-size:17px">${esc(ex.n)}</b>
    ${ex.subs&&ex.unit?`<ol class="rnol">${ex.subs.map(x=>`<li>${esc(x)}</li>`).join("")}</ol>`:""}<p class="rnset">${esc(ex.note)}</p>${ex.yt?rnVid(ex):'<p class="note" style="margin:4px 0">動画なし。準備と説明のとおりに行う</p>'}</div>`).join("")}</section>`).join("")}
   <p class="note">参考動画は動きのイメージをつかむためのものです。本数・距離・休みはアプリのメニューに合わせてください。</p>`;return}
  view.innerHTML=`<h2>ラン</h2>${tabs}
  <p>今日やる種目にチェックを入れると、タイマーと休みの時間で順番に進められます。順番は自動で「速さ → 切り返し → 持久」に並びます。</p>
  <h3>今日の状態から選ぶ</h3><div class="rnpre">${RUNPRE.map((p,i)=>`<button data-rn="pre" data-i="${i}">${esc(p[0])}</button>`).join("")}</div>
  <p class="note">押すとおすすめの種目にチェックが入ります。そのあと自由に足したり外したりできます。</p>
  ${RUNCAT.map(([k,name,icon,tip])=>`<section class="trblk"><div class="trbh"><b>${icon} ${name}</b><small>${esc(tip)}</small></div>
   ${RUN.filter(x=>x.c===k).map(ex=>{const on=rn.sel.includes(ex.id),c=rnC(ex);return `<div class="rnitem${on?" on":""}">
    <button class="rnchk" data-rn="tog" data-id="${ex.id}" role="checkbox" aria-checked="${on}"><span class="rnbox">${on?"✓":""}</span><span><b>${esc(ex.n)}</b><small>${rnAmt(ex,c)}　${ex.ty==="go"?"完走型（ゴールでタイム記録）":ex.cyc?"1分ごとのスタート合図":ex.laps?"10分タイマー＋周回の目安":"秒数型"}</small></span></button>
    ${on&&!ex.fix?`<div class="rnstep">${stepper(ex,"reps","本数","本",c.reps)}${stepper(ex,"rest","休み","秒",c.rest)}</div>`:""}
    <p class="rnset">準備：${esc(ex.set)}<br>${esc(ex.note)}</p>${rnVid(ex)}</div>`}).join("")}</section>`).join("")}
  <h3>種目と種目の間の休み</h3>${seg("rngap",[["60","60秒"],["90","90秒"],["120","120秒"]],String(rn.gap)).replace(/data-tr=/g,"data-rn=")}
  <div class="rnsum">${ord.length?`<p class="rnorder">順番：${ord.map(x=>esc(x.n)).join(" → ")}</p>`:""}
   <button class="btn trgo" data-rn="start" ${ord.length?"":"disabled"}>${ord.length?`▶ 始める（${ord.length}種目・約${Math.max(1,Math.round(rnTotal(st)/60))}分）`:"種目にチェックを入れてください"}</button></div>
  ${log.length?`<h3>この端末の記録</h3><ul class="trlog">${log.map(l=>`<li>${esc(l.d)}　${l.min}分　${l.names.map(esc).join("・")}${l.end?"（途中で終了）":""}</li>`).join("")}</ul>`:""}`;
}

// ---- 実行 ----
let rtimer=0;
function rnStart(){
  rn.s={steps:rnSteps(),i:0,run:true,start:Date.now(),done:false,stopped:false,rec:{},last:null};
  try{actx=actx||new (window.AudioContext||window.webkitAudioContext)()}catch(e){}
  lockOn();rnEnter(0);clearInterval(rtimer);rtimer=setInterval(rnTick,200);
}
function rnEnter(i){
  const s=rn.s;s.i=i;const st=s.steps[i];
  if(!st){rnFinish(false);return}
  s.run=true;s.t0=Date.now();s.el=0;s.lastBeep=null;s.warned=false;s.hit=false;s.left=st.sec;s.endAt=st.sec?Date.now()+st.sec*1000:null;
  if(st.k==="work")s.last=null;s.lap=0;s.pre=false;
  s.cue=null;s.cueAt=st.ex&&st.ex.react?Date.now()+(st.ex.react==="lr"?2500+Math.random()*3000:1200):Infinity;
  if(st.k==="rest"){const nx=st.next;say((st.why==="準備"?"準備 ":"休み ")+st.sec+"秒"+(nx?"。次は "+(nx.ex.subs?rnSub(nx):nx.ex.n)+(nx.ex.subs?"":nx.ex.cyc?"。"+rnCyc(nx).team+"チームから":nx.r>1?" "+nx.r+"本目":""):""))}
  else if(st.ex.cyc){const c=rnCyc(st);say(c.team+"チーム スタート。目標 "+c.tg+"秒")}
  else if(st.ex.rot){const o=rnRot(st);say(o.g+"組 スタート。"+o.side+"へ")}
  else if(st.ex.subs)say(rnSub(st)+" スタート");
  else if(st.ex.laps)say("スタート。"+st.ex.laps+"周、"+Math.round(st.sec/60)+"分");
  else say(st.sec?"スタート "+st.sec+"秒":"スタート");
  beep(st.k==="rest"?660:880,.3);vib(st.k==="rest"?120:[80,60,80]);
  if(show.cur==="run")rnRun();
}
function rnTick(){
  const s=rn.s;if(!s||s.done){clearInterval(rtimer);return}
  const st=s.steps[s.i],now=Date.now();
  if(s.run&&st.sec){const left=(s.endAt-now)/1000;s.left=left;const w=Math.ceil(left);
    if(st.k==="rest"&&st.sec>=20&&!s.warned&&left<=10){s.warned=true;beep(600,.15);say("あと10秒")}
    if(w<=3&&w>=1&&s.lastBeep!==w){s.lastBeep=w;beep(520,.12)}
    if(left<=0){rnEnter(s.i+1);return}}
  if(s.run&&st.k==="work"&&st.ex.cyc){const c=rnCyc(st),el=st.sec-s.left;
    if(!s.hit&&el>=c.tg){s.hit=true;beep(988,.3);say("目標 "+c.tg+"秒")}
    const nx=s.steps[s.i+1];if(!s.pre&&s.left<=10&&nx&&nx.k==="work"&&nx.ex.cyc){s.pre=true;const n=rnCyc(nx);say("次 "+n.team+"チーム "+n.tg+"秒")}}
  if(s.run&&st.k==="work"&&st.ex.laps){const per=st.sec/st.ex.laps,l=Math.floor((st.sec-s.left)/per+1e-6);if(l>s.lap&&l<st.ex.laps){s.lap=l;beep(760,.2);say(l+"周")}}
  if(s.run&&st.k==="work"&&!st.sec){s.el=(now-s.t0)/1000;if(st.ex.target&&!s.hit&&s.el>=st.ex.target){s.hit=true;beep(988,.3);say(st.ex.target+"秒")}}
  if(s.run&&st.k==="work"&&now>=s.cueAt)rnCue(st.ex.react);
  if(show.cur!=="run")return;
  const tm=$("#rnTime");if(tm)tm.textContent=st.ex&&st.ex.cyc?Math.max(0,Math.floor(st.sec-s.left)):st.sec?tfmt(s.left):swatch(s.el);
  const sub=$("#rnSub");if(sub&&st.ex){if(st.ex.cyc)sub.textContent="次のスタートまで "+tfmt(s.left);else if(st.ex.laps){const per=st.sec/st.ex.laps;sub.textContent=`ペースの目安：${Math.min(st.ex.laps,Math.floor((st.sec-s.left)/per)+1)}周目 / ${st.ex.laps}周（1周 約${per.toFixed(1)}秒）`}}
  const done=s.steps.slice(0,s.i).reduce((a,x)=>a+x.est,0)+(st.sec?st.sec-(s.left||0):Math.min(st.est,s.el));
  const tot=rnTotal(s.steps),pb=$("#rnBar");if(pb)pb.style.width=Math.min(100,100*done/tot).toFixed(1)+"%";
  const pt=$("#rnPT");if(pt)pt.textContent=`${Math.floor((now-s.start)/60000)}分経過 / 予定 約${Math.round(tot/60)}分`;
}
function rnCue(mode){const s=rn.s,C=mode==="lr"?[["←","左"],["→","右"]]:[["→","右"],["←","左"],["↑","前"],["↓","後ろ"]];
  s.cue=C[Math.floor(Math.random()*C.length)];s.cueAt=mode==="lr"?Infinity:Date.now()+2800+Math.random()*1500;beep(1100,.15);
  const el=$("#rnCue");if(el){el.innerHTML=`<span>${s.cue[0]}</span><small>${s.cue[1]}</small>`;el.classList.remove("pop");void el.offsetWidth;el.classList.add("pop")}}
const rnTimes=id=>(rn.s.rec[id]||[]).filter(x=>x!=null);
function rnRun(){
  const s=rn.s,st=s.steps[s.i];if(s.done){rnDone();return}
  const head=`<div class="trhead"><div class="trprog"><i id="rnBar"></i></div><small id="rnPT"></small></div>`;
  const ctl=`<div class="trctl"><button data-rn="prev" aria-label="前へ">◀</button><button data-rn="pause" class="pl">${s.run?"⏸ 一時停止":"▶ 再開"}</button><button data-rn="next" aria-label="とばす">▶▶</button></div>
   <div class="trctl2" style="grid-template-columns:repeat(3,minmax(0,1fr))"><button data-rn="snd" aria-pressed="${tr.opt.snd}">音</button><button data-rn="voice" aria-pressed="${tr.opt.voice}">読み上げ</button><button data-rn="quit">終わる</button></div>`;
  const cat=ex=>RUNCAT.find(c=>c[0]===ex.c);
  const times=ex=>{const t=rnTimes(ex.id);return t.length?`<p class="rntimes">記録：${t.map(v=>v.toFixed(2)).join(" / ")}</p>`:""};
  if(st.k==="rest"){const nx=st.next;
    view.innerHTML=`${head}<div class="trrest"><p class="trlbl">${st.why?esc(st.why):"休み"}</p><div class="trbig" id="rnTime">${tfmt(st.sec)}</div>
    ${s.last!=null?`<p class="rntimes" style="color:var(--ink)">今の1本：${sec2(s.last)}</p>`:""}<button class="mv" data-rn="plus">＋30秒</button></div>
    ${nx?`<div class="trnext"><small>次</small><b>${esc(nx.ex.n)}${nx.ex.subs?"：<br>"+esc(rnSub(nx)):nx.ex.rot?"：<br>1組から":""}</b><span>${nx.ex.cyc?(c=>`${c.team}チームから・目標 ${c.tg}秒`)(rnCyc(nx)):nx.ex.laps?`${nx.ex.laps}周を${Math.round(nx.sec/60)}分で`:`${nx.r} / ${nx.n}${nx.ex.unit||"本"}${nx.sec?"　"+nx.sec+"秒":""}`}　${rnSide(nx.ex,nx.r,nx.n)}</span>${nx.r===1?`<p class="rnset">準備：${esc(nx.ex.set)}</p>`:""}<p class="trnote">${esc(nx.ex.note)}</p>${rnVid(nx.ex)}</div>`:""}${ctl}`;
  }else{const ex=st.ex,c=cat(ex);
    view.innerHTML=`${head}<div class="trwork"><p class="trlbl">${c[2]} ${c[1]}</p><h2>${esc(ex.n)}</h2>
    ${ex.cyc?(c=>`<div class="rnteam"><b>${c.team}チーム</b><span>目標 ${c.tg}秒</span></div><p class="trset">${st.r} / ${st.n}本目（各チーム${Math.ceil(st.r/2)}本目）</p>`)(rnCyc(st)):`<p class="trset">${ex.laps?ex.laps+"周を"+Math.round(st.sec/60)+"分で":`${st.r} / ${st.n}${ex.unit||"本"}　${st.sec?st.sec+"秒":ex.target?"目標 "+ex.target+"秒":""}`}　${rnSide(ex,st.r,st.n)}</p>`}
    ${ex.rot?(o=>`<div class="rnteam"><b>${o.g}組</b><span>${o.k}本目・最初は${o.side}へ</span></div>`)(rnRot(st)):""}${ex.subs?`<div class="rnteam"><b style="font-size:26px">${esc(rnSub(st))}</b></div>`:""}${ex.react?`<div class="trcue" id="rnCue">${s.cue?`<span>${s.cue[0]}</span><small>${s.cue[1]}</small>`:"<span>●</span><small>合図を待つ</small>"}</div>`:""}
    ${ex.cyc?'<p class="trlbl" style="text-align:center">スタートからの秒数</p>':""}<div class="trbig" id="rnTime">${ex.cyc?"0":st.sec?tfmt(st.sec):"0.0"}</div>${ex.cyc||ex.laps?'<p class="rntimes" id="rnSub"></p>':""}
    ${st.sec?"":`<button class="btn trdone" data-rn="goal">✓ ゴール${ex.rec?"（タイム記録）":""}</button>`}
    ${times(ex)}<p class="trnote">${esc(ex.note)}</p>${rnVid(ex)}</div>${ctl}`;
  }
  rnTick();
}
function rnFinish(stopped){const s=rn.s;s.done=true;s.stopped=stopped;clearInterval(rtimer);try{wlock&&wlock.release()}catch(e){}wlock=null;
  const min=Math.round((Date.now()-s.start)/60000),d=new Date(),upto=stopped?s.i:s.steps.length;
  const names=[...new Set(s.steps.slice(0,upto).filter(x=>x.k==="work").map(x=>x.ex.n))];
  const best={};Object.keys(s.rec).forEach(id=>{const t=rnTimes(id);if(t.length)best[id]=Math.min(...t)});
  s.prev={};rnLog().forEach(l=>Object.entries(l.best||{}).forEach(([id,v])=>{if(s.prev[id]==null||v<s.prev[id])s.prev[id]=v}));
  const log=rnLog();log.push({d:`${d.getMonth()+1}/${d.getDate()}`,min,names,end:stopped,best});rnSaveLog(log);s.min=min;s.names=names;
  if(!stopped){beep(988,.4);say("おつかれさまでした")}
  if(show.cur==="run")rnDone();}
function rnDone(){const s=rn.s;
  const rows=RUN.filter(ex=>ex.rec&&rnTimes(ex.id).length).map(ex=>{const t=rnTimes(ex.id),b=Math.min(...t),tot=t.reduce((a,v)=>a+v,0),p=s.prev[ex.id];
    return `<tr><td><b>${esc(ex.n)}</b>${ex.rsa?`<br><small>合計 ${sec2(tot)}・低下率 ${((tot/(b*t.length)-1)*100).toFixed(1)}%</small>`:""}</td><td>${sec2(b)}${p!=null?`<br><small>${b<p?"自己ベスト更新":"これまでのベスト "+sec2(p)}</small>`:""}</td><td>${sec2(tot/t.length)}</td></tr>`}).join("");
  view.innerHTML=`<h2>${s.stopped?"今日はここまで":"おつかれさまでした！"}</h2><p>${s.min}分　${s.names.map(esc).join("・")}</p>
  ${rows?`<h3>タイム</h3><table class="rntbl"><tr><th>種目</th><th>ベスト</th><th>平均</th></tr>${rows}</table>
`:""}
  <p class="note">記録はこの端末にだけ保存されます。</p><button class="btn" data-rn="home">ランのはじめに戻る</button>`;
  rn.s=null;}
function rnClick(b){const a=b.dataset.rn,s=rn.s,y=window.scrollY;
  if(a==="tog"){const id=b.dataset.id;rn.sel=rn.sel.includes(id)?rn.sel.filter(x=>x!==id):[...rn.sel,id];rnSave();run();window.scrollTo(0,y)}
  else if(a==="pre"){rn.sel=[...RUNPRE[+b.dataset.i][1]];rnSave();run();window.scrollTo(0,y)}
  else if(a==="adj"){const ex=rnGet(b.dataset.id),c=rnC(ex),k=b.dataset.k,d=+b.dataset.d;
    c[k]=k==="reps"?Math.min(20,Math.max(1,c.reps+d)):Math.min(300,Math.max(5,c.rest+d*(c.rest+(d<0?-1:0)>=60?15:5)));
    rn.cfg[ex.id]=c;rnSave();run();window.scrollTo(0,y)}
  else if(a==="rntab"){rn.tab=b.dataset.v;run();window.scrollTo(0,0)}
  else if(a==="rngap"){rn.gap=+b.dataset.v;rnSave();run();window.scrollTo(0,y)}
  else if(a==="video"){const ex=rnGet(b.dataset.id);if(s&&!s.done&&s.run){rnClick({dataset:{rn:"pause"}});s.vpause=true}
    openPlayer("ref",{title:ex.n,url:YT(ex.yt),memo:"参考動画です（"+ex.ytn+"）。本数・距離・休みはアプリのメニューに合わせてください。"+(s&&s.vpause?"閉じるとタイマーが再開します。":"")})}
  else if(a==="start"){if(rnOrder().length){rnStart();window.scrollTo(0,0)}}
  else if(a==="home"){run();window.scrollTo(0,0)}
  else if(!s)return;
  else if(a==="goal"){const st=s.steps[s.i];if(st.k!=="work"||st.sec)return;const v=s.run?(Date.now()-s.t0)/1000:s.el;
    if(st.ex.rec){(s.rec[st.ex.id]=s.rec[st.ex.id]||[])[st.r-1]=v;s.last=v}else s.last=null;rnEnter(s.i+1)}
  else if(a==="pause"){const st=s.steps[s.i];s.run=!s.run;
    if(s.run){if(st.sec)s.endAt=Date.now()+s.left*1000;else s.t0=Date.now()-s.el*1000}rnRun()}
  else if(a==="next"){s.last=null;rnEnter(s.i+1)}
  else if(a==="prev"){let j=s.i-1;while(j>0&&s.steps[j].k==="rest")j--;s.last=null;rnEnter(Math.max(0,j))}
  else if(a==="plus"){if(s.endAt){s.endAt+=30000;s.left+=30;rnTick()}}
  else if(a==="snd"||a==="voice"){tr.opt[a]=!tr.opt[a];trSaveOpt();rnRun()}
  else if(a==="quit")rnFinish(true);
}
document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible"&&rn.s&&!rn.s.done)lockOn()});
dlg.addEventListener("close",()=>{const s=rn.s;if(s&&s.vpause&&!s.done){s.vpause=false;if(!s.run)rnClick({dataset:{rn:"pause"}})}});
