// ===== トレーニング（チーム練習） =====
// 用具：ダンベル5kg×4本、メディシンボール人数分、チューブ約5本、バーベルと重り。部員6〜7人。
// lv=段階1〜3のやり方 st=ステーション（2人1組で回す）
const TEAM={
 t_wu:{name:"予防ウォームアップ",icon:"🛡️",min:10,when:"毎回・練習の最初",aim:"足首の捻挫と膝のけが（前十字靭帯）を減らす。着地と片脚の安定を毎回練習する。",
  blocks:[{name:"予防ウォームアップ",t:"10分",mode:"seq",exRest:10,items:[
   {n:"ジョグ（前・後ろ・サイド）",fig:"march",ty:"time",work:90,note:"コートを1往復ずつ"},
   {n:"歩きながらランジ＋ひねり",fig:"lunge",ty:"time",work:60,note:"前の膝がつま先より内に入らない"},
   {n:"ヒップオープン／クローズ",fig:"march",ty:"time",work:60,note:"歩きながら、ももを外回し→内回し"},
   {n:"スクワット",yt:"YMlhhmdTPXE",fig:"squat",ty:"rep",sets:1,reps:"10回",note:"膝とつま先を同じ向きに"},
   {n:"片脚立ち",fig:"balance",ty:"time",sets:2,work:30,rest:10,note:"左右。膝を軽く曲げる",lv:["目を開けて","パートナーからボールを受けながら","目を閉じて"]},
   {n:"両足ジャンプ→ピタッと着地",yt:"Q5sXtTGm17U",fig:"jump",ty:"rep",sets:1,reps:"8回",note:"膝が内に入らない。着地の音を小さく"},
   {n:"片脚ジャンプ→ピタッと着地",yt:"USvEdbsrxTI",fig:"hop1",ty:"rep",sets:1,reps:"左右5回",note:"2秒止まれたら次へ",lv:["前だけ","前と横","前・横・斜め"]},
   {n:"プランク",yt:"HgNFF7pFZSU",fig:"elbow_plank",ty:"time",work:30}]}]},
 t_jump:{name:"ジャンプ・切り返し",icon:"⚡",min:15,when:"週2回・予防ウォームアップの直後",aim:"跳ぶ力と、止まる・切り返す動き。着地は1回70回まで。",
  blocks:[{name:"ジャンプ・切り返し",t:"15分",mode:"seq",exRest:20,items:[
   {n:"スナップダウン",fig:"snap",ty:"rep",sets:2,reps:"5回",rest:30,note:"腕を振り下ろして素早く低く構え、ピタッと止まる"},
   {n:"スクワットジャンプ→2秒止まる",yt:"Q5sXtTGm17U",fig:"jump",ty:"rep",sets:2,reps:"5回",rest:45,lv:["両足で着地","着地したらすぐ2回目を跳ぶ","片足で着地"]},
   {n:"メディシンボール・スクワットスロー",fig:"jump",ty:"rep",sets:2,reps:"5回",rest:45,note:"しゃがんでから真上へ投げる。落ちてくるボールは取らずによける"},
   {n:"スケーター→止まる",yt:"CAgSdqGmemk",fig:"skater",ty:"rep",sets:2,reps:"左右4回",rest:30,note:"横に跳んで片脚で2秒止まる"},
   {n:"ライン連続ジャンプ",yt:"USvEdbsrxTI",fig:"pogo",ty:"time",sets:4,work:15,rest:30,note:"コートのラインを前後→左右→前後→左右。かかとをつけずに小さく速く"},
   {n:"5-10-5（プロアジリティ）",yt:"qYDXaXRodWc",fig:"slide",ty:"rep",sets:3,reps:"1本",rest:45,note:"低く止まり、外側の足で切り返す"},
   {n:"クローズアウト→スライド→ストップ",fig:"closeout",ty:"rep",sets:3,reps:"1本",rest:30,note:"細かいステップで止まり、手を上げる"}]}]},
 t_lower:{name:"下半身",icon:"🦵",min:20,when:"週1〜2回・練習の最後",aim:"走る・跳ぶ・当たる土台の脚とお尻、太もも裏。2人1組で4か所を回せる。",
  blocks:[
  {name:"下半身",t:"0〜15分",mode:"seq",st:1,exRest:60,items:[
   {n:"バーベル・ルーマニアンデッドリフト",yt:"NRkUtgcgvRk",fig:"rdl_bar",ty:"rep",sets:3,reps:"8〜10回",rest:60,note:"背中を丸めない。重りは先生がフォームを見てから",lv:["バーだけ","軽い重りをつける","10回やっと上がる重さ"],gear:"バーベル"},
   {n:"ブルガリアンスクワット",yt:"hvEWYZSCjqU",fig:"bulgarian",ty:"rep",sets:3,reps:"左右8回",rest:60,note:"後ろ足は椅子に乗せる",lv:["自重","ダンベル5kgを1本","ダンベル5kgを2本"],gear:"ダンベル・椅子"},
   {n:"ノルディックハムストリング",yt:"rtduNzx0ipI",fig:"nordic",ty:"rep",sets:2,reps:"3〜5回",rest:60,note:"ペアが足首を押さえる。ゆっくり前に倒れ、手で受け止める",lv:["途中まで倒れる","床まで倒れる","倒れて、手で押し戻して起きる"],gear:"ペア"},
   {n:"メディシンボール・スクワット",yt:"YMlhhmdTPXE",fig:"goblet1",ty:"rep",sets:3,reps:"10回",rest:45,note:"ボールを胸に抱える",lv:["3秒かけて下ろす","下で2秒止まる","片脚ずつ（ピストル気味に浅く）"],gear:"メディシンボール"}]},
  {name:"体幹・ふくらはぎ",t:"15〜20分",mode:"circuit",rounds:2,roundRest:30,items:[
   {n:"サイドプランク",yt:"z_X1eVmll-w",fig:"side_plank",ty:"time",work:30,rest:10,note:"1周ごとに向きを変える"},
   {n:"片脚カーフレイズ",yt:"sGnxsF5d8MQ",fig:"calf1",ty:"time",work:40,rest:10,note:"壁に手をつき、左右20秒ずつ"},
   {n:"片脚ヒップリフト",yt:"VVR4JUzNSdE",fig:"bridge",ty:"time",work:40,rest:10,note:"左右20秒ずつ"}]}]},
 t_upper:{name:"上半身",icon:"💪",min:20,when:"週1〜2回・練習の最後",aim:"当たり負けしない上半身と、肩のけが予防。2人1組で4か所を回せる。",
  blocks:[
  {name:"上半身",t:"0〜15分",mode:"seq",st:1,exRest:60,items:[
   {n:"腕立て伏せ",yt:"cTx1ET61Eh8",fig:"push_up",ty:"rep",sets:3,reps:"10回",rest:60,note:"頭からかかとまで一直線",lv:["膝をつく","通常","足を椅子に乗せる"],gear:"なし"},
   {n:"バーベル・ベントオーバーロウ",yt:"d9BpC8yBq0Q",fig:"bent_row",ty:"rep",sets:3,reps:"10回",rest:60,note:"背中を丸めない。重りは先生がフォームを見てから",lv:["バーだけ","軽い重りをつける","10回やっと上がる重さ"],gear:"バーベル"},
   {n:"片膝立ちショルダープレス",yt:"PHx4VD8G08A",fig:"press_half",ty:"rep",sets:3,reps:"10回",rest:60,note:"腰を反らさない",lv:["ダンベル5kgを1本（片手ずつ）","ダンベル5kgを2本","2本・3秒かけて下ろす"],gear:"ダンベル"},
   {n:"メディシンボール・チェストパス（壁）",yt:"rX3mE5GvAKg",fig:"pass_wall",ty:"rep",sets:3,reps:"10回",rest:45,note:"強く速く押し出し、跳ね返りを両手でキャッチ",lv:["両手チェストパス","横向きでひねって投げる（左右）","片脚立ちで投げる"],gear:"メディシンボール・壁"}]},
  {name:"肩・体幹",t:"15〜20分",mode:"circuit",rounds:2,roundRest:30,items:[
   {n:"チューブローイング",yt:"XlV9Ho4VT2M",fig:"band_row",ty:"time",work:40,rest:10,note:"肩甲骨を寄せて引く"},
   {n:"Y・T・W",yt:"OH5nu8lwESQ",fig:"ytw",ty:"time",work:40,rest:10,note:"うつ伏せで、腕でY→T→Wの形を作って上げる"},
   {n:"プランク・ショルダータップ",fig:"plank_tap",ty:"time",work:30,rest:10,note:"腰を揺らさない"},
   {n:"デッドバグ",yt:"Wb7_mqepkfw",fig:"deadbug0",ty:"time",work:30,rest:10}]}]}
};
const ST_CFG={work:40,move:20,laps:2};
