/* ============================================================
   収穫できるキノコ 30種
   ・画像は持たない。名前と短い解説だけで図鑑にする
   ・区分：poison=猛毒 / toxic=毒 / edible=食用とされる / unknown=不明・要注意
   ・rare：1=よく出る 2=ときどき 3=まれ
   ・note は「見分け方の断定」を避け、観察情報にとどめる
   ============================================================ */
const FUNGI = [
  // --- よく出る（rare 1）---
  {id:"shiitake",  name:"シイタケ",           kana:"椎茸",           cls:"edible",  rare:1, note:"広葉樹の倒木に出る。栽培でもおなじみ。"},
  {id:"enoki",     name:"エノキタケ",         kana:"榎茸",           cls:"edible",  rare:1, note:"冬に生える。野生のものは店のものと姿がかなり違う。"},
  {id:"nameko",    name:"ナメコ",             kana:"滑子",           cls:"edible",  rare:1, note:"表面のぬめりが特徴。ブナの倒木に群生する。"},
  {id:"hiratake",  name:"ヒラタケ",           kana:"平茸",           cls:"edible",  rare:1, note:"貝殻のような形で重なって出る。"},
  {id:"kuritake",  name:"クリタケ",           kana:"栗茸",           cls:"edible",  rare:1, note:"切り株に束になって出る。よく似た毒種がある。"},
  {id:"mukitake",  name:"ムキタケ",           kana:"剥茸",           cls:"edible",  rare:1, note:"表面の皮がむける。ツキヨタケと並んで生えることがある。"},
  {id:"amitake",   name:"アミタケ",           kana:"網茸",           cls:"edible",  rare:1, note:"傘の裏が網目状。松林に多い。"},
  {id:"chichitake",name:"チチタケ",           kana:"乳茸",           cls:"edible",  rare:1, note:"傷つけると白い乳液が出る。"},

  // --- ときどき（rare 2）---
  {id:"maitake",   name:"マイタケ",           kana:"舞茸",           cls:"edible",  rare:2, note:"ミズナラの根元に大きな塊で出る。"},
  {id:"hatsutake", name:"ハツタケ",           kana:"初茸",           cls:"edible",  rare:2, note:"傷つけると青緑に変色する。"},
  {id:"honshimeji",name:"ホンシメジ",         kana:"本占地",         cls:"edible",  rare:2, note:"根元がふくらむ。栽培は近年まで難しかった。"},
  {id:"kikurage",  name:"キクラゲ",           kana:"木耳",           cls:"edible",  rare:2, note:"ゼラチン質。乾くと縮み、濡れると戻る。"},
  {id:"tamogitake",name:"タモギタケ",         kana:"楡茸",           cls:"edible",  rare:2, note:"鮮やかな黄色。北日本に多い。"},
  {id:"beniten",   name:"ベニテングタケ",     kana:"紅天狗茸",       cls:"toxic",   rare:2, note:"赤い傘に白い粒。絵本によく描かれる姿。"},
  {id:"tsukiyo",   name:"ツキヨタケ",         kana:"月夜茸",         cls:"toxic",   rare:2, note:"暗所でひだが淡く光るとされる。日本の中毒例が多い。"},
  {id:"kakishimeji",name:"カキシメジ",        kana:"柿占地",         cls:"toxic",   rare:2, note:"食用種とよく似ており、間違えやすい。"},
  {id:"klitocybe", name:"クサウラベニタケ",   kana:"臭裏紅茸",       cls:"toxic",   rare:2, note:"ひだが淡紅色を帯びる。中毒例が多い。"},
  {id:"nigakuri",  name:"ニガクリタケ",       kana:"苦栗茸",         cls:"poison",  rare:2, note:"クリタケに似るが強い苦味がある。"},
  {id:"kaentake",  name:"カエンタケ",         kana:"火炎茸",         cls:"poison",  rare:2, note:"赤い指のような形。触れるだけでも危険とされる。"},

  // --- まれ（rare 3）---
  {id:"matsutake", name:"マツタケ",           kana:"松茸",           cls:"edible",  rare:3, note:"アカマツ林に出る。香りが珍重される。"},
  {id:"shoro",     name:"ショウロ",           kana:"松露",           cls:"edible",  rare:3, note:"砂地に半分埋まって出る。丸い形。"},
  {id:"tamagotake",name:"タマゴタケ",         kana:"卵茸",           cls:"edible",  rare:3, note:"白い袋を破って出る。近縁に猛毒種が多い。"},
  {id:"hanabira",  name:"ハナビラタケ",       kana:"花弁茸",         cls:"edible",  rare:3, note:"白い花びらが重なったような姿。"},
  {id:"kanoshita", name:"カノシタ",           kana:"鹿の舌",         cls:"edible",  rare:3, note:"傘の裏に針状の突起が並ぶ。"},
  {id:"anzutake",  name:"アンズタケ",         kana:"杏茸",           cls:"edible",  rare:3, note:"杏に似た香り。ひだが浅く脈状。"},
  {id:"kobenitake",name:"コウタケ",           kana:"香茸",           cls:"edible",  rare:3, note:"表面がささくれ立つ。乾かすと強く香る。"},
  {id:"dokutsuru", name:"ドクツルタケ",       kana:"毒鶴茸",         cls:"poison",  rare:3, note:"全体が白い。日本で最も危険な種のひとつ。"},
  {id:"shirotamago",name:"シロタマゴテングタケ",kana:"白卵天狗茸",   cls:"poison",  rare:3, note:"白く清楚な姿。ドクツルタケに近い。"},
  {id:"warai",     name:"ワライタケ",         kana:"笑茸",           cls:"toxic",   rare:3, note:"神経に作用する成分を含む。法規制の対象。"},
  {id:"fusentake", name:"フクロツルタケ",     kana:"袋鶴茸",         cls:"unknown", rare:3, note:"根元に袋がある。判別が難しい仲間。"}
];

const CLS_LABEL = {
  poison:  {text:"猛毒",         color:"#FF6B5A"},
  toxic:   {text:"毒",           color:"#FFA24B"},
  edible:  {text:"食用とされる", color:"#4CD3A0"},
  unknown: {text:"不明・要注意", color:"#93A3B8"}
};

const FUNGI_WARNING =
  "実物の判別はこのアプリではできません。野外のキノコは採らない・食べないこと。";
