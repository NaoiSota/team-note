// ===== トレーニング（けが人向けモード） =====
const YT=id=>"https://www.youtube.com/watch?v="+id;
// ex: n=種目 yt=動画ID fig=図 ty=rep|time sets reps work rest note add=Claude追加 bb=バスケ permit=許可が必要 react=反応トレ
const TRAIN={
 foot:{name:"足が使えない",inj:"foot",icon:"🦶",labels:["足首捻挫","足の疲労骨折（ジョーンズ骨折・すね）","ACL損傷の術後早期"],src:"先生のメニュー（足首捻挫）＋追加案",
  cond:["足に体重をかけない。座る・寝る姿勢だけで行う。","痛み・腫れが出たら中止。","用具はダンベルとチューブ（バスケ枠はボール、ほかに椅子と壁を使う）。","ACL術後早期は病院のリハビリが最優先。このメニューは病院のメニューの合間に行う。"],
  later:"足首を動かすリハビリは、許可が出たら「患部のリハビリ」と「戻す時期」で行います。",
  blocks:[
   {name:"ウォームアップ",t:"0〜15分",mode:"circuit",rounds:3,roundRest:30,items:[
    {n:"肩回し",yt:"_NCrMJay_Zw",fig:"sit_roll",ty:"time",work:60,rest:10,note:"座ったまま行う"},
    {n:"キャット＆カウ",yt:"fnoncp0i24k",fig:"cat_cow",ty:"time",work:60,rest:10,note:"足の甲を床につけるのが痛ければ、つま先を立てずに行う"},
    {n:"寝た姿勢での股関節回し",yt:"74WjpJ4m6w4",fig:"hip_circle",ty:"time",work:60,rest:10,note:"足首はひねらない"}]},
   {name:"患部のリハビリ",t:"（許可制）",mode:"seq",rehab:1,exRest:15,items:[
    {n:"足首の上下運動",fig:"sit_long",ty:"time",sets:2,work:60,rest:15,add:1,note:"痛みのない範囲でゆっくり。骨折・ギプス中は行わない"},
    {n:"足指のグーパー",fig:"sit_long",ty:"time",sets:2,work:60,rest:15,add:1,note:"足の指を大きく開いて、にぎる"}]},
   {name:"上半身",t:"15〜45分",mode:"seq",day:"A",exRest:60,items:[
    {n:"ダンベルフロアプレス",yt:"LT5scAMgLgQ",fig:"floor_press",ty:"rep",sets:3,reps:"10〜12回",rest:45},
    {n:"座ったショルダープレス",yt:"PHx4VD8G08A",fig:"seated_press",ty:"rep",sets:3,reps:"10〜12回",rest:45,note:"ベンチがなければ床や椅子に座って行う"},
    {n:"片膝ワンアームロー",yt:"DFGhPtlJyFs",fig:"row_kneel",ty:"rep",sets:3,reps:"左右10〜12回",rest:45,note:"動画はベンチを使っている。床に片膝をつく形に変え、足首は床に置くだけ"},
    {n:"フロアプルオーバー",yt:"6hlMKzdL_Xs",fig:"pullover",ty:"rep",sets:3,reps:"10〜12回",rest:45,note:"床に寝て行う"},
    {n:"座ったアームカール",yt:"570A0iYvdu4",fig:"seated_curl",ty:"rep",sets:3,reps:"10〜12回",rest:45},
    {n:"トライセプスエクステンション",yt:"8uHbpI5LQ9c",fig:"tricep",ty:"rep",sets:3,reps:"10〜12回",rest:45,note:"座る、または寝て行う"}]},
   {name:"体幹",t:"45〜70分",mode:"circuit",rounds:3,roundRest:90,items:[
    {n:"ダンベルクランチ",yt:"kRsXBpf1O68",fig:"crunch",ty:"time",work:45,rest:30},
    {n:"デッドバグ",yt:"Wb7_mqepkfw",fig:"deadbug",ty:"time",work:45,rest:30,note:"ダンベルは両手で持つ"},
    {n:"ロシアンツイスト",yt:"ySMkR43ibQE",fig:"twist",ty:"time",work:45,rest:30,note:"かかとは床につけたまま行う"},
    {n:"膝つきプランク",yt:"UjdBxNmHpjs",fig:"knee_plank",ty:"time",work:45,rest:30},
    {n:"膝つきサイドプランク",yt:"WFATHtuGgH8",fig:"side_plank_k",ty:"time",work:45,rest:30,note:"左右交互に（1周ごとに向きを変える）"}]},
   {name:"股関節・けがをしていない脚",t:"70〜85分",mode:"seq",day:"B",exRest:45,items:[
    {n:"横向きの脚上げ",yt:"NXOP-cXcN_E",fig:"side_leg",ty:"rep",sets:2,reps:"12〜15回",rest:30,note:"ダンベルは太ももに乗せる"},
    {n:"グルートブリッジ",yt:"VVR4JUzNSdE",fig:"bridge",ty:"rep",sets:2,reps:"12〜15回",rest:30,note:"足首が痛ければ中止する"},
    {n:"うつ伏せでの脚上げ",yt:"7sMG5ZNfNuk",fig:"prone_leg",ty:"rep",sets:2,reps:"12〜15回",rest:30},
    {n:"座ってひざ伸ばし（けがをしていない脚）",fig:"leg_ext",ty:"rep",sets:2,reps:"15回",rest:30,add:1,note:"けがをしていない脚だけ。ひざを伸ばして2秒止める"},
    {n:"横向き内もも上げ（けがをしていない脚）",fig:"adductor",ty:"rep",sets:2,reps:"15回",rest:30,add:1,note:"けがをしていない脚を下にして寝て、下の脚を上げる"}]},
   {name:"バスケ枠（座ったまま）",t:"85〜100分",mode:"seq",exRest:30,items:[
    {n:"座ったままのドリブル",fig:"dribble_sit",ty:"time",sets:5,work:45,rest:15,bb:1,add:1,note:"椅子に座って強く低くつく。右手→左手→前後→左右→股の下（8の字）。ボールを足に当てない"},
    {n:"座ったままの壁パス",fig:"pass_sit",ty:"time",sets:5,work:45,rest:15,bb:1,add:1,note:"壁から2〜3m。チェストパス→片手プッシュ→オーバーヘッド。ボールが足に来ない距離で"},
    {n:"寝たままのシュートフォーム",fig:"lying_shot",ty:"time",sets:3,work:60,rest:20,bb:1,add:1,note:"あおむけで真上に打ち上げ、同じ手でキャッチ。手首のスナップと回転を確認"}]},
   {name:"心肺",t:"100〜110分",mode:"seq",exRest:30,items:[
    {n:"座ったまま行うダンベルパンチ",yt:"TEi-YPEtbm8",fig:"punch",ty:"time",sets:8,work:30,rest:30,note:"1〜2kgのダンベルで30秒連打"}]},
   {name:"クールダウン",t:"110〜120分",mode:"seq",exRest:10,items:[
    {n:"全身ストレッチ",yt:"NxNv5HLjs3I",fig:"stretch",ty:"time",sets:1,work:480,note:"足首を伸ばす動きは飛ばす"},
    {n:"足首を上げて休む",fig:"elevate_leg",ty:"time",sets:1,work:120,note:"かばんや丸めた服の上に足首を乗せ、心臓より高くして休ませる"}]}
  ],
  ret:{note:"足首捻挫で、体重をかけて歩いても痛みが少なくなってきた時期。疲労骨折は医師の許可が出るまで「守る時期」を使う。",
   cond:["痛みが10のうち3以下の範囲で、足首を動かし、体重をかけていく。","ジャンプ・ダッシュ・切り返しはまだしない。","腫れが増えたら「守る時期」に戻す。"],
   blocks:[
   {name:"ウォームアップ",t:"0〜10分",mode:"seq",exRest:15,items:[
    {n:"足踏み",yt:"s4KS5EDnOrE",fig:"march",ty:"time",sets:1,work:240,note:"痛みが出ない範囲で体重をかける"},
    {n:"寝た姿勢での股関節回し",yt:"74WjpJ4m6w4",fig:"hip_circle",ty:"time",sets:1,work:180}]},
   {name:"足首のリハビリ",t:"10〜35分",mode:"seq",exRest:30,items:[
    {n:"足首でアルファベットを書く",fig:"sit_long",ty:"time",sets:2,work:60,rest:15,add:1,note:"座って、足先でA〜Zを大きく書く"},
    {n:"チューブで足首の4方向",fig:"sit_long",ty:"rep",sets:3,reps:"各方向15回",rest:30,add:1,note:"上・下・内・外の4方向。チューブがないときは、自分の手で足先を押さえて抵抗をかける"},
    {n:"両脚カーフレイズ",yt:"sGnxsF5d8MQ",fig:"calf1",ty:"rep",sets:3,reps:"15回",rest:45,add:1,note:"両脚で。痛みが出ない高さまで"},
    {n:"片脚立ち",fig:"balance",ty:"time",sets:6,work:30,rest:15,add:1,note:"けがをしていない脚→けがをした脚の順に交互。目を開けて→慣れたら閉じて。壁のそばで"}]},
   {name:"上半身",t:"35〜60分",mode:"seq",day:"A",exRest:60,items:[
    {n:"ダンベルフロアプレス",yt:"LT5scAMgLgQ",fig:"floor_press",ty:"rep",sets:3,reps:"10〜12回",rest:45},
    {n:"座ったショルダープレス",yt:"PHx4VD8G08A",fig:"seated_press",ty:"rep",sets:3,reps:"10〜12回",rest:45},
    {n:"片膝ワンアームロー",yt:"DFGhPtlJyFs",fig:"row_kneel",ty:"rep",sets:3,reps:"左右10〜12回",rest:45},
    {n:"フロアプルオーバー",yt:"6hlMKzdL_Xs",fig:"pullover",ty:"rep",sets:3,reps:"10〜12回",rest:45}]},
   {name:"体幹",t:"60〜80分",mode:"circuit",rounds:3,roundRest:60,items:[
    {n:"ダンベルクランチ",yt:"kRsXBpf1O68",fig:"crunch",ty:"time",work:45,rest:30},
    {n:"デッドバグ",yt:"Wb7_mqepkfw",fig:"deadbug",ty:"time",work:45,rest:30,note:"ダンベルは両手で持つ"},
    {n:"膝つきプランク",yt:"UjdBxNmHpjs",fig:"knee_plank",ty:"time",work:45,rest:30},
    {n:"膝つきサイドプランク",yt:"WFATHtuGgH8",fig:"side_plank_k",ty:"time",work:45,rest:30}]},
   {name:"股関節・脚",t:"80〜95分",mode:"seq",day:"B",exRest:45,items:[
    {n:"横向きの脚上げ",yt:"NXOP-cXcN_E",fig:"side_leg",ty:"rep",sets:2,reps:"12〜15回",rest:30,note:"ダンベルは太ももに乗せる"},
    {n:"グルートブリッジ",yt:"VVR4JUzNSdE",fig:"bridge",ty:"rep",sets:2,reps:"12〜15回",rest:30},
    {n:"浅めのスクワット",fig:"squat",ty:"rep",sets:2,reps:"12回",rest:30,add:1,note:"両脚に均等に体重をかける。痛みがあればとばす"}]},
   {name:"バスケ枠",t:"95〜110分",mode:"seq",exRest:30,items:[
    {n:"その場ドリブル",fig:"dribble",ty:"time",sets:4,work:45,rest:15,bb:1,add:1,note:"立てるなら立って。痛ければ座って行う"},
    {n:"壁パス",fig:"pass_sit",ty:"time",sets:4,work:45,rest:15,bb:1,add:1},
    {n:"寝たままのシュートフォーム",fig:"lying_shot",ty:"time",sets:2,work:60,rest:20,bb:1,add:1}]},
   {name:"クールダウン",t:"110〜120分",mode:"seq",exRest:10,items:[
    {n:"全身ストレッチ",yt:"NxNv5HLjs3I",fig:"stretch",ty:"time",sets:1,work:420,note:"足首は痛くない範囲で"},
    {n:"足首を上げて休む",fig:"elevate_leg",ty:"time",sets:1,work:120}]}
  ]}},
 hand:{name:"片手が使えない",inj:"hand",icon:"✋",labels:["小指骨折","手指・手首の骨折","重い突き指"],src:"先生のメニュー（小指骨折）＋追加案",
  cond:["ダンベルは健側（けがをしていない側）の手だけで持つ。","患側の手は握らない・手をつかない。","人からのパスは受けない（ボールが当たると危ない）。"],
  later:"ジャンプ・ダッシュ・レイアップなど「許可が必要」の種目は、医師・トレーナーの許可が出てから行います。",
  blocks:[
   {name:"ウォームアップ",t:"0〜10分",mode:"seq",exRest:15,items:[
    {n:"足踏み・ステップタッチ",yt:"s4KS5EDnOrE",fig:"march",ty:"time",sets:1,work:180},
    {n:"股関節と肩のストレッチ",fig:"hip_sh",ty:"time",sets:1,work:180,note:"患側の手で体を支えたり、引っぱったりしない"},
    {n:"反応トレーニング",fig:"ready",ty:"time",sets:3,work:30,rest:30,react:1,bb:1,add:1,note:"画面に出た方向へすばやく体を向ける（右・左・前・後ろ）。手は使わない"}]},
   {name:"患部のリハビリ",t:"（許可制）",mode:"seq",rehab:1,exRest:15,items:[
    {n:"固定していない関節を動かす",fig:"stand_elbow",ty:"time",sets:2,work:60,rest:15,add:1,note:"手首・ひじ・肩のうち、固定していない関節をゆっくり大きく動かす"},
    {n:"ほかの指の曲げ伸ばし",fig:"stand_elbow",ty:"time",sets:2,work:60,rest:15,add:1,note:"けがをしていない指だけ。手は心臓より高くして行う"}]},
   {name:"下半身",t:"10〜45分",mode:"seq",day:"B",exRest:60,items:[
    {n:"片手ゴブレットスクワット",yt:"YMlhhmdTPXE",fig:"goblet1",ty:"rep",sets:3,reps:"10〜15回",rest:45,note:"健側の手でダンベルを肩にかつぐ。患側の手は添えない"},
    {n:"ブルガリアンスクワット",yt:"hvEWYZSCjqU",fig:"bulgarian",ty:"rep",sets:3,reps:"左右10〜15回",rest:45,note:"ダンベルは健側の手だけ。後ろ足は椅子に乗せる"},
    {n:"ワンアームルーマニアンデッドリフト",yt:"GaXELG1g_fs",fig:"rdl1",ty:"rep",sets:3,reps:"10〜15回",rest:45,note:"最初は両脚で立って行う"},
    {n:"リバースランジ",yt:"G1oPSwAJH_Q",fig:"rev_lunge",ty:"rep",sets:3,reps:"左右10〜15回",rest:45},
    {n:"片脚カーフレイズ",yt:"sGnxsF5d8MQ",fig:"calf1",ty:"rep",sets:3,reps:"左右15回",rest:45,note:"壁には健側の手をつく"},
    {n:"ヒップスラスト",yt:"QOT4DCLCIl8",fig:"hip_thrust",ty:"rep",sets:3,reps:"10〜15回",rest:45,note:"ダンベルは腰に乗せ、健側の手で押さえる。肩は椅子のふちに乗せる"}]},
   {name:"体幹",t:"45〜70分",mode:"circuit",rounds:3,roundRest:60,items:[
    {n:"肘をつくプランク",yt:"HgNFF7pFZSU",fig:"elbow_plank",ty:"time",work:40,rest:30,note:"患側の手は開いて浮かせる"},
    {n:"肘をつくサイドプランク",yt:"z_X1eVmll-w",fig:"side_plank",ty:"time",work:40,rest:30,note:"健側の肘をつく側だけでもよい"},
    {n:"デッドバグ",yt:"Wb7_mqepkfw",fig:"deadbug0",ty:"time",work:40,rest:30,note:"ダンベルは持たない"},
    {n:"レッグレイズ",yt:"JmG5MLaDS38",fig:"leg_raise",ty:"time",work:40,rest:30},
    {n:"スーツケースキャリー",yt:"y-hn_Ha1-RE",fig:"carry",ty:"time",work:40,rest:30,note:"健側の手でダンベルを持って歩く（英語の動画）"}]},
   {name:"上半身（健側のみ）",t:"70〜85分",mode:"seq",day:"A",exRest:30,items:[
    {n:"ワンアームロー",yt:"DFGhPtlJyFs",fig:"row_kneel",ty:"rep",sets:3,reps:"12回",rest:30,note:"健側のみ"},
    {n:"ワンアームショルダープレス",yt:"5EIL3fCeyZs",fig:"seated_press1",ty:"rep",sets:3,reps:"12回",rest:30,note:"健側のみ"},
    {n:"ワンアームフロアプレス",yt:"csvfESQaMeU",fig:"floor_press1",ty:"rep",sets:3,reps:"12回",rest:30,note:"健側のみ（英語の動画）"},
    {n:"アームカール",yt:"570A0iYvdu4",fig:"curl1",ty:"rep",sets:3,reps:"12回",rest:30,note:"健側のみ"},
    {n:"サイドレイズ",yt:"yxtYmrr5ux4",fig:"lat_raise",ty:"rep",sets:3,reps:"12回",rest:30,note:"患側の腕は自重だけ"},
    {n:"フロントレイズ",yt:"i3Fc-OYdoo0",fig:"front_raise",ty:"rep",sets:3,reps:"12回",rest:30,note:"患側の腕は自重だけ"}]},
   {name:"バスケ枠（健側の手）",t:"85〜95分",mode:"seq",exRest:30,items:[
    {n:"健側の手でドリブル",fig:"dribble",ty:"time",sets:4,work:45,rest:15,bb:1,add:1,note:"その場→歩きながら→ジョグ。健側が利き手でなければ、逆手を伸ばすチャンス"},
    {n:"健側の手でレイアップ",fig:"layup",ty:"time",sets:3,work:60,rest:30,bb:1,add:1,permit:1,note:"パスはもらわず、自分で持って入る。最初はステップだけ"},
    {n:"シュートの足（ボールなし）",fig:"shot_feet",ty:"time",sets:3,work:45,rest:15,bb:1,add:1,note:"ステップバック、1-2ステップ、ホップの足だけをそろえる"}]},
   {name:"心肺・フットワーク",t:"95〜115分",mode:"circuit",rounds:3,roundRest:60,items:[
    {n:"その場もも上げ",yt:"8aRcPFz5oaY",fig:"march",ty:"time",work:30,rest:30},
    {n:"スケーターステップ",yt:"CAgSdqGmemk",fig:"skater",ty:"time",work:30,rest:30,note:"跳ばずに横へ踏み出す"},
    {n:"自重スクワット",fig:"squat",ty:"time",work:30,rest:30},
    {n:"ディフェンススライド",fig:"slide",ty:"time",work:30,rest:30,bb:1,add:1,note:"腰を低く、足をそろえない。手は広げる（床にはつかない）"},
    {n:"クローズアウト",fig:"closeout",ty:"time",work:30,rest:30,bb:1,add:1,permit:1,note:"ダッシュ→小刻みに止まる→手を上げる。止まるときは転ばないように"},
    {n:"ジャンプと着地",fig:"jump",ty:"time",work:30,rest:30,bb:1,add:1,permit:1,note:"低く跳んでピタッと止まる。手をつかないよう広い場所で"}]},
   {name:"クールダウン",t:"115〜120分",mode:"seq",exRest:10,items:[
    {n:"全身ストレッチ",yt:"NxNv5HLjs3I",fig:"stretch",ty:"time",sets:1,work:240,note:"手をつく姿勢は飛ばす"},
    {n:"患側の手を上げて休む",fig:"elevate_arm",ty:"time",sets:1,work:60,note:"患側の手を心臓より高く上げて休ませる"}]}
  ]},
 back:{name:"腰を反らせない",inj:"back",icon:"🧍",labels:["腰椎分離症","腰痛"],src:"Claude案（先生確認待ち）",
  cond:["腰を反らす・ひねる動きはしない（ロシアンツイスト、うつ伏せ脚上げ、ヒップスラストは使わない）。","ジャンプしない。","コルセットは医師の指示どおりに着ける。"],
  later:"痛みがなくなり医師の許可が出たら、ジャンプや体幹の種目を少しずつ戻します。",
  blocks:[
   {name:"ウォームアップ",t:"0〜15分",mode:"circuit",rounds:2,roundRest:30,items:[
    {n:"足踏み",yt:"s4KS5EDnOrE",fig:"march",ty:"time",work:120,rest:10},
    {n:"肩回し",yt:"_NCrMJay_Zw",fig:"sit_roll",ty:"time",work:120,rest:10,note:"座ったまま行う"},
    {n:"寝た姿勢での股関節回し",yt:"74WjpJ4m6w4",fig:"hip_circle",ty:"time",work:120,rest:10,note:"腰は動かさず、股関節だけを動かす"}]},
   {name:"柔らかさ",t:"15〜35分",mode:"seq",exRest:20,items:[
    {n:"もも裏のストレッチ（寝て）",fig:"ham_stretch",ty:"time",sets:6,work:40,rest:10,add:1,note:"左右交互に3回ずつ。両手で太ももの裏を持って脚を上げる。腰を丸めない"},
    {n:"もも前のストレッチ（横向き）",fig:"quad_str",ty:"time",sets:6,work:40,rest:10,add:1,note:"左右交互に3回ずつ。腰を反らさず、ひざを後ろに引くだけ"},
    {n:"お尻のストレッチ（寝て）",fig:"hip_circle",ty:"time",sets:4,work:40,rest:10,add:1,note:"あおむけで片足をもう一方のひざに乗せ、太ももを胸に引き寄せる"},
    {n:"股関節の前のストレッチ",fig:"hipflex",ty:"time",sets:4,work:40,rest:10,add:1,note:"片ひざ立ちで、骨盤を後ろに傾けたまま（お尻をしめる）。腰を反らさない"}]},
   {name:"患部のリハビリ",t:"（許可制）",mode:"seq",rehab:1,exRest:15,items:[
    {n:"ドローイン",fig:"lie_knees",ty:"rep",sets:3,reps:"10秒×10回",rest:20,add:1,note:"あおむけでお腹をへこませたまま10秒。息は止めない"},
    {n:"骨盤の前後傾（小さく）",fig:"lie_knees",ty:"rep",sets:2,reps:"10回",rest:20,add:1,note:"痛くない範囲で小さく。腰を反らしすぎない"}]},
   {name:"体幹（反らさない）",t:"35〜60分",mode:"circuit",rounds:3,roundRest:60,items:[
    {n:"デッドバグ",yt:"Wb7_mqepkfw",fig:"deadbug0",ty:"time",work:30,rest:30,note:"腰を床に押しつけたまま。腰が浮いたらそこで止める"},
    {n:"膝つきプランク",yt:"UjdBxNmHpjs",fig:"knee_plank",ty:"time",work:30,rest:30,note:"腰が反ったら止める"},
    {n:"膝つきサイドプランク",yt:"WFATHtuGgH8",fig:"side_plank_k",ty:"time",work:30,rest:30},
    {n:"バードドッグ",fig:"bird_dog",ty:"time",work:30,rest:30,add:1,note:"手と脚は床と平行まで。上げすぎると腰が反る"}]},
   {name:"上半身",t:"60〜85分",mode:"seq",day:"A",exRest:60,items:[
    {n:"ダンベルフロアプレス",yt:"LT5scAMgLgQ",fig:"floor_press",ty:"rep",sets:3,reps:"10〜12回",rest:45},
    {n:"座ったアームカール",yt:"570A0iYvdu4",fig:"seated_curl",ty:"rep",sets:3,reps:"10〜12回",rest:45},
    {n:"トライセプスエクステンション",yt:"8uHbpI5LQ9c",fig:"tricep",ty:"rep",sets:3,reps:"10〜12回",rest:45,note:"寝て行う（座ると腰が反りやすい）"},
    {n:"壁プッシュアップ",fig:"wall_push",ty:"rep",sets:3,reps:"12〜15回",rest:45,add:1,note:"体はまっすぐ。お腹を落とさない"}]},
   {name:"下半身（軽く）",t:"85〜100分",mode:"seq",day:"B",exRest:45,items:[
    {n:"横向きの脚上げ",yt:"NXOP-cXcN_E",fig:"side_leg",ty:"rep",sets:2,reps:"12〜15回",rest:30},
    {n:"横向き内もも上げ",fig:"adductor",ty:"rep",sets:2,reps:"15回",rest:30,add:1},
    {n:"浅めのスクワット",yt:"YMlhhmdTPXE",fig:"squat",ty:"rep",sets:2,reps:"12〜15回",rest:30,note:"浅く。お尻を突き出して腰を反らさない"},
    {n:"カーフレイズ",yt:"sGnxsF5d8MQ",fig:"calf1",ty:"rep",sets:2,reps:"15回",rest:30,note:"両脚で行ってよい"}]},
   {name:"心肺",t:"100〜110分",mode:"seq",exRest:15,items:[
    {n:"早歩き",fig:"march",ty:"time",sets:1,work:480,add:1,note:"その場か廊下で、背すじをまっすぐにして速めに歩く。腰が痛ければ中止"}]},
   {name:"バスケ枠",t:"110〜115分",mode:"seq",exRest:30,items:[
    {n:"座ったままのドリブル",fig:"dribble_sit",ty:"time",sets:4,work:45,rest:15,bb:1,add:1,note:"背もたれに寄りかからず、背すじをまっすぐ"}]},
   {name:"クールダウン",t:"115〜120分",mode:"seq",exRest:10,items:[
    {n:"全身ストレッチ",yt:"NxNv5HLjs3I",fig:"stretch",ty:"time",sets:1,work:300,note:"腰を反らすストレッチはとばす"}]}
  ]},
 jump:{name:"ジャンプできない",inj:"knee",icon:"🦵",labels:["ジャンパー膝","オスグッド","ACL損傷（復帰期）"],src:"Claude案（先生確認待ち）",
  cond:["ジャンプ・ダッシュ・深いしゃがみはしない。","太ももの種目は、痛みが10のうち3以下で行う。次の日に痛みが増えたら量を減らす。","ACL損傷の術後早期は「足が使えない」の型を使い、病院のリハビリを優先する。"],
  later:"痛みが減ったら、低いジャンプと着地から少しずつ戻します（医師・トレーナーの許可が出てから）。",
  blocks:[
   {name:"ウォームアップ",t:"0〜15分",mode:"seq",exRest:15,items:[
    {n:"足踏み・ステップタッチ",yt:"s4KS5EDnOrE",fig:"march",ty:"time",sets:1,work:240},
    {n:"寝た姿勢での股関節回し",yt:"74WjpJ4m6w4",fig:"hip_circle",ty:"time",sets:1,work:180},
    {n:"股関節と肩のストレッチ",fig:"hip_sh",ty:"time",sets:1,work:240,note:"痛くない範囲で"}]},
   {name:"患部のリハビリ",t:"（許可制）",mode:"seq",rehab:1,exRest:15,items:[
    {n:"太ももに力を入れる（セッティング）",fig:"lie_flat",ty:"rep",sets:3,reps:"5秒×10回",rest:20,add:1,note:"ひざを伸ばしたまま太ももに力を入れ、ひざ裏を床に押しつけて5秒"}]},
   {name:"ひざ（止めて耐える）",t:"15〜35分",mode:"seq",exRest:60,items:[
    {n:"ウォールシット",fig:"wall_sit",ty:"time",sets:5,work:45,rest:60,add:1,note:"浅めに座る。痛みが10のうち3を超えたら、もっと浅くする"},
    {n:"脚まっすぐ上げ",fig:"slr",ty:"rep",sets:3,reps:"左右12回",rest:45,add:1,note:"ひざを伸ばしたまま、反対の脚の太ももの高さまで上げる"},
    {n:"片脚立ち",fig:"balance",ty:"time",sets:4,work:30,rest:15,add:1,note:"左右交互。目を開けて→慣れたら閉じて。壁のそばで"}]},
   {name:"お尻・もも裏",t:"35〜55分",mode:"seq",day:"B",exRest:60,items:[
    {n:"グルートブリッジ",yt:"VVR4JUzNSdE",fig:"bridge",ty:"rep",sets:3,reps:"12〜15回",rest:45},
    {n:"ワンアームルーマニアンデッドリフト",yt:"GaXELG1g_fs",fig:"rdl1",ty:"rep",sets:3,reps:"12回",rest:45,note:"ひざを前に出しすぎない。最初は両脚で"},
    {n:"横向きの脚上げ",yt:"NXOP-cXcN_E",fig:"side_leg",ty:"rep",sets:3,reps:"15回",rest:45}]},
   {name:"上半身",t:"55〜80分",mode:"seq",day:"A",exRest:60,items:[
    {n:"ダンベルフロアプレス",yt:"LT5scAMgLgQ",fig:"floor_press",ty:"rep",sets:3,reps:"10〜12回",rest:45},
    {n:"座ったショルダープレス",yt:"PHx4VD8G08A",fig:"seated_press",ty:"rep",sets:3,reps:"10〜12回",rest:45},
    {n:"ワンアームロー",yt:"DFGhPtlJyFs",fig:"row_kneel",ty:"rep",sets:3,reps:"左右10〜12回",rest:45,note:"痛いひざは床につかない"},
    {n:"フロアプルオーバー",yt:"6hlMKzdL_Xs",fig:"pullover",ty:"rep",sets:3,reps:"10〜12回",rest:45}]},
   {name:"体幹",t:"80〜100分",mode:"circuit",rounds:3,roundRest:60,items:[
    {n:"肘をつくプランク",yt:"HgNFF7pFZSU",fig:"elbow_plank",ty:"time",work:40,rest:20},
    {n:"肘をつくサイドプランク",yt:"z_X1eVmll-w",fig:"side_plank",ty:"time",work:40,rest:20},
    {n:"デッドバグ",yt:"Wb7_mqepkfw",fig:"deadbug0",ty:"time",work:40,rest:20},
    {n:"レッグレイズ",yt:"JmG5MLaDS38",fig:"leg_raise",ty:"time",work:40,rest:20}]},
   {name:"バスケ枠",t:"100〜112分",mode:"seq",exRest:30,items:[
    {n:"その場ドリブル",fig:"dribble",ty:"time",sets:4,work:45,rest:15,bb:1,add:1,note:"右手・左手・前後・股の下。走らない"},
    {n:"壁パス",fig:"pass_sit",ty:"time",sets:4,work:45,rest:15,bb:1,add:1,note:"立っても座ってもよい。ひざが痛ければ座る"},
    {n:"ゴール下のフォームシュート",fig:"shot_feet",ty:"time",sets:2,work:60,rest:30,bb:1,add:1,note:"ジャンプなし。体育館が使える日に"}]},
   {name:"クールダウン",t:"112〜120分",mode:"seq",exRest:10,items:[
    {n:"全身ストレッチ",yt:"NxNv5HLjs3I",fig:"stretch",ty:"time",sets:1,work:300},
    {n:"もも前のストレッチ（横向き）",fig:"quad_str",ty:"time",sets:2,work:40,rest:10,note:"左右1回ずつ。オスグッドの人は特にていねいに"}]}
  ],
  ret:{note:"日常生活でひざが痛まず、ウォールシットが楽にできるようになった時期。ACLは病院の許可と指導が前提。",
   cond:["痛みは10のうち3以下。次の日に痛みが増えたら「守る時期」に戻す。","ジャンプは「低いジャンプと着地」だけ（許可制）。","ACLは着地の形を理学療法士に見てもらう。"],
   blocks:[
   {name:"ウォームアップ",t:"0〜10分",mode:"seq",exRest:15,items:[
    {n:"足踏み・ステップタッチ",yt:"s4KS5EDnOrE",fig:"march",ty:"time",sets:1,work:240},
    {n:"股関節と肩のストレッチ",fig:"hip_sh",ty:"time",sets:1,work:180}]},
   {name:"ひざ（ゆっくり動かす）",t:"10〜40分",mode:"seq",exRest:60,items:[
    {n:"ゆっくりスクワット",fig:"squat",ty:"rep",sets:4,reps:"8回（3秒で下ろす）",rest:90,add:1,note:"下ろすのに3秒、上げるのに3秒。ひざがつま先より内側に入らない"},
    {n:"片脚で椅子から立つ",fig:"squat",ty:"rep",sets:3,reps:"左右8回",rest:60,add:1,note:"高めの椅子から。痛みが3を超えたら両脚に戻す"},
    {n:"片脚カーフレイズ",yt:"sGnxsF5d8MQ",fig:"calf1",ty:"rep",sets:3,reps:"左右15回",rest:45,add:1},
    {n:"片脚立ち",fig:"balance",ty:"time",sets:6,work:30,rest:15,add:1,note:"左右交互。目を開けて→閉じて"}]},
   {name:"着地",t:"40〜50分",mode:"seq",exRest:30,items:[
    {n:"低いジャンプと着地",fig:"jump",ty:"time",sets:5,work:30,rest:60,add:1,permit:1,note:"両脚で低く跳び、ひざを軽く曲げてピタッと止まる。ひざが内に入らない"}]},
   {name:"お尻・もも裏",t:"50〜65分",mode:"seq",day:"B",exRest:45,items:[
    {n:"グルートブリッジ",yt:"VVR4JUzNSdE",fig:"bridge",ty:"rep",sets:3,reps:"12〜15回",rest:45},
    {n:"ワンアームルーマニアンデッドリフト",yt:"GaXELG1g_fs",fig:"rdl1",ty:"rep",sets:3,reps:"12回",rest:45}]},
   {name:"上半身",t:"65〜85分",mode:"seq",day:"A",exRest:60,items:[
    {n:"ダンベルフロアプレス",yt:"LT5scAMgLgQ",fig:"floor_press",ty:"rep",sets:3,reps:"10〜12回",rest:45},
    {n:"座ったショルダープレス",yt:"PHx4VD8G08A",fig:"seated_press",ty:"rep",sets:3,reps:"10〜12回",rest:45},
    {n:"ワンアームロー",yt:"DFGhPtlJyFs",fig:"row_kneel",ty:"rep",sets:3,reps:"左右10〜12回",rest:45}]},
   {name:"体幹",t:"85〜100分",mode:"circuit",rounds:3,roundRest:60,items:[
    {n:"肘をつくプランク",yt:"HgNFF7pFZSU",fig:"elbow_plank",ty:"time",work:40,rest:20},
    {n:"肘をつくサイドプランク",yt:"z_X1eVmll-w",fig:"side_plank",ty:"time",work:40,rest:20},
    {n:"デッドバグ",yt:"Wb7_mqepkfw",fig:"deadbug0",ty:"time",work:40,rest:20}]},
   {name:"バスケ枠",t:"100〜112分",mode:"seq",exRest:30,items:[
    {n:"その場ドリブル",fig:"dribble",ty:"time",sets:4,work:45,rest:15,bb:1,add:1},
    {n:"シュートの足（ボールなし）",fig:"shot_feet",ty:"time",sets:3,work:45,rest:15,bb:1,add:1,note:"ステップの足だけ。跳ばない"},
    {n:"ゴール下のフォームシュート",fig:"shot_feet",ty:"time",sets:2,work:60,rest:30,bb:1,add:1,note:"ジャンプなし。体育館が使える日に"}]},
   {name:"クールダウン",t:"112〜120分",mode:"seq",exRest:10,items:[
    {n:"全身ストレッチ",yt:"NxNv5HLjs3I",fig:"stretch",ty:"time",sets:1,work:300},
    {n:"もも前のストレッチ（横向き）",fig:"quad_str",ty:"time",sets:2,work:40,rest:10}]}
  ]}},
 arm:{name:"腕を上げられない",inj:"arm",icon:"💪",labels:["肩の脱臼","肩のけが"],src:"Claude案（先生確認待ち）",
  cond:["患側の腕を肩より上に上げない・後ろに引かない・腕で体を支えない。","ダンベルは健側の手だけで持つ。","人と接触する練習はしない。三角巾や装具は医師の指示どおり。"],
  later:"スケーター・スライドなど転びやすい種目は、許可が出てから行います。",
  blocks:[
   {name:"ウォームアップ",t:"0〜15分",mode:"seq",exRest:15,items:[
    {n:"足踏み・ステップタッチ",yt:"s4KS5EDnOrE",fig:"march",ty:"time",sets:1,work:300,note:"患側の腕は体の横に固定"},
    {n:"寝た姿勢での股関節回し",yt:"74WjpJ4m6w4",fig:"hip_circle",ty:"time",sets:1,work:240}]},
   {name:"患部のリハビリ",t:"（許可制）",mode:"seq",rehab:1,exRest:15,items:[
    {n:"壁を押す（内向き・外向き）",fig:"stand_elbow",ty:"rep",sets:3,reps:"10秒×5回",rest:30,add:1,note:"ひじを90度に曲げ、腕は体の横につけたまま。手の甲・手のひらで壁を押す。痛みが出ない強さで。慣れたら、理学療法士・トレーナーの指示でチューブを使った内向き・外向きに進める"},
    {n:"肩甲骨を寄せる",fig:"stand_elbow",ty:"rep",sets:3,reps:"10回",rest:20,add:1,note:"腕は体の横。肩をすくめずに、肩甲骨を背中の中心に寄せて5秒"}]},
   {name:"下半身",t:"15〜50分",mode:"seq",day:"B",exRest:60,items:[
    {n:"自重スクワット",fig:"squat",ty:"rep",sets:3,reps:"15回",rest:45,note:"腕は前に出さず、体の横に"},
    {n:"リバースランジ",yt:"G1oPSwAJH_Q",fig:"rev_lunge",ty:"rep",sets:3,reps:"左右12回",rest:45,note:"ダンベルは健側の手だけ"},
    {n:"ワンアームルーマニアンデッドリフト",yt:"GaXELG1g_fs",fig:"rdl1",ty:"rep",sets:3,reps:"12回",rest:45,note:"健側の手で持つ"},
    {n:"片脚カーフレイズ",yt:"sGnxsF5d8MQ",fig:"calf1",ty:"rep",sets:3,reps:"左右15回",rest:45,note:"壁には健側の手をつく"},
    {n:"ブルガリアンスクワット",yt:"hvEWYZSCjqU",fig:"bulgarian",ty:"rep",sets:3,reps:"左右10回",rest:45,note:"転んで手をつかないよう、壁の近くで"}]},
   {name:"体幹（手をつかない）",t:"50〜70分",mode:"circuit",rounds:3,roundRest:60,items:[
    {n:"デッドバグ（脚だけ）",yt:"Wb7_mqepkfw",fig:"deadbug0",ty:"time",work:40,rest:20,note:"患側の腕は床に置いたまま、脚だけ動かす"},
    {n:"レッグレイズ",yt:"JmG5MLaDS38",fig:"leg_raise",ty:"time",work:40,rest:20},
    {n:"グルートブリッジ",yt:"VVR4JUzNSdE",fig:"bridge",ty:"time",work:40,rest:20,note:"プランク・腕立ての形はしない"}]},
   {name:"健側の腕",t:"70〜85分",mode:"seq",day:"A",exRest:30,items:[
    {n:"ワンアームロー",yt:"DFGhPtlJyFs",fig:"row_kneel",ty:"rep",sets:3,reps:"12回",rest:30,note:"健側のみ。患側の手はひざに置くだけ"},
    {n:"アームカール",yt:"570A0iYvdu4",fig:"curl1",ty:"rep",sets:3,reps:"12回",rest:30,note:"健側のみ"},
    {n:"ワンアームフロアプレス",yt:"csvfESQaMeU",fig:"floor_press1",ty:"rep",sets:3,reps:"12回",rest:30,note:"健側のみ（英語の動画）"}]},
   {name:"心肺・フットワーク",t:"85〜110分",mode:"circuit",rounds:3,roundRest:60,items:[
    {n:"その場もも上げ",yt:"8aRcPFz5oaY",fig:"march",ty:"time",work:30,rest:30},
    {n:"スケーターステップ",yt:"CAgSdqGmemk",fig:"skater",ty:"time",work:30,rest:30,permit:1,note:"跳ばずに横へ踏み出す"},
    {n:"ディフェンススライド",fig:"slide",ty:"time",work:30,rest:30,bb:1,add:1,permit:1,note:"患側の腕は広げない"},
    {n:"自重スクワット",fig:"squat",ty:"time",work:30,rest:30}]},
   {name:"バスケ枠・クールダウン",t:"110〜120分",mode:"seq",exRest:15,items:[
    {n:"健側の手でドリブル",fig:"dribble",ty:"time",sets:3,work:45,rest:15,bb:1,add:1,note:"その場で。人と接触しない"},
    {n:"全身ストレッチ",yt:"NxNv5HLjs3I",fig:"stretch",ty:"time",sets:1,work:240,note:"患側の腕を上げるストレッチはとばす"}]}
  ]}
};
const TR_WEIGHT="重さの目安　上半身：10〜12回で「あと2回できる」と感じる重さ／下半身・体幹：フォームを崩さずに15回できる重さ";
const REP_SEC=55;
let tr={lv:1,st:null,view:"home",cs:null,permit:true,rehab:true,ok:true,stage:"pro",day:"A",p0:null,s:null,opt:(()=>{try{return JSON.parse(localStorage.getItem("tn-tr-opt")||'{"snd":true,"voice":true}')}catch(e){return{snd:true,voice:true}}})()};
const trSaveOpt=()=>{try{localStorage.setItem("tn-tr-opt",JSON.stringify(tr.opt))}catch(e){}};
const trLog=()=>{try{return JSON.parse(localStorage.getItem("tn-tr-log")||"[]")}catch(e){return[]}};
const trSaveLog=l=>{try{localStorage.setItem("tn-tr-log",JSON.stringify(l.slice(-30)))}catch(e){}};
const tfmt=s=>{s=Math.max(0,Math.ceil(s));return Math.floor(s/60)+":"+String(s%60).padStart(2,"0")};
const useIt=ex=>!ex.permit||tr.permit;
const useB=b=>!b.rehab||tr.rehab;
const blocksOf=c=>tr.stage==="ret"&&c.ret?c.ret.blocks:c.blocks;
const condOf=c=>tr.stage==="ret"&&c.ret?c.ret.cond:c.cond;
const isLight=b=>b.day&&b.day!==tr.day;
const DAYS={A:"A日（上半身）",B:"B日（下半身）"};

function trSteps(c,fromBlock){
  const out=[];
  blocksOf(c).forEach((b,bi)=>{if(bi<fromBlock||!useB(b))return;
    const items=b.items.filter(useIt);if(!items.length)return;
    const light=isLight(b),rounds=light?1:b.rounds;
    if(out.length)out.push({k:"rest",sec:30,why:"次は「"+b.name+"」"});
    const W=(ex,set,sets,round)=>out.push({k:"work",ex,set,sets,round,rounds:b.mode==="circuit"?rounds:null,blk:b,light,sec:ex.ty==="time"?ex.work:null});
    if(b.mode==="circuit"){for(let r=1;r<=rounds;r++){items.forEach((ex,i)=>{W(ex,r,rounds,r);if(i<items.length-1)out.push({k:"rest",sec:ex.rest||20})});if(r<rounds)out.push({k:"rest",sec:b.roundRest,why:"次の周へ"})}}
    else items.forEach((ex,i)=>{const n=light?1:(ex.sets||1);for(let s=1;s<=n;s++){W(ex,s,n);if(s<n&&ex.rest)out.push({k:"rest",sec:ex.rest})}if(i<items.length-1&&b.exRest)out.push({k:"rest",sec:b.exRest})});
  });
  for(let i=0;i<out.length;i++)if(out[i].k==="rest")out[i].next=out.slice(i+1).find(x=>x.k==="work");
  out.forEach(x=>x.est=x.sec||REP_SEC);
  return out;
}
const trTotal=st=>st.reduce((a,x)=>a+x.est,0);
const pills=ex=>`${ex.bb?'<span class="pill p-now">バスケ</span>':""}${ex.permit?'<span class="pill p-fix">許可が必要</span>':""}`;
const amount=(ex,b)=>{const L=isLight(b);return ex.ty==="rep"?`${ex.reps}×${L?1:ex.sets}セット`:b.mode==="circuit"?`${ex.work}秒×${L?1:b.rounds}周`:(ex.sets>1&&!L)?`${ex.work}秒×${ex.sets}${ex.rest?"（休み"+ex.rest+"秒）":""}`:L&&ex.sets>1?`${ex.work}秒×1`:tfmt(ex.work).replace(/^(\d+):00$/,"$1分")};
const painRow=(key,val)=>`<div class="trp" role="group">${[...Array(11).keys()].map(v=>`<button data-tr="${key}" data-v="${v}" aria-pressed="${val===v}" class="${v>=5?"hi":v>=4?"mid":""}">${v}</button>`).join("")}</div><div class="trpl"><span>0 痛くない</span><span>10 がまんできない</span></div>`;
const seg=(key,opts,cur)=>`<div class="seg" style="grid-template-columns:repeat(${opts.length},minmax(0,1fr))">${opts.map(([k,l])=>`<button data-tr="${key}" data-v="${k}" aria-selected="${cur===k}">${l}</button>`).join("")}</div>`;

function train(){
  if(tr.st&&!tr.st.done)return stRun();
  if(tr.s&&!tr.s.done)return trRun();
  if(tr.view==="case")return trCase();
  if(tr.view==="tcase")return tmCase();
  if(tr.view==="team")return tmHome();
  if(tr.view==="home")return trTop();
  const log=trLog().slice(-6).reverse();
  view.innerHTML=`<button class="back" data-tr="home">← トレーニングのはじめ</button><h2 style="margin-top:4px">けがをしているとき</h2>
  <p>けがで練習に入れない期間の、約2時間のメニューです。「何が使えないか」の型を選ぶと、図とタイマーで順番に進められます。</p>
  <div class="trsafe"><b>始める前に</b><ul><li>医師・トレーナー・先生に「やってよい範囲」を確認する</li><li>痛み・腫れ・しびれが出たらすぐ中止し、先生に伝える</li><li>運動中の痛みは10のうち3まで。次の朝に痛みが増えていたら、量を減らすか休む</li></ul></div>
  <div class="grid">${Object.entries(TRAIN).map(([k,c])=>`<button class="card trcase" data-tr="case" data-c="${k}"><span class="tri">${c.icon}</span><b>${esc(c.name)}</b><small>例：${c.labels.map(esc).join("・")}</small><br><small>約2時間${c.ret?"　守る時期／戻す時期":""}</small></button>`).join("")}</div>
  <p class="note">自分のけががどの型か分からないときは、先生かトレーナーに聞いてください。</p>
  ${log.length?`<h3>この端末の記録</h3><ul class="trlog">${log.map(l=>`<li>${esc(l.d)}　${esc(trC(l.c)?trC(l.c).name:l.c)}${l.stage==="ret"?"（戻す時期）":""}${l.day?"・"+l.day+"日":""}　${l.min}分${l.end?"（途中で終了）":""}${l.p0!=null?`　痛み ${l.p0}→${l.p1!=null?l.p1:"?"}`:""}</li>`).join("")}</ul>`:""}`;
}
function trCase(){
  const c=trC(tr.cs),B=blocksOf(c),st=trSteps(c,0);
  const hasPermit=B.some(b=>b.items.some(x=>x.permit)),hasRehab=B.some(b=>b.rehab),canGo=tr.p0!=null&&tr.p0<5;
  view.innerHTML=`<button class="back" data-tr="inj">← 型を選び直す</button>
  <h2 style="margin-top:4px">${c.icon} ${esc(c.name)}</h2><p class="note" style="margin-top:-6px">こんなけがの人向け：${c.labels.map(esc).join("、")}</p>
  ${c.ret?`<h3>今の時期</h3>${seg("stage",[["pro","守る時期"],["ret","戻す時期"]],tr.stage)}${tr.stage==="ret"?`<p class="note" style="margin-top:-4px">${esc(c.ret.note)}</p>`:'<p class="note" style="margin-top:-4px">けがをした直後や、体重をかけると痛い時期。迷ったら先生・トレーナーに聞く。</p>'}`:""}
  <div class="trsafe"><ul>${condOf(c).map(x=>`<li>${esc(x)}</li>`).join("")}</ul><p class="note" style="margin:6px 0 0">${esc(TR_WEIGHT)}</p></div>
  <h3>今日は</h3>${seg("day",[["A",DAYS.A],["B",DAYS.B]],tr.day)}<p class="note" style="margin-top:-4px">同じ部位の筋トレは1日おきに。A日とB日を交互に行い、少ない方は1セットだけにします。</p>
  <h3>今の痛み（けがをした部位）</h3>${painRow("p0",tr.p0)}
  ${tr.p0!=null&&tr.p0>=5?'<p class="trwarn">痛みが5以上のときは、今日はトレーニングをせず休み、先生に伝えてください。</p>':""}
  <p class="trwarn" style="font-weight:400;background:var(--or2);border-color:var(--or)">「患部のリハビリ」と「許可が必要」の種目は、医師・理学療法士・トレーナーに許可されたものだけ行う。まだのときは ▶▶ でとばす。</p>
  <button class="btn trgo" data-tr="start" data-b="0" ${canGo?"":"disabled"}>▶ 最初から始める（約${Math.round(trTotal(st)/60)}分）</button>
  ${!canGo&&tr.p0==null?'<p class="note">今の痛みを選ぶと始められます。</p>':""}
  ${tr.stage==="ret"&&c.ret?"":`<p class="note">${esc(c.later)}</p>`}
  ${B.map((b,bi)=>`<section class="trblk${useB(b)?"":" skipb"}"><div class="trbh"><span class="trt">${esc(b.t)}</span><b>${esc(b.name)}</b><small>${b.mode==="circuit"?`${b.items.length}種目を${isLight(b)?1:b.rounds}周`:""}${isLight(b)?"（今日は軽め）":""}${b.rehab?"（許可が必要）":""}</small><button class="trfrom" data-tr="start" data-b="${bi}" ${canGo&&useB(b)?"":"disabled"}>ここから ▶</button></div>
   ${b.items.map(ex=>`<details class="trex${useIt(ex)&&useB(b)?"":" skip"}"><summary><span>${esc(ex.n)}</span><small>${amount(ex,b)}</small>${pills(ex)}</summary>
    ${figSVG(ex.fig,c.inj)}${ex.note?`<p class="trnote">⚠ ${esc(ex.note)}</p>`:""}${ex.yt?`<button class="mv" data-tr="video" data-yt="${ex.yt}" data-n="${esc(ex.n)}">▶ 参考動画を見る</button>`:'<p class="note">参考動画なし（図を見て行う）</p>'}</details>`).join("")}</section>`).join("")}
  <p class="note">図の赤い丸が、けがをしている部位です。参考動画はけがをしていない人向けのやり方を含みます。画面の⚠の注意を優先してください。</p>`;
  view.querySelectorAll("details.trex").forEach(d=>d.addEventListener("toggle",startFigs));
}

// ---- 実行 ----
let actx=null,wlock=null,ttimer=0;
function beep(f,d){if(!tr.opt.snd)return;try{actx=actx||new (window.AudioContext||window.webkitAudioContext)();const o=actx.createOscillator(),g=actx.createGain();o.frequency.value=f;o.connect(g);g.connect(actx.destination);g.gain.setValueAtTime(.25,actx.currentTime);g.gain.exponentialRampToValueAtTime(.001,actx.currentTime+d);o.start();o.stop(actx.currentTime+d)}catch(e){}}
function say(t){if(!tr.opt.voice||!window.speechSynthesis)return;try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang="ja-JP";speechSynthesis.speak(u)}catch(e){}}
function vib(p){try{navigator.vibrate&&navigator.vibrate(p)}catch(e){}}
async function lockOn(){try{if("wakeLock" in navigator&&!wlock){wlock=await navigator.wakeLock.request("screen");wlock.addEventListener("release",()=>wlock=null)}}catch(e){wlock=null}}
document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible"&&tr.s&&!tr.s.done)lockOn()});

function trStart(bi){
  const c=trC(tr.cs),steps=trSteps(c,bi);
  tr.s={team:!!TEAM[tr.cs],c:tr.cs,steps,i:0,run:true,start:Date.now(),done:false,stopped:false,quiz:null,ans:false,p0:tr.p0,stage:c.ret?tr.stage:null,day:tr.day};
  try{actx=actx||new (window.AudioContext||window.webkitAudioContext)()}catch(e){}
  lockOn();trEnter(0);clearInterval(ttimer);ttimer=setInterval(trTick,250);
}
function trEnter(i){
  const s=tr.s;s.i=i;const st=s.steps[i];
  if(!st){trFinish(false);return}
  s.endAt=st.sec?Date.now()+st.sec*1000:null;s.t0=Date.now();s.left=st.sec;s.lastBeep=null;s.run=true;
  if(st.k==="rest"){const pool=TERMS.filter(t=>t.star).length?TERMS.filter(t=>t.star):TERMS;s.quiz=st.sec>=30&&pool.length?pool[Math.floor(Math.random()*pool.length)]:null;s.ans=false;
    say("休憩 "+st.sec+"秒"+(st.next?"。次は "+st.next.ex.n:""))}
  else say(st.ex.n+(st.sec?" "+st.sec+"秒":" "+st.ex.reps));
  beep(st.k==="rest"?660:880,.25);vib(120);
  if(show.cur==="train")trRun();
}
function trTick(){
  const s=tr.s;if(!s||s.done){clearInterval(ttimer);return}
  const st=s.steps[s.i];
  if(s.run&&st.sec){const left=(s.endAt-Date.now())/1000;s.left=left;
    const w=Math.ceil(left);if(w<=3&&w>=1&&s.lastBeep!==w){s.lastBeep=w;beep(520,.12)}
    if(left<=0){trEnter(s.i+1);return}}
  if(st.ex&&st.ex.react&&s.run)trReact();
  if(show.cur!=="train")return;
  const tm=$("#trTime");if(tm)tm.textContent=st.sec?tfmt(s.run?s.left:s.left):tfmt((Date.now()-s.t0)/1000);
  const done=s.steps.slice(0,s.i).reduce((a,x)=>a+x.est,0)+(st.sec?st.sec-(s.left||0):Math.min(REP_SEC,(Date.now()-s.t0)/1000));
  const tot=trTotal(s.steps),pb=$("#trBar");if(pb)pb.style.width=(100*done/tot).toFixed(1)+"%";
  const pt=$("#trPT");if(pt)pt.textContent=`${Math.floor(done/60)}分 / 約${Math.round(tot/60)}分`;
}
let reactT=0;
function trReact(){const el=$("#trCue");if(!el)return;const now=Date.now();if(now<reactT)return;
  const C=[["→","右"],["←","左"],["↑","前"],["↓","後ろ"]],c=C[Math.floor(Math.random()*4)];
  el.innerHTML=`<span>${c[0]}</span><small>${c[1]}</small>`;el.classList.remove("pop");void el.offsetWidth;el.classList.add("pop");reactT=now+1300+Math.random()*1200}
function trRun(){
  const s=tr.s,c=trC(s.c),st=s.steps[s.i];
  if(s.done){trDone();return}
  const blk=st.k==="work"?st.blk:null;
  const head=`<div class="trhead"><div class="trprog"><i id="trBar"></i></div><small id="trPT"></small></div>`;
  const ctl=`<div class="trctl"><button data-tr="prev" aria-label="前へ">◀</button><button data-tr="pause" class="pl">${s.run?"⏸ 一時停止":"▶ 再開"}</button><button data-tr="next" aria-label="次へ">▶▶</button></div>
   <div class="trctl2"><button data-tr="snd" aria-pressed="${tr.opt.snd}">音</button><button data-tr="voice" aria-pressed="${tr.opt.voice}">読み上げ</button><button data-tr="quit">終わる</button><button data-tr="pain" class="trpain">痛い・中止</button></div>`;
  if(st.k==="rest"){const nx=st.next;
    view.innerHTML=`${head}<div class="trrest"><p class="trlbl">休憩${st.why?"　"+esc(st.why):""}</p><div class="trbig" id="trTime">${tfmt(st.sec)}</div>
    <button class="mv" data-tr="plus">＋30秒</button></div>
    ${nx?`<div class="trnext"><small>次</small><b>${esc(nx.ex.n)}</b><span>${nx.sec?nx.sec+"秒":esc(nx.ex.reps)}${nx.rounds?`　${nx.round}周目`:nx.sets>1?`　${nx.set}/${nx.sets}セット`:""}</span>${figSVG(nx.ex.fig,c.inj)}${nx.ex.note?`<p class="trnote">⚠ ${esc(nx.ex.note)}</p>`:""}</div>`:""}
    ${s.quiz?`<div class="trq"><small>休憩中のクイズ　この用語の意味は？</small><b>${esc(s.quiz.w)}</b>${s.ans?`<p>${esc(s.quiz.d)}</p>`:'<button class="mv" data-tr="ans">答えを見る</button>'}</div>`:""}${ctl}`;
  }else{const ex=st.ex;
    view.innerHTML=`${head}<div class="trwork"><p class="trlbl">${esc(blk.t)}　${esc(blk.name)}</p><h2>${esc(ex.n)}</h2>
    <p class="trset">${st.light?"（軽め）":""}${st.rounds?`${st.round} / ${st.rounds} 周`:`${st.set} / ${st.sets} セット`}　${ex.ty==="rep"?esc(ex.reps):st.sec+"秒"}　${pills(ex)}</p>
    ${ex.react?`<div class="trcue" id="trCue"><span>●</span><small>準備</small></div>`:figSVG(ex.fig,c.inj)}
    ${s.team&&ex.lv?`<p class="trlv">段階${tr.lv}：${esc(ex.lv[tr.lv-1])}</p>`:""}${ex.note?`<p class="trnote">⚠ ${esc(ex.note)}</p>`:""}
    ${ex.ty==="rep"?`<div class="trbig sm" id="trTime">0:00</div><button class="btn trdone" data-tr="next">✓ セット完了</button>`:`<div class="trbig" id="trTime">${tfmt(st.sec)}</div>`}
    ${ex.yt?`<button class="mv" data-tr="video" data-yt="${ex.yt}" data-n="${esc(ex.n)}">▶ 参考動画</button>`:""}</div>${ctl}`;
  }
  trTick();startFigs();
}
function trFinish(stopped){const s=tr.s;s.done=true;s.stopped=stopped;clearInterval(ttimer);try{wlock&&wlock.release()}catch(e){}wlock=null;
  const min=Math.round((Date.now()-s.start)/60000),d=new Date();
  const log=trLog();log.push({c:s.c,d:`${d.getMonth()+1}/${d.getDate()}`,min,end:stopped,p0:s.p0,p1:null,stage:s.stage,day:s.day});trSaveLog(log);
  if(!stopped){beep(988,.4);say("おつかれさまでした")}
  if(show.cur==="train")trDone();}
function trDone(){const s=tr.s,c=trC(s.c);if(s.team)return tmDone(s,c);const min=Math.round((Date.now()-s.start)/60000);
  const names=[...new Set(s.steps.slice(0,s.stopped?s.i:s.steps.length).filter(x=>x.k==="work").map(x=>x.ex.n))];
  view.innerHTML=`<h2>${s.stopped?"今日はここまで":"おつかれさまでした！"}</h2>
  ${s.pain?`<div class="trsafe pain"><b>痛みが出たときは</b><ul><li>その部位を動かさず、冷やして休む</li><li>今日のうちに先生・トレーナーに伝える</li><li>同じ種目は、許可が出るまでとばす</li></ul></div>`:""}
  <h3>終わったあとの痛み（けがをした部位）</h3><p class="note" style="margin-top:-4px">始める前は ${s.p0}。選ぶと記録されます。</p>${painRow("p1",null)}<p class="note" id="trP1"></p>
  <p>${esc(c.name)}${s.stage==="ret"?"（戻す時期）":""}・${s.day}日　${min}分　${names.length}種目</p><ul class="trlog">${names.map(n=>`<li>${esc(n)}</li>`).join("")}</ul>
  <p class="note">次の朝に痛みが増えていたら、次回は量を減らすか休んでください。記録はこの端末にだけ保存されます。</p><button class="btn" data-tr="home">トレーニングのはじめに戻る</button>`;
  tr.s=null;tr.view="home";tr.p0=null;tr.day=s.day==="A"?"B":"A";}
function trClick(b){const a=b.dataset.tr,s=tr.s;
  if(a==="case"){tr.cs=b.dataset.c;tr.view="case";tr.stage="pro";tr.p0=null;trCase();window.scrollTo(0,0)}
  else if(a==="home"){tr.view="home";train();window.scrollTo(0,0)}
  else if(a==="stage"||a==="day"){tr[a]=b.dataset.v;trCase()}
  else if(a==="p0"){tr.p0=+b.dataset.v;const y=window.scrollY;trCase();window.scrollTo(0,y)}
  else if(a==="p1"){const v=+b.dataset.v,log=trLog();if(log.length){log[log.length-1].p1=v;trSaveLog(log)}
    b.parentNode.querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",x===b));const m=$("#trP1");if(m)m.textContent=`記録しました（終わったあと ${v}）。`+(v>=5?"痛みが強いので、先生・トレーナーに伝えてください。":"")}
  else if(a==="start"){if(TEAM[tr.cs]||tr.p0!=null&&tr.p0<5){trStart(+b.dataset.b);window.scrollTo(0,0)}}
  else if(a==="inj"){tr.view="inj";train();window.scrollTo(0,0)}
  else if(a==="team"){tr.view="team";train();window.scrollTo(0,0)}
  else if(a==="tcase"){tr.cs=b.dataset.c;tr.view="tcase";tmCase();window.scrollTo(0,0)}
  else if(a==="lv"){tr.lv=+b.dataset.v;const y=window.scrollY;tmCase();window.scrollTo(0,y)}
  else if(a==="ststart"){stStart();window.scrollTo(0,0)}
  else if(a==="stpause"){stPause()}
  else if(a==="stnext"){stEnter(tr.st.i+1)}
  else if(a==="stquit"){stFinish(true)}
  else if(a==="video")openPlayer("ref",{title:b.dataset.n,url:YT(b.dataset.yt),memo:"参考動画です。けがをしていない人向けのやり方を含むので、アプリの⚠の注意を優先してください。"});
  else if(!s)return;
  else if(a==="pause"){s.run=!s.run;const st=s.steps[s.i];if(st.sec){if(s.run)s.endAt=Date.now()+s.left*1000}trRun()}
  else if(a==="next")trEnter(s.i+1);
  else if(a==="prev"){let j=s.i-1;while(j>0&&s.steps[j].k==="rest")j--;trEnter(Math.max(0,j))}
  else if(a==="plus"){s.endAt+=30000;s.left+=30;trTick()}
  else if(a==="ans"){s.ans=true;trRun()}
  else if(a==="snd"||a==="voice"){tr.opt[a]=!tr.opt[a];trSaveOpt();trRun()}
  else if(a==="quit")trFinish(true);
  else if(a==="pain"){s.pain=true;say("中止します");trFinish(true)}
}

// ===== チーム練習 =====
const trC=k=>TRAIN[k]||TEAM[k];
function trTop(){
  view.innerHTML=`<h2>トレーニング</h2>
  <div class="grid trtop">
   <button class="card trcase" data-tr="team"><span class="tri">🏀</span><b>チーム練習</b><small>予防ウォームアップ・ジャンプ・下半身・上半身。図とタイマーで全員そろって進める。</small></button>
   <button class="card trcase" data-tr="inj"><span class="tri">🩹</span><b>けがをしているとき</b><small>練習に入れない期間の約2時間のメニュー。「何が使えないか」で選ぶ。</small></button>
  </div>`;
}
function tmHome(){
  view.innerHTML=`<button class="back" data-tr="home">← トレーニングのはじめ</button><h2 style="margin-top:4px">チーム練習</h2>
  <p>予防ウォームアップは毎回。ほかの3つは曜日で選びます。</p>
  <div class="grid">${Object.entries(TEAM).map(([k,c])=>`<button class="card trcase" data-tr="tcase" data-c="${k}"><span class="tri">${c.icon}</span><b>${esc(c.name)}</b><small>${esc(c.when)}　約${c.min}分</small><br><small>${esc(c.aim)}</small></button>`).join("")}</div>
  <h3>1週間の例（試合が週末）</h3>
  <table class="trwk"><tr><th>月</th><td>予防＋ジャンプ</td><td>下半身</td></tr><tr><th>火</th><td>予防</td><td>上半身</td></tr><tr><th>水</th><td>予防＋ジャンプ</td><td>下半身（軽め）</td></tr><tr><th>木</th><td>予防</td><td>上半身</td></tr><tr><th>金</th><td>予防</td><td>なし（試合前日）</td></tr></table>
  <p class="note">左が練習の最初、右が練習の最後。試合の前日と2日前は筋トレをせず、ジャンプは量を半分にします。</p>`;
}
const gearOf=c=>[...new Set(c.blocks.flatMap(b=>b.items.map(x=>x.gear).filter(g=>g&&g!=="なし")))];
function tmCase(){
  const c=TEAM[tr.cs],st=trSteps(c,0),stB=c.blocks.find(b=>b.st),hasLv=c.blocks.some(b=>b.items.some(x=>x.lv));
  view.innerHTML=`<button class="back" data-tr="team">← メニューを選び直す</button>
  <h2 style="margin-top:4px">${c.icon} ${esc(c.name)}</h2><p class="note" style="margin-top:-6px">${esc(c.when)}　約${c.min}分</p>
  <p>${esc(c.aim)}</p>
  ${hasLv?`<h3>段階</h3>${seg("lv",[[1,"段階1"],[2,"段階2"],[3,"段階3"]].map(([k,l])=>[k,l]),tr.lv)}<p class="note" style="margin-top:-4px">正しいフォームで全部できたら次の段階へ。最初は全員段階1から。</p>`:""}
  <p class="trwarn" style="font-weight:400;background:var(--or2);border-color:var(--or)">痛みが出たらその種目は中止して先生に伝える。けがをしている人は「けがをしているとき」のメニューを使う。</p>
  <button class="btn trgo" data-tr="start" data-b="0">▶ 1人で始める（約${Math.round(trTotal(st)/60)}分）</button>
  ${stB?`<button class="btn trgo trst" data-tr="ststart">▶ 全員で回す（ステーション・約${Math.round(stB.items.length*(ST_CFG.work+ST_CFG.move)*ST_CFG.laps/60)}分）</button><p class="note">2人1組で${stB.items.length}か所に分かれ、${ST_CFG.work}秒運動・${ST_CFG.move}秒で次の場所へ移動。全部を${ST_CFG.laps}周します。1台のスマホを音が聞こえる場所に置いて使います。用具：${gearOf(c).join("・")}</p>`:""}
  ${c.blocks.map((b,bi)=>`<section class="trblk"><div class="trbh"><span class="trt">${esc(b.t)}</span><b>${esc(b.name)}</b><small>${b.mode==="circuit"?`${b.items.length}種目を${b.rounds}周`:""}${b.st?"（ステーションにできる）":""}</small>${bi?`<button class="trfrom" data-tr="start" data-b="${bi}">ここから</button>`:""}</div>
   ${b.items.map((ex,i)=>`<details class="trex"><summary><span>${b.st?`<b class="stn">${i+1}</b>`:""}${esc(ex.n)}</span><small>${amount(ex,b)}</small></summary>
    ${figSVG(ex.fig)}${ex.lv?`<p class="trlv">段階${tr.lv}：${esc(ex.lv[tr.lv-1])}</p>`:""}${ex.note?`<p class="trnote">⚠ ${esc(ex.note)}</p>`:""}${ex.yt?`<button class="mv" data-tr="video" data-yt="${ex.yt}" data-n="${esc(ex.n)}">▶ 参考動画を見る</button>`:'<p class="note">参考動画なし（図を見て行う）</p>'}</details>`).join("")}</section>`).join("")}`;
  view.querySelectorAll("details.trex").forEach(d=>d.addEventListener("toggle",startFigs));
}
function tmDone(s,c){const min=Math.round((Date.now()-s.start)/60000);
  const names=[...new Set(s.steps.slice(0,s.stopped?s.i:s.steps.length).filter(x=>x.k==="work").map(x=>x.ex.n))];
  view.innerHTML=`<h2>${s.stopped?"今日はここまで":"おつかれさまでした！"}</h2>
  ${s.pain?`<div class="trsafe pain"><b>痛みが出たときは</b><ul><li>その部位を動かさず、冷やして休む</li><li>今日のうちに先生・トレーナーに伝える</li></ul></div>`:""}
  <p>${esc(c.name)}・段階${tr.lv}　${min}分　${names.length}種目</p><ul class="trlog">${names.map(n=>`<li>${esc(n)}</li>`).join("")}</ul>
  <button class="btn" data-tr="team">チーム練習のメニューに戻る</button>`;
  tr.s=null;tr.view="team";}

// ---- ステーション（全員で回す） ----
let sttimer=0;
function stStart(){
  const c=TEAM[tr.cs],b=c.blocks.find(x=>x.st),n=b.items.length,seq=[];
  for(let lap=1;lap<=ST_CFG.laps;lap++)for(let r=1;r<=n;r++){seq.push({k:"work",lap,r,sec:ST_CFG.work});if(!(lap===ST_CFG.laps&&r===n))seq.push({k:"move",lap,r,sec:r===n?60:ST_CFG.move})}
  tr.st={c:tr.cs,b,seq,i:0,run:true,done:false,start:Date.now()};
  try{actx=actx||new (window.AudioContext||window.webkitAudioContext)()}catch(e){}
  lockOn();stEnter(0);clearInterval(sttimer);sttimer=setInterval(stTick,250);
}
function stEnter(i){const S=tr.st;S.i=i;const x=S.seq[i];if(!x){stFinish(false);return}
  S.endAt=Date.now()+x.sec*1000;S.left=x.sec;S.lastBeep=null;S.run=true;
  if(x.k==="work")say(`スタート。${x.sec}秒`);else say(x.sec>=60?"1周終わり。休憩して、次の周へ":"移動。次の場所へ");
  beep(x.k==="work"?880:660,.3);vib(150);
  if(show.cur==="train")stRun();}
function stTick(){const S=tr.st;if(!S||S.done){clearInterval(sttimer);return}
  if(S.run){S.left=(S.endAt-Date.now())/1000;const w=Math.ceil(S.left);if(w<=3&&w>=1&&S.lastBeep!==w){S.lastBeep=w;beep(520,.12)}if(S.left<=0){stEnter(S.i+1);return}}
  if(show.cur!=="train")return;const t=$("#stTime");if(t)t.textContent=tfmt(S.left);
  const tot=S.seq.reduce((a,x)=>a+x.sec,0),done=S.seq.slice(0,S.i).reduce((a,x)=>a+x.sec,0)+S.seq[S.i].sec-S.left,bar=$("#trBar");if(bar)bar.style.width=(100*done/tot).toFixed(1)+"%";}
function stPause(){const S=tr.st;S.run=!S.run;if(S.run)S.endAt=Date.now()+S.left*1000;stRun()}
function stRun(){const S=tr.st;if(!S||S.done)return;const x=S.seq[S.i],n=S.b.items.length,mv=x.k==="move";
  const rot=mv?x.r:x.r-1; // 組の移動回数
  view.innerHTML=`<div class="trhead"><div class="trprog"><i id="trBar"></i></div><small>${x.lap} / ${ST_CFG.laps} 周　${mv?"移動":`${x.r} / ${n} か所目`}</small></div>
  <div class="stph ${mv?"mv":"wk"}">${mv?(x.sec>=60?"休憩・次の周へ":"移動　→ 次の番号へ"):"運動"}</div>
  <div class="trbig" id="stTime">${tfmt(x.sec)}</div>
  <p class="note" style="text-align:center;margin-top:-6px">${mv?"自分の組の番号を1つ進める（"+n+"の次は1）":"1組目は1番から、2組目は2番から…で始める"}</p>
  <div class="stgrid">${S.b.items.map((ex,i)=>`<div class="stc"><b class="stn">${i+1}</b><b>${esc(ex.n)}</b>${figSVG(ex.fig)}<small>${ex.lv?esc("段階"+tr.lv+"："+ex.lv[tr.lv-1]):""}</small><small>${esc(ex.reps||"")}${ex.gear&&ex.gear!=="なし"?"　"+esc(ex.gear):""}</small></div>`).join("")}</div>
  <div class="trctl"><button data-tr="stquit">終わる</button><button data-tr="stpause" class="pl">${S.run?"⏸ 一時停止":"▶ 再開"}</button><button data-tr="stnext" aria-label="次へ">▶▶</button></div>`;
  stTick();startFigs();}
function stFinish(stopped){const S=tr.st;S.done=true;clearInterval(sttimer);try{wlock&&wlock.release()}catch(e){}wlock=null;
  if(!stopped){beep(988,.4);say("おつかれさまでした")}
  const c=TEAM[S.c],min=Math.round((Date.now()-S.start)/60000),rest=c.blocks.findIndex(b=>!b.st);
  tr.st=null;tr.view="tcase";
  if(show.cur!=="train")return;
  view.innerHTML=`<h2>${stopped?"ステーションを終わりました":"ステーション終了！"}</h2><p>${esc(c.name)}・段階${tr.lv}　${min}分</p>
  ${rest>=0?`<p>続けて「${esc(c.blocks[rest].name)}」を全員で行います。</p><button class="btn trgo" data-tr="start" data-b="${rest}">▶ ${esc(c.blocks[rest].name)}を始める</button>`:""}
  <button class="btn" data-tr="tcase" data-c="${S.c}">メニューに戻る</button>`;}
