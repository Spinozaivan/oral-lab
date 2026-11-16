/* 口语练习工作站 · 交互逻辑
 * 单页应用，无依赖；进度存 localStorage
 */
(function () {
  'use strict';

  var LIB = window.LIBRARY;
  var app = document.getElementById('app');
  var toastEl = document.getElementById('toast');
  var KEY = 'oral-lab-v1';

  /* ---------------- store ---------------- */
  var store = loadStore();
  function loadStore() {
    try {
      var raw = localStorage.getItem(KEY);
      if (raw) {
        var d = JSON.parse(raw);
        if (!d.progress) d.progress = {};
        if (!d.stars) d.stars = [];
        return d;
      }
    } catch (e) {}
    return { progress: {}, stars: [] };
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) {}
  }

  var S = {
    view: 'home',
    lessonId: null,
    tab: 'read',
    cur: 0,
    showZh: true,
    showTip: true,
    rate: 0.9,
    loop: false,
    reveal: false,
    wordFilter: 'all',
    flipped: {},
    queue: [],
    qi: 0,
    fullMode: false
  };

  /* ---------------- helpers ---------------- */
  function lesson(id) {
    for (var i = 0; i < LIB.lessons.length; i++) if (LIB.lessons[i].id === id) return LIB.lessons[i];
    return LIB.lessons[0];
  }
  function curLesson() { return lesson(S.lessonId); }
  function prog(l, n) {
    var p = store.progress[l.id];
    return (p && p[n]) || null;
  }
  function masteredCount(l) {
    var c = 0;
    l.sentences.forEach(function (s) {
      var p = prog(l, s.n);
      if (p && p.level >= 2) c++;
    });
    return c;
  }
  function practicedCount(l) {
    var c = 0;
    l.sentences.forEach(function (s) { if (prog(l, s.n)) c++; });
    return c;
  }
  function allWords() {
    var out = [];
    LIB.lessons.forEach(function (l) {
      l.vocab.forEach(function (v) { out.push({ v: v, lessonId: l.id }); });
    });
    return out;
  }
  function dueItems() {
    var now = Date.now();
    var out = [];
    LIB.lessons.forEach(function (l) {
      l.sentences.forEach(function (s) {
        var p = prog(l, s.n);
        if (p && p.due && p.due <= now) out.push({ lessonId: l.id, n: s.n, s: s, due: p.due, level: p.level });
      });
    });
    return out.sort(function (a, b) { return a.due - b.due; });
  }
  function dueCount() { return dueItems().length; }

  function mark(l, n, level) {
    var p = store.progress[l.id] || (store.progress[l.id] = {});
    var prev = p[n] || { reps: 0 };
    var reps = level === 2 ? prev.reps + 1 : 0;
    var intervals = [0, 1, 3, 7, 14];
    var days = intervals[Math.min(reps, intervals.length - 1)];
    if (level === 0) days = 0.02;            // 30 分钟后
    else if (level === 1) days = Math.max(1, days);
    p[n] = { level: level, reps: reps, due: Date.now() + days * 864e5, at: Date.now() };
    save();
    return p[n];
  }

  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { toastEl.classList.remove('show'); }, 2200);
  }
  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }
  function pct(a, b) { return b ? Math.round((a / b) * 100) : 0; }

  /* ---------------- audio ---------------- */
  var audio = new Audio();
  audio.preload = 'metadata';
  var durCache = {};
  var curFull = false;

  function srcOf(l, n, ext) {
    return l.audioDir + '/s' + String(n).padStart(2, '0') + (ext || '.mp3');
  }
  function playFile(src, opts) {
    opts = opts || {};
    curFull = !!opts.full;
    audio.pause();
    if (audio.src.indexOf(src) === -1) audio.src = src;
    audio.playbackRate = opts.rate || 1;
    audio.loop = !!opts.loop;
    var p = audio.play();
    if (p && p.catch) p.catch(function () { toast('音频加载失败，请用本地服务打开（不要双击 html 文件）'); });
  }
  audio.addEventListener('ended', function () {
    if (S.fullMode) { S.fullMode = false; highlight(-1); render(true); }
  });
  audio.addEventListener('timeupdate', function () {
    if (!S.fullMode) return;
    var l = curLesson(); if (!l || !l.starts) return;
    var t = audio.currentTime, idx = 0;
    for (var i = 0; i < l.starts.length; i++) if (t >= l.starts[i]) idx = i;
    highlight(idx + 1);
  });
  function highlight(n) {
    var rows = document.querySelectorAll('.sent');
    for (var i = 0; i < rows.length; i++) rows[i].classList.toggle('active', Number(rows[i].dataset.n) === n);
    if (n > 0) {
      var el = document.querySelector('.sent[data-n="' + n + '"]');
      if (el && el.scrollIntoView) el.scrollIntoView({ block: 'center', behavior: 'smooth' });
    }
  }

  function ensureDur(src) {
    if (durCache[src] != null) return Promise.resolve(durCache[src]);
    return new Promise(function (res) {
      var a = new Audio();
      a.preload = 'metadata';
      a.addEventListener('loadedmetadata', function () { durCache[src] = a.duration; res(a.duration); });
      a.addEventListener('error', function () { durCache[src] = 0; res(0); });
      a.src = src;
    });
  }

  /* ---------------- recording ---------------- */
  var rec = { stream: null, mr: null, url: null, dur: 0, n: null };

  function stopStream() {
    if (rec.stream) { rec.stream.getTracks().forEach(function (t) { t.stop(); }); rec.stream = null; }
  }
  function startRec() {
    if (rec.mr && rec.mr.state === 'recording') { rec.mr.stop(); return; }
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      toast('这台设备/这个地址不支持录音（需 https 或 localhost）'); return;
    }
    navigator.mediaDevices.getUserMedia({ audio: true }).then(function (stream) {
      rec.stream = stream;
      var type = '';
      if (window.MediaRecorder && MediaRecorder.isTypeSupported) {
        if (MediaRecorder.isTypeSupported('audio/mp4')) type = 'audio/mp4';
        else if (MediaRecorder.isTypeSupported('audio/webm')) type = 'audio/webm';
      }
      var mr = new MediaRecorder(stream, type ? { mimeType: type } : undefined);
      var chunks = [];
      mr.ondataavailable = function (e) { if (e.data && e.data.size) chunks.push(e.data); };
      mr.onstop = function () {
        var blob = new Blob(chunks, { type: type || 'audio/webm' });
        if (rec.url) URL.revokeObjectURL(rec.url);
        rec.url = URL.createObjectURL(blob);
        var a = new Audio();
        a.addEventListener('loadedmetadata', function () { rec.dur = a.duration; render(true); });
        a.src = rec.url;
        stopStream();
        render(true);
      };
      rec.mr = mr;
      rec.n = S.cur;
      mr.start();
      render(true);
    }).catch(function () {
      toast('麦克风被拒绝，或当前地址不是安全上下文（https / localhost）');
    });
  }
  function playRec() {
    if (!rec.url) { toast('还没有录音'); return; }
    audio.pause();
    audio.src = rec.url;
    audio.playbackRate = 1;
    audio.loop = false;
    audio.play();
  }
  function compare() {
    if (!rec.url) { toast('先录一遍，再对比'); return; }
    var l = curLesson(), s = l.sentences[S.cur];
    playFile(srcOf(l, s.n), { rate: 1 });
    var d = (durCache[srcOf(l, s.n)] || 2) * 1000;
    setTimeout(function () {
      audio.pause();
      audio.src = rec.url; audio.play();
    }, d + 700);
  }

  /* ---------------- views ---------------- */
  function header(opts) {
    var back = opts.back ? '<button class="back" data-act="home">‹ 课程库</button>' : '';
    var dc = dueCount();
    var pill = dc
      ? '<button class="review-pill" data-act="review"><span>今日复习</span><b>' + dc + '</b></button>'
      : '<button class="review-pill quiet" data-act="review">今日复习 · 已清空</button>';
    return '<div class="topbar">' + back +
      '<div class="brand">口语<b>练习</b>工作站</div>' +
      '<div class="top-spacer"></div>' + pill + '</div>';
  }

  function homeHTML() {
    var total = 0, mastered = 0, practiced = 0;
    LIB.lessons.forEach(function (l) {
      total += l.sentences.length;
      mastered += masteredCount(l);
      practiced += practicedCount(l);
    });
    var words = allWords().length;
    var dc = dueCount();

    var cards = LIB.lessons.map(function (l) {
      var m = masteredCount(l);
      return '<div class="lesson-card" data-act="open" data-id="' + l.id + '">' +
        '<div class="idx">' + l.id + '</div>' +
        '<div><h3>' + esc(l.title) + '</h3>' +
        '<div class="meta">' + esc(l.subtitle) + ' · ' + esc(l.level) + '</div>' +
        '<div class="tags">' + l.tags.map(function (t) { return '<span class="tag">' + esc(t) + '</span>'; }).join('') + '</div>' +
        '<div class="bar"><i style="width:' + pct(m, l.sentences.length) + '%"></i></div></div>' +
        '<div class="go">›</div></div>';
    }).join('');

    return header({}) +
      '<section class="hero">' +
      '<div class="hero-card">' +
      '<div class="eyebrow">Daily Speaking Lab</div>' +
      '<h1>' + (dc ? '今天有 ' + dc + ' 句到期，先把它们说顺。' : '今天没有到期句子，练新的。') + '</h1>' +
      '<p class="lead">精读 → 跟读 → 背诵 → 单词 → 拆解，一套流程走完，一段话就长在你嘴上了。</p>' +
      '<div class="hero-actions">' +
      '<button class="btn accent" data-act="' + (dc ? 'review' : 'open') + '"' + (dc ? '' : ' data-id="' + LIB.lessons[0].id + '"') + '>' + (dc ? '开始复习' : '进入第 1 课') + ' →</button>' +
      '<button class="btn ghost" data-act="words">单词本</button>' +
      '</div></div>' +
      '<div class="stats">' +
      '<div class="stat"><div class="k">已练句子</div><div class="v">' + practiced + '<small> / ' + total + '</small></div></div>' +
      '<div class="stat"><div class="k">熟练（拿下）</div><div class="v">' + mastered + '<small> 句</small></div></div>' +
      '<div class="stat"><div class="k">单词</div><div class="v">' + words + '<small> 个</small></div></div>' +
      '<div class="stat"><div class="k">待复习</div><div class="v">' + dc + '<small> 句</small></div></div>' +
      '</div></section>' +
      '<div class="section-head"><h2>课程库</h2><span>' + LIB.lessons.length + ' 期 · 每期 40 秒左右</span></div>' +
      cards +
      '<div class="foot"><span>进度只存在这台设备的浏览器里</span>' +
      '<span><button class="btn small ghost" data-act="export">导出进度</button></span></div>';
  }

  function tabsHTML() {
    var tabs = [['read', '精读'], ['shadow', '跟读'], ['recall', '背诵'], ['words', '单词'], ['analysis', '拆解'], ['mnemonic', '口诀']];
    return '<div class="tabs">' + tabs.map(function (t) {
      return '<button class="tab' + (S.tab === t[0] ? ' on' : '') + '" data-act="tab" data-tab="' + t[0] + '">' + t[1] + '</button>';
    }).join('') + '</div>';
  }

  function lessonHTML() {
    var l = curLesson();
    var m = masteredCount(l);
    var head = '<div class="lesson-head">' +
      '<div class="eyebrow">Lesson ' + l.id + ' · ' + esc(l.level) + '</div>' +
      '<h1>' + esc(l.title) + '</h1>' +
      '<div class="meta"><span>' + esc(l.source) + '</span><span>' + esc(l.subtitle) + '</span></div>' +
      '<div class="lesson-progress"><div class="bar"><i style="width:' + pct(m, l.sentences.length) + '%"></i></div>' +
      '<span class="pct">' + m + '/' + l.sentences.length + ' 句拿下</span></div></div>';

    var body = '';
    if (S.tab === 'read') body = readHTML(l);
    else if (S.tab === 'shadow') body = shadowHTML(l);
    else if (S.tab === 'recall') body = recallHTML(l);
    else if (S.tab === 'words') body = wordsHTML(l);
    else if (S.tab === 'analysis') body = analysisHTML(l);
    else body = mnemonicHTML(l);

    return header({ back: true }) + '<div class="wrap">' + head + tabsHTML() + body + '</div>';
  }

  function readHTML(l) {
    var rows = l.sentences.map(function (s) {
      var p = prog(l, s.n);
      return '<div class="sent' + (S.showTip ? ' show-tip' : '') + '" data-n="' + s.n + '">' +
        '<div class="num">' + String(s.n).padStart(2, '0') + '</div>' +
        '<div><p class="en">' + esc(s.en) + '</p>' +
        (S.showZh ? '<p class="zh">' + esc(s.zh) + '</p>' : '') +
        '<p class="tip">' + esc(s.tip) + '</p></div>' +
        '<div class="play">' + (p && p.level >= 2 ? '✓' : '▶') + '</div></div>';
    }).join('');

    return '<div class="read-bar">' +
      '<button class="chip' + (S.showZh ? ' on' : '') + '" data-act="toggle-zh">中文</button>' +
      '<button class="chip' + (S.showTip ? ' on' : '') + '" data-act="toggle-tip">发音提示</button>' +
      '<button class="chip' + (S.rate === 0.75 ? ' on' : '') + '" data-act="rate" data-rate="0.75">0.75×</button>' +
      '<button class="chip' + (S.rate === 0.9 ? ' on' : '') + '" data-act="rate" data-rate="0.9">0.9×</button>' +
      '<button class="chip' + (S.rate === 1 ? ' on' : '') + '" data-act="rate" data-rate="1">原速</button>' +
      '<button class="chip' + (S.loop ? ' on' : '') + '" data-act="loop">单句循环</button>' +
      '<button class="chip" data-act="full">▶ 全篇</button>' +
      '</div>' + rows +
      '<p class="hint" style="color:var(--muted);font-size:12.5px">点任意一句播放；再点一次重播。空格键播放当前句。</p>';
  }

  function waveHTML(n) {
    var bars = '', N = 32;
    for (var i = 0; i < N; i++) {
      var env = 0.45 + 0.55 * Math.sin(Math.PI * (i + 0.5) / N);
      var jit = 0.55 + 0.45 * Math.abs(Math.sin(i * 1.7 + n * 0.9));
      var h = 7 + Math.round(33 * env * jit);
      bars += '<i style="height:' + h + 'px;animation-delay:' + (i * 35) + 'ms"></i>';
    }
    return '<div class="wave" id="wave">' + bars + '</div>';
  }

  function shadowHTML(l) {
    var s = l.sentences[S.cur];
    var p = prog(l, s.n);
    var playing = !!rec.url && rec.n === s.n;
    return '<div class="stage">' +
      '<div class="stage-top"><span>第 ' + (S.cur + 1) + ' / ' + l.sentences.length + ' 句</span>' +
      '<span>' + (p ? ('上次：' + ['再来', '还行', '拿下'][p.level]) : '未练') + '</span></div>' +
      '<p class="en">' + esc(s.en) + '</p>' +
      '<p class="zh">' + esc(s.zh) + '</p>' +
      '<p class="tip">' + esc(s.tip) + '</p>' +
      waveHTML(s.n) +
      '<div class="durbar">' +
      '<div class="dur"><span class="lab">原声</span><div class="track"><i id="barOrig" style="width:0%"></i></div><span class="val" id="valOrig">--</span></div>' +
      '<div class="dur mine"><span class="lab">我的</span><div class="track"><i id="barMine" style="width:0%"></i></div><span class="val" id="valMine">' + (playing ? rec.dur.toFixed(1) + 's' : '--') + '</span></div>' +
      '</div>' +
      '<div class="stage-actions">' +
      '<button class="act primary" data-act="play">▶ 原声</button>' +
      '<button class="act" data-act="slow">🐢 慢速</button>' +
      '<button class="act rec" data-act="rec" id="recBtn">● 录音</button>' +
      '<button class="act" data-act="myrec">▶ 我的</button>' +
      '<button class="act" data-act="cmp">A/B 对比</button>' +
      '</div>' +
      '<div class="rate-row">' +
      '<button class="rate" data-act="mark" data-l="0">再来</button>' +
      '<button class="rate" data-act="mark" data-l="1">还行</button>' +
      '<button class="rate" data-act="mark" data-l="2">拿下</button>' +
      '</div>' +
      '<div class="stepper"><button class="act" data-act="nav" data-d="-1">‹ 上一句</button>' +
      '<span style="color:var(--muted);font-size:12px">先听原声，再录，最后 A/B</span>' +
      '<button class="act" data-act="nav" data-d="1">下一句 ›</button></div>' +
      '</div>';
  }

  function recallHTML(l) {
    var s = l.sentences[S.cur];
    return '<div class="recall">' +
      '<div class="qcount">' + (S.cur + 1) + ' / ' + l.sentences.length + '</div>' +
      '<p class="zh">' + esc(s.zh) + '</p>' +
      '<p class="hint">先出声说出英文，再点开对照</p>' +
      '<div class="answer' + (S.reveal ? '' : ' hidden') + '">' + esc(s.en) +
      '<span class="ipa">' + esc(s.tip) + '</span></div>' +
      '<div class="recall-actions">' +
      '<button class="btn ghost" data-act="reveal">' + (S.reveal ? '收起' : '显示原文') + '</button>' +
      '<button class="btn ghost" data-act="play">▶ 听原声</button>' +
      '</div>' +
      '<div class="rate-row" style="max-width:460px;margin:22px auto 0;border:none;padding:0">' +
      '<button class="rate" data-act="mark" data-l="0">再来</button>' +
      '<button class="rate" data-act="mark" data-l="1">还行</button>' +
      '<button class="rate" data-act="mark" data-l="2">拿下</button>' +
      '</div>' +
      '<div class="stepper" style="max-width:460px;margin:16px auto 0">' +
      '<button class="act" data-act="nav" data-d="-1">‹ 上一句</button>' +
      '<button class="act" data-act="nav" data-d="1">下一句 ›</button></div></div>';
  }

  function wordsHTML(l) {
    var list = l ? l.vocab.map(function (v) { return { v: v, lessonId: l.id }; }) : allWords();
    var f = S.wordFilter;
    if (f === 'core' || f === 'hard') list = list.filter(function (x) { return x.v.level === f; });
    if (!list.length) return '<div class="empty">这一类还没有词。</div>';
    return '<div class="read-bar">' +
      ['all|全部', 'core|核心词', 'hard|难词'].map(function (x) {
        var k = x.split('|');
        return '<button class="chip' + (f === k[0] ? ' on' : '') + '" data-act="filter" data-f="' + k[0] + '">' + k[1] + '</button>';
      }).join('') + '</div>' +
      '<div class="word-grid">' + list.map(function (x, i) {
        var v = x.v, flipped = S.flipped[v.w];
        return '<div class="wcard' + (flipped ? ' flip' : '') + '" data-act="wflip" data-w="' + esc(v.w) + '">' +
          '<div class="row"><span class="w">' + esc(v.w) + '</span>' +
          '<span class="badge' + (v.level === 'hard' ? ' hard' : '') + '">' + (v.level === 'hard' ? '难词' : '核心') + '</span></div>' +
          '<div class="ipa">' + esc(v.ipa) + ' <span class="pos">' + esc(v.pos) + '</span></div>' +
          (flipped
            ? '<div class="cn">' + esc(v.cn) + '</div><div class="ex">' + esc(v.ex) + '</div>'
            : '<div class="cn" style="height:21px"></div>') +
          '<div class="row"><button class="spk" data-act="spk" data-w="' + esc(v.w) + '">🔊 发音</button>' +
          '<span style="font-size:12px;color:var(--muted)">' + (flipped ? '收起' : '释义') + '</span></div></div>';
      }).join('') + '</div>';
  }

  function analysisHTML(l) {
    var flow = l.logic.flow.map(function (f) {
      return '<div class="flow-item"><div><div class="name">' + esc(f.name) + '</div><div class="r">第 ' + esc(f.range) + ' 句</div></div><div>' + esc(f.note) + '</div></div>';
    }).join('');
    var dev = l.logic.devices.map(function (d) {
      return '<div class="dev"><div class="n">' + esc(d.name) + '</div><div class="w">' + esc(d.where) + '</div><div>' + esc(d.why) + '</div></div>';
    }).join('');
    var gram = l.grammar.map(function (g) {
      return '<details class="g"><summary>' + esc(g.t) + '</summary><div class="body">' + g.body + '<div class="eg">' + esc(g.ex) + '</div></div></details>';
    }).join('');
    var chunks = l.chunks.map(function (c) {
      return '<div class="ph"><b>' + esc(c.p) + '</b><span>' + esc(c.cn) + '<br>' + esc(c.ex) + '</span></div>';
    }).join('');
    return '<h3 class="blk">结构（先记这个）</h3><div class="flow">' + flow + '</div>' +
      '<h3 class="blk">七个手法</h3><div>' + dev + '</div>' +
      '<h3 class="blk">语法点（点开）</h3>' + gram +
      '<h3 class="blk">可直接搬用的搭配</h3><div class="phrase">' + chunks + '</div>';
  }

  function mnemonicHTML(l) {
    var m = l.mnemonic;
    var blocks = m.blocks.map(function (b) {
      return '<div class="mn-block"><div class="hook">' + esc(b.hook) + '</div>' +
        '<div class="img">' + esc(b.img) + '<small>' + esc(b.name) + ' · 第 ' + esc(b.range) + ' 句</small></div></div>';
    }).join('');
    var nails = m.nails.map(function (n, i) { return '<span class="nail"><b>' + (i + 1) + '</b>' + esc(n) + '</span>'; }).join('');
    var rules = m.rules.map(function (r, i) { return '<div class="rule"><i>' + (i + 1) + '</i><div>' + esc(r) + '</div></div>'; }).join('');
    return '<h3 class="blk">骨架口诀</h3>' + blocks +
      '<h3 class="blk">15 颗关键词钉</h3><div class="nails">' + nails + '</div>' +
      '<h3 class="blk">英文首字母链</h3><div class="initials">' + esc(m.initials) + '<small>' + esc(m.sentence) + '</small></div>' +
      '<h3 class="blk">顺序防错</h3>' + rules;
  }

  function reviewHTML() {
    var q = S.queue.length ? S.queue : dueItems();
    if (!q.length) {
      return header({ back: true }) + '<div class="wrap"><div class="section-head"><h2>今日复习</h2></div>' +
        '<div class="empty">今天没有到期句子。<br>去课程库练新的，或把「再来」的句子重录一遍。</div></div>';
    }
    if (S.qi >= q.length) {
      return header({ back: true }) + '<div class="wrap"><div class="section-head"><h2>今日复习</h2><span>完成</span></div>' +
        '<div class="empty">这一轮复习完了，' + q.length + ' 句。<br>明天再来。</div></div>';
    }
    var it = q[S.qi];
    var l = lesson(it.lessonId);
    var s = l.sentences.filter(function (x) { return x.n === it.n; })[0] || it.s;
    return header({ back: true }) + '<div class="wrap"><div class="section-head"><h2>今日复习</h2><span>' + (S.qi + 1) + ' / ' + q.length + '</span></div>' +
      '<div class="recall">' +
      '<div class="qcount">LESSON ' + l.id + ' · 第 ' + s.n + ' 句</div>' +
      '<p class="zh">' + esc(s.zh) + '</p>' +
      '<p class="hint">先说出英文</p>' +
      '<div class="answer' + (S.reveal ? '' : ' hidden') + '">' + esc(s.en) + '<span class="ipa">' + esc(s.tip) + '</span></div>' +
      '<div class="recall-actions">' +
      '<button class="btn ghost" data-act="reveal">' + (S.reveal ? '收起' : '显示原文') + '</button>' +
      '<button class="btn ghost" data-act="rplay" data-id="' + l.id + '" data-n="' + s.n + '">▶ 听原声</button>' +
      '</div>' +
      '<div class="rate-row" style="max-width:460px;margin:22px auto 0;border:none;padding:0">' +
      '<button class="rate" data-act="rmark" data-l="0">再来</button>' +
      '<button class="rate" data-act="rmark" data-l="1">还行</button>' +
      '<button class="rate" data-act="rmark" data-l="2">拿下</button></div></div></div>';
  }

  function syncHash() {
    var h = '#/home';
    if (S.view === 'lesson') h = '#/lesson/' + S.lessonId + '/' + S.tab;
    else if (S.view === 'words') h = '#/words';
    else if (S.view === 'review') h = '#/review';
    if (location.hash !== h) { try { history.replaceState(null, '', h); } catch (e) {} }
  }

  function render(keepScroll) {
    var y = window.scrollY;
    syncHash();
    var html = '';
    if (S.view === 'home') html = homeHTML();
    else if (S.view === 'lesson') html = lessonHTML();
    else if (S.view === 'words') html = header({ back: true }) + '<div class="wrap"><div class="section-head"><h2>单词本</h2><span>点卡片翻面，🔊 听发音</span></div>' + wordsHTML(null) + '</div>';
    else if (S.view === 'review') html = reviewHTML();
    app.innerHTML = html;
    if (keepScroll) window.scrollTo(0, y); else window.scrollTo(0, 0);
    afterRender();
  }

  function afterRender() {
    if (S.view !== 'lesson' || S.tab !== 'shadow') return;
    var l = curLesson(), s = l.sentences[S.cur];
    ensureDur(srcOf(l, s.n)).then(function (d) {
      var bo = document.getElementById('barOrig'), vo = document.getElementById('valOrig');
      var bm = document.getElementById('barMine'), vm = document.getElementById('valMine');
      if (!bo || !d) return;
      var mine = (rec.url && rec.n === s.n) ? rec.dur : 0;
      var max = Math.max(d, mine) || 1;
      bo.style.width = Math.round((d / max) * 100) + '%';
      vo.textContent = d.toFixed(1) + 's';
      if (mine) {
        bm.style.width = Math.round((mine / max) * 100) + '%';
        vm.textContent = mine.toFixed(1) + 's';
        var dev = Math.round(((mine - d) / d) * 100);
        vo.textContent = d.toFixed(1) + 's';
        vm.textContent = mine.toFixed(1) + 's' + (Math.abs(dev) >= 12 ? '（' + (dev > 0 ? '+' : '') + dev + '%）' : '（合拍）');
      }
    });
    var btn = document.getElementById('recBtn');
    if (btn && rec.mr && rec.mr.state === 'recording') btn.classList.add('recording');
  }

  /* ---------------- actions ---------------- */
  app.addEventListener('click', function (e) {
    var el = e.target.closest('[data-act]');
    if (!el) return;
    var act = el.dataset.act;
    var l = S.view === 'lesson' || S.view === 'review' ? curLesson() : null;

    if (act === 'home') { S.view = 'home'; S.fullMode = false; audio.pause(); render(); return; }
    if (act === 'open') {
      S.lessonId = el.dataset.id; S.view = 'lesson'; S.tab = 'read'; S.cur = 0; S.reveal = false;
      S.queue = []; render(); return;
    }
    if (act === 'review') { S.view = 'review'; S.queue = dueItems(); S.qi = 0; S.reveal = false; render(); return; }
    if (act === 'words') { S.view = 'words'; S.wordFilter = 'all'; render(); return; }
    if (act === 'tab') { S.tab = el.dataset.tab; S.reveal = false; S.cur = 0; audio.pause(); S.fullMode = false; render(); return; }
    if (act === 'toggle-zh') { S.showZh = !S.showZh; render(true); return; }
    if (act === 'toggle-tip') { S.showTip = !S.showTip; render(true); return; }
    if (act === 'rate') { S.rate = Number(el.dataset.rate); if (S.tab === 'read') render(true); return; }
    if (act === 'loop') { S.loop = !S.loop; render(true); return; }

    if (act === 'play') {
      if (!l) return;
      var s = l.sentences[S.cur];
      playFile(srcOf(l, s.n), { rate: S.rate, loop: S.loop });
      return;
    }
    if (act === 'full') {
      S.fullMode = true;
      playFile(l.audioDir + '/full.mp3', { rate: 1 });
      return;
    }
    if (act === 'slow') {
      var ss = l.sentences[S.cur];
      playFile(srcOf(l, ss.n), { rate: 0.7 });
      return;
    }
    if (act === 'nav') {
      var d = Number(el.dataset.d);
      S.cur = Math.max(0, Math.min(l.sentences.length - 1, S.cur + d));
      S.reveal = false; render(); return;
    }
    if (act === 'rec') { startRec(); return; }
    if (act === 'myrec') { playRec(); return; }
    if (act === 'cmp') { compare(); return; }
    if (act === 'reveal') { S.reveal = !S.reveal; render(true); return; }

    if (act === 'mark' || act === 'rmark') {
      var lv = Number(el.dataset.l);
      if (act === 'mark') {
        var cs = l.sentences[S.cur];
        mark(l, cs.n, lv);
        toast(['再来：30 分钟后再练', '还行：明天再练', '拿下：' + ['3', '3', '7', '14'][Math.min((prog(l, cs.n).reps - 1), 3)] + ' 天后复习'][lv]);
        S.cur = Math.min(l.sentences.length - 1, S.cur + 1);
        S.reveal = false;
        render();
      } else {
        var it = S.queue[S.qi];
        var rl = lesson(it.lessonId);
        mark(rl, it.n, lv);
        S.qi++; S.reveal = false; render();
      }
      return;
    }

    if (act === 'rplay') {
      var lid = el.dataset.id, sn = Number(el.dataset.n);
      var rl2 = lesson(lid);
      playFile(srcOf(rl2, sn), { rate: 1 });
      return;
    }

    if (act === 'filter') { S.wordFilter = el.dataset.f; render(true); return; }
    if (act === 'wflip') {
      var w = el.dataset.w;
      S.flipped[w] = !S.flipped[w];
      render(true); return;
    }
    if (act === 'spk') {
      e.stopPropagation();
      speak(el.dataset.w);
      return;
    }
    if (act === 'export') {
      var blob = new Blob([JSON.stringify(store, null, 2)], { type: 'application/json' });
      var a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'oral-lab-progress.json';
      a.click();
      toast('已导出进度文件');
      return;
    }
  });

  // 单句点击：播放，并同步当前句
  app.addEventListener('click', function (e) {
    var row = e.target.closest('.sent');
    if (row) {
      var n = Number(row.dataset.n);
      var l = curLesson();
      S.cur = n - 1;
      playFile(srcOf(l, n), { rate: S.rate, loop: S.loop });
      highlight(n);
    }
  });

  function speak(w) {
    if (!window.speechSynthesis) { toast('这台设备不支持朗读'); return; }
    var u = new SpeechSynthesisUtterance(w);
    u.lang = 'en-GB';
    u.rate = 0.9;
    speechSynthesis.cancel();
    speechSynthesis.speak(u);
  }

  document.addEventListener('keydown', function (e) {
    if (/input|textarea/i.test((e.target.tagName || ''))) return;
    if (S.view === 'lesson' || S.view === 'review') {
      if (e.code === 'Space') {
        e.preventDefault();
        var l = curLesson();
        if (S.view === 'lesson') {
          var s = l.sentences[S.cur];
          playFile(srcOf(l, s.n), { rate: S.rate, loop: S.loop });
        }
      }
      if (e.key === 'ArrowRight') { S.cur = Math.min(curLesson().sentences.length - 1, S.cur + 1); render(); }
      if (e.key === 'ArrowLeft') { S.cur = Math.max(0, S.cur - 1); render(); }
      if (e.key.toLowerCase() === 'r' && S.tab === 'shadow') startRec();
    }
  });

  /* ---------------- boot ---------------- */
  S.lessonId = LIB.lessons[0].id;

  function readRoute() {
    var h = decodeURIComponent(location.hash.replace(/^#\/?/, ''));
    var p = h.split('/');
    if (p[0] === 'lesson' && p[1]) {
      S.lessonId = p[1]; S.view = 'lesson'; S.tab = (p[2] || 'read');
      if (['read', 'shadow', 'recall', 'words', 'analysis', 'mnemonic'].indexOf(S.tab) < 0) S.tab = 'read';
    } else if (p[0] === 'words') { S.view = 'words'; }
    else if (p[0] === 'review') { S.view = 'review'; S.queue = dueItems(); S.qi = 0; }
    else { S.view = 'home'; }
  }
  readRoute();
  render();
  window.addEventListener('hashchange', function () {
    var before = S.view + S.tab + S.lessonId;
    readRoute();
    if (before !== S.view + S.tab + S.lessonId) render();
  });
})();
