/* 诗歌精讲：B 阶段补充（中译 / 朗诵提示 / 词 / 语法 / 结构 / 背诵）
   以覆盖层方式挂到 data.js 的课程上，不改动原始数据。 */
window.DETAIL = {
  "008": {
    zh: [
      "明亮的星，我愿像你一样坚定——",
      "但不愿高悬夜空，孤零零地闪耀，",
      "睁着永不闭合的眼睛守望，",
      "像大自然耐心不眠的隐士，",
      "看流水做着祭司般的工作，",
      "用纯净的水环绕人间海岸，",
      "或凝视新落下的柔软面罩——",
      "那覆盖山峦与荒原的雪——",
      "不——我仍愿坚定，仍愿不变，",
      "枕在我爱侣渐丰的胸前，",
      "永远感受它轻柔的起伏，",
      "永远醒着，在甜蜜的不安里，",
      "一直、一直听她轻柔的呼吸，",
      "就这样永生——否则就晕厥而死。"
    ],
    tips: [
      "stedfast 是古拼写，读 /ˈstedfəst/；art 与 thou 都是古语。",
      "lone splendour 连读；aloft the night 的 t 轻弹。",
      "eternal lids apart：三个词分开念，lids 结尾 /dz/。",
      "Eremite /ˈerəmaɪt/ 隐士，重音在 er。",
      "priestlike 复合词，重音在前。",
      "ablution /əˈbluːʃn/ 洗礼，注意 /ʃ/ 不是 /s/。",
      "soft-fallen mask 三个词连成一片，fallen 的 n 轻。",
      "moors /mɔːz/ 荒原，长音。",
      "破折号后停半拍，No 要短促。",
      "Pillow'd 省略了 e，读 /ˈpɪləʊd/。",
      "fall and swell 是一对反义，swell 要圆。",
      "sweet unrest 是矛盾修辞，读得轻一点。",
      "tender-taken breath 三词一口气，breath 收住。",
      "swoon /swuːn/ 晕厥，长音，结尾降。"
    ],
    vocab: [
      {w:"stedfast",ipa:"/ˈstedfəst/",pos:"adj.",cn:"坚定的（古拼写）",ex:"stedfast as thou art",level:"hard"},
      {w:"splendour",ipa:"/ˈsplendə/",pos:"n.",cn:"光辉、壮丽",ex:"lone splendour",level:"core"},
      {w:"Eremite",ipa:"/ˈerəmaɪt/",pos:"n.",cn:"隐士",ex:"nature's patient, sleepless Eremite",level:"hard"},
      {w:"ablution",ipa:"/əˈbluːʃn/",pos:"n.",cn:"洗礼、涤净",ex:"pure ablution",level:"hard"},
      {w:"moor",ipa:"/mɔː/",pos:"n.",cn:"荒原",ex:"upon the mountains and the moors",level:"hard"},
      {w:"pillow'd",ipa:"/ˈpɪləʊd/",pos:"v.",cn:"枕着",ex:"Pillow'd upon my fair love's ripening breast",level:"hard"},
      {w:"unrest",ipa:"/ˌʌnˈrest/",pos:"n.",cn:"不安",ex:"in a sweet unrest",level:"core"},
      {w:"swoon",ipa:"/swuːn/",pos:"v.",cn:"晕厥",ex:"or else swoon to death",level:"hard"}
    ],
    grammar: [
      {s:[1],t:"虚拟语气 would I were","body":"would I were = I wish I were 的倒装，古雅说法；art = are，thou = you。","ex":"Would I were as strong as you."},
      {s:[2],t:"过去分词短语作定语","body":"hung aloft the night / watching… / gazing… 都是修饰 star 的分词短语，一层层叠加。","ex":"A lamp hung above the door, watching the street."},
      {s:[9],t:"破折号转折","body":"No—yet still stedfast：先否定前八行的「孤星」，再转向「枕在爱人胸前」。","ex":"No—yet I still choose this."}
    ],
    chunks: [
      {p:"would I were …",cn:"我愿我是……",ex:"Would I were a bird."},
      {p:"watching, with eternal lids apart",cn:"睁着永不闭合的眼睛守望",ex:"She stood watching with unblinking eyes."},
      {p:"pillow'd upon …",cn:"枕在……上",ex:"He lay pillow'd upon the grass."},
      {p:"And so live ever—or else swoon to death",cn:"就这样永生，否则就死去",ex:"Live ever, or die trying."}
    ],
    logic: {
      flow: [
        {name:"起愿",range:"1",note:"对着星许愿：我要像你一样坚定。"},
        {name:"设象",range:"2-8",note:"但不要那种孤独的坚定——不眠、守望、看雪。"},
        {name:"转折",range:"9",note:"一个 No 把前八行全部推翻。"},
        {name:"落点",range:"10-14",note:"我要的是另一种永恒：枕在爱人胸前，听她呼吸。"}
      ],
      devices: [
        {name:"呼语",where:"第 1 行","why":"直接对星说话，把抽象愿望变成对话。"},
        {name:"反衬",where:"2-8 行 vs 10-14 行","why":"星的永恒（冷、孤独）衬出爱人的永恒（暖、有呼吸）。"},
        {name:"矛盾修辞",where:"第 12 行","why":"sweet unrest：甜蜜的不安，写出爱里的紧张感。"}
      ]
    },
    mnemonic: {
      blocks: [
        {hook:"许愿",name:"起愿",range:"1",img:"抬头看一颗星，说「我要像你」。"},
        {hook:"不要",name:"设象",range:"2-8",img:"雪、荒原、海——全是冷的东西。"},
        {hook:"不",name:"转折",range:"9",img:"一个 No 把画面关掉。"},
        {hook:"枕",name:"落点",range:"10-14",img:"枕在爱人胸前，听呼吸。"}
      ],
      nails:["星","坚定","不眠","隐士","雪","不","胸前","起伏","呼吸","永生"],
      initials:"B · N · A · L · T · O · O · N · P · T · A · S · S · A",
      sentence:"Bright Nights Are Lonely, The Ocean Offers No Pillow To Sweet Sighs.",
      rules:["前八行越冷越好，第 9 行 No 要短促。","第 10 行起语速放慢，声音变暖。","结尾 swoon to death 要收住，不要拖。"]
    }
  },

  "015": {
    zh: [
      "她走在美里，像夜晚",
      "无云的天空和满天繁星；",
      "一切明与暗的极致",
      "都在她的神情与眼中交汇；",
      "于是调和成那样柔和的光，",
      "是上天不肯给白日的。",
      "多一分暗，少一分光，",
      "都会减损那无名的优雅",
      "它在她每一缕乌发间波动，",
      "或轻轻照亮她的脸庞；",
      "那里思绪安详甜美地流露，",
      "显出它们的居所多么纯净、多么可爱。",
      "那脸颊上，那眉宇间，",
      "如此温柔，如此宁静，却又动人，",
      "那迷人的微笑，那焕发的色泽，",
      "只诉说着在善中度过的岁月，",
      "一颗与万物和睦的心，",
      "一颗爱得纯真的心！"
    ],
    tips: [
      "walks in beauty 连读；beauty 的 t 轻弹。",
      "climes /klaɪmz/ 气候、地带；starry skies 连读。",
      "best of dark and bright：三个词都要清。",
      "aspect /ˈæspekt/ 重音在前。",
      "mellowed /ˈmeləʊd/ 柔和下来。",
      "gaudy day 两个 /d/ 只发一个。",
      "One shade the more, one ray the less：对仗，节奏要一致。",
      "impair /ɪmˈpeə/ 重音在后。",
      "raven tress /ˈreɪvn tres/ 乌黑的发绺。",
      "lightens o'er her face：o'er = over，读一个音节。",
      "serenely /səˈriːnli/ 重音在 re。",
      "dwelling-place 复合词，重音在前。",
      "cheek /tʃiːk/、brow /braʊ/ 两个古雅的词。",
      "eloquent /ˈeləkwənt/ 重音在前。",
      "tints that glow：tints 结尾 /ts/。",
      "goodness 结尾 /nəs/，别吞。",
      "at peace with all below：below 指「天下万物」。",
      "innocent /ˈɪnəsnt/ 三个音节。"
    ],
    vocab: [
      {w:"clime",ipa:"/klaɪm/",pos:"n.",cn:"地带、气候",ex:"cloudless climes",level:"hard"},
      {w:"aspect",ipa:"/ˈæspekt/",pos:"n.",cn:"神情、面貌",ex:"her aspect and her eyes",level:"core"},
      {w:"mellow",ipa:"/ˈmeləʊ/",pos:"v.",cn:"使柔和",ex:"mellowed to that tender light",level:"hard"},
      {w:"gaudy",ipa:"/ˈɡɔːdi/",pos:"adj.",cn:"俗艳的",ex:"gaudy day",level:"hard"},
      {w:"impair",ipa:"/ɪmˈpeə/",pos:"v.",cn:"损害",ex:"had half impaired the nameless grace",level:"core"},
      {w:"raven",ipa:"/ˈreɪvn/",pos:"adj.",cn:"乌黑的",ex:"every raven tress",level:"hard"},
      {w:"eloquent",ipa:"/ˈeləkwənt/",pos:"adj.",cn:"动人的、有说服力的",ex:"so calm, yet eloquent",level:"core"},
      {w:"innocent",ipa:"/ˈɪnəsnt/",pos:"adj.",cn:"纯真的",ex:"a heart whose love is innocent",level:"core"}
    ],
    grammar: [
      {s:[7,8],t:"虚拟语气 + 省略 if","body":"One shade the more… had half impaired：省略 if 的虚拟，等于 If there were one shade more, it would have impaired…","ex":"One word more, and she would have cried."},
      {s:[9,10],t:"定语从句 which 的先行词","body":"the nameless grace which waves… or softly lightens…：which 指 grace，两个动词并列。","ex":"the calm which fills the room"},
      {s:[16,18],t:"But tell of …","body":"But tell of days…：tell of = 讲述、表明；but 在此是「只」。","ex":"Her smile tells of a happy childhood."}
    ],
    chunks: [
      {p:"walks in beauty",cn:"走在美里（举手投足皆美）",ex:"She walks in beauty."},
      {p:"all that's best of dark and bright",cn:"明与暗的一切极致",ex:"All that's best of both worlds."},
      {p:"one shade the more, one ray the less",cn:"多一分暗，少一分光",ex:"One step more, and it would break."},
      {p:"a heart whose love is innocent",cn:"一颗爱得纯真的心",ex:"a heart whose love is innocent"}
    ],
    logic: {
      flow: [
        {name:"定调",range:"1-2",note:"把人和夜景放在一起：她像有星的夜。"},
        {name:"融合",range:"3-6",note:"明与暗在她身上调和成一种光。"},
        {name:"精确",range:"7-12",note:"多一分少一分都不行——写「恰到好处」。"},
        {name:"由外及内",range:"13-18",note:"从脸颊眉宇，写到心地纯良。"}
      ],
      devices: [
        {name:"明暗对照",where:"全诗","why":"dark / bright 贯穿三节，是结构也是主题。"},
        {name:"否定式精确",where:"7-8 行","why":"用「多一点少一点就毁了」写美的临界感。"},
        {name:"由貌入心",where:"16-18 行","why":"最后落在 goodness 与 innocent，美才有根。"}
      ]
    },
    mnemonic: {
      blocks: [
        {hook:"夜",name:"定调",range:"1-2",img:"无云的夜空，星星很密。"},
        {hook:"调和",name:"融合",range:"3-6",img:"一束柔光落在她脸上。"},
        {hook:"一分",name:"精确",range:"7-12",img:"天平：多一分暗、少一分光都会倾。"},
        {hook:"心",name:"由外及内",range:"13-18",img:"笑容背后是一颗安静的心。"}
      ],
      nails:["夜","星","明暗","眼","柔光","一分","乌发","脸颊","微笑","纯真"],
      initials:"S · O · A · M · T · W · O · H · W · H · W",
      sentence:"Stars Offer A Mellow Tone, Which One Hand Writes, Heart Whole.",
      rules:["三节各六行，节奏要一致。","第 7 行 one shade…one ray… 是对仗，停顿对称。","最后一行 innocent 收住，不要上扬。"]
    }
  },

  "017": {
    zh: [
      "我爱人的眼睛一点也不像太阳；",
      "珊瑚比她的嘴唇红得多；",
      "雪若算白，她的胸便是灰褐；",
      "头发若是铁丝，她头上长着黑铁丝。",
      "我见过红白相间的锦缎玫瑰，",
      "但她的脸颊上没有那样的玫瑰；",
      "有些香水的芬芳",
      "胜过我爱人呼吸的气味。",
      "我爱听她说话，可我清楚",
      "音乐的声音悦耳得多；",
      "我承认从没见过女神走路；",
      "我爱人走路时，脚踩在地上：",
      "可是，天哪，我觉得我的爱一样珍贵",
      "像任何被虚假比喻美化的女子。"
    ],
    tips: [
      "mistress 在此是「爱人」，不是贬义；重音在 mis。",
      "Coral /ˈkɒrəl/；lips' red 连续两个 /z/ 轻读。",
      "dun /dʌn/ 灰褐色，短促。",
      "wires 是「铁丝」，比喻卷发；grow on her head 连读。",
      "damask'd /ˈdæməskɪd/ 锦缎的。",
      "cheeks /tʃiːks/ 结尾 /ks/ 要出。",
      "perfumes 重音在前 /ˈpɜːfjuːmz/。",
      "reeks 本意「散发气味」，这里故意不雅，读得干脆。",
      "yet well I know 是倒装，= yet I know well。",
      "hath = has，古语，读 /hæθ/。",
      "I grant 承认；grant 的 t 轻。",
      "treads on the ground：落脚在地，重音在 ground。",
      "by heaven 是呼语，前面停半拍。",
      "belied /bɪˈlaɪd/ 被虚假描述；compare 重音在后。"
    ],
    vocab: [
      {w:"mistress",ipa:"/ˈmɪstrəs/",pos:"n.",cn:"爱人（古用法）",ex:"My mistress' eyes",level:"hard"},
      {w:"coral",ipa:"/ˈkɒrəl/",pos:"n.",cn:"珊瑚",ex:"Coral is far more red",level:"core"},
      {w:"dun",ipa:"/dʌn/",pos:"adj.",cn:"灰褐色的",ex:"her breasts are dun",level:"hard"},
      {w:"damask",ipa:"/ˈdæməsk/",pos:"adj.",cn:"锦缎的",ex:"roses damask'd",level:"hard"},
      {w:"reek",ipa:"/riːk/",pos:"v.",cn:"散发（气味）",ex:"the breath that from my mistress reeks",level:"hard"},
      {w:"grant",ipa:"/ɡrɑːnt/",pos:"v.",cn:"承认",ex:"I grant I never saw a goddess go",level:"core"},
      {w:"tread",ipa:"/tred/",pos:"v.",cn:"行走、踩",ex:"treads on the ground",level:"core"},
      {w:"belie",ipa:"/bɪˈlaɪ/",pos:"v.",cn:"歪曲、给人以假象",ex:"As any she belied with false compare",level:"hard"}
    ],
    grammar: [
      {s:[2,3],t:"比较级 far more / 条件句 if…then","body":"Coral is far more red…；If snow be white, why then…：if 从句用 be 的虚拟式，古雅。","ex":"If that be true, then we are wrong."},
      {s:[9],t:"倒装 yet well I know","body":"正常语序是 yet I know well；为了押韵与节奏倒装。","ex":"Yet well I know the reason."},
      {s:[13,14],t:"as … as any she","body":"as rare as any she (who is) belied with false compare：省略了 who is。","ex":"He is as good as any man belied by gossip."}
    ],
    chunks: [
      {p:"nothing like …",cn:"一点也不像……",ex:"My eyes are nothing like the sun."},
      {p:"far more … than …",cn:"远比……更……",ex:"Coral is far more red than her lips."},
      {p:"I grant …",cn:"我承认……",ex:"I grant I was wrong."},
      {p:"treads on the ground",cn:"脚踏实地",ex:"She treads on the ground."}
    ],
    logic: {
      flow: [
        {name:"逐条否定",range:"1-8",note:"眼睛、嘴唇、胸、头发、脸颊、呼吸——一样样否掉俗套比喻。"},
        {name:"承认",range:"9-12",note:"说话不如音乐、走路不像女神——继续「贬」。"},
        {name:"转折",range:"13",note:"And yet 一出，前面全是铺垫。"},
        {name:"点题",range:"14",note:"真爱不需要虚假的比喻。"}
      ],
      devices: [
        {name:"反套路",where:"全诗","why":"别人把爱人比作太阳玫瑰，他偏说「一点也不像」。"},
        {name:"欲扬先抑",where:"1-12 行","why":"贬到极点，第 13 行一转，力量全出来。"},
        {name:"口语化",where:"第 8 行","why":"reeks 这种不雅的词直接入诗，制造真实感。"}
      ]
    },
    mnemonic: {
      blocks: [
        {hook:"不像",name:"否定",range:"1-8",img:"六样东西被划掉：太阳、珊瑚、雪、玫瑰、香水。"},
        {hook:"承认",name:"承认",range:"9-12",img:"她说话不如音乐，走路踩在地上。"},
        {hook:"可是",name:"转折",range:"13",img:"一个 And yet 把灯打开。"},
        {hook:"珍贵",name:"点题",range:"14",img:"不需要比喻，她本身就够。"}
      ],
      nails:["眼睛","珊瑚","雪","头发","玫瑰","香水","说话","走路","可是","珍贵"],
      initials:"M · C · I · I · I · B · A · T · I · I · T · M · A · A",
      sentence:"My Coral Is In Ice, I See A True Mirror, And After That, My Answer.",
      rules:["前 12 行语气要平，别急着夸。","And yet 后停半拍，最后一行放慢。","第 8 行 reeks 要读得干脆，不要美化。"]
    }
  }
,
  "023": {
    "sentences": [
      {
        "en": "So we'll go no more a-roving",
        "zh": "我们不再一起漫游了",
        "tip": "a-roving 连读，重音在 rove。"
      },
      {
        "en": "So late into the night,",
        "zh": "不再漫游到深夜，",
        "tip": "late into 连读；night 长音收。"
      },
      {
        "en": "Though the heart still be as loving,",
        "zh": "尽管心依旧那样多情，",
        "tip": "Though 让步，still be 是诗体虚拟式。"
      },
      {
        "en": "And the moon still be as bright.",
        "zh": "尽管月依旧那样明亮。",
        "tip": "bright 双元音要滑满，句尾降。"
      },
      {
        "en": "For the sword outwears its sheath,",
        "zh": "因为剑会磨破剑鞘，",
        "tip": "outwears 重音在 wears；sheath /ʃiːð/。"
      },
      {
        "en": "And the soul outwears the breast,",
        "zh": "灵魂也会磨穿胸膛，",
        "tip": "breast /brest/，短促。"
      },
      {
        "en": "And the heart must pause to breathe,",
        "zh": "心必须停下来喘口气，",
        "tip": "pause /pɔːz/ 长音；breathe 的 th 是浊音。"
      },
      {
        "en": "And love itself have rest.",
        "zh": "爱情本身也需要歇息。",
        "tip": "have rest 连读，rest 收住。"
      },
      {
        "en": "Though the night was made for loving,",
        "zh": "尽管夜晚生来是为爱，",
        "tip": "made for 连读；loving 降调。"
      },
      {
        "en": "And the day re turns too soon,",
        "zh": "而白昼又来得太早，",
        "tip": "returns 重音在后；too soon 双元音。"
      },
      {
        "en": "Yet we'll go no more a-roving",
        "zh": "但我们不再一起漫游了",
        "tip": "Yet 转折，放慢半拍。"
      },
      {
        "en": "By the light of the moon.",
        "zh": "在月光之下。",
        "tip": "light of 连读；moon 长音，收尾。"
      }
    ],
    "vocab": [
      {
        "w": "roving",
        "ipa": "/ˈrəʊvɪŋ/",
        "pos": "n.",
        "cn": "漫游",
        "ex": "go no more a-roving",
        "level": "hard"
      },
      {
        "w": "sheath",
        "ipa": "/ʃiːð/",
        "pos": "n.",
        "cn": "剑鞘",
        "ex": "the sword outwears its sheath",
        "level": "hard"
      },
      {
        "w": "outwear",
        "ipa": "/ˌaʊtˈweə/",
        "pos": "v.",
        "cn": "磨破、比……耐用",
        "ex": "the soul outwears the breast",
        "level": "hard"
      },
      {
        "w": "breast",
        "ipa": "/brest/",
        "pos": "n.",
        "cn": "胸膛",
        "ex": "outwears the breast",
        "level": "core"
      },
      {
        "w": "pause",
        "ipa": "/pɔːz/",
        "pos": "v.",
        "cn": "暂停",
        "ex": "the heart must pause",
        "level": "core"
      },
      {
        "w": "rest",
        "ipa": "/rest/",
        "pos": "n.",
        "cn": "休息",
        "ex": "love itself have rest",
        "level": "core"
      }
    ],
    "grammar": [
      {
        "s": [
          3,
          4
        ],
        "t": "Though + 虚拟式 be",
        "body": "Though the heart still be…：诗里用 be 而不是 is，表示让步与假设。",
        "ex": "Though it be late, we'll go."
      },
      {
        "s": [
          5
        ],
        "t": "for 表原因",
        "body": "For the sword outwears its sheath：for 在这里等于 because，书面/诗歌用法。",
        "ex": "For I was tired, I stopped."
      },
      {
        "s": [
          11
        ],
        "t": "Yet 转折",
        "body": "Yet we'll go no more…：yet 比 but 更文雅，常与 though 呼应。",
        "ex": "Though tired, yet he went on."
      }
    ],
    "logic": {
      "flow": [
        {
          "name": "决定",
          "range": "1-4",
          "note": "我们不再漫游——尽管心还爱、月还亮。"
        },
        {
          "name": "理由",
          "range": "5-8",
          "note": "剑会磨鞘、灵魂会磨身、心要喘气、爱要休息。"
        },
        {
          "name": "让步",
          "range": "9-10",
          "note": "夜是为爱而生、白天来得太快——但还是要停。"
        },
        {
          "name": "收束",
          "range": "11-12",
          "note": "重复第一句，落在月光上。"
        }
      ],
      "devices": [
        {
          "name": "首尾呼应",
          "where": "1 与 11 行",
          "why": "同一句重复，成为全诗的框架。"
        },
        {
          "name": "物的比喻",
          "where": "5-8 行",
          "why": "剑/鞘、灵魂/身体，把「磨损」写得可触。"
        }
      ]
    }
  },
  "010": {
    "sentences": [
      {
        "en": "Down by the salley gardens my love and I did meet",
        "zh": "在柳园旁，我和爱人相遇",
        "tip": "salley = willow 柳树；did meet 是强调式。"
      },
      {
        "en": "She passed the salley gardens with little snow-white feet",
        "zh": "她走过柳园，一双雪白的小脚",
        "tip": "snow-white 复合形容词，重音在 snow。"
      },
      {
        "en": "She bid me take love easy, as the leaves grow on the tree",
        "zh": "她劝我爱得从容，像树叶长在枝头",
        "tip": "bid 的过去式仍是 bid；take it easy 的变体。"
      },
      {
        "en": "But I, being young and foolish, with her would not agree",
        "zh": "但我年轻又愚蠢，不肯听她",
        "tip": "being… 分词短语作原因；would not 表过去的意愿。"
      },
      {
        "en": "In a filed by the river my love and I did stand",
        "zh": "在河边的田野里，我和爱人并肩而立",
        "tip": "field 拼作 filed 是原书误植；stood 的过去式 stand。"
      },
      {
        "en": "And on my leaning shoulder she laid her snow-white hand",
        "zh": "她把她雪白的手搭在我倾斜的肩上",
        "tip": "laid 是 lay 的过去式；leaning 重音在前。"
      },
      {
        "en": "She bid me take life easy, as the grass grows on the weirs",
        "zh": "她劝我活得从容，像青草长在堤岸",
        "tip": "weirs /wɪəz/ 堰、拦河坝。"
      },
      {
        "en": "But I was young and foolish, and now I am full of tears",
        "zh": "但我年轻又愚蠢，如今满眼泪水",
        "tip": "full of 连读；tears 长音收尾。"
      }
    ],
    "vocab": [
      {
        "w": "salley",
        "ipa": "/ˈsæli/",
        "pos": "n.",
        "cn": "柳树（爱尔兰说法）",
        "ex": "down by the salley gardens",
        "level": "hard"
      },
      {
        "w": "bid",
        "ipa": "/bɪd/",
        "pos": "v.",
        "cn": "吩咐、劝",
        "ex": "She bid me take love easy",
        "level": "core"
      },
      {
        "w": "foolish",
        "ipa": "/ˈfuːlɪʃ/",
        "pos": "adj.",
        "cn": "愚蠢的",
        "ex": "young and foolish",
        "level": "core"
      },
      {
        "w": "leaning",
        "ipa": "/ˈliːnɪŋ/",
        "pos": "adj.",
        "cn": "倾斜的",
        "ex": "my leaning shoulder",
        "level": "core"
      },
      {
        "w": "weir",
        "ipa": "/wɪə/",
        "pos": "n.",
        "cn": "堰、拦河坝",
        "ex": "the grass grows on the weirs",
        "level": "hard"
      },
      {
        "w": "tear",
        "ipa": "/tɪə/",
        "pos": "n.",
        "cn": "眼泪",
        "ex": "full of tears",
        "level": "core"
      }
    ],
    "grammar": [
      {
        "s": [
          3
        ],
        "t": "as 引导方式状语",
        "body": "as the leaves grow on the tree：像树叶长在树上那样，把抽象建议变成画面。",
        "ex": "Take it easy, as the river flows."
      },
      {
        "s": [
          4
        ],
        "t": "being + 形容词 作原因",
        "body": "I, being young and foolish, would not agree：being 短语说明原因，插在主语后。",
        "ex": "He, being tired, went home."
      },
      {
        "s": [
          5
        ],
        "t": "倒装与强调 did",
        "body": "my love and I did stand：did + 动词原形，是强调，也为了节奏。",
        "ex": "I did see him."
      }
    ],
    "logic": {
      "flow": [
        {
          "name": "相遇",
          "range": "1-2",
          "note": "柳园、雪白的脚——先给画面。"
        },
        {
          "name": "劝告",
          "range": "3",
          "note": "她说爱要像树叶一样自然。"
        },
        {
          "name": "不听",
          "range": "4",
          "note": "我年轻愚蠢，偏不。"
        },
        {
          "name": "重演",
          "range": "5-8",
          "note": "河边、手、劝告，再来一次；结局是眼泪。"
        }
      ],
      "devices": [
        {
          "name": "复沓",
          "where": "1-4 与 5-8",
          "why": "同一结构重复两次，第二次结局不同，时间感就出来了。"
        },
        {
          "name": "以景寄情",
          "where": "3、7 行",
          "why": "树叶、青草，都是「自然生长」，对照人的急躁。"
        }
      ]
    }
  },
  "012": {
    "sentences": [
      {
        "en": "Had I the heavens' embroidered cloths,",
        "zh": "若我有天堂织锦，",
        "tip": "Had I = If I had，虚拟倒装。"
      },
      {
        "en": "Enwrought with golden and silver light,",
        "zh": "用金线与银线绣成，",
        "tip": "enwrought /ɪnˈrɔːt/ 绣入。"
      },
      {
        "en": "The blue and the dim and the dark cloths",
        "zh": "那蓝色、暗色、深色的织锦",
        "tip": "三个形容词递进，读时一层层压暗。"
      },
      {
        "en": "Of night and light and the half-light,",
        "zh": "属于夜、光与半明半暗，",
        "tip": "half-light 半明半暗，连读。"
      },
      {
        "en": "I would spread the cloths under your feet:",
        "zh": "我会把织锦铺在你脚下；",
        "tip": "spread 过去式同形；under your feet 连读。"
      },
      {
        "en": "But I, being poor, have only my dreams;",
        "zh": "但我很穷，只有梦；",
        "tip": "being poor 分词短语，轻读。"
      },
      {
        "en": "I have spread my dreams under your feet;",
        "zh": "我把梦铺在你脚下；",
        "tip": "现在完成时，动作刚完成。"
      },
      {
        "en": "Tread softly because you tread upon my dreams",
        "zh": "请轻轻走，因为你踩在我的梦上",
        "tip": "Tread /tred/；softly 的 t 轻。"
      }
    ],
    "vocab": [
      {
        "w": "embroidered",
        "ipa": "/ɪmˈbrɔɪdəd/",
        "pos": "adj.",
        "cn": "绣花的",
        "ex": "embroidered cloths",
        "level": "hard"
      },
      {
        "w": "enwrought",
        "ipa": "/ɪnˈrɔːt/",
        "pos": "adj.",
        "cn": "绣入的",
        "ex": "enwrought with golden light",
        "level": "hard"
      },
      {
        "w": "dim",
        "ipa": "/dɪm/",
        "pos": "adj.",
        "cn": "昏暗的",
        "ex": "the dim and the dark cloths",
        "level": "core"
      },
      {
        "w": "spread",
        "ipa": "/spred/",
        "pos": "v.",
        "cn": "铺开",
        "ex": "spread the cloths",
        "level": "core"
      },
      {
        "w": "tread",
        "ipa": "/tred/",
        "pos": "v.",
        "cn": "踩、走",
        "ex": "Tread softly",
        "level": "core"
      },
      {
        "w": "softly",
        "ipa": "/ˈsɒftli/",
        "pos": "adv.",
        "cn": "轻轻地",
        "ex": "Tread softly",
        "level": "core"
      }
    ],
    "grammar": [
      {
        "s": [
          1
        ],
        "t": "Had I 虚拟倒装",
        "body": "Had I the cloths = If I had the cloths，省略 if 后倒装。",
        "ex": "Had I time, I would go."
      },
      {
        "s": [
          6
        ],
        "t": "being + 形容词",
        "body": "I, being poor, have only my dreams：说明原因，语气自嘲。",
        "ex": "She, being shy, said nothing."
      },
      {
        "s": [
          8
        ],
        "t": "because 原因从句",
        "body": "Tread softly because you tread upon my dreams：祈使句 + 原因，收束全诗。",
        "ex": "Speak gently because words hurt."
      }
    ],
    "logic": {
      "flow": [
        {
          "name": "假设",
          "range": "1-4",
          "note": "如果我有天堂的织锦——先给一个不可能的富足。"
        },
        {
          "name": "铺开",
          "range": "5",
          "note": "我会把它铺在你脚下。"
        },
        {
          "name": "转折",
          "range": "6",
          "note": "但我穷，只有梦。"
        },
        {
          "name": "落点",
          "range": "7-8",
          "note": "那就把梦铺在你脚下——请你轻一点。"
        }
      ],
      "devices": [
        {
          "name": "虚实对照",
          "where": "1-5 与 6-8",
          "why": "织锦是虚的，梦是真的；越虚越显得最后一句重。"
        },
        {
          "name": "一句收束",
          "where": "第 8 行",
          "why": "tread softly 把整首诗变成一句请求。"
        }
      ]
    }
  },
  "016": {
    "sentences": [
      {
        "en": "Sigh no more, ladies, sigh no more",
        "zh": "别再叹息，姑娘们，别再叹息",
        "tip": "sigh 的 gh 不发音 /saɪ/。"
      },
      {
        "en": "Men were deceivers ever",
        "zh": "男人从来都是负心人",
        "tip": "deceivers 复数 /dɪˈsiːvəz/；ever = always。"
      },
      {
        "en": "One foot in sea, and one on shore",
        "zh": "一只脚在海里，一只在岸上",
        "tip": "foot in 连读；shore 长音。"
      },
      {
        "en": "To one thing constant never",
        "zh": "对哪一件事都不长久",
        "tip": "constant 重音在前；never 句尾降。"
      },
      {
        "en": "Then sigh not so, but let them go",
        "zh": "那就别叹息，让他们去吧",
        "tip": "sigh not 是古体否定；let them go 连读。"
      },
      {
        "en": "And be you blithe and bonny",
        "zh": "你们只管快活漂亮",
        "tip": "blithe /blaɪð/；bonny /ˈbɒni/。"
      },
      {
        "en": "Coverting all your sounds of woe",
        "zh": "把你们所有的悲声",
        "tip": "converting 原书误作 Coverting；woe /wəʊ/。"
      },
      {
        "en": "Into hey nonny, nonny",
        "zh": "都变成 hey nonny nonny（快乐的调子）",
        "tip": "hey nonny 是无意义的欢快衬词。"
      }
    ],
    "vocab": [
      {
        "w": "sigh",
        "ipa": "/saɪ/",
        "pos": "v.",
        "cn": "叹息",
        "ex": "Sigh no more",
        "level": "core"
      },
      {
        "w": "deceiver",
        "ipa": "/dɪˈsiːvə/",
        "pos": "n.",
        "cn": "骗子、负心人",
        "ex": "Men were deceivers ever",
        "level": "core"
      },
      {
        "w": "constant",
        "ipa": "/ˈkɒnstənt/",
        "pos": "adj.",
        "cn": "忠实的、不变的",
        "ex": "to one thing constant never",
        "level": "core"
      },
      {
        "w": "blithe",
        "ipa": "/blaɪð/",
        "pos": "adj.",
        "cn": "快活的",
        "ex": "be you blithe and bonny",
        "level": "hard"
      },
      {
        "w": "bonny",
        "ipa": "/ˈbɒni/",
        "pos": "adj.",
        "cn": "漂亮的",
        "ex": "blithe and bonny",
        "level": "hard"
      },
      {
        "w": "woe",
        "ipa": "/wəʊ/",
        "pos": "n.",
        "cn": "悲伤",
        "ex": "sounds of woe",
        "level": "core"
      }
    ],
    "grammar": [
      {
        "s": [
          1
        ],
        "t": "祈使句 + 呼语",
        "body": "Sigh no more, ladies：祈使句中间插呼语，是歌谣的口气。",
        "ex": "Come on, everyone, let's go."
      },
      {
        "s": [
          4
        ],
        "t": "否定词后置",
        "body": "To one thing constant never = never constant to one thing，为押韵倒装。",
        "ex": "To nothing loyal ever."
      },
      {
        "s": [
          7
        ],
        "t": "convert A into B",
        "body": "converting all your sounds of woe into hey nonny：把悲声变成欢调。",
        "ex": "Turn tears into laughter."
      }
    ],
    "logic": {
      "flow": [
        {
          "name": "劝止",
          "range": "1",
          "note": "别叹了。"
        },
        {
          "name": "理由",
          "range": "2-4",
          "note": "男人从来不定性——海与岸各一只脚。"
        },
        {
          "name": "新指令",
          "range": "5-6",
          "note": "放他们走，自己快活。"
        },
        {
          "name": "收束",
          "range": "7-8",
          "note": "把悲声换成欢调。"
        }
      ],
      "devices": [
        {
          "name": "叠句",
          "where": "1 行",
          "why": "sigh no more 重复一次，像合唱的副歌。"
        },
        {
          "name": "意象对举",
          "where": "3 行",
          "why": "一脚海一脚岸，把「不忠」画成动作。"
        }
      ]
    }
  }
,
  "011": {
    "sentences": [
      {
        "en": "Now sleeps the crimson petal, now the white;",
        "zh": "现在深红的花瓣睡了，白的也睡了；",
        "tip": "crimson 重音在前 /ˈkrɪmzn/。"
      },
      {
        "en": "Nor waves the cypress in the palace walk;",
        "zh": "宫径上的柏树不再摇动；",
        "tip": "Nor 开头倒装；cypress /ˈsaɪprəs/。"
      },
      {
        "en": "Nor winks the gold fin in the porphyry font:",
        "zh": "斑岩池里的金鱼不再闪动：",
        "tip": "porphyry /ˈpɔːfəri/ 斑岩；font 水池。"
      },
      {
        "en": "The firefly wakens: waken thou with me.",
        "zh": "萤火虫醒了：你也醒来，与我同醒。",
        "tip": "waken thou = you waken，古语。"
      },
      {
        "en": "Now droops the milkwhite peacock like a ghost,",
        "zh": "如今乳白的孔雀像幽灵般垂首，",
        "tip": "droops 长音 /druːps/。"
      },
      {
        "en": "And like a ghost she glimmers on to me.",
        "zh": "像幽灵一样，她向我隐隐发光。",
        "tip": "glimmers 重音在前；on to 连读。"
      },
      {
        "en": "Now lies the Earth all Danae to the stars,",
        "zh": "如今大地像达娜厄，向群星敞开，",
        "tip": "Danae /ˈdæneɪiː/，宙斯化金雨相会的神话。"
      },
      {
        "en": "And all thy heart lies open unto me.",
        "zh": "你的心也完全向我敞开。",
        "tip": "thy = your；unto 连读。"
      },
      {
        "en": "Now slides the silent meteor on, and leaves",
        "zh": "如今无声的流星滑过，留下",
        "tip": "meteor /ˈmiːtiə/ 重音在前。"
      },
      {
        "en": "A shining furrow, as thy thoughts in me.",
        "zh": "一道明亮的光痕，如同你的思绪留在我心里。",
        "tip": "furrow /ˈfʌrəʊ/ 沟痕。"
      },
      {
        "en": "Now folds the lily all her sweetness up,",
        "zh": "如今百合把她所有的芬芳收拢，",
        "tip": "folds up 收拢；sweetness 尾音轻。"
      },
      {
        "en": "And slips into the bosom of the lake:",
        "zh": "滑入湖的怀抱：",
        "tip": "bosom /ˈbʊzəm/。"
      },
      {
        "en": "So fold thyself, my dearest, thou, and slip",
        "zh": "那你也这样收拢自己，我最亲爱的，滑入",
        "tip": "thyself 古语；dearest 重音在前。"
      },
      {
        "en": "Into my bosom and be lost in me.",
        "zh": "我的怀抱，在我里面消失。",
        "tip": "be lost in 连读，最后降调。"
      }
    ],
    "vocab": [
      {
        "w": "crimson",
        "ipa": "/ˈkrɪmzn/",
        "pos": "adj.",
        "cn": "深红的",
        "ex": "the crimson petal",
        "level": "core"
      },
      {
        "w": "cypress",
        "ipa": "/ˈsaɪprəs/",
        "pos": "n.",
        "cn": "柏树",
        "ex": "the cypress in the palace walk",
        "level": "hard"
      },
      {
        "w": "porphyry",
        "ipa": "/ˈpɔːfəri/",
        "pos": "n.",
        "cn": "斑岩",
        "ex": "the porphyry font",
        "level": "hard"
      },
      {
        "w": "droop",
        "ipa": "/druːp/",
        "pos": "v.",
        "cn": "低垂",
        "ex": "droops the milkwhite peacock",
        "level": "hard"
      },
      {
        "w": "glimmer",
        "ipa": "/ˈɡlɪmə/",
        "pos": "v.",
        "cn": "隐约发光",
        "ex": "she glimmers on to me",
        "level": "core"
      },
      {
        "w": "meteor",
        "ipa": "/ˈmiːtiə/",
        "pos": "n.",
        "cn": "流星",
        "ex": "the silent meteor",
        "level": "core"
      },
      {
        "w": "furrow",
        "ipa": "/ˈfʌrəʊ/",
        "pos": "n.",
        "cn": "沟痕",
        "ex": "a shining furrow",
        "level": "hard"
      },
      {
        "w": "bosom",
        "ipa": "/ˈbʊzəm/",
        "pos": "n.",
        "cn": "怀抱",
        "ex": "into the bosom of the lake",
        "level": "hard"
      }
    ],
    "grammar": [
      {
        "s": [
          2,
          3
        ],
        "t": "Nor 倒装",
        "body": "Nor waves the cypress…：否定词开头主谓倒装，等于 The cypress does not wave。",
        "ex": "Nor did he speak."
      },
      {
        "s": [
          4
        ],
        "t": "古语 thou",
        "body": "waken thou with me = you waken with me。",
        "ex": "Waken thou, my friend."
      },
      {
        "s": [
          13
        ],
        "t": "祈使 + and",
        "body": "fold…, and slip…：两个祈使句连用，语速连贯。",
        "ex": "Fold it up and put it away."
      }
    ],
    "logic": {
      "flow": [
        {
          "name": "静",
          "range": "1-3",
          "note": "花睡、柏树不摇、金鱼不动。"
        },
        {
          "name": "醒",
          "range": "4",
          "note": "萤火虫醒了，于是「你也醒」。"
        },
        {
          "name": "近",
          "range": "5-8",
          "note": "孔雀、流星、大地敞开。"
        },
        {
          "name": "合",
          "range": "9-14",
          "note": "百合入湖，你也滑进我怀里。"
        }
      ],
      "devices": [
        {
          "name": "排比",
          "where": "1、2、3、5、7、9、11 行",
          "why": "六个 Now，把时间切成连续瞬间。"
        },
        {
          "name": "双线并行",
          "where": "全诗",
          "why": "自然动一下，爱人的心就靠近一步。"
        }
      ]
    }
  },
  "013": {
    "sentences": [
      {
        "en": "If music be the food of love, play on,",
        "zh": "如果音乐是爱情的食粮，那就奏下去，",
        "tip": "If…be 是虚拟式，等于 If music is。"
      },
      {
        "en": "Give me excess of it; that, surfeiting,",
        "zh": "给我过量；那样，饱足之后，",
        "tip": "excess 重音在 cess；surfeiting 过度饱食。"
      },
      {
        "en": "The appetite may sicken, and so die.",
        "zh": "食欲或许会厌倦，就此死去。",
        "tip": "appetite 重音在前；sicken 变厌恶。"
      },
      {
        "en": "That strain again—it had a dying fall;",
        "zh": "再来那支曲子——它有个渐弱的收尾；",
        "tip": "strain 旋律；dying fall 渐弱收束。"
      },
      {
        "en": "O, it came o'er my ear like the sweet south,",
        "zh": "啊，它飘进我耳里，像甜美的南风，",
        "tip": "o'er = over，一个音节。"
      },
      {
        "en": "That breathes upon a bank of violets,",
        "zh": "吹拂在一片紫罗兰上，",
        "tip": "breathes upon 连读；violets 三音节。"
      },
      {
        "en": "Stealing and giving odour.",
        "zh": "偷走香气又留下香气。",
        "tip": "stealing 与 giving 对举；odour /ˈəʊdə/。"
      },
      {
        "en": "Enough, no more.",
        "zh": "够了，不要了。",
        "tip": "两个短句，中间停半拍。"
      },
      {
        "en": "'Tis not so sweet now as it was before.",
        "zh": "现在它不如刚才那样甜了。",
        "tip": "'Tis = it is；before 结尾降。"
      },
      {
        "en": "O spirit of love!",
        "zh": "爱之神啊！",
        "tip": "呼语，尾音上扬。"
      },
      {
        "en": "How quick and fresh art thou,",
        "zh": "你多么迅捷、多么新鲜，",
        "tip": "art thou = are you。"
      },
      {
        "en": "That, notwithstanding thy capacity",
        "zh": "尽管你的容量",
        "tip": "notwithstanding 尽管，重音在 stand。"
      },
      {
        "en": "Receiveth as the sea, nought enters there,",
        "zh": "像海一样能容纳，却没有什么东西进来，",
        "tip": "receiveth = receives；nought = nothing。"
      },
      {
        "en": "Of what validity and pitch soe'er,",
        "zh": "无论它多么有价值、多么高的调子，",
        "tip": "soe'er = soever，无论怎样。"
      },
      {
        "en": "But falls into abatement and low price,",
        "zh": "不会贬值和跌落，",
        "tip": "abatement 减轻、贬值。"
      },
      {
        "en": "Even in a minute: so full of shapes is fancy",
        "zh": "哪怕只一分钟：幻想如此充满形象，",
        "tip": "倒装：fancy is so full of shapes。"
      },
      {
        "en": "That it alone is high fantastical.",
        "zh": "以至于它本身就是最奇妙的东西。",
        "tip": "fantastical 幻想的、奇异的。"
      }
    ],
    "vocab": [
      {
        "w": "surfeit",
        "ipa": "/ˈsɜːfɪt/",
        "pos": "v.",
        "cn": "过度饱食",
        "ex": "surfeiting, the appetite may sicken",
        "level": "hard"
      },
      {
        "w": "strain",
        "ipa": "/streɪn/",
        "pos": "n.",
        "cn": "旋律、曲调",
        "ex": "That strain again",
        "level": "core"
      },
      {
        "w": "odour",
        "ipa": "/ˈəʊdə/",
        "pos": "n.",
        "cn": "气味、香气",
        "ex": "stealing and giving odour",
        "level": "core"
      },
      {
        "w": "capacity",
        "ipa": "/kəˈpæsəti/",
        "pos": "n.",
        "cn": "容量",
        "ex": "thy capacity receiveth as the sea",
        "level": "core"
      },
      {
        "w": "abatement",
        "ipa": "/əˈbeɪtmənt/",
        "pos": "n.",
        "cn": "减弱、贬值",
        "ex": "falls into abatement",
        "level": "hard"
      },
      {
        "w": "fancy",
        "ipa": "/ˈfænsi/",
        "pos": "n.",
        "cn": "幻想",
        "ex": "so full of shapes is fancy",
        "level": "core"
      },
      {
        "w": "fantastical",
        "ipa": "/fænˈtæstɪkl/",
        "pos": "adj.",
        "cn": "奇异的、幻想的",
        "ex": "high fantastical",
        "level": "hard"
      }
    ],
    "grammar": [
      {
        "s": [
          1
        ],
        "t": "虚拟式 be",
        "body": "If music be the food of love：if 从句用 be 原形，古雅且带假设语气。",
        "ex": "If it be true, tell me."
      },
      {
        "s": [
          2
        ],
        "t": "that 引导结果",
        "body": "that, surfeiting, the appetite may sicken：that 引出结果，「以至于」。",
        "ex": "Speak louder, that all may hear."
      },
      {
        "s": [
          16
        ],
        "t": "so + adj + that 倒装",
        "body": "so full of shapes is fancy that…：正常语序 fancy is so full of shapes that…。",
        "ex": "So loud was the music that we left."
      }
    ],
    "logic": {
      "flow": [
        {
          "name": "要求",
          "range": "1-3",
          "note": "把音乐当食粮，还要过量——用「撑死」来止住爱。"
        },
        {
          "name": "回味",
          "range": "4-7",
          "note": "那支曲子像南风吹过紫罗兰，偷香又留香。"
        },
        {
          "name": "反转",
          "range": "8-11",
          "note": "够了——现在不甜了。爱变得太快。"
        },
        {
          "name": "感叹",
          "range": "12-17",
          "note": "爱像海，什么都装得下，却什么都留不住。"
        }
      ],
      "devices": [
        {
          "name": "通感",
          "where": "5-7 行",
          "why": "音乐被写成风、写成气味，听觉变嗅觉。"
        },
        {
          "name": "急转",
          "where": "第 8 行",
          "why": "Enough, no more. 三个词把情绪截断。"
        }
      ]
    }
  },
  "014": {
    "sentences": [
      {
        "en": "Love is like the wild rose-briar,",
        "zh": "爱情像野蔷薇，",
        "tip": "briar /ˈbraɪə/ 荆棘。"
      },
      {
        "en": "Friendship like the holly-tree.",
        "zh": "友谊像冬青树。",
        "tip": "holly /ˈhɒli/；省略了 is。"
      },
      {
        "en": "The holly is dark when the rose-briar blooms,",
        "zh": "蔷薇盛开时冬青是暗的，",
        "tip": "blooms 结尾 /mz/。"
      },
      {
        "en": "But which will bloom most constantly?",
        "zh": "但谁会开得更长久？",
        "tip": "constantly 重音在前。"
      },
      {
        "en": "The wild rose-briar is sweet in spring,",
        "zh": "野蔷薇在春天甜美，",
        "tip": "sweet in 连读。"
      },
      {
        "en": "Its summer blossoms scent the air;",
        "zh": "夏日花朵香透空气；",
        "tip": "blossoms /ˈblɒsəmz/；scent 的 sc 发 /s/。"
      },
      {
        "en": "Yet wait till winter comes again,",
        "zh": "可等到冬天再来，",
        "tip": "till winter 连读。"
      },
      {
        "en": "And who will call the wild-briar fair?",
        "zh": "谁还会说野蔷薇美？",
        "tip": "fair 在此是「美」。"
      },
      {
        "en": "Then, scorn the silly rose-wreath now,",
        "zh": "那么，现在就嘲笑那愚蠢的玫瑰花环吧，",
        "tip": "scorn 轻蔑；wreath /riːθ/。"
      },
      {
        "en": "And deck thee with holly's sheen,",
        "zh": "用冬青的光泽装扮自己，",
        "tip": "deck thee = dress yourself；sheen 光泽。"
      },
      {
        "en": "That, when December blights thy brow,",
        "zh": "这样当十二月摧残你的额头时，",
        "tip": "blights 使枯萎；thy = your。"
      },
      {
        "en": "He may still leave thy garland green.",
        "zh": "它仍会留给你绿色的花冠。",
        "tip": "garland 花环；green 收尾。"
      }
    ],
    "vocab": [
      {
        "w": "briar",
        "ipa": "/ˈbraɪə/",
        "pos": "n.",
        "cn": "荆棘、野蔷薇",
        "ex": "the wild rose-briar",
        "level": "hard"
      },
      {
        "w": "holly",
        "ipa": "/ˈhɒli/",
        "pos": "n.",
        "cn": "冬青",
        "ex": "Friendship like the holly-tree",
        "level": "core"
      },
      {
        "w": "bloom",
        "ipa": "/bluːm/",
        "pos": "v.",
        "cn": "开花",
        "ex": "which will bloom most constantly",
        "level": "core"
      },
      {
        "w": "blossom",
        "ipa": "/ˈblɒsəm/",
        "pos": "n.",
        "cn": "花",
        "ex": "its summer blossoms",
        "level": "core"
      },
      {
        "w": "scorn",
        "ipa": "/skɔːn/",
        "pos": "v.",
        "cn": "轻蔑、嘲笑",
        "ex": "scorn the silly rose-wreath",
        "level": "hard"
      },
      {
        "w": "deck",
        "ipa": "/dek/",
        "pos": "v.",
        "cn": "装饰",
        "ex": "deck thee with holly's sheen",
        "level": "hard"
      },
      {
        "w": "blight",
        "ipa": "/blaɪt/",
        "pos": "v.",
        "cn": "摧残、使枯萎",
        "ex": "December blights thy brow",
        "level": "hard"
      },
      {
        "w": "garland",
        "ipa": "/ˈɡɑːlənd/",
        "pos": "n.",
        "cn": "花环",
        "ex": "thy garland green",
        "level": "core"
      }
    ],
    "grammar": [
      {
        "s": [
          1,
          2
        ],
        "t": "like 表比喻",
        "body": "Love is like…; Friendship like…：第二句省略 is，保持对仗。",
        "ex": "Life is like a river."
      },
      {
        "s": [
          3
        ],
        "t": "when 时间从句",
        "body": "The holly is dark when the rose-briar blooms：用对比写「不同时令」。",
        "ex": "It is quiet when the city sleeps."
      },
      {
        "s": [
          11
        ],
        "t": "that 引导目的",
        "body": "that… he may still leave…：that 引出目的，「以便」。",
        "ex": "Speak up, that all may hear."
      }
    ],
    "logic": {
      "flow": [
        {
          "name": "并列",
          "range": "1-2",
          "note": "爱情与友谊各比作一种植物。"
        },
        {
          "name": "设问",
          "range": "3-4",
          "note": "谁会开得更久？"
        },
        {
          "name": "对照",
          "range": "5-8",
          "note": "蔷薇春天美，冬天就没了。"
        },
        {
          "name": "结论",
          "range": "9-12",
          "note": "所以戴冬青——十二月还绿。"
        }
      ],
      "devices": [
        {
          "name": "植物比喻",
          "where": "全诗",
          "why": "用两种植物的花期，写两种关系的寿命。"
        },
        {
          "name": "反问",
          "where": "第 4、8 行",
          "why": "两次反问，逼读者自己下结论。"
        }
      ]
    }
  }
,
  "009": {
    "sentences": [
      {
        "en": "The sea is calm to-night.",
        "zh": "今夜大海平静。",
        "tip": "to-night 旧拼写，重音在 night。"
      },
      {
        "en": "The tide is full, the moon lies fair",
        "zh": "潮水满，月光美",
        "tip": "tide is full 连读；fair 长音。"
      },
      {
        "en": "Upon the straits; —on the French coast the light",
        "zh": "照在海峡上；——法国海岸的灯火",
        "tip": "straits /streɪts/ 海峡；French coast 连读。"
      },
      {
        "en": "Gleams and is gone; the cliffs of England stand,",
        "zh": "一闪而逝；英格兰的峭壁矗立，",
        "tip": "Gleams and is gone 三词连读。"
      },
      {
        "en": "Glimmering and vast, out in the tranquil bay.",
        "zh": "在宁静的海湾里，隐隐约约、庞大无比。",
        "tip": "Glimmering 重音在前；tranquil /ˈtræŋkwɪl/。"
      },
      {
        "en": "Come to the window, sweet is the night-air!",
        "zh": "到窗边来，夜风多甜！",
        "tip": "sweet is the night-air 是倒装（正常：the night-air is sweet）。"
      },
      {
        "en": "Only, from the long line of spray",
        "zh": "只是，从那长长的浪花线",
        "tip": "line of spray 连读。"
      },
      {
        "en": "Where the sea meets the moon-blanch'd land,",
        "zh": "海水与月光漂白的陆地相接处，",
        "tip": "moon-blanch'd 月光漂白的。"
      },
      {
        "en": "Listen! you hear the grating roar",
        "zh": "听！你听见那刺耳的轰鸣",
        "tip": "Listen 后停一拍；grating 重音在前。"
      },
      {
        "en": "Of pebbles which the waves draw back, and fling,",
        "zh": "是卵石被浪卷回、又抛起，",
        "tip": "pebbles /ˈpeblz/ 重音在前。"
      },
      {
        "en": "At their return, up the high strand,",
        "zh": "在退回时，抛上高高的海滩，",
        "tip": "strand 海滩；high 长音。"
      },
      {
        "en": "Begin, and cease, and then again begin,",
        "zh": "涌起、停息、再涌起，",
        "tip": "三个动词一口气，节奏要一致。"
      },
      {
        "en": "With tremulous cadence slow, and bring",
        "zh": "以缓慢颤抖的节拍，带来",
        "tip": "tremulous /ˈtremjələs/；cadence 节奏。"
      },
      {
        "en": "The eternal note of sadness in.",
        "zh": "那永恒的悲哀之音。",
        "tip": "eternal 重音在 ter；note of 连读。"
      },
      {
        "en": "Sophocles long ago",
        "zh": "索福克勒斯很久以前",
        "tip": "Sophocles /ˈsɒfəkliːz/。"
      },
      {
        "en": "Heard it on the aegean, and it brought",
        "zh": "在爱琴海边听过它，它把",
        "tip": "Aegean /iːˈdʒiːən/ 爱琴海。"
      },
      {
        "en": "Into his mind the turbid ebb and flow",
        "zh": "人类苦难的浑浊潮汐",
        "tip": "turbid /ˈtɜːbɪd/ 浑浊；ebb and flow 潮汐。"
      },
      {
        "en": "Of human misery; we",
        "zh": "带进他心中；我们",
        "tip": "misery 重音在前。"
      },
      {
        "en": "Find also in the sound a thought,",
        "zh": "也在这声音里听出一种思想，",
        "tip": "Find also 连读。"
      },
      {
        "en": "Hearing it by this distant northern sea",
        "zh": "在这遥远的北方海边听着它",
        "tip": "distant northern 连读。"
      },
      {
        "en": "The Sea of Faith",
        "zh": "信仰之海",
        "tip": "Faith 长音，重读。"
      },
      {
        "en": "Was once, too, at the full, and round earth's shore",
        "zh": "也曾满潮，环绕大地的海岸",
        "tip": "at the full 满潮。"
      },
      {
        "en": "Lay like the folds of a bright girdle furl'd.",
        "zh": "像一条明亮腰带的褶裥。",
        "tip": "girdle /ˈɡɜːdl/ 腰带；furl'd 收起的。"
      },
      {
        "en": "But now I only hear",
        "zh": "可如今我只听见",
        "tip": "But now 转折，放慢。"
      },
      {
        "en": "Its melancholy, long, withdrawing roar,",
        "zh": "它那忧郁、悠长、退去的咆哮，",
        "tip": "melancholy 重音在前；withdrawing 重音在 draw。"
      },
      {
        "en": "Retreating, to the breath",
        "zh": "退向夜风的呼吸，",
        "tip": "Retreating 重音在 treat。"
      },
      {
        "en": "Of the night-wind, down the vast edges drear",
        "zh": "退向那辽阔阴郁的边缘",
        "tip": "drear 阴郁（dreary 的诗体缩略）。"
      },
      {
        "en": "And naked shingles of the world.",
        "zh": "和赤裸的世界卵石滩。",
        "tip": "shingles 卵石滩；world 收住。"
      },
      {
        "en": "Ah, love, let us be true",
        "zh": "啊，爱人，让我们彼此",
        "tip": "Ah, love 是呼语，停半拍。"
      },
      {
        "en": "To one another! for the world, which seems",
        "zh": "真诚相待！因为这世界，看似",
        "tip": "for = because；which 从句开始。"
      },
      {
        "en": "To lie before us like a land of dreams,",
        "zh": "像一片梦境铺在我们面前，",
        "tip": "land of dreams 连读。"
      },
      {
        "en": "So various, so beautiful, so new,",
        "zh": "如此多样、美丽、新鲜，",
        "tip": "三个 so 排比，节奏一致。"
      },
      {
        "en": "Hath really neither joy, nor love, nor light,",
        "zh": "其实既无欢乐，也无爱，也无光，",
        "tip": "Hath = has；neither…nor 排比。"
      },
      {
        "en": "Nor certitude, nor peace, nor help for pain;",
        "zh": "既无确定，也无和平，也无对痛苦的救助；",
        "tip": "certitude /ˈsɜːtɪtjuːd/。"
      },
      {
        "en": "And we are here as on a darkling plain",
        "zh": "我们在这里，像在一片昏暗的平原上",
        "tip": "darkling plain 昏暗平原。"
      },
      {
        "en": "Swept with confused alarms of struggle and flight,",
        "zh": "被挣扎与逃窜的混乱警报席卷，",
        "tip": "Swept with 连读；alarms 结尾 /mz/。"
      },
      {
        "en": "Where ignorant armies clash by night",
        "zh": "无知的大军在黑夜里厮杀",
        "tip": "ignorant /ˈɪɡnərənt/；clash 结尾 /ʃ/。"
      }
    ],
    "vocab": [
      {
        "w": "strait",
        "ipa": "/streɪt/",
        "pos": "n.",
        "cn": "海峡",
        "ex": "upon the straits",
        "level": "hard"
      },
      {
        "w": "gleam",
        "ipa": "/ɡliːm/",
        "pos": "v.",
        "cn": "闪烁",
        "ex": "gleams and is gone",
        "level": "core"
      },
      {
        "w": "tranquil",
        "ipa": "/ˈtræŋkwɪl/",
        "pos": "adj.",
        "cn": "宁静的",
        "ex": "the tranquil bay",
        "level": "hard"
      },
      {
        "w": "pebble",
        "ipa": "/ˈpebl/",
        "pos": "n.",
        "cn": "卵石",
        "ex": "of pebbles which the waves draw back",
        "level": "core"
      },
      {
        "w": "tremulous",
        "ipa": "/ˈtremjələs/",
        "pos": "adj.",
        "cn": "颤抖的",
        "ex": "with tremulous cadence slow",
        "level": "hard"
      },
      {
        "w": "melancholy",
        "ipa": "/ˈmelənkəli/",
        "pos": "n.",
        "cn": "忧郁",
        "ex": "its melancholy, long, withdrawing roar",
        "level": "core"
      },
      {
        "w": "certitude",
        "ipa": "/ˈsɜːtɪtjuːd/",
        "pos": "n.",
        "cn": "确定、确信",
        "ex": "neither certitude, nor peace",
        "level": "hard"
      },
      {
        "w": "ignorant",
        "ipa": "/ˈɪɡnərənt/",
        "pos": "adj.",
        "cn": "无知的",
        "ex": "ignorant armies clash by night",
        "level": "core"
      }
    ],
    "grammar": [
      {
        "s": [
          6
        ],
        "t": "倒装表感叹",
        "body": "sweet is the night-air = the night-air is sweet；形容词提前，像深呼吸。",
        "ex": "How sweet is the morning air!"
      },
      {
        "s": [
          33,
          34
        ],
        "t": "neither…nor…nor 排比",
        "body": "neither joy, nor love, nor light：三重否定，把世界的空说尽。",
        "ex": "Neither money, nor fame, nor luck helped."
      },
      {
        "s": [
          35
        ],
        "t": "as on a darkling plain 比喻",
        "body": "as + 名词短语，把「我们的处境」比成黑夜的平原。",
        "ex": "We stand as on a cliff edge."
      }
    ],
    "logic": {
      "flow": [
        {
          "name": "夜景",
          "range": "1-6",
          "note": "海、月、窗——先给你一个安静的画面。"
        },
        {
          "name": "声音",
          "range": "7-14",
          "note": "浪打卵石，「永恒的悲哀之音」第一次出现。"
        },
        {
          "name": "古人",
          "range": "15-20",
          "note": "索福克勒斯也听过——把个人的感受变成人类的。"
        },
        {
          "name": "退潮",
          "range": "21-28",
          "note": "信仰之海退去，只剩裸露的卵石。"
        },
        {
          "name": "转向爱人",
          "range": "29-37",
          "note": "世界没有爱与光，那我们至少彼此真诚。"
        }
      ],
      "devices": [
        {
          "name": "以景入情",
          "where": "1-8 行",
          "why": "先用六行写景，把读者放进那个窗口。"
        },
        {
          "name": "古今呼应",
          "where": "15-20 行",
          "why": "借用两千年前的耳朵，证明这悲哀是普遍的。"
        }
      ]
    }
  }
,
  "021": {
    "sentences": [
      {
        "en": "Had we but world enough, and time,",
        "zh": "只要我们有无尽的世界和时间，",
        "tip": "Had we = If we had，虚拟倒装。"
      },
      {
        "en": "This coyness, lady, were no crime.",
        "zh": "小姐，这种害羞就不算罪过。",
        "tip": "were no crime 是虚拟式。"
      },
      {
        "en": "We would sit down and think which way",
        "zh": "我们可以坐下，想想该往哪走，",
        "tip": "would 承接上句虚拟。"
      },
      {
        "en": "To walk, and pass our long love's day;",
        "zh": "消磨我们漫长的爱之日；",
        "tip": "love's day 爱之日。"
      },
      {
        "en": "Thou by the Indian Ganges' side",
        "zh": "你可在印度恒河边",
        "tip": "Thou = you；Ganges /ˈɡændʒiːz/。"
      },
      {
        "en": "Shouldst rubies find; I by the tide",
        "zh": "找红宝石；我则在亨伯河的潮边",
        "tip": "Shouldst = should。"
      },
      {
        "en": "Of Humber would complain. I would",
        "zh": "抱怨。我会",
        "tip": "Humber 亨伯河。"
      },
      {
        "en": "Love you ten years before the Flood;",
        "zh": "在洪水之前就爱你十年；",
        "tip": "the Flood 大洪水。"
      },
      {
        "en": "And you should, if you please, refuse",
        "zh": "你若愿意，也可以拒绝",
        "tip": "if you please 插入语。"
      },
      {
        "en": "Till the conversion of the Jews.",
        "zh": "直到犹太人改宗。",
        "tip": "conversion 改宗。"
      },
      {
        "en": "My vegetable love should grow",
        "zh": "我的植物式的爱会生长",
        "tip": "vegetable love 缓慢生长。"
      },
      {
        "en": "Vaster than empires, and more slow.",
        "zh": "比帝国更广大，也更缓慢。",
        "tip": "Vaster 重音在前。"
      },
      {
        "en": "An hundred years should go to praise",
        "zh": "一百年用来赞美",
        "tip": "An hundred 古体。"
      },
      {
        "en": "Thine eyes, and on thy forehead gaze;",
        "zh": "你的眼睛，凝视你的额头；",
        "tip": "Thine = your。"
      },
      {
        "en": "Two hundred to adore each breast,",
        "zh": "两百年崇拜你的每个胸膛，",
        "tip": "adore 重音在后。"
      },
      {
        "en": "But thirty thousand to the rest;",
        "zh": "三万年来爱其余部分；",
        "tip": "the rest 其余。"
      },
      {
        "en": "An age at least to every part,",
        "zh": "每个部位至少一个时代，",
        "tip": "an age 一个时代。"
      },
      {
        "en": "And the last age should show your heart.",
        "zh": "最后一个时代才显露你的心。",
        "tip": "show your heart 才见真心。"
      },
      {
        "en": "For, lady, you deserve this state,",
        "zh": "因为，小姐，你值得这样的礼遇，",
        "tip": "deserve 重音在后。"
      },
      {
        "en": "Nor would I love at lower rate.",
        "zh": "我也不会以更低的价来爱。",
        "tip": "at lower rate 以更低价格。"
      },
      {
        "en": "But at my back I always hear",
        "zh": "但我背后总听见",
        "tip": "But 转折，语速加快。"
      },
      {
        "en": "Time's winged chariot hurrying near;",
        "zh": "时间带翼的战车逼近；",
        "tip": "chariot /ˈtʃæriət/。"
      },
      {
        "en": "And yonder all before us lie",
        "zh": "而在我们前方，横亘着",
        "tip": "yonder 那边；lie 倒装。"
      },
      {
        "en": "Deserts of vast eternity.",
        "zh": "茫茫永恒的大漠。",
        "tip": "eternity 永恒。"
      },
      {
        "en": "Thy beauty shall no more be found,",
        "zh": "你的美将再也找不到，",
        "tip": "shall no more 再也不会。"
      },
      {
        "en": "Nor, in thy marble vault, shall sound",
        "zh": "也不会在你大理石墓穴里回响",
        "tip": "vault /vɔːlt/ 墓穴。"
      },
      {
        "en": "My echoing song; then worms shall try",
        "zh": "我的歌；那时蛆虫会来",
        "tip": "echoing 回响的。"
      },
      {
        "en": "That long preserv'd virginity,",
        "zh": "试探那长期保存的贞洁，",
        "tip": "preserv'd 保存的。"
      },
      {
        "en": "And your quaint honour turn to dust,",
        "zh": "你那讲究的名节化为尘土，",
        "tip": "quaint 古板讲究的。"
      },
      {
        "en": "And into ashes all my lust.",
        "zh": "我所有的欲望化为灰烬。",
        "tip": "lust 欲望。"
      },
      {
        "en": "The grave's a fine and private place,",
        "zh": "坟墓是个精致私密的地方，",
        "tip": "fine and private 反讽。"
      },
      {
        "en": "But none I think do there embrace.",
        "zh": "但我想没人会在那里拥抱。",
        "tip": "embrace 拥抱。"
      },
      {
        "en": "Now therefore, while the youthful hue",
        "zh": "所以现在，趁青春的光泽",
        "tip": "hue 色泽。"
      },
      {
        "en": "Sits on thy skin like morning dew,",
        "zh": "还在你皮肤上像晨露，",
        "tip": "dew /djuː/。"
      },
      {
        "en": "And while thy willing soul transpires",
        "zh": "趁你情愿的灵魂",
        "tip": "transpires 透出。"
      },
      {
        "en": "At every pore with instant fires,",
        "zh": "从每个毛孔透出即时的火焰，",
        "tip": "pore 毛孔。"
      },
      {
        "en": "Now let us sport us while we may;",
        "zh": "现在我们就尽情游戏；",
        "tip": "sport us 古语。"
      },
      {
        "en": "And now, like am'rous birds of prey,",
        "zh": "现在，像情欲的猛禽，",
        "tip": "am'rous = amorous。"
      },
      {
        "en": "Rather at once our time devour,",
        "zh": "宁可一口吞下我们的时间，",
        "tip": "devour 吞食。"
      },
      {
        "en": "Than languish in his slow-chapp'd power.",
        "zh": "也不要在它缓慢的嘴里憔悴。",
        "tip": "languish /ˈlæŋɡwɪʃ/。"
      },
      {
        "en": "Let us roll all our strength, and all",
        "zh": "让我们把所有的力量、所有的",
        "tip": "roll 卷起来。"
      },
      {
        "en": "Our sweetness, up into one ball;",
        "zh": "甜美，卷成一个球；",
        "tip": "ball 球。"
      },
      {
        "en": "And tear our pleasures with rough strife",
        "zh": "用粗暴的争夺撕开我们的快乐，",
        "tip": "strife 争斗。"
      },
      {
        "en": "Thorough the iron gates of life.",
        "zh": "穿过生命的大门。",
        "tip": "Thorough = through。"
      },
      {
        "en": "Thus, though we cannot make our sun",
        "zh": "这样，虽然我们无法让太阳",
        "tip": "Thus 因此。"
      },
      {
        "en": "Stand still, yet we will make him run.",
        "zh": "停下，却能让它奔跑。",
        "tip": "收尾要短促有力。"
      }
    ],
    "vocab": [
      {
        "w": "coy",
        "ipa": "/kɔɪ/",
        "pos": "adj.",
        "cn": "矜持的",
        "ex": "This coyness, lady, were no crime",
        "level": "hard"
      },
      {
        "w": "vast",
        "ipa": "/vɑːst/",
        "pos": "adj.",
        "cn": "辽阔的",
        "ex": "deserts of vast eternity",
        "level": "core"
      },
      {
        "w": "empire",
        "ipa": "/ˈempaɪə/",
        "pos": "n.",
        "cn": "帝国",
        "ex": "vaster than empires",
        "level": "core"
      },
      {
        "w": "chariot",
        "ipa": "/ˈtʃæriət/",
        "pos": "n.",
        "cn": "战车",
        "ex": "Time's winged chariot",
        "level": "hard"
      },
      {
        "w": "vault",
        "ipa": "/vɔːlt/",
        "pos": "n.",
        "cn": "墓穴",
        "ex": "in thy marble vault",
        "level": "hard"
      },
      {
        "w": "languish",
        "ipa": "/ˈlæŋɡwɪʃ/",
        "pos": "v.",
        "cn": "憔悴",
        "ex": "languish in his slow-chapp'd power",
        "level": "hard"
      },
      {
        "w": "strife",
        "ipa": "/straɪf/",
        "pos": "n.",
        "cn": "争斗",
        "ex": "with rough strife",
        "level": "hard"
      },
      {
        "w": "thorough",
        "ipa": "/ˈθʌrə/",
        "pos": "prep.",
        "cn": "穿过",
        "ex": "thorough the iron gates of life",
        "level": "hard"
      }
    ],
    "grammar": [
      {
        "s": [
          1
        ],
        "t": "虚拟倒装 Had we but",
        "body": "Had we but world enough = If we only had world enough；but = only。",
        "ex": "Had I but one wish."
      },
      {
        "s": [
          5,
          6
        ],
        "t": "古语 thou / shouldst",
        "body": "Thou = you；Shouldst = should，诗体古语。",
        "ex": "Thou shouldst be proud."
      },
      {
        "s": [
          39,
          40
        ],
        "t": "rather…than…",
        "body": "Rather at once our time devour, than languish…：宁可……也不愿……。",
        "ex": "I'd rather walk than wait."
      }
    ],
    "logic": {
      "flow": [
        {
          "name": "假设",
          "range": "1-10",
          "note": "如果时间无限，你的矜持就不算罪。"
        },
        {
          "name": "夸张",
          "range": "11-20",
          "note": "用一百年、三万年去赞美。"
        },
        {
          "name": "转折",
          "range": "21-32",
          "note": "但时间带翼的战车在背后。"
        },
        {
          "name": "催促",
          "range": "33-46",
          "note": "趁现在，吞掉时间。"
        }
      ],
      "devices": [
        {
          "name": "三段式",
          "where": "全诗",
          "why": "假设—转折—行动，说服诗的经典结构。"
        },
        {
          "name": "夸张数字",
          "where": "13-18 行",
          "why": "一百年、三万年，用荒谬尺度写紧迫。"
        }
      ]
    }
  }
,
  "022": {
    "sentences": [
      {
        "en": "Wherever I am, there's always Pooh,",
        "zh": "不管我在哪，总有维尼，",
        "tip": "Pooh /puː/，长音。"
      },
      {
        "en": "There's always Pooh and Me.",
        "zh": "总有维尼和我。",
        "tip": "There's always 连读。"
      },
      {
        "en": "Whatever I do, he wants to do,",
        "zh": "不管我做什么，他都想做，",
        "tip": "Whatever 引导让步。"
      },
      {
        "en": "\"Where are you going today?\" says Pooh:",
        "zh": "「你今天去哪？」维尼问：",
        "tip": "going today 连读。"
      },
      {
        "en": "\"Well, that's very odd 'cos I was too.",
        "zh": "「真巧，我也正想去。",
        "tip": "'cos = because，口语缩略。"
      },
      {
        "en": "Let's go together,\" says Pooh, says he.",
        "zh": "我们一起去吧，」维尼说，他说。",
        "tip": "says he 是插入语，重复为了节奏。"
      },
      {
        "en": "\"Let's go together,\" says Pooh.",
        "zh": "「我们一起去吧，」维尼说。",
        "tip": "同一句重复，语气更轻。"
      },
      {
        "en": "\"What's twice eleven?\" I said to Pooh.",
        "zh": "「二乘十一是多少？」我问维尼。",
        "tip": "twice = 两倍。"
      },
      {
        "en": "(\"Twice what?\" said Pooh to Me.)",
        "zh": "（「二乘什么？」维尼问我。）",
        "tip": "括号里是旁白，读轻。"
      },
      {
        "en": "\"I think it ought to be twenty-two.\"",
        "zh": "「我想应该是二十二。」",
        "tip": "ought to 应该。"
      },
      {
        "en": "\"Just what I think myself,\" said Pooh.",
        "zh": "「我也这么想，」维尼说。",
        "tip": "Just what 连读。"
      },
      {
        "en": "\"It wasn't an easy sum to do,",
        "zh": "「这题不容易算，",
        "tip": "sum 算术题。"
      },
      {
        "en": "But that's what it is,\" said Pooh, said he.",
        "zh": "但答案就是这个，」维尼说，他说。",
        "tip": "that's what it is 连读。"
      },
      {
        "en": "\"That's what it is,\" said Pooh.",
        "zh": "「就是这个，」维尼说。",
        "tip": "重复句，读得更轻。"
      },
      {
        "en": "\"Let's look for dragons,\" I said to Pooh.",
        "zh": "「我们去找龙吧，」我对维尼说。",
        "tip": "dragons /ˈdræɡənz/。"
      },
      {
        "en": "\"Yes, let's,\" said Pooh to Me.",
        "zh": "「好啊，走吧，」维尼对我说。",
        "tip": "Yes, let's 连读。"
      },
      {
        "en": "We crossed the river and found a few-",
        "zh": "我们过了河，找到了几条——",
        "tip": "crossed 结尾 /st/。"
      },
      {
        "en": "\"Yes, those are dragons all right,\" said Pooh.",
        "zh": "「没错，那些确实是龙，」维尼说。",
        "tip": "all right 在此是「确实」。"
      },
      {
        "en": "\"As soon as I saw their beaks I knew.",
        "zh": "「我一看到它们的嘴就知道了。",
        "tip": "beaks 鸟嘴。"
      },
      {
        "en": "That's what they are,\" said Pooh, said he.",
        "zh": "就是那个，」维尼说，他说。",
        "tip": "That's what 连读。"
      },
      {
        "en": "\"That's what they are,\" said Pooh.",
        "zh": "「就是那个，」维尼说。",
        "tip": "重复句。"
      },
      {
        "en": "\"Let's frighten the dragons,\" I said to Pooh.",
        "zh": "「我们去吓吓那些龙，」我对维尼说。",
        "tip": "frighten 重音在前。"
      },
      {
        "en": "\"That's right,\" said Pooh to Me.",
        "zh": "「好，」维尼对我说。",
        "tip": "That's right 连读。"
      },
      {
        "en": "\"I'm not afraid,\" I said to Pooh,",
        "zh": "「我不怕，」我对维尼说，",
        "tip": "afraid 重音在后。"
      },
      {
        "en": "And I held his paw and I shouted \"Shoo!",
        "zh": "我握着他的爪子喊「嘘！",
        "tip": "paw /pɔː/ 爪子。"
      },
      {
        "en": "Silly old dragons!\"- and off they flew.",
        "zh": "傻龙！」——它们就飞走了。",
        "tip": "flew 是 fly 的过去式。"
      },
      {
        "en": "\"I wasn't afraid,\" said Pooh, said he,",
        "zh": "「我不怕，」维尼说，他说，",
        "tip": "wasn't 的 t 轻。"
      },
      {
        "en": "\"I'm never afraid with you.\"",
        "zh": "「和你在一起我从来不怕。」",
        "tip": "never 重读。"
      },
      {
        "en": "So wherever I am, there's always Pooh,",
        "zh": "所以不管我在哪，总有维尼，",
        "tip": "与第 1 行呼应。"
      },
      {
        "en": "There's always Pooh and Me.",
        "zh": "总有维尼和我。",
        "tip": "与第 2 行呼应。"
      },
      {
        "en": "\"What would I do?\" I said to Pooh,",
        "zh": "「我该怎么办？」我对维尼说，",
        "tip": "would I 连读。"
      },
      {
        "en": "\"If it wasn't for you,\" and Pooh said: \"True,",
        "zh": "「要是没有你，」维尼说：「真的，",
        "tip": "If it wasn't for you 要不是你。"
      },
      {
        "en": "It isn't much fun for One, but Two,",
        "zh": "一个人没意思，但两个人",
        "tip": "One / Two 大写，指「一个人/两个人」。"
      },
      {
        "en": "Can stick together, says Pooh, says he.",
        "zh": "就能黏在一起，」维尼说，他说。",
        "tip": "stick together 连读。"
      },
      {
        "en": "\"That's how it is,\" says Pooh.",
        "zh": "「就是这样，」维尼说。",
        "tip": "结尾轻收。"
      }
    ],
    "vocab": [
      {
        "w": "odd",
        "ipa": "/ɒd/",
        "pos": "adj.",
        "cn": "奇怪的、巧的",
        "ex": "that's very odd",
        "level": "core"
      },
      {
        "w": "twice",
        "ipa": "/twaɪs/",
        "pos": "adv.",
        "cn": "两倍",
        "ex": "What's twice eleven?",
        "level": "core"
      },
      {
        "w": "sum",
        "ipa": "/sʌm/",
        "pos": "n.",
        "cn": "算术题",
        "ex": "an easy sum to do",
        "level": "core"
      },
      {
        "w": "dragon",
        "ipa": "/ˈdræɡən/",
        "pos": "n.",
        "cn": "龙",
        "ex": "look for dragons",
        "level": "core"
      },
      {
        "w": "beak",
        "ipa": "/biːk/",
        "pos": "n.",
        "cn": "鸟嘴",
        "ex": "as soon as I saw their beaks",
        "level": "hard"
      },
      {
        "w": "paw",
        "ipa": "/pɔː/",
        "pos": "n.",
        "cn": "爪子",
        "ex": "I held his paw",
        "level": "core"
      },
      {
        "w": "frighten",
        "ipa": "/ˈfraɪtn/",
        "pos": "v.",
        "cn": "吓唬",
        "ex": "frighten the dragons",
        "level": "core"
      },
      {
        "w": "stick together",
        "ipa": "/stɪk təˈɡeðə/",
        "pos": "phr.",
        "cn": "黏在一起、互相依靠",
        "ex": "Two can stick together",
        "level": "core"
      }
    ],
    "grammar": [
      {
        "s": [
          3
        ],
        "t": "Whatever 引导让步",
        "body": "Whatever I do, he wants to do：无论我做什么，他都想跟着。",
        "ex": "Whatever you say, I agree."
      },
      {
        "s": [
          9
        ],
        "t": "括号旁白",
        "body": "(\"Twice what?\" said Pooh to Me.)：童书常用括号插一句，语气要轻。",
        "ex": "(He didn't answer.)"
      },
      {
        "s": [
          31,
          32
        ],
        "t": "If it wasn't for you",
        "body": "要不是你：虚拟条件，省略主句，直接接「真的」。",
        "ex": "If it wasn't for you, I'd have quit."
      }
    ],
    "logic": {
      "flow": [
        {
          "name": "总起",
          "range": "1-2",
          "note": "不管在哪，总有维尼。"
        },
        {
          "name": "算数",
          "range": "8-14",
          "note": "一道算错的题，两个人却都满意。"
        },
        {
          "name": "冒险",
          "range": "15-28",
          "note": "找龙、吓龙——其实什么都没做，但很勇敢。"
        },
        {
          "name": "收束",
          "range": "29-35",
          "note": "重复开头，落在「两个人比一个人好」。"
        }
      ],
      "devices": [
        {
          "name": "重复句",
          "where": "2、7、14、21、30 行",
          "why": "同一句反复出现，像孩子的口头禅。"
        },
        {
          "name": "天真视角",
          "where": "第 9-11 行",
          "why": "二乘十一算成二十二，却一本正经——童趣就在这里。"
        }
      ]
    }
  },
  "019": {
    "sentences": [
      {
        "en": "There is a lady sweet and kind,",
        "zh": "有一位淑女，甜美又温柔，",
        "tip": "kind 与 mind 押韵。"
      },
      {
        "en": "Was never face so pleas'd my mind;",
        "zh": "从没有一张脸让我如此倾心；",
        "tip": "pleas'd = pleased；my mind 我心。"
      },
      {
        "en": "I did but see her passing by,",
        "zh": "我只是见她走过，",
        "tip": "did but see = 只是看见。"
      },
      {
        "en": "And yet I love her till I die.",
        "zh": "却会爱她直到我死。",
        "tip": "till I die 全诗叠句。"
      },
      {
        "en": "Her gesture, motion, and her smiles,",
        "zh": "她的姿态、动作与微笑，",
        "tip": "三个名词并列。"
      },
      {
        "en": "Her wit, her voice, my heart beguiles,",
        "zh": "她的机智、她的声音，迷住我的心，",
        "tip": "beguiles /bɪˈɡaɪlz/ 迷惑。"
      },
      {
        "en": "Beguiles my heart, I know not why,",
        "zh": "迷住我的心，不知为何，",
        "tip": "I know not why = I don't know why。"
      },
      {
        "en": "And yet I love her till I die.",
        "zh": "却会爱她直到我死。",
        "tip": "叠句，语气加重。"
      },
      {
        "en": "Her free behaviour, winning looks,",
        "zh": "她大方的举止、动人的神情，",
        "tip": "behaviour 英式拼写。"
      },
      {
        "en": "Will make a lawyer burn his books;",
        "zh": "会让律师烧掉他的书；",
        "tip": "夸张：连律师都不讲理了。"
      },
      {
        "en": "I touch'd her not, alas! not I,",
        "zh": "我没有碰她，唉！我没有，",
        "tip": "alas /əˈlæs/ 唉。"
      },
      {
        "en": "And yet I love her till I die.",
        "zh": "却会爱她直到我死。",
        "tip": "叠句。"
      },
      {
        "en": "Had I her fast betwixt mine arms,",
        "zh": "若我把她紧紧抱在怀里，",
        "tip": "betwixt = between；mine arms 古语。"
      },
      {
        "en": "Judge you that think such sports were harms,",
        "zh": "你们这些觉得这种事有害的人来评判，",
        "tip": "Judge you 祈使倒装。"
      },
      {
        "en": "Were't any harm? no, no, fie, fie,",
        "zh": "这算有害吗？不，不，呸，呸，",
        "tip": "Were't = were it；fie 表示不屑。"
      },
      {
        "en": "For I will love her till I die.",
        "zh": "因为我愿爱她直到我死。",
        "tip": "For = because。"
      },
      {
        "en": "Should I remain confined there",
        "zh": "若我被困在那里，",
        "tip": "Should I = If I should。"
      },
      {
        "en": "So long as Phoebus in his sphere,",
        "zh": "只要太阳还在它的轨道上，",
        "tip": "Phoebus /ˈfiːbəs/ 太阳神。"
      },
      {
        "en": "I to request, she to deny,",
        "zh": "我求，她拒，",
        "tip": "两个不定式对举。"
      },
      {
        "en": "Yet would I love her till I die.",
        "zh": "我仍愿爱她直到我死。",
        "tip": "Yet 转折。"
      },
      {
        "en": "Cupid is winged and doth range,",
        "zh": "丘比特有翅膀，四处游荡，",
        "tip": "doth = does；range 漫游。"
      },
      {
        "en": "Her country so my love doth change:",
        "zh": "她的国度让我的爱改变：",
        "tip": "so 因此。"
      },
      {
        "en": "But change she earth, or change she sky,",
        "zh": "但随她换地，随她换天，",
        "tip": "虚拟倒装：change she = though she change。"
      },
      {
        "en": "Yet will I love her till I die.",
        "zh": "我仍将爱她直到我死。",
        "tip": "最后一句收住。"
      }
    ],
    "starts": [
      0,
      2.03,
      6.16,
      8.9,
      12.41,
      15.83,
      18.74,
      21.96,
      25.81,
      27.9,
      31.24,
      34.17,
      37.17,
      40.15,
      44.3,
      47.51,
      50.45,
      53.29,
      56.41,
      58.87,
      60.73,
      64.83,
      68.15,
      70.85
    ],
    "vocab": [
      {
        "w": "beguile",
        "ipa": "/bɪˈɡaɪl/",
        "pos": "v.",
        "cn": "迷惑、吸引",
        "ex": "my heart beguiles",
        "level": "hard"
      },
      {
        "w": "wit",
        "ipa": "/wɪt/",
        "pos": "n.",
        "cn": "机智",
        "ex": "Her wit, her voice",
        "level": "core"
      },
      {
        "w": "behaviour",
        "ipa": "/bɪˈheɪvjə/",
        "pos": "n.",
        "cn": "举止",
        "ex": "Her free behaviour",
        "level": "core"
      },
      {
        "w": "betwixt",
        "ipa": "/bɪˈtwɪkst/",
        "pos": "prep.",
        "cn": "在……之间（古）",
        "ex": "betwixt mine arms",
        "level": "hard"
      },
      {
        "w": "fie",
        "ipa": "/faɪ/",
        "pos": "int.",
        "cn": "呸（表不屑）",
        "ex": "no, no, fie, fie",
        "level": "hard"
      },
      {
        "w": "confined",
        "ipa": "/kənˈfaɪnd/",
        "pos": "adj.",
        "cn": "被限制的",
        "ex": "Should I remain confined there",
        "level": "core"
      },
      {
        "w": "range",
        "ipa": "/reɪndʒ/",
        "pos": "v.",
        "cn": "漫游",
        "ex": "Cupid is winged and doth range",
        "level": "core"
      },
      {
        "w": "deny",
        "ipa": "/dɪˈnaɪ/",
        "pos": "v.",
        "cn": "拒绝",
        "ex": "I to request, she to deny",
        "level": "core"
      }
    ],
    "grammar": [
      {
        "s": [
          3
        ],
        "t": "did but see",
        "body": "I did but see her passing by：did 表强调，but = only，「只是看见」。",
        "ex": "I did but touch it."
      },
      {
        "s": [
          15
        ],
        "t": "Were't any harm?",
        "body": "Were't = were it：虚拟条件句的倒装省略 if。",
        "ex": "Were it true, I'd know."
      },
      {
        "s": [
          23
        ],
        "t": "change she earth",
        "body": "But change she earth, or change she sky：虚拟让步，「随她换地换天」。",
        "ex": "Come what may, I'll stay."
      }
    ],
    "logic": {
      "flow": [
        {
          "name": "一见",
          "range": "1-4",
          "note": "只见过一面，却已决定爱到死。"
        },
        {
          "name": "细写",
          "range": "5-12",
          "note": "姿态、声音、神情——越写越具体。"
        },
        {
          "name": "假设",
          "range": "13-20",
          "note": "抱在怀里会怎样？困住会怎样？答案都是「照爱」。"
        },
        {
          "name": "收束",
          "range": "21-24",
          "note": "丘比特会飞，她换国换天，我仍爱。"
        }
      ],
      "devices": [
        {
          "name": "叠句",
          "where": "4、8、12、16、20、24 行",
          "why": "每节都以「till I die」收，像副歌。"
        },
        {
          "name": "夸张",
          "where": "第 10 行",
          "why": "让律师烧书——写爱到不讲道理。"
        }
      ]
    }
  }
,
  "018": {
    "sentences": [
      {
        "en": "Said the Duck to the Kangaroo,",
        "zh": "鸭子对袋鼠说，",
        "tip": "Said the Duck 连读。"
      },
      {
        "en": "'Good gracious! how you hop!",
        "zh": "「天哪！你跳得真好！",
        "tip": "gracious /ˈɡreɪʃəs/；hop 短促。"
      },
      {
        "en": "Over the fields and the water too,",
        "zh": "越过田野，越过水面，",
        "tip": "fields and 连读。"
      },
      {
        "en": "As if you never would stop!",
        "zh": "好像永远不会停！",
        "tip": "As if 连读。"
      },
      {
        "en": "My life is a bore in this nasty pond,",
        "zh": "我在这臭水塘里活得无聊透了，",
        "tip": "bore 无聊；nasty 讨厌的。"
      },
      {
        "en": "And I long to go out in the world beyond!",
        "zh": "我多想出去，到外面的世界看看！",
        "tip": "long to 渴望。"
      },
      {
        "en": "I wish I could hop like you!'",
        "zh": "我要是能像你一样跳就好了！」",
        "tip": "I wish I could 虚拟。"
      },
      {
        "en": "Said the Duck to the Kangaroo.",
        "zh": "鸭子对袋鼠说。",
        "tip": "叠句收尾。"
      },
      {
        "en": "'Please give me a ride on your back!'",
        "zh": "「请让我骑在你背上吧！」",
        "tip": "give me a ride 搭一程。"
      },
      {
        "en": "Said the Duck to the Kangaroo.",
        "zh": "鸭子对袋鼠说。",
        "tip": "叠句。"
      },
      {
        "en": "'I would sit quite still, and say nothing but \"Quack,\"",
        "zh": "「我会坐着一动不动，除了『呱』什么都不说，",
        "tip": "say nothing but 连读。"
      },
      {
        "en": "The whole of the long day through!",
        "zh": "整整一整天！",
        "tip": "the whole of 连读。"
      },
      {
        "en": "And we'd go to the Dee, and the Jelly Bo Lee,",
        "zh": "我们去迪河，去杰利博利，",
        "tip": "Dee 迪河。"
      },
      {
        "en": "Over the land, and over the sea;—",
        "zh": "越过陆地，越过海洋；——",
        "tip": "Over the land 连读。"
      },
      {
        "en": "Please take me a ride! O do!'",
        "zh": "请带我骑一回吧！哦，来吧！」",
        "tip": "O do 祈使加强。"
      },
      {
        "en": "Said the Duck to the Kangaroo.",
        "zh": "鸭子对袋鼠说。",
        "tip": "叠句。"
      },
      {
        "en": "Said the Kangaroo to the Duck,",
        "zh": "袋鼠对鸭子说，",
        "tip": "主语换了。"
      },
      {
        "en": "'This requires some little reflection;",
        "zh": "「这我得稍微想一想；",
        "tip": "reflection 重音在 flec。"
      },
      {
        "en": "Perhaps on the whole it might bring me luck,",
        "zh": "也许总的来说这能给我带来好运，",
        "tip": "on the whole 总的来说。"
      },
      {
        "en": "And there seems but one objection,",
        "zh": "但似乎有一个反对的理由，",
        "tip": "but = only。"
      },
      {
        "en": "Which is, if you'll let me speak so bold,",
        "zh": "那就是，请允许我大胆地说，",
        "tip": "so bold 如此大胆。"
      },
      {
        "en": "Your feet are unpleasantly wet and cold,",
        "zh": "你的脚又湿又冷，让人不舒服，",
        "tip": "unpleasantly 重音在 plea。"
      },
      {
        "en": "And would probably give me the roo-",
        "zh": "很可能会让我得袋鼠——",
        "tip": "roo- 与下一行连读。"
      },
      {
        "en": "Matiz!' said the Kangaroo.",
        "zh": "风湿！」袋鼠说。",
        "tip": "rheumatiz 拆成两行押韵。"
      },
      {
        "en": "Said the Duck, 'As I sate on the rocks,",
        "zh": "鸭子说，「我坐在石头上的时候，",
        "tip": "sate = sat。"
      },
      {
        "en": "I have thought over that completely,",
        "zh": "已经把这事完全想好了，",
        "tip": "thought over 连读。"
      },
      {
        "en": "And I bought four pairs of worsted socks",
        "zh": "我买了四双毛线袜，",
        "tip": "worsted /ˈwʊstɪd/。"
      },
      {
        "en": "Which fit my web-feet neatly.",
        "zh": "正好合我的蹼脚。",
        "tip": "web-feet 蹼足。"
      },
      {
        "en": "And to keep out the cold I've bought a cloak,",
        "zh": "为了防冷，我还买了一件斗篷，",
        "tip": "keep out the cold 挡寒。"
      },
      {
        "en": "And every day a cigar I'll smoke,",
        "zh": "每天我还要抽一支雪茄，",
        "tip": "倒装：I'll smoke a cigar。"
      },
      {
        "en": "All to follow my own dear true",
        "zh": "这一切都是为了追随我亲爱的、真正的",
        "tip": "All to 连读。"
      },
      {
        "en": "Love of a Kangaroo!'",
        "zh": "对袋鼠的爱！」",
        "tip": "Love of 连读。"
      },
      {
        "en": "Said the Kangaroo, 'I'm ready!",
        "zh": "袋鼠说，「我准备好了！",
        "tip": "I'm ready 连读。"
      },
      {
        "en": "All in the moonlight pale;",
        "zh": "在苍白的月光里；",
        "tip": "pale 苍白的。"
      },
      {
        "en": "But to balance me well, dear Duck, sit steady!",
        "zh": "但为了平衡，亲爱的鸭子，坐稳了！",
        "tip": "steady 稳。"
      },
      {
        "en": "And quite at the end of my tail!'",
        "zh": "就坐在我尾巴的最末端！」",
        "tip": "at the end 连读。"
      },
      {
        "en": "So away they went with a hop and a bound,",
        "zh": "于是它们一跳一跃地出发了，",
        "tip": "bound 跳跃。"
      },
      {
        "en": "And they hopped the whole world three times round;",
        "zh": "它们绕着整个世界跳了三圈；",
        "tip": "three times round 连读。"
      },
      {
        "en": "And who so happy,—O who,",
        "zh": "还有谁这么快乐——哦，是谁，",
        "tip": "O who 感叹。"
      },
      {
        "en": "As the Duck and the Kangaroo?",
        "zh": "像鸭子和袋鼠？",
        "tip": "问句，句尾上扬。"
      }
    ],
    "vocab": [
      {
        "w": "gracious",
        "ipa": "/ˈɡreɪʃəs/",
        "pos": "int.",
        "cn": "天哪（感叹）",
        "ex": "Good gracious!",
        "level": "core"
      },
      {
        "w": "bore",
        "ipa": "/bɔː/",
        "pos": "n.",
        "cn": "无聊的事",
        "ex": "My life is a bore",
        "level": "core"
      },
      {
        "w": "nasty",
        "ipa": "/ˈnɑːsti/",
        "pos": "adj.",
        "cn": "糟糕的",
        "ex": "this nasty pond",
        "level": "core"
      },
      {
        "w": "reflection",
        "ipa": "/rɪˈflekʃn/",
        "pos": "n.",
        "cn": "思考",
        "ex": "requires some little reflection",
        "level": "core"
      },
      {
        "w": "objection",
        "ipa": "/əbˈdʒekʃn/",
        "pos": "n.",
        "cn": "反对",
        "ex": "there seems but one objection",
        "level": "core"
      },
      {
        "w": "worsted",
        "ipa": "/ˈwʊstɪd/",
        "pos": "adj.",
        "cn": "毛线的",
        "ex": "four pairs of worsted socks",
        "level": "hard"
      },
      {
        "w": "cloak",
        "ipa": "/kləʊk/",
        "pos": "n.",
        "cn": "斗篷",
        "ex": "I've bought a cloak",
        "level": "core"
      },
      {
        "w": "bound",
        "ipa": "/baʊnd/",
        "pos": "n.",
        "cn": "跳跃",
        "ex": "with a hop and a bound",
        "level": "hard"
      }
    ],
    "grammar": [
      {
        "s": [
          7
        ],
        "t": "I wish I could",
        "body": "wish + 过去式，表示与现在相反的愿望。",
        "ex": "I wish I could fly."
      },
      {
        "s": [
          11
        ],
        "t": "would 表意愿",
        "body": "I would sit quite still：would 表示「愿意」，不是过去时。",
        "ex": "I would sit there all day."
      },
      {
        "s": [
          23
        ],
        "t": "拆词押韵",
        "body": "roo- / Matiz 拆成两行是为了押韵，读的时候要连起来。",
        "ex": "（英语诗歌常见手法）"
      }
    ],
    "logic": {
      "flow": [
        {
          "name": "请求",
          "range": "1-8",
          "note": "鸭子羡慕袋鼠，先夸再求。"
        },
        {
          "name": "加码",
          "range": "9-16",
          "note": "保证安静、说好路线。"
        },
        {
          "name": "顾虑",
          "range": "17-24",
          "note": "袋鼠担心鸭子的湿脚害它风湿。"
        },
        {
          "name": "解决",
          "range": "25-32",
          "note": "毛袜、斗篷、雪茄——早有准备。"
        },
        {
          "name": "出发",
          "range": "33-40",
          "note": "坐在尾巴尖，跳着环游世界三圈。"
        }
      ],
      "devices": [
        {
          "name": "对唱结构",
          "where": "全诗",
          "why": "Said the Duck / Said the Kangaroo 交替，像童谣对唱。"
        },
        {
          "name": "荒诞细节",
          "where": "27-30 行",
          "why": "毛袜、斗篷、雪茄——越具体越好笑。"
        }
      ]
    }
  }
,
  "006": {
    "sentences": [
      {
        "en": "As I walked out one evening Walking down Bristol Street,",
        "zh": "某天傍晚我出门散步，走在布里斯托街上，",
        "tip": "walked out 连读；Bristol /ˈbrɪstl/。"
      },
      {
        "en": "The crowds upon the pavement",
        "zh": "人行道上的人群",
        "tip": "crowds upon 连读。"
      },
      {
        "en": "Were fields of harvest wheat.",
        "zh": "像一片待收的麦田。",
        "tip": "harvest 重音在前。"
      },
      {
        "en": "And down by the brimming river",
        "zh": "沿着涨满的河边",
        "tip": "brimming 满溢的。"
      },
      {
        "en": "I heard a lover sing Under an arch of the railway:",
        "zh": "我听见一个恋人在铁路拱桥下唱歌：",
        "tip": "arch /ɑːtʃ/ 拱。"
      },
      {
        "en": "\"Love has no ending.",
        "zh": "「爱没有尽头。",
        "tip": "has no 连读。"
      },
      {
        "en": "\"I'll love you, dear, I'll love you",
        "zh": "我会爱你，亲爱的，我会爱你",
        "tip": "I'll 读 /aɪl/。"
      },
      {
        "en": "Till China and Africa meet,",
        "zh": "直到中国和非洲相接，",
        "tip": "China and 连读。"
      },
      {
        "en": "And the river jumps over the mountain",
        "zh": "直到河水跃过高山，",
        "tip": "jumps over 连读。"
      },
      {
        "en": "And the salmon sing in the street,",
        "zh": "直到鲑鱼在街上唱歌，",
        "tip": "salmon /ˈsæmən/，l 不发音。"
      },
      {
        "en": "\"I'll love you till the ocean Is folded and hung up to dry",
        "zh": "我会爱你，直到海洋被折起挂干",
        "tip": "folded 重音在前。"
      },
      {
        "en": "And the seven stars go squawking",
        "zh": "直到北斗七星像鹅一样",
        "tip": "squawking /ˈskwɔːkɪŋ/。"
      },
      {
        "en": "Like geese about the sky.",
        "zh": "在天空嘎嘎叫着飞。",
        "tip": "geese /ɡiːs/ 是 goose 的复数。"
      },
      {
        "en": "\"The years shall run like rabbits,",
        "zh": "岁月会像兔子一样奔跑，",
        "tip": "shall 古雅。"
      },
      {
        "en": "For in my arms I hold",
        "zh": "因为在我怀里，我抱着",
        "tip": "For = because。"
      },
      {
        "en": "The Flower of the Ages,",
        "zh": "时代的鲜花，",
        "tip": "Ages 大写，指「时代」。"
      },
      {
        "en": "And the first love of the world.\"",
        "zh": "和这世界的初恋。」",
        "tip": "first love 连读。"
      },
      {
        "en": "But all the clocks in the city",
        "zh": "但城里所有的钟",
        "tip": "clocks in 连读。"
      },
      {
        "en": "Began to whirr and chime:",
        "zh": "开始嗡嗡作响、敲响：",
        "tip": "whirr /wɜː/；chime /tʃaɪm/。"
      },
      {
        "en": "\"O let not Time deceive you, You cannot conquer Time.",
        "zh": "「哦，别让时间骗了你，你战胜不了时间。",
        "tip": "deceive 重音在后；conquer /ˈkɒŋkə/。"
      },
      {
        "en": "\"In the burrows of the Nightmare",
        "zh": "在梦魇的洞穴里",
        "tip": "burrow 洞穴。"
      },
      {
        "en": "Where Justice naked is,",
        "zh": "正义赤裸着身子，",
        "tip": "倒装：where Justice is naked。"
      },
      {
        "en": "Time watches from the shadow",
        "zh": "时间在阴影里窥视",
        "tip": "watches 结尾 /ɪz/。"
      },
      {
        "en": "And coughs when you would kiss.",
        "zh": "在你要亲吻时咳嗽。",
        "tip": "coughs /kɒfs/。"
      },
      {
        "en": "\"In headaches and in worry",
        "zh": "在头痛与忧虑中",
        "tip": "headaches 复数 /z/。"
      },
      {
        "en": "Vaguely life leaks away,",
        "zh": "生命悄悄漏走，",
        "tip": "vaguely /ˈveɪɡli/。"
      },
      {
        "en": "And Time will have his fancy",
        "zh": "时间会遂他的心意",
        "tip": "fancy 心意、幻想。"
      },
      {
        "en": "To-morrow or to-day.",
        "zh": "明天，或今天。",
        "tip": "to-morrow 旧拼写。"
      }
    ],
    "vocab": [
      {
        "w": "brimming",
        "ipa": "/ˈbrɪmɪŋ/",
        "pos": "adj.",
        "cn": "满溢的",
        "ex": "the brimming river",
        "level": "hard"
      },
      {
        "w": "arch",
        "ipa": "/ɑːtʃ/",
        "pos": "n.",
        "cn": "拱门",
        "ex": "under an arch of the railway",
        "level": "core"
      },
      {
        "w": "salmon",
        "ipa": "/ˈsæmən/",
        "pos": "n.",
        "cn": "鲑鱼",
        "ex": "the salmon sing",
        "level": "core"
      },
      {
        "w": "squawk",
        "ipa": "/skwɔːk/",
        "pos": "v.",
        "cn": "嘎嘎叫",
        "ex": "go squawking like geese",
        "level": "hard"
      },
      {
        "w": "chime",
        "ipa": "/tʃaɪm/",
        "pos": "v.",
        "cn": "敲钟",
        "ex": "began to whirr and chime",
        "level": "core"
      },
      {
        "w": "deceive",
        "ipa": "/dɪˈsiːv/",
        "pos": "v.",
        "cn": "欺骗",
        "ex": "let not Time deceive you",
        "level": "core"
      },
      {
        "w": "burrow",
        "ipa": "/ˈbʌrəʊ/",
        "pos": "n.",
        "cn": "洞穴",
        "ex": "in the burrows of the Nightmare",
        "level": "hard"
      },
      {
        "w": "vaguely",
        "ipa": "/ˈveɪɡli/",
        "pos": "adv.",
        "cn": "隐约地",
        "ex": "vaguely life leaks away",
        "level": "core"
      }
    ],
    "grammar": [
      {
        "s": [
          1
        ],
        "t": "分词短语作状语",
        "body": "Walking down Bristol Street：现在分词说明「走」的方式/伴随。",
        "ex": "I walked home, thinking of you."
      },
      {
        "s": [
          20
        ],
        "t": "祈使句 + 否定",
        "body": "O let not Time deceive you = don't let Time deceive you，古雅倒装。",
        "ex": "Let not fear stop you."
      },
      {
        "s": [
          22
        ],
        "t": "倒装",
        "body": "Where Justice naked is = where Justice is naked，为了押韵。",
        "ex": "A place where silence deep is."
      }
    ],
    "logic": {
      "flow": [
        {
          "name": "街景",
          "range": "1-5",
          "note": "傍晚、人群、河——一个普通的城市夜晚。"
        },
        {
          "name": "恋人的誓言",
          "range": "6-17",
          "note": "夸张到荒谬：中国与非洲相接、鲑鱼在街上唱歌。"
        },
        {
          "name": "钟声打断",
          "range": "18-20",
          "note": "城市的钟开口，把誓言按住。"
        },
        {
          "name": "时间的说辞",
          "range": "21-52",
          "note": "梦魇、头痛、冰川、沙漠——时间一件件列举。"
        },
        {
          "name": "收尾",
          "range": "53-56",
          "note": "恋人走了，钟停了，河水照流。"
        }
      ],
      "devices": [
        {
          "name": "对比",
          "where": "6-17 vs 18-20",
          "why": "恋人说「永远」，钟说「你赢不了时间」。"
        },
        {
          "name": "超现实意象",
          "where": "21-44 行",
          "why": "冰川敲橱柜、沙漠在床上叹息——时间让世界错位。"
        }
      ]
    }
  },
  "024": {
    "sentences": [
      {
        "en": "\"Into many a green valley",
        "zh": "飘进许多翠绿的山谷",
        "tip": "many a 是文雅说法，= many。"
      },
      {
        "en": "Drifts the appalling snow;",
        "zh": "是骇人的雪；",
        "tip": "appalling 重音在 pall。"
      },
      {
        "en": "Time breaks the threaded dances",
        "zh": "时间打断那穿线的舞蹈",
        "tip": "threaded 串起来的。"
      },
      {
        "en": "And the diver's brilliant bow.",
        "zh": "和跳水者漂亮的鞠躬。",
        "tip": "diver's 连读。"
      },
      {
        "en": "\"O plunge your hands in water,",
        "zh": "哦，把双手浸入水中，",
        "tip": "plunge /plʌndʒ/。"
      },
      {
        "en": "Plunge them in up to the wrist;",
        "zh": "浸到手腕；",
        "tip": "wrist 的 w 不发音。"
      },
      {
        "en": "Stare, stare in the basin",
        "zh": "盯着，盯着盆里",
        "tip": "basin /ˈbeɪsn/。"
      },
      {
        "en": "And wonder what you've missed.",
        "zh": "想想你错过了什么。",
        "tip": "wonder 想知道。"
      },
      {
        "en": "\"The glacier knocks in the cupboard,",
        "zh": "冰河在橱柜里敲门，",
        "tip": "glacier /ˈɡlæsiə/。"
      },
      {
        "en": "The desert sighs in the bed,",
        "zh": "沙漠在床上叹息，",
        "tip": "sighs 的 gh 不发音。"
      },
      {
        "en": "And the crack in the tea-cup opens",
        "zh": "茶杯上的裂缝打开",
        "tip": "crack 裂缝。"
      },
      {
        "en": "A lane to the land of the dead.",
        "zh": "一条通往亡者之地的路。",
        "tip": "lane 小路。"
      },
      {
        "en": "\"Where the beggars raffle the banknotes",
        "zh": "那里乞丐在抽彩分钞票",
        "tip": "raffle 抽彩。"
      },
      {
        "en": "And the Giant is enchanting to Jack,",
        "zh": "巨人对杰克施魔法，",
        "tip": "enchanting 迷人的、施魔的。"
      },
      {
        "en": "And the Lily-white Boy is a Roarer,",
        "zh": "白百合般的少年成了吼叫者，",
        "tip": "Roarer 咆哮者。"
      },
      {
        "en": "And Jill goes down on her back.",
        "zh": "吉尔仰面倒下。",
        "tip": "goes down 倒下。"
      },
      {
        "en": "\"O look, look in the mirror,",
        "zh": "哦看，看那镜子里，",
        "tip": "mirror 重音在前。"
      },
      {
        "en": "O look in your distress;",
        "zh": "哦看你自己的困境；",
        "tip": "distress 痛苦。"
      },
      {
        "en": "Life remains a blessing",
        "zh": "生命仍是祝福",
        "tip": "remains 仍是。"
      },
      {
        "en": "Although you cannot bless.",
        "zh": "尽管你无法赐福。",
        "tip": "bless 与 blessing 同根。"
      },
      {
        "en": "\"O stand, stand at the window",
        "zh": "哦站，站在窗前",
        "tip": "stand at 连读。"
      },
      {
        "en": "As the tears scald and start;",
        "zh": "当泪水烫人地涌出；",
        "tip": "scald /skɔːld/ 烫。"
      },
      {
        "en": "You shall love your crooked neighbour",
        "zh": "你要爱你那歪斜的邻人",
        "tip": "crooked /ˈkrʊkɪd/。"
      },
      {
        "en": "With your crooked heart.\"",
        "zh": "用你那歪斜的心。」",
        "tip": "收尾降调。"
      },
      {
        "en": "It was late, late in the evening,",
        "zh": "夜深了，很深的夜里，",
        "tip": "late 重复，放慢。"
      },
      {
        "en": "The lovers they were gone;",
        "zh": "恋人们都走了；",
        "tip": "they 是同位语，读轻。"
      },
      {
        "en": "The clocks had ceased their chiming,",
        "zh": "钟已停止敲响，",
        "tip": "ceased /siːst/。"
      },
      {
        "en": "And the deep river ran on.",
        "zh": "而深深的河水继续流淌。",
        "tip": "ran on 连读，收住。"
      }
    ],
    "vocab": [
      {
        "w": "appalling",
        "ipa": "/əˈpɔːlɪŋ/",
        "pos": "adj.",
        "cn": "骇人的",
        "ex": "the appalling snow",
        "level": "hard"
      },
      {
        "w": "plunge",
        "ipa": "/plʌndʒ/",
        "pos": "v.",
        "cn": "浸入",
        "ex": "plunge your hands in water",
        "level": "core"
      },
      {
        "w": "basin",
        "ipa": "/ˈbeɪsn/",
        "pos": "n.",
        "cn": "盆",
        "ex": "stare in the basin",
        "level": "core"
      },
      {
        "w": "glacier",
        "ipa": "/ˈɡlæsiə/",
        "pos": "n.",
        "cn": "冰川",
        "ex": "the glacier knocks",
        "level": "hard"
      },
      {
        "w": "raffle",
        "ipa": "/ˈræfl/",
        "pos": "v.",
        "cn": "抽彩",
        "ex": "the beggars raffle the banknotes",
        "level": "hard"
      },
      {
        "w": "distress",
        "ipa": "/dɪˈstres/",
        "pos": "n.",
        "cn": "痛苦、困境",
        "ex": "look in your distress",
        "level": "core"
      },
      {
        "w": "crooked",
        "ipa": "/ˈkrʊkɪd/",
        "pos": "adj.",
        "cn": "歪斜的",
        "ex": "your crooked neighbour",
        "level": "hard"
      },
      {
        "w": "cease",
        "ipa": "/siːs/",
        "pos": "v.",
        "cn": "停止",
        "ex": "the clocks had ceased",
        "level": "core"
      }
    ],
    "grammar": [
      {
        "s": [
          1
        ],
        "t": "倒装",
        "body": "Into many a green valley drifts the snow = the snow drifts into many a green valley。",
        "ex": "Into the room came a stranger."
      },
      {
        "s": [
          21
        ],
        "t": "As 引导时间",
        "body": "As the tears scald and start：as = 当……时，伴随。",
        "ex": "As the sun rose, we left."
      },
      {
        "s": [
          23
        ],
        "t": "shall 表命令",
        "body": "You shall love your crooked neighbour：shall 在此是「必须」。",
        "ex": "You shall not pass."
      }
    ],
    "logic": {
      "flow": [
        {
          "name": "雪与舞",
          "range": "1-4",
          "note": "冰川、雪、被打断的舞。"
        },
        {
          "name": "水中",
          "range": "5-8",
          "note": "把手浸进水里，看自己错过了什么。"
        },
        {
          "name": "错位",
          "range": "9-16",
          "note": "冰川在橱柜、沙漠在床上、茶杯裂开通向死亡。"
        },
        {
          "name": "镜与窗",
          "range": "17-24",
          "note": "照镜、临窗，最后落在「爱你的邻人」。"
        },
        {
          "name": "收尾",
          "range": "25-28",
          "note": "夜深、人散、钟停、河水仍在流。"
        }
      ],
      "devices": [
        {
          "name": "超现实并置",
          "where": "9-16 行",
          "why": "把不可能的物象放进日常房间，制造不安。"
        },
        {
          "name": "环形结构",
          "where": "1 与 28 行",
          "why": "以「散步」开始，以「河水流淌」结束，时间仍在走。"
        }
      ]
    }
  }
,
  "020": {
    "sentences": [
      {
        "en": "There is no woman's sides",
        "zh": "女人的身体",
        "tip": "woman's 连读。"
      },
      {
        "en": "Can bide the beating of so strong a passion",
        "zh": "承受不住爱情给我心的那样强烈的搏动",
        "tip": "bide /baɪd/ 忍受。"
      },
      {
        "en": "As love doth give my heart; no woman's heart",
        "zh": "因为爱情给我的心如此强烈；女人的心",
        "tip": "doth = does。"
      },
      {
        "en": "So big, to hold so much; they lack retention.",
        "zh": "没有那么大，装不下这么多；她们缺乏持久的容量。",
        "tip": "retention 持久力。"
      },
      {
        "en": "Alas, their love may be called appetite,",
        "zh": "唉，她们的爱也许可以称为食欲，",
        "tip": "appetite 重音在前。"
      },
      {
        "en": "No motion of the liver, but the palate,",
        "zh": "不是肝火在动，而是味觉在动，",
        "tip": "liver /ˈlɪvə/ 肝；palate 上颚、味觉。"
      },
      {
        "en": "That suffer surfeit, cloyment and revolt;",
        "zh": "会饱腻、厌烦、反胃；",
        "tip": "surfeit /ˈsɜːfɪt/ 过饱。"
      },
      {
        "en": "But mine is all as hungry as the sea,",
        "zh": "但我的爱像饥饿的大海，",
        "tip": "hungry as 连读。"
      },
      {
        "en": "And can digest as much: make no compare",
        "zh": "能消化一切：不要拿",
        "tip": "digest 重音在后。"
      },
      {
        "en": "Between that love a woman can bear me",
        "zh": "一个女人能给我的爱",
        "tip": "bear me 连读。"
      },
      {
        "en": "And that I owe Olivia.",
        "zh": "和我欠奥丽维娅的爱相比。",
        "tip": "Olivia /əˈlɪviə/。"
      },
      {
        "en": "Ay, but I know—",
        "zh": "唉，可是我知道——",
        "tip": "Ay 读 /aɪ/，= yes。"
      },
      {
        "en": "What dost thou know?",
        "zh": "你知道什么？",
        "tip": "dost thou = do you。"
      },
      {
        "en": "Too well what love women to men may owe:",
        "zh": "我太清楚女人对男人能欠下怎样的爱：",
        "tip": "owe 欠。"
      },
      {
        "en": "In faith, they are true of heart as we.",
        "zh": "说实话，她们和我们一样真心。",
        "tip": "In faith = 真的。"
      },
      {
        "en": "My father had a daughter loved a man,",
        "zh": "我父亲有个女儿，爱上了一个男人，",
        "tip": "loved a man 连读。"
      },
      {
        "en": "As it might be, perhaps, were I a woman,",
        "zh": "就像，也许，如果我是女人，",
        "tip": "were I 虚拟倒装。"
      },
      {
        "en": "I should your lordship.",
        "zh": "我也会爱上殿下您。",
        "tip": "lordship 殿下。"
      },
      {
        "en": "And what's her history?",
        "zh": "她的故事呢？",
        "tip": "history 在此是「经历」。"
      },
      {
        "en": "A blank, my lord. She never told her love,",
        "zh": "一片空白，殿下。她从不说出她的爱，",
        "tip": "A blank 一片空白。"
      },
      {
        "en": "But let concealment, like a worm i' the bud,",
        "zh": "只让隐藏，像花苞里的虫，",
        "tip": "concealment 隐藏。"
      },
      {
        "en": "Feed on her damask cheek: she pined in thought,",
        "zh": "啃食她红润的脸颊：她在相思中憔悴，",
        "tip": "damask /ˈdæməsk/ 红润的。"
      },
      {
        "en": "And with a green and yellow melancholy",
        "zh": "带着一种青黄的忧郁",
        "tip": "melancholy 重音在前。"
      },
      {
        "en": "She sat like patience on a monument,",
        "zh": "她像墓碑上的「忍耐」那样坐着，",
        "tip": "monument 纪念碑。"
      },
      {
        "en": "Smiling at grief. Was not this love indeed?",
        "zh": "对着悲伤微笑。这难道不是真爱吗？",
        "tip": "grief 悲伤。"
      },
      {
        "en": "We men may say more, swear more: but indeed",
        "zh": "我们男人说得更多，发誓更多：可事实上",
        "tip": "swear 发誓。"
      },
      {
        "en": "Our shows are more than will; for still we prove",
        "zh": "我们的表演多过意愿；因为我们总是证明",
        "tip": "shows 表演。"
      },
      {
        "en": "Much in our vows, but little in our love.",
        "zh": "誓言很多，爱却很少。",
        "tip": "vows 誓言；收尾降调。"
      }
    ],
    "vocab": [
      {
        "w": "bide",
        "ipa": "/baɪd/",
        "pos": "v.",
        "cn": "忍受",
        "ex": "can bide the beating",
        "level": "hard"
      },
      {
        "w": "retention",
        "ipa": "/rɪˈtenʃn/",
        "pos": "n.",
        "cn": "保持力",
        "ex": "they lack retention",
        "level": "hard"
      },
      {
        "w": "appetite",
        "ipa": "/ˈæpɪtaɪt/",
        "pos": "n.",
        "cn": "食欲",
        "ex": "their love may be called appetite",
        "level": "core"
      },
      {
        "w": "surfeit",
        "ipa": "/ˈsɜːfɪt/",
        "pos": "n.",
        "cn": "过饱",
        "ex": "suffer surfeit, cloyment and revolt",
        "level": "hard"
      },
      {
        "w": "digest",
        "ipa": "/daɪˈdʒest/",
        "pos": "v.",
        "cn": "消化",
        "ex": "can digest as much",
        "level": "core"
      },
      {
        "w": "concealment",
        "ipa": "/kənˈsiːlmənt/",
        "pos": "n.",
        "cn": "隐藏",
        "ex": "let concealment feed on her cheek",
        "level": "hard"
      },
      {
        "w": "melancholy",
        "ipa": "/ˈmelənkəli/",
        "pos": "n.",
        "cn": "忧郁",
        "ex": "a green and yellow melancholy",
        "level": "core"
      },
      {
        "w": "vow",
        "ipa": "/vaʊ/",
        "pos": "n.",
        "cn": "誓言",
        "ex": "much in our vows",
        "level": "core"
      }
    ],
    "grammar": [
      {
        "s": [
          2,
          3
        ],
        "t": "so…as 比较结构",
        "body": "no woman's sides can bide… so strong a passion as love doth give：so…as 把两件事拉到一起比。",
        "ex": "No one is so patient as she is."
      },
      {
        "s": [
          17
        ],
        "t": "虚拟倒装 were I",
        "body": "were I a woman = if I were a woman。",
        "ex": "Were I you, I'd go."
      },
      {
        "s": [
          21
        ],
        "t": "like 引导比喻",
        "body": "like a worm i' the bud：像花苞里的虫，i' = in。",
        "ex": "It grew like a seed in the dark."
      }
    ],
    "logic": {
      "flow": [
        {
          "name": "公爵",
          "range": "1-11",
          "note": "他断言：女人的爱像食欲，装不下太多。"
        },
        {
          "name": "反驳",
          "range": "12-13",
          "note": "薇奥拉只回半句：「可是我知道——」"
        },
        {
          "name": "故事",
          "range": "14-18",
          "note": "她讲父亲女儿的故事，其实是自己。"
        },
        {
          "name": "追问",
          "range": "19",
          "note": "公爵追问，把话头交回去。"
        },
        {
          "name": "独白",
          "range": "20-28",
          "note": "「她从不说出她的爱」——最后落到男人誓言多、爱少。"
        }
      ],
      "devices": [
        {
          "name": "对比",
          "where": "1-11 vs 20-28",
          "why": "公爵说女人爱得浅，薇奥拉用一段沉默的爱反驳。"
        },
        {
          "name": "借故事说自己",
          "where": "16-18 行",
          "why": "「我父亲有个女儿」——她说的其实是自己。"
        }
      ]
    }
  }
,
  "007": {
    "sentences": [
      {
        "n": 1,
        "en": "To the ancient Egyptians, death marked the end of one journey and the beginning of another.",
        "zh": "对古埃及人来说，死亡是一段旅程的结束，也是另一段旅程的开始。",
        "tip": "ancient Egyptians 连读；marked 结尾 /kt/。"
      },
      {
        "n": 2,
        "en": "After death, all ancient Egyptians believed they must leave behind the green fertile farmlands of Egypt and the waters of the Nile to travel to the afterlife.",
        "zh": "死后，所有古埃及人都相信，他们必须离开埃及绿色肥沃的农田和尼罗河水，前往来世。",
        "tip": "fertile /ˈfɜːtaɪl/ 肥沃的。"
      },
      {
        "n": 3,
        "en": "They hoped the afterlife would be a perfect place, resembling the beautiful landscape of Egypt they had left behind.",
        "zh": "他们希望来世是个完美的地方，像他们离开的埃及风景一样美丽。",
        "tip": "resembling 重音在 sem。"
      },
      {
        "n": 4,
        "en": "It was called the Field of Reeds.",
        "zh": "那里叫「芦之原」。",
        "tip": "Field of Reeds 芦之原。"
      },
      {
        "n": 5,
        "en": "But to reach the afterlife, they had to make a dangerous and frightening journey.",
        "zh": "但要到达来世，他们必须走一段危险而可怕的旅程。",
        "tip": "dangerous /ˈdeɪndʒərəs/。"
      },
      {
        "n": 6,
        "en": "Their spirit had to cross the netherworld, the land of the dead ruled by the god Osiris.",
        "zh": "他们的灵魂必须穿过冥界——由奥西里斯神统治的死者之地。",
        "tip": "netherworld 冥界；Osiris /əʊˈsaɪrɪs/。"
      },
      {
        "n": 7,
        "en": "Hail to you, Osiris: turn your face to the west, that you may illumine the two lands with fine gold.",
        "zh": "向您致敬，奥西里斯：请把脸转向西方，好用精金照亮两地。",
        "tip": "Hail to you 连读；illumine 照亮。"
      },
      {
        "n": 8,
        "en": "Those who were asleep stand up to look at you, for to you belong eternity and everlasting.",
        "zh": "那些沉睡的人会站起来看您，因为永恒与不朽都属于您。",
        "tip": "eternity 重音在 ter。"
      },
      {
        "n": 9,
        "en": "The ancient Egyptians believed it was very important to prepare for this journey.",
        "zh": "古埃及人相信，为这段旅程做准备非常重要。",
        "tip": "prepare for 连读。"
      },
      {
        "n": 10,
        "en": "How would they ward off hostile spirits and poisonous snakes?",
        "zh": "他们要怎样挡开敌对的神灵和毒蛇？",
        "tip": "ward off 挡开。"
      },
      {
        "n": 11,
        "en": "How would they avoid burning fire and scalding water?",
        "zh": "他们要怎样避开燃烧的火和滚烫的水？",
        "tip": "scalding /ˈskɔːldɪŋ/ 滚烫的。"
      },
      {
        "n": 12,
        "en": "And why did the monstrous Devourer always look so hungry?",
        "zh": "还有，那个巨大的吞噬者为什么总是看起来那么饿？",
        "tip": "Devourer 吞噬者。"
      },
      {
        "n": 13,
        "en": "When wealthy ancient Egyptians died, their bodies were mummified.",
        "zh": "富有的古埃及人死后，尸体被做成木乃伊。",
        "tip": "mummified 做成木乃伊。"
      },
      {
        "n": 14,
        "en": "The mummy was placed in the tomb with special objects to protect it and to help the dead face the perils of the netherworld.",
        "zh": "木乃伊被放进墓中，陪葬品用来保护它，并帮死者面对冥界的危险。",
        "tip": "perils 危险（文学用语）。"
      },
      {
        "n": 15,
        "en": "One of the objects was a roll of magic spells and pictures, now known as the Book of the Dead.",
        "zh": "其中一件是一卷咒语和图画，就是今天所说的《死者之书》。",
        "tip": "spells 咒语，复数 /z/。"
      },
      {
        "n": 16,
        "en": "The mummy stayed in the tomb, but its ba spirit, in the shape of a bird, could fly away to explore the netherworld.",
        "zh": "木乃伊留在墓里，但它的「巴」灵魂化作鸟形，可以飞出去探索冥界。",
        "tip": "ba spirit 巴灵魂（古埃及概念）。"
      },
      {
        "n": 17,
        "en": "In order to do this, the spirit had to pass through gates guarded by the gods and avoid being caught in their nets.",
        "zh": "为此，灵魂必须穿过由神看守的关卡，还要避免被网捉住。",
        "tip": "guarded 结尾 /ɪd/。"
      },
      {
        "n": 18,
        "en": "They had to battle with snakes and crocodiles and protect themselves against the blood-thirsty monsters.",
        "zh": "他们必须与蛇和鳄鱼搏斗，保护自己不被嗜血的怪物伤害。",
        "tip": "blood-thirsty 嗜血的。"
      },
      {
        "n": 19,
        "en": "The dead person used magic and spells from the Book of the Dead to help them overcome these obstacles.",
        "zh": "死者用《书》里的咒语，帮自己越过这些障碍。",
        "tip": "overcome 重音在 come。"
      },
      {
        "n": 20,
        "en": "At the end of each day, the ba spirit returned to the mummy in the tomb.",
        "zh": "每天结束时，「巴」灵魂会回到墓中的木乃伊身边。",
        "tip": "returned to 连读。"
      },
      {
        "n": 21,
        "en": "The final and most important stage was the trial in the hall of judgement.",
        "zh": "最后也是最重要的阶段，是在审判厅里受审。",
        "tip": "judgement 审判。"
      },
      {
        "n": 22,
        "en": "The dead person's heart was weighed against the feather of truth.",
        "zh": "死者的心脏会被放在天平上，与真理的羽毛称量。",
        "tip": "weighed /weɪd/ 与 way 同音。"
      },
      {
        "n": 23,
        "en": "If their heart proved too heavy, it would be condemned and eaten by the monstrous Devourer.",
        "zh": "如果心脏太重，它就会被判有罪，被巨大的吞噬者吃掉。",
        "tip": "condemned 重音在后。"
      },
      {
        "n": 24,
        "en": "If their heart balanced on the scales, the dead person would be allowed to enter and remain forever in a perfect world.",
        "zh": "如果心脏在天平上平衡，死者就被允许进入一个完美的世界，永远留下。",
        "tip": "balanced 结尾 /st/。"
      }
    ],
    "starts": [
      0,
      10.84,
      29.92,
      42.27,
      47.92,
      56.56,
      68.33,
      81.96,
      91.65,
      102.72,
      107.8,
      116.81,
      123.23,
      131.37,
      144.8,
      154.35,
      168.02,
      182.26,
      196.24,
      208.35,
      216.62,
      227.09,
      234.67,
      243.77
    ],
    "vocab": [
      {
        "w": "netherworld",
        "ipa": "/ˈneðəwɜːld/",
        "pos": "n.",
        "cn": "冥界",
        "ex": "cross the netherworld",
        "level": "hard"
      },
      {
        "w": "mummify",
        "ipa": "/ˈmʌmɪfaɪ/",
        "pos": "v.",
        "cn": "做成木乃伊",
        "ex": "their bodies were mummified",
        "level": "hard"
      },
      {
        "w": "tomb",
        "ipa": "/tuːm/",
        "pos": "n.",
        "cn": "坟墓",
        "ex": "placed in the tomb",
        "level": "core"
      },
      {
        "w": "peril",
        "ipa": "/ˈperəl/",
        "pos": "n.",
        "cn": "危险",
        "ex": "the perils of the netherworld",
        "level": "hard"
      },
      {
        "w": "spell",
        "ipa": "/spel/",
        "pos": "n.",
        "cn": "咒语",
        "ex": "a roll of magic spells",
        "level": "core"
      },
      {
        "w": "guard",
        "ipa": "/ɡɑːd/",
        "pos": "v.",
        "cn": "看守",
        "ex": "gates guarded by the gods",
        "level": "core"
      },
      {
        "w": "devourer",
        "ipa": "/dɪˈvaʊərə/",
        "pos": "n.",
        "cn": "吞噬者",
        "ex": "the monstrous Devourer",
        "level": "hard"
      },
      {
        "w": "judgement",
        "ipa": "/ˈdʒʌdʒmənt/",
        "pos": "n.",
        "cn": "审判",
        "ex": "the hall of judgement",
        "level": "core"
      }
    ],
    "grammar": [
      {
        "s": [
          2
        ],
        "t": "had to 表过去必须",
        "body": "they had to make a dangerous journey：had to 是 have to 的过去式。",
        "ex": "We had to leave early."
      },
      {
        "s": [
          23,
          24
        ],
        "t": "if 条件句",
        "body": "If their heart proved too heavy… / If their heart balanced…：讲仪式规则，用过去时。",
        "ex": "If it rains, we stay home."
      },
      {
        "s": [
          17
        ],
        "t": "in order to",
        "body": "In order to do this, the spirit had to pass…：表目的，比 to 正式。",
        "ex": "In order to pass, you must study."
      }
    ],
    "logic": {
      "flow": [
        {
          "name": "死亡观",
          "range": "1-4",
          "note": "死不是终点，是去「芦之原」的旅程。"
        },
        {
          "name": "旅程",
          "range": "5-8",
          "note": "要穿过冥界，向奥西里斯祈祷。"
        },
        {
          "name": "准备",
          "range": "9-14",
          "note": "连问三个问题，答案是木乃伊与陪葬品。"
        },
        {
          "name": "书",
          "range": "15-19",
          "note": "《死者之书》是通关手册。"
        },
        {
          "name": "审判",
          "range": "20-24",
          "note": "心脏称量，决定永恒。"
        }
      ],
      "devices": [
        {
          "name": "设问",
          "where": "10-12 行",
          "why": "连问三个问题，把「为什么要准备」讲活。"
        },
        {
          "name": "具象化",
          "where": "21-24 行",
          "why": "天平、羽毛、吞噬者，把善恶变成画面。"
        }
      ]
    }
  }
};
