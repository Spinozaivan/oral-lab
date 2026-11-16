/* 口语练习工作站 · 课程数据
 * 新增一期：在 lessons 数组里加一个对象，音频放到 audio/<id>/s01.mp3…
 * 字段说明见 README.md
 */
window.LIBRARY = {
  version: 1,
  lessons: [
    {
      id: "001",
      title: "唯一需要超越的人，就是昨天的自己",
      subtitle: "TED 演讲片段 · 42 秒 · 15 句",
      source: "抖音 @TED演讲",
      level: "B1–B2",
      tags: ["自我成长", "竞争观", "雅思口语"],
      audioDir: "audio/001",
      starts: [0, 2, 4, 7, 9, 11, 14, 18, 20, 22, 26, 28, 31, 35, 37],
      sentences: [
        { n: 1, en: "I don't care who is doing better than me.", zh: "我不在乎谁做得比我好。",
          tip: "don't 的 t 常被吞掉（喉塞音）；care 与 who 连读成 /keə huː/。" },
        { n: 2, en: "because the truth is…", zh: "因为事实是——",
          tip: "the truth is 连读成 /ðə truːθ ɪz/，说快了像 the truth's。" },
        { n: 3, en: "I'm not in competition with anyone else.", zh: "我没有和任何人竞争。",
          tip: "重音在 pe（com-pə-TISH-ən）；with 弱读 /wɪð/，almost 听不见。" },
        { n: 4, en: "The only person I need to be better than…", zh: "我唯一需要超越的人……",
          tip: "only 重读；than 悬空在句尾，弱读成 /ðən/。" },
        { n: 5, en: "is the person I was yesterday.", zh: "是昨天的我。",
          tip: "was 弱读 /wəz/；yesterday 三拍 /ˈjes.tə.deɪ/，不要读成四个字。" },
        { n: 6, en: "Last year I was different.", zh: "去年我变了。",
          tip: "last year 连读 /lɑːst jɪə/；different 两拍 /ˈdɪfrənt/。" },
        { n: 7, en: "I've grown, improved and learned a lot.", zh: "我成长了，进步了，学到了很多。",
          tip: "grown 收鼻音 /ɡrəʊn/；三个动词降调、同一节奏，最后一个 a lot 稍拖。" },
        { n: 8, en: "That's what really matters.", zh: "这才是真正重要的。",
          tip: "what really 的 t 变闪音（像 d）；matters 结尾是浊 /z/。" },
        { n: 9, en: "It's me versus me.", zh: "这是自己与自己的较量。",
          tip: "versus 轻读 /ˈvɜːsəs/，两个 me 要一样重。" },
        { n: 10, en: "Every day I wake up ready to push myself further.", zh: "每天我醒来都准备好让自己走得更远。",
          tip: "wake up 连读 /weɪkʌp/；push / further 两个重音递进，further 的 th 是浊音。" },
        { n: 11, en: "…to challenge my limits.", zh: "……挑战我的极限。",
          tip: "challenge 前重后轻 /ˈtʃælɪndʒ/；limits 结尾 /ts/ 必须爆破。" },
        { n: 12, en: "…and become the best version of myself.", zh: "……成为最好的自己。",
          tip: "best version 连读 /best ˈvɜːʃn/；version 两拍，of 弱读 /əv/。" },
        { n: 13, en: "I don't let other people's success make me feel small.", zh: "我不会让别人的成功让我感到渺小。",
          tip: "other people's 一口气；feel small 降调，small 要收住。" },
        { n: 14, en: "Their journey is theirs…", zh: "他们的人生是他们的……",
          tip: "journey is theirs 连读 /ˈdʒɜːni z ðeəz/。" },
        { n: 15, en: "and mine is mine.", zh: "我的是我的。",
          tip: "三个 /maɪn/ 音要干净，最后一个降调、略拖，收尾。" }
      ],
      vocab: [
        { w: "care", ipa: "/keə(r)/", pos: "v.", cn: "在意、在乎", ex: "I don't care who is doing better than me.", level: "core" },
        { w: "better", ipa: "/ˈbetə(r)/", pos: "adj.", cn: "更好的（good 的比较级）", ex: "I'm better at this than I was last year.", level: "core" },
        { w: "truth", ipa: "/truːθ/", pos: "n.", cn: "事实、真相", ex: "The truth is, I was scared.", level: "core" },
        { w: "competition", ipa: "/ˌkɒmpəˈtɪʃn/", pos: "n.", cn: "竞争", ex: "I'm not in competition with anyone else.", level: "core" },
        { w: "anyone", ipa: "/ˈeniwʌn/", pos: "pron.", cn: "任何人", ex: "I don't compare myself with anyone.", level: "core" },
        { w: "person", ipa: "/ˈpɜːsn/", pos: "n.", cn: "人", ex: "She's the only person I trust.", level: "core" },
        { w: "yesterday", ipa: "/ˈjestədeɪ/", pos: "n./adv.", cn: "昨天", ex: "I'm better than I was yesterday.", level: "core" },
        { w: "different", ipa: "/ˈdɪfrənt/", pos: "adj.", cn: "不同的", ex: "Last year I was different.", level: "core" },
        { w: "grow", ipa: "/ɡrəʊ/ → grown /ɡrəʊn/", pos: "v.", cn: "成长", ex: "I've grown a lot this year.", level: "core" },
        { w: "improve", ipa: "/ɪmˈpruːv/", pos: "v.", cn: "进步、改善", ex: "My English has improved.", level: "core" },
        { w: "matter", ipa: "/ˈmætə(r)/", pos: "v.", cn: "重要（动词）", ex: "What matters is how hard you try.", level: "core" },
        { w: "success", ipa: "/səkˈses/", pos: "n.", cn: "成功", ex: "Her success doesn't threaten me.", level: "core" },
        { w: "versus", ipa: "/ˈvɜːsəs/", pos: "prep.", cn: "对、与…相对", ex: "It's me versus me.", level: "hard" },
        { w: "challenge", ipa: "/ˈtʃælɪndʒ/", pos: "v.", cn: "挑战", ex: "I want to challenge my limits.", level: "hard" },
        { w: "version", ipa: "/ˈvɜːʃn/", pos: "n.", cn: "版本", ex: "the best version of myself", level: "hard" },
        { w: "further", ipa: "/ˈfɜːðə(r)/", pos: "adv.", cn: "更远地", ex: "I want to go further.", level: "hard" },
        { w: "journey", ipa: "/ˈdʒɜːni/", pos: "n.", cn: "旅程、人生历程", ex: "Learning a language is a long journey.", level: "hard" },
        { w: "limits", ipa: "/ˈlɪmɪts/", pos: "n.", cn: "极限（复数）", ex: "Everyone has limits.", level: "hard" }
      ],
      chunks: [
        { p: "I don't care who / what / how …", cn: "我不在乎谁／什么／怎样……", ex: "I don't care what people say about me." },
        { p: "The truth is (that) …", cn: "事实是……", ex: "The truth is, I was scared." },
        { p: "in competition with sb", cn: "与某人竞争", ex: "I'm not in competition with anyone." },
        { p: "The only … I need to … is …", cn: "我唯一需要……的是……", ex: "The only thing I need is more time." },
        { p: "I've grown / improved / learned a lot", cn: "我成长了／进步了／学到很多", ex: "I've grown and learned a lot this year." },
        { p: "That's what really matters.", cn: "这才是真正重要的。", ex: "Grades aren't everything — that's what really matters." },
        { p: "push yourself further", cn: "把自己推得更远", ex: "I push myself further every week." },
        { p: "challenge your limits", cn: "挑战你的极限", ex: "I want to challenge my limits." },
        { p: "the best version of yourself", cn: "最好的自己", ex: "I'm working on the best version of myself." },
        { p: "make sb feel small", cn: "让某人感到渺小", ex: "Don't let their words make you feel small." },
        { p: "A is A's, and B is B's.", cn: "……的是……的，……的是……的（对偶收尾）", ex: "Their journey is theirs, and mine is mine." }
      ],
      grammar: [
        { t: "宾语从句用陈述语序", body: "I don't care <b>who is doing better than me</b>. 从句里不能倒装（✗ who does he do better）。", ex: "I don't care how much they earn." },
        { t: "the truth is (that)… 表语从句", body: "口语缓冲句，that 可省；作用是把「因为」说得更有分量，也给自己争取思考时间。", ex: "The truth is, I didn't prepare enough." },
        { t: "be in competition with sb", body: "介词短语作表语；competition 在此义下多作不可数。", ex: "I'm in competition with myself, not with them." },
        { t: "省略关系代词的定语从句", body: "The only person <b>(that) I need to be better than</b> is the person <b>(that) I was yesterday</b>. 两个从句都省略了 that；than 的宾语悬空在句尾，是地道标志。", ex: "The only book (that) I want is the one (that) you mentioned." },
        { t: "现在完成时表「到现在的成果」", body: "I've grown, improved and learned a lot. 三个并列谓语共用 have；比一般过去时更适合总结成长。", ex: "I've changed, improved and learned a lot." },
        { t: "what 引导表语从句 + matter 作动词", body: "That's <b>what really matters</b>. what = the thing that；matter 这里是动词「重要」。", ex: "That's what counts." },
        { t: "形容词短语作伴随状态", body: "I wake up <b>ready to push myself further</b>. ready to… 修饰主语的状态，不是修饰 wake up。", ex: "I get up ready to work harder." },
        { t: "不定式表目的（并列）", body: "ready <b>to push…</b>, <b>to challenge…</b> and <b>become…</b>；后两个不定式承接第一个。", ex: "I'm ready to learn, to fail and to grow." },
        { t: "使役动词 let / make", body: "I don't <b>let</b> other people's success <b>make</b> me <b>feel</b> small. let sb do sth（不带 to）+ make sb feel + adj。", ex: "Don't let their words make you doubt yourself." },
        { t: "名词性物主代词", body: "their journey is <b>theirs</b>, and mine is <b>mine</b>. theirs / mine 后面不再接名词。", ex: "Their path is theirs; my path is mine." }
      ],
      logic: {
        flow: [
          { name: "立场", range: "1–3", note: "否定常理：我不和别人比。先破，才有力。" },
          { name: "对象", range: "4–6", note: "换靶子：只和昨天的自己比；时间从「昨天」拉到「去年」。" },
          { name: "证据", range: "7–9", note: "给凭据：我确实在长 → 落到金句 me versus me。" },
          { name: "行动", range: "10–12", note: "落到日常：每天醒来、推自己、挑战极限。" },
          { name: "边界", range: "13–15", note: "处理反例：别人成功 ≠ 我失败；对偶收尾。" }
        ],
        devices: [
          { name: "否定式开场", where: "第 1 句", why: "用一个「不」立态度，制造反差，比「我认为」更抓耳。" },
          { name: "悬念连接", where: "第 2 句", why: "because the truth is… 只说半句，逼听众等下半句。" },
          { name: "重新定义", where: "3–5 句", why: "把「和别人比」偷换成「和自己比」，整段立足于此。" },
          { name: "时间尺度递进", where: "5→6 句", why: "昨天 → 去年，尺度放大，说服力增强。" },
          { name: "三连排比", where: "第 7 句", why: "grown / improved / learned，同形同节奏，好记好听。" },
          { name: "口号句", where: "第 9 句", why: "It's me versus me. 五个词，对称、可复述，全篇记忆钉。" },
          { name: "对偶收尾", where: "14–15 句", why: "theirs / mine 结构完全平行，最后落在「我」。" }
        ]
      },
      mnemonic: {
        blocks: [
          { hook: "不比", name: "立场", range: "1–3", img: "擂台：台下很多人比你强，你转身走下台。" },
          { hook: "只比自己", name: "对象", range: "4–6", img: "镜子：镜子里是去年的你，比现在瘦、比现在怯。" },
          { hook: "确实在长", name: "证据", range: "7–9", img: "身高线：墙上三道刻痕，一年比一年高。" },
          { hook: "每天在推", name: "行动", range: "10–12", img: "清晨跑道：天没亮就系鞋带，前面只有更远的路。" },
          { hook: "各走各路", name: "边界", range: "13–15", img: "两条岔路：旁边的人跑得飞快，你点头，走自己的。" }
        ],
        nails: ["不在乎", "事实", "竞争", "唯一", "昨天", "去年", "成长", "重要", "较量", "每天", "极限", "最好", "渺小", "他们", "我的"],
        initials: "C · T · C · O · Y · D · G · M · V · E · L · B · S · J · M",
        sentence: "Can The Cat Open Your Door? Go Make Very Early Lunch, Buy Some Juice, Mine.",
        rules: [
          "先破后立：先说「不比」，再说「比谁」。",
          "先说昨天，再说去年：时间只会放大，不会缩小。",
          "先他们，后我：结尾必须落在「我的」。"
        ]
      }
    }
  ]
};
