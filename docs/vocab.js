/* 词汇表：词根 / 词缀分组（只收本库出现过的词）*/
window.ROOTS = [
  { key:"pet", label:"pet", meaning:"追求、寻求", note:"拉丁 petere。compete 是一起追求，appetite 是追求某物的欲望。", words:["competition","appetite"] },
  { key:"vers", label:"vers / vert", meaning:"转", note:"拉丁 vertere。version 是转出来的说法，versus 是转向对立面。", words:["versus","version"] },
  { key:"spec", label:"spec", meaning:"看", note:"拉丁 specere。aspect 是你被看到的那一面。", words:["aspect"] },
  { key:"sign", label:"sign", meaning:"标记、信号", note:"拉丁 signum。signal 就是「带标记的东西」。", words:["signal"] },
  { key:"fid", label:"fid", meaning:"信任", note:"拉丁 fidere。confident 原义是「完全信任自己」。", words:["confident"] },
  { key:"bio", label:"bio", meaning:"生命", note:"希腊 bios。biological 就是「与生命有关的」。", words:["biological"] },
  { key:"soph", label:"soph", meaning:"智慧", note:"希腊 sophos。philosopher 是「爱智慧的人」。", words:["philosopher"] },
  { key:"cert", label:"cert", meaning:"确定", note:"拉丁 certus。certitude 是「确定感」。", words:["certitude"] },
  { key:"cap", label:"cap / cept", meaning:"拿、容纳", note:"拉丁 capere。capacity 是能装多少。", words:["capacity"] },
  { key:"mel", label:"mel / chol", meaning:"黑 / 胆汁", note:"希腊 melas（黑）+ chole（胆汁）。古代医学认为忧郁是黑胆汁过多。", words:["melancholy"] },
  { key:"phan", label:"phan / fan", meaning:"显现", note:"希腊 phainein。fancy 是心里显现的形象，fantastical 是「像幻象的」。", words:["fancy","fantastical"] },

  { key:"ing", label:"-ing", meaning:"分词作形容词", note:"动词 + ing 变成形容词：正在……的、令人……的。", words:["glowing","leaning","towering"] },
  { key:"ed", label:"-ed", meaning:"过去分词作形容词", note:"表示「已经被……的」状态。", words:["glazed","embroidered","confined"] },
  { key:"ish", label:"-ish", meaning:"形容词后缀", note:"名词/形容词 + ish = 带有……性质的。", words:["foolish"] },
  { key:"for", label:"for-", meaning:"禁止、排除", note:"forbid 的 for- 表「禁止」，forbidden 是它的过去分词。", words:["forbidden"] },
  { key:"un", label:"un-", meaning:"否定前缀", note:"加在形容词/名词前表「不、未」。", words:["unmet","unrest"] },
  { key:"tion", label:"-tion / -sion", meaning:"名词后缀", note:"把动词变成「动作/状态」的名词。", words:["competition","reflection","objection","retention"] },
  { key:"ment", label:"-ment", meaning:"名词后缀", note:"动词 + ment = 行为或结果，重音仍在动词词根上。", words:["abatement","concealment","judgement"] },
  { key:"ous", label:"-ous", meaning:"形容词后缀", note:"「充满……的」。", words:["anxious","gracious","tremulous"] },
  { key:"ly", label:"-ly", meaning:"副词后缀", note:"加在形容词后表方式。", words:["currently","exactly","softly","vaguely"] },
  { key:"able", label:"-able", meaning:"「可以……的」", note:"动词 + able = 值得/可以被……", words:["memorable"] },
  { key:"al", label:"-al", meaning:"形容词后缀", note:"名词 + al = 「与……有关的」。", words:["fantastical"] },
  { key:"less", label:"-less", meaning:"「没有……的」", note:"名词 + less = 缺少该名词。", words:[] },
  { key:"en", label:"en-", meaning:"使……", note:"en- 加在名词/形容词前，表示「使成为」。", words:["enwrought"] }
];

/* 词的难度与主题标签（按需补，没写的不影响显示）*/
window.VOCAB_META = {
  "rut":"口语","unmet":"心理","insult":"心理","signal":"心理",
  "stedfast":"古语","splendour":"古语","Eremite":"古语","ablution":"古语","moor":"古语","swoon":"古语",
  "porphyry":"古语","enwrought":"古语","thorough":"古语","betwixt":"古语","fie":"古语","dun":"古语",
  "damask":"古语","coy":"古语","chariot":"古语","vault":"古语","garland":"古语","briar":"古语",
  "doth":"古语","hath":"古语","art":"古语","thou":"古语"
};
