/* 口语练习工作站 v2 · 单页应用（无依赖）
 * 结构：store → selectors → components → views → router → events
 */
(function () {
  'use strict';

  var LIB = window.LIBRARY;
  var app = document.getElementById('app');
  var toastEl = document.getElementById('toast');
  var KEY = 'oral-lab-v2';
  var OLD = 'oral-lab-v1';

  /* ============================ store ============================ */
  function emptyStore() { return { progress: {}, stars: [], stats: {}, log: [], goal: 10, settings: {} }; }
  function loadStore() {
    var d = null;
    try { d = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) {}
    if (!d) {
      try {
        var old = JSON.parse(localStorage.getItem(OLD) || 'null');
        if (old) { d = emptyStore(); d.progress = old.progress || {}; d.stars = old.stars || []; }
      } catch (e) {}
    }
    if (!d) d = emptyStore();
    if (!d.progress) d.progress = {};
    if (!d.stats) d.stats = {};
    if (!d.log) d.log = [];
    if (!d.goal) d.goal = 10;
    return d;
  }
  var store = loadStore();
  function save() { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) {} }

  var S = {
    view: 'today', lessonId: '001', mode: 'read', cur: 0,
    showZh: true, showTip: true, rate: 1, loop: false, reveal: false,
    wordFilter: 'all', flipped: {}, queue: [], qi: 0, fullMode: false, search: ''
  };

  /* ============================ utils ============================ */
  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }
  function pct(a, b) { return b ? Math.round((a / b) * 100) : 0; }
  function pad(n) { return n < 10 ? '0' + n : '' + n; }
  function dayKey(d) { d = d || new Date(); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function daysAgo(n) { var d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - n); return d; }
  var WD = ['日', '一', '二', '三', '四', '五', '六'];
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { toastEl.classList.remove('show'); }, 2100);
  }

  /* ============================ selectors ============================ */
  function lesson(id) {
    for (var i = 0; i < LIB.lessons.length; i++) if (LIB.lessons[i].id === id) return LIB.lessons[i];
    return LIB.lessons[0];
  }
  function curLesson() { return lesson(S.lessonId); }
  function prog(l, n) { return (store.progress[l.id] || {})[n] || null; }
  function mastered(l) {
    var c = 0;
    l.sentences.forEach(function (s) { var p = prog(l, s.n); if (p && p.level >= 2) c++; });
    return c;
  }
  function practiced(l) {
    var c = 0;
    l.sentences.forEach(function (s) { if (prog(l, s.n)) c++; });
    return c;
  }
  function dueItems() {
    var now = Date.now(), out = [];
    LIB.lessons.forEach(function (l) {
      l.sentences.forEach(function (s) {
        var p = prog(l, s.n);
        if (p && p.due && p.due <= now) out.push({ lessonId: l.id, n: s.n, s: s, due: p.due });
      });
    });
    return out.sort(function (a, b) { return a.due - b.due; });
  }
  function dueCount() { return dueItems().length; }
  function todayStat() { return store.stats[dayKey()] || { listen: 0, shadow: 0, mark: 0, words: 0 }; }
  function bump(kind, n) {
    var k = dayKey();
    var d = store.stats[k] || (store.stats[k] = { listen: 0, shadow: 0, mark: 0, words: 0 });
    d[kind] = (d[kind] || 0) + (n || 1);
    store.log.push({ t: Date.now(), k: kind });
    if (store.log.length > 800) store.log = store.log.slice(-800);
    save();
  }
  function streak() {
    var n = 0, i = 0;
    var t = store.stats[dayKey()];
    var has = t && (t.listen + t.shadow + t.mark + t.words) > 0;
    if (!has) i = 1;
    for (; i < 400; i++) {
      var d = store.stats[dayKey(daysAgo(i))];
      if (d && (d.listen + d.shadow + d.mark + d.words) > 0) n++;
      else break;
    }
    return n;
  }
  function totalMarks() {
    var c = 0;
    Object.keys(store.stats).forEach(function (k) { c += (store.stats[k].mark || 0); });
    return c;
  }
  function allWords() {
    var out = [];
    LIB.lessons.forEach(function (l) { l.vocab.forEach(function (v) { out.push({ v: v, lessonId: l.id }); }); });
    return out;
  }

  /* ============================ audio ============================ */
  var audio = new Audio();
  audio.preload = 'metadata';
  var durCache = {};
  function srcOf(l, n) { return l.audioDir + '/s' + pad(n) + '.mp3'; }
  function playFile(src, opts) {
    opts = opts || {};
    audio.pause();
    if (audio.src.indexOf(src) === -1) audio.src = src;
    audio.playbackRate = opts.rate || 1;
    audio.loop = !!opts.loop;
    var p = audio.play();
    if (p && p.catch) p.catch(function () { toast('音频加载失败：请通过本地服务打开'); });
  }
  audio.addEventListener('ended', function () { if (S.fullMode) { S.fullMode = false; highlight(-1); render(true); } });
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
      var a = new Audio(); a.preload = 'metadata';
      a.addEventListener('loadedmetadata', function () { durCache[src] = a.duration; res(a.duration); });
      a.addEventListener('error', function () { durCache[src] = 0; res(0); });
      a.src = src;
    });
  }

  /* ============================ recorder ============================ */
  var rec = { stream: null, mr: null, url: null, dur: 0, n: null };
  function stopStream() { if (rec.stream) { rec.stream.getTracks().forEach(function (t) { t.stop(); }); rec.stream = null; } }
  function startRec() {
    if (rec.mr && rec.mr.state === 'recording') { rec.mr.stop(); return; }
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { toast('此设备/地址不支持录音（需 https 或 localhost）'); return; }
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
        stopStream(); render(true);
      };
      rec.mr = mr; rec.n = S.cur; mr.start();
      bump('shadow'); render(true);
    }).catch(function () { toast('麦克风被拒绝，或当前地址不是安全上下文'); });
  }
  function playRec() {
    if (!rec.url) { toast('还没有录音'); return; }
    audio.pause(); audio.src = rec.url; audio.playbackRate = 1; audio.loop = false; audio.play();
  }
  function compare() {
    if (!rec.url) { toast('先录一遍，再对比'); return; }
    var l = curLesson(), s = l.sentences[S.cur];
    var src = srcOf(l, s.n);
    playFile(src, { rate: 1 });
    var wait = (durCache[src] || 2) * 1000 + 650;
    setTimeout(function () { audio.pause(); audio.src = rec.url; audio.play(); }, wait);
  }
  function speak(w) {
    if (!window.speechSynthesis) { toast('这台设备不支持朗读'); return; }
    var u = new SpeechSynthesisUtterance(w);
    u.lang = 'en-GB'; u.rate = 0.9;
    speechSynthesis.cancel(); speechSynthesis.speak(u);
  }

  /* ============================ components ============================ */
  var ICON = {
    mark: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"><path d="M4 15v-4M9 18V6M14 16V8M19 14v-3"/></svg>',
    flame: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2c1 4-3 5-3 9a3 3 0 006 0c0-2-1-3-1-3 2 1 4 3.5 4 7a6 6 0 11-12 0c0-6 6-7 6-13z"/></svg>'
  };

  function navHTML(active) {
    var items = [['today', '今日'], ['library', '课程'], ['words', '单词'], ['review', '复习'], ['stats', '数据']];
    var st = streak();
    return '<div class="nav">' +
      '<div class="logo"><span class="mark">' + ICON.mark + '</span>' +
      '<span class="name">口语练习<small>Speaking Lab</small></span></div>' +
      '<div class="nav-tabs">' + items.map(function (it) {
        return '<button class="ntab' + (active === it[0] ? ' on' : '') + '" data-act="nav" data-view="' + it[0] + '">' + it[1] + '</button>';
      }).join('') + '</div>' +
      '<div class="nav-right"><span class="streak">' + ICON.flame + (st > 0 ? st + ' 天' : '今天开始') + '</span>' +
      '<div class="avatar">我</div></div></div>';
  }

  function ringHTML(done, goal) {
    var r = 42, c = 2 * Math.PI * r, off = c * (1 - Math.min(1, goal ? done / goal : 0));
    return '<div class="ring"><svg width="104" height="104" viewBox="0 0 104 104">' +
      '<defs><linearGradient id="g1" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f0a06f"/><stop offset="100%" stop-color="#e2613c"/></linearGradient></defs>' +
      '<circle cx="52" cy="52" r="' + r + '" fill="none" stroke="#f3ece1" stroke-width="10"/>' +
      '<circle cx="52" cy="52" r="' + r + '" fill="none" stroke="url(#g1)" stroke-width="10" stroke-linecap="round" ' +
      'stroke-dasharray="' + c.toFixed(1) + '" stroke-dashoffset="' + off.toFixed(1) + '"/>' +
      '</svg><div class="val"><b>' + done + '</b><span>/ ' + goal + ' 句</span></div></div>';
  }

  function coverSVG(i) {
    var pal = [
      ['#FFE0C9', '#F6A98D', '#9FC4B6', '#2F6B63'],
      ['#E9E9F7', '#B9BBE3', '#9FC4B6', '#3F5D7A'],
      ['#FDEFC9', '#F2C98B', '#A9C9A0', '#4C6B3F']
    ][i % 3];
    return '<svg viewBox="0 0 600 240" preserveAspectRatio="xMidYMid slice">' +
      '<defs><linearGradient id="c' + i + '" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0%" stop-color="' + pal[0] + '"/><stop offset="100%" stop-color="' + pal[1] + '"/></linearGradient></defs>' +
      '<rect width="600" height="240" fill="url(#c' + i + ')"/>' +
      '<circle cx="470" cy="70" r="30" fill="#fff" opacity=".55"/>' +
      '<path d="M0 150 L90 110 L170 142 L260 96 L350 140 L440 108 L540 148 L600 126 L600 240 L0 240 Z" fill="' + pal[2] + '" opacity=".75"/>' +
      '<path d="M0 190 L110 160 L210 192 L320 158 L430 196 L540 168 L600 186 L600 240 L0 240 Z" fill="' + pal[3] + '" opacity=".9"/>' +
      '</svg>';
  }

  /* ============================ view: today ============================ */
  function todayHTML() {
    var l = lesson('001');
    var t = todayStat();
    var m = mastered(l);
    var hour = new Date().getHours();
    var greet = hour < 11 ? '早上好' : hour < 18 ? '下午好' : '晚上好';
    var due = dueItems();
    var marks = t.mark || 0;

    var steps = [
      { done: (t.listen || 0) >= 3, t: '精读一遍', d: '听原声，跟读 3 句', n: Math.min(t.listen || 0, 3) + '/3', act: 'read' },
      { done: (t.shadow || 0) >= 3, t: '跟读 3 句', d: '录音 + A/B 对比', n: Math.min(t.shadow || 0, 3) + '/3', act: 'shadow' },
      { done: (t.mark || 0) >= 5, t: '背诵 5 句', d: '只看中文说英文', n: Math.min(t.mark || 0, 5) + '/5', act: 'recall' },
      { done: due.length === 0, t: '清空今日复习', d: due.length ? ('到期 ' + due.length + ' 句') : '已完成', n: due.length ? due.length + ' 句' : '✓', act: 'review' }
    ];

    var planHTML = steps.map(function (s, i) {
      return '<div class="plan-item' + (s.done ? ' done' : '') + '" data-act="go" data-mode="' + s.act + '">' +
        '<div class="n">' + (s.done ? '✓' : (i + 1)) + '</div>' +
        '<div><div class="t">' + s.t + '</div><div class="d">' + s.d + '</div></div>' +
        '<div class="chk">' + s.n + '</div></div>';
    }).join('');

    var dueList = due.slice(0, 3).map(function (it) {
      var ll = lesson(it.lessonId);
      var ss = ll.sentences.filter(function (x) { return x.n === it.n; })[0];
      return '<div class="row" data-act="go-mode" data-id="' + ll.id + '" data-mode="recall">' +
        '<div class="thumb" style="background:linear-gradient(145deg,#3f8f84,#6fb8ac)">' + pad(ss.n) + '</div>' +
        '<div><div class="title">' + esc(ss.zh) + '</div><div class="meta">' + esc(ss.en.slice(0, 44)) + (ss.en.length > 44 ? '…' : '') + '</div></div>' +
        '<div class="pct">›</div></div>';
    }).join('');

    return navHTML('today') +
      '<div class="grid">' +
      '<div class="col">' +
        '<section class="hero">' +
          '<img class="bg" src="assets/hero.svg" alt="">' +
          '<div class="veil"></div>' +
          '<span class="hero-chip">LESSON ' + l.id + ' · TODAY</span>' +
          '<div class="hero-card">' +
            '<div class="hc-eyebrow">今日跟读 · 42 秒 · ' + l.sentences.length + ' 句</div>' +
            '<p class="hc-en">I don\'t care who is doing better than me.</p>' +
            '<p class="hc-zh">' + esc(l.title) + '</p>' +
            '<div class="hc-foot">' +
              '<div class="hc-prog"><div class="bar"><i style="width:' + pct(m, l.sentences.length) + '%"></i></div>' +
              '<span>' + m + ' / ' + l.sentences.length + ' 已拿下</span></div>' +
              '<div class="hc-actions">' +
                '<button class="pill-btn solid" data-act="go" data-mode="shadow">▶ 开始跟读</button>' +
                '<button class="pill-btn ghost" data-act="go" data-mode="read">看原文</button>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</section>' +
        '<section class="card sec-plan">' +
          '<div class="card-h"><h2>今日计划</h2><span class="more">4 步 · 约 12 分钟</span></div>' +
          '<div class="plan">' + planHTML + '</div>' +
        '</section>' +
        '<section class="card sec-cont">' +
          '<div class="card-h"><h2>继续练习</h2><button class="more" data-act="nav" data-view="library">课程库 ›</button></div>' +
          '<div class="row" data-act="open" data-id="' + l.id + '">' +
            '<div class="thumb">' + l.id + '</div>' +
            '<div><div class="title">' + esc(l.title) + '</div><div class="meta">' + esc(l.subtitle) + ' · ' + mastered(l) + '/' + l.sentences.length + ' 句</div></div>' +
            '<div class="pct">›</div></div>' +
        '</section>' +
      '</div>' +
      '<div class="col">' +
        '<section class="card sec-greet">' +
          '<div class="eyebrow">' + dayKey().replace(/-/g, '.') + '</div>' +
          '<h2 style="font-family:var(--serif);font-size:23px;margin:4px 0 2px;font-weight:600">' + greet + '，今天练 40 秒</h2>' +
          '<p class="small muted" style="margin:0">一段话练到能脱口而出，比十段泛听有用。</p>' +
          '<div class="ring-wrap" style="margin-top:16px">' + ringHTML(marks, store.goal) +
            '<div><div style="font-weight:600;font-size:14px">今日自评 ' + marks + ' 句</div>' +
            '<div class="small muted">目标 ' + store.goal + ' 句 · 连续 ' + streak() + ' 天</div>' +
            '<div class="bar teal" style="width:120px;margin-top:8px"><i style="width:' + pct(marks, store.goal) + '%"></i></div></div>' +
          '</div>' +
        '</section>' +
        '<section class="card tight sec-due">' +
          '<div class="card-h" style="margin-bottom:12px"><h2>今日复习</h2>' +
          '<button class="more" data-act="nav" data-view="review">' + (due.length ? due.length + ' 句待复习 ›' : '已清空') + '</button></div>' +
          (dueList || '<div class="empty" style="padding:22px">今天没有到期句子，安心练新的。</div>') +
        '</section>' +
        '<section class="card tight sec-week">' +
          '<div class="card-h" style="margin-bottom:8px"><h2>本周</h2><span class="more">连续 ' + streak() + ' 天</span></div>' +
          weekStrip() +
        '</section>' +
        '<section class="card tight sec-coach">' +
          '<div class="card-h" style="margin-bottom:12px"><h2>教练提示</h2><span class="more">自动</span></div>' +
          '<div class="bubbles">' +
            '<div class="bub">今天重点：<b>competition</b> 的重音在 <b>pe</b>，不是 COM。先单独把 <b>com-pə-TISH-ən</b> 说三遍。</div>' +
            '<div class="bub me">我刚录了一遍，比原声慢了 0.8 秒。</div>' +
            '<div class="bub">慢不是问题，<b>重音丢了</b>才是。用 0.9× 跟三遍，再压在原声下面重叠着说。</div>' +
          '</div>' +
        '</section>' +
      '</div></div>';
  }

  function weekStrip() {
    var out = '';
    for (var i = 6; i >= 0; i--) {
      var d = daysAgo(i), k = dayKey(d);
      var s = store.stats[k];
      var has = s && ((s.mark || 0) + (s.listen || 0) + (s.shadow || 0) > 0);
      out += '<div class="day' + (i === 0 ? ' today' : '') + (has ? ' hit' : '') + '">' +
        '<div class="dw">' + WD[d.getDay()] + '</div><div class="dn">' + d.getDate() + '</div><div class="dot"></div></div>';
    }
    return '<div class="week">' + out + '</div>';
  }

  /* ============================ view: library ============================ */
  function libraryHTML() {
    var cards = LIB.lessons.map(function (l, i) {
      var m = mastered(l);
      return '<div class="lesson-card" data-act="open" data-id="' + l.id + '">' +
        '<div class="cover">' + coverSVG(i) + '<span class="no">' + l.id + '</span></div>' +
        '<div class="body"><h3>' + esc(l.title) + '</h3>' +
        '<div class="meta">' + esc(l.subtitle) + ' · ' + esc(l.level) + '</div>' +
        '<div class="tags">' + l.tags.map(function (t, j) {
          return '<span class="tag ' + (j === 0 ? 'peach' : j === 1 ? 'mint' : 'lav') + '">' + esc(t) + '</span>';
        }).join('') + '</div>' +
        '<div class="foot"><div class="bar"><i style="width:' + pct(m, l.sentences.length) + '%"></i></div>' +
        '<span class="small muted">' + m + '/' + l.sentences.length + '</span></div></div></div>';
    }).join('');
    return navHTML('library') +
      '<div style="display:flex;align-items:flex-end;justify-content:space-between;gap:16px;margin:22px 0 16px">' +
      '<div><div class="eyebrow">Library</div>' +
      '<div style="display:flex;align-items:center;gap:10px"><h1 style="font-family:var(--serif);font-size:26px;margin:2px 0 4px;font-weight:600">课程库</h1>' +
      '<span class="tag mint">' + LIB.lessons.length + ' 期已收录</span></div>' +
      '<p class="small muted" style="margin:0">每期 40 秒左右，一套素材六种练法。</p></div></div>' +
      '<div class="lib-grid">' + cards +
      '<div class="add-card"><div><b>＋ 收录新的一期</b>把素材链接发给我，按 001 的标准加工<br><span class="small">原文 / 单词 / 语法 / 逻辑 / 口诀 / 音频</span></div></div>' +
      '</div>';
  }

  /* ============================ view: lesson ============================ */
  function lessonHTML() {
    var l = curLesson();
    var m = mastered(l);
    var modes = [['read', '精读'], ['shadow', '跟读'], ['recall', '背诵'], ['words', '单词'], ['analysis', '拆解'], ['mnemonic', '口诀']];
    var body = '';
    if (S.mode === 'read') body = readHTML(l);
    else if (S.mode === 'shadow') body = shadowHTML(l);
    else if (S.mode === 'recall') body = recallHTML(l);
    else if (S.mode === 'words') body = wordsBody(l);
    else if (S.mode === 'analysis') body = analysisHTML(l);
    else body = mnemonicHTML(l);

    return navHTML('library') +
      '<div class="lesson-top">' +
        '<button class="icon-btn" data-act="nav" data-view="library">‹</button>' +
        '<div class="lesson-title"><h1>' + esc(l.title) + '</h1>' +
        '<div class="meta"><span>' + esc(l.source) + '</span><span>' + esc(l.subtitle) + '</span>' +
        '<span>' + m + '/' + l.sentences.length + ' 句拿下</span></div></div>' +
      '</div>' +
      '<div class="seg">' + modes.map(function (x) {
        return '<button class="' + (S.mode === x[0] ? 'on' : '') + '" data-act="mode" data-mode="' + x[0] + '">' + x[1] + '</button>';
      }).join('') + '</div>' +
      '<div class="lesson-body">' + body + '</div>';
  }

  function readHTML(l) {
    var rows = l.sentences.map(function (s) {
      var p = prog(l, s.n);
      return '<div class="sent' + (S.showTip ? ' show-tip' : '') + '" data-n="' + s.n + '">' +
        '<div class="num">' + pad(s.n) + '</div>' +
        '<div><p class="en">' + esc(s.en) + '</p>' +
        (S.showZh ? '<p class="zh">' + esc(s.zh) + '</p>' : '') +
        '<p class="tip">' + esc(s.tip) + '</p></div>' +
        '<div class="play">' + (p && p.level >= 2 ? '✓' : '▶') + '</div></div>';
    }).join('');

    return '<div class="card">' +
      '<div class="read-bar">' +
      '<button class="chip' + (S.showZh ? ' on' : '') + '" data-act="toggle-zh">中文</button>' +
      '<button class="chip' + (S.showTip ? ' on' : '') + '" data-act="toggle-tip">发音提示</button>' +
      '<button class="chip' + (S.rate === 0.75 ? ' on' : '') + '" data-act="rate" data-rate="0.75">0.75×</button>' +
      '<button class="chip' + (S.rate === 0.9 ? ' on' : '') + '" data-act="rate" data-rate="0.9">0.9×</button>' +
      '<button class="chip' + (S.rate === 1 ? ' on' : '') + '" data-act="rate" data-rate="1">原速</button>' +
      '<button class="chip' + (S.loop ? ' on' : '') + '" data-act="loop">单句循环</button>' +
      '<button class="chip" data-act="full">▶ 全篇</button>' +
      '</div>' + rows + '</div>';
  }

  function waveHTML(n) {
    var bars = '', N = 32;
    for (var i = 0; i < N; i++) {
      var env = 0.45 + 0.55 * Math.sin(Math.PI * (i + 0.5) / N);
      var jit = 0.55 + 0.45 * Math.abs(Math.sin(i * 1.7 + n * 0.9));
      var h = 7 + Math.round(33 * env * jit);
      bars += '<i style="height:' + h + 'px"></i>';
    }
    return '<div class="wave" id="wave">' + bars + '</div>';
  }

  function shadowHTML(l) {
    var s = l.sentences[S.cur];
    var p = prog(l, s.n);
    var hasRec = !!rec.url && rec.n === s.n;
    return '<div class="stage">' +
      '<div class="stage-top"><span>第 ' + (S.cur + 1) + ' / ' + l.sentences.length + ' 句</span>' +
      '<span>' + (p ? '上次：' + ['再来', '还行', '拿下'][p.level] : '未练') + '</span></div>' +
      '<p class="en">' + esc(s.en) + '</p>' +
      '<p class="zh">' + esc(s.zh) + '</p>' +
      '<p class="tip">' + esc(s.tip) + '</p>' +
      waveHTML(s.n) +
      '<div class="durbar">' +
        '<div class="dur"><span class="lab">原声</span><div class="track"><i id="barOrig" style="width:0%"></i></div><span class="val" id="valOrig">--</span></div>' +
        '<div class="dur mine"><span class="lab">我的</span><div class="track"><i id="barMine" style="width:0%"></i></div><span class="val" id="valMine">' + (hasRec ? rec.dur.toFixed(1) + 's' : '--') + '</span></div>' +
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
      '<div class="stepper"><button class="act" data-act="nav-sent" data-d="-1">‹ 上一句</button>' +
      '<span class="small muted">先听 → 再录 → 最后 A/B</span>' +
      '<button class="act" data-act="nav-sent" data-d="1">下一句 ›</button></div>' +
    '</div>';
  }

  function recallHTML(l) {
    var s = l.sentences[S.cur];
    return '<div class="card"><div class="recall">' +
      '<div class="qcount">' + (S.cur + 1) + ' / ' + l.sentences.length + '</div>' +
      '<p class="zh">' + esc(s.zh) + '</p>' +
      '<p class="small muted">先出声说出英文，再点开对照</p>' +
      '<div class="answer' + (S.reveal ? '' : ' hidden') + '">' + esc(s.en) +
      '<span class="tip">' + esc(s.tip) + '</span></div>' +
      '<div class="recall-actions"><button class="btn ghost" data-act="reveal">' + (S.reveal ? '收起' : '显示原文') + '</button>' +
      '<button class="btn ghost" data-act="play">▶ 听原声</button></div>' +
      '<div class="rate-row" style="max-width:440px;margin:20px auto 0;border:none;padding:0">' +
      '<button class="rate" data-act="mark" data-l="0">再来</button>' +
      '<button class="rate" data-act="mark" data-l="1">还行</button>' +
      '<button class="rate" data-act="mark" data-l="2">拿下</button></div>' +
      '<div class="stepper" style="max-width:440px;margin:14px auto 0">' +
      '<button class="act" data-act="nav-sent" data-d="-1">‹ 上一句</button>' +
      '<button class="act" data-act="nav-sent" data-d="1">下一句 ›</button></div></div></div>';
  }

  /* ============================ view: words ============================ */
  function wordsBody(l) {
    var list = l ? l.vocab.map(function (v) { return { v: v, lessonId: l.id }; }) : allWords();
    return wordsUI(list);
  }
  function wordsUI(list) {
    var f = S.wordFilter, q = (S.search || '').trim().toLowerCase();
    if (f === 'core' || f === 'hard') list = list.filter(function (x) { return x.v.level === f; });
    if (q) list = list.filter(function (x) { return x.v.w.toLowerCase().indexOf(q) >= 0 || (x.v.cn || '').indexOf(q) >= 0; });
    var head = '<div class="read-bar">' +
      ['all|全部', 'core|核心词', 'hard|难词'].map(function (x) {
        var k = x.split('|');
        return '<button class="chip' + (f === k[0] ? ' on' : '') + '" data-act="filter" data-f="' + k[0] + '">' + k[1] + '</button>';
      }).join('') +
      '<input id="wsearch" value="' + esc(S.search) + '" placeholder="搜索单词或释义" style="margin-left:auto;padding:8px 14px;border-radius:999px;border:1px solid var(--line);background:var(--surface);font-size:12.5px;width:180px;outline:none">' +
      '</div>';
    if (!list.length) return head + '<div class="empty">没有匹配的单词。</div>';
    return head + '<div class="word-grid">' + list.map(function (x) {
      var v = x.v, flipped = S.flipped[v.w];
      return '<div class="wcard' + (flipped ? ' flip' : '') + '" data-act="wflip" data-w="' + esc(v.w) + '">' +
        '<div><div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px">' +
        '<span class="w">' + esc(v.w) + '</span>' +
        '<span class="badge' + (v.level === 'hard' ? ' hard' : '') + '">' + (v.level === 'hard' ? '难词' : '核心') + '</span></div>' +
        '<div class="ipa">' + esc(v.ipa) + ' <span class="pos">' + esc(v.pos) + '</span></div>' +
        (flipped ? '<div class="cn">' + esc(v.cn) + '</div><div class="ex">' + esc(v.ex) + '</div>' : '') + '</div>' +
        '<div class="foot"><button class="spk" data-act="spk" data-w="' + esc(v.w) + '">🔊 发音</button>' +
        '<span class="small muted">' + (flipped ? '收起' : '释义') + '</span></div></div>';
    }).join('') + '</div>';
  }
  function wordsHTML() {
    return navHTML('words') +
      '<div style="margin:22px 0 16px"><div class="eyebrow">Vocabulary</div>' +
      '<h1 style="font-family:var(--serif);font-size:26px;margin:2px 0 4px;font-weight:600">单词本</h1>' +
      '<p class="small muted" style="margin:0">共 ' + allWords().length + ' 个词 · 点卡片翻面</p></div>' +
      wordsUI(allWords());
  }

  /* ============================ view: review ============================ */
  function reviewHTML() {
    var q = S.queue.length ? S.queue : dueItems();
    var head = navHTML('review') +
      '<div style="margin:22px 0 6px;display:flex;justify-content:space-between;align-items:flex-end">' +
      '<div><div class="eyebrow">Review</div>' +
      '<h1 style="font-family:var(--serif);font-size:26px;margin:2px 0 4px;font-weight:600">今日复习</h1></div>' +
      (q.length ? '<span class="tag mint">' + Math.min(S.qi + 1, q.length) + ' / ' + q.length + '</span>' : '') + '</div>';

    if (!q.length) return head + '<div class="empty">今天没有到期句子。<br>去课程库练新的，或把「再来」的句子重录一遍。</div>';
    if (S.qi >= q.length) return head + '<div class="empty">这一轮复习完了，共 ' + q.length + ' 句。明天再来。</div>';

    var it = q[S.qi], l = lesson(it.lessonId);
    var s = l.sentences.filter(function (x) { return x.n === it.n; })[0] || it.s;
    return head + '<div class="card" style="margin-top:10px"><div class="recall">' +
      '<div class="qcount">LESSON ' + l.id + ' · 第 ' + s.n + ' 句</div>' +
      '<p class="zh">' + esc(s.zh) + '</p>' +
      '<p class="small muted">先说出英文</p>' +
      '<div class="answer' + (S.reveal ? '' : ' hidden') + '">' + esc(s.en) + '<span class="tip">' + esc(s.tip) + '</span></div>' +
      '<div class="recall-actions"><button class="btn ghost" data-act="reveal">' + (S.reveal ? '收起' : '显示原文') + '</button>' +
      '<button class="btn ghost" data-act="rplay" data-id="' + l.id + '" data-n="' + s.n + '">▶ 听原声</button></div>' +
      '<div class="rate-row" style="max-width:440px;margin:20px auto 0;border:none;padding:0">' +
      '<button class="rate" data-act="rmark" data-l="0">再来</button>' +
      '<button class="rate" data-act="rmark" data-l="1">还行</button>' +
      '<button class="rate" data-act="rmark" data-l="2">拿下</button></div></div></div>';
  }

  /* ============================ view: stats ============================ */
  function statsHTML() {
    var l = lesson('001');
    var m = mastered(l), p = practiced(l);
    var days = [];
    for (var i = 6; i >= 0; i--) {
      var d = daysAgo(i), k = dayKey(d);
      var st = store.stats[k] || { mark: 0 };
      days.push({ lab: WD[d.getDay()], v: st.mark || 0 });
    }
    var max = Math.max.apply(null, days.map(function (x) { return x.v; }).concat([1]));
    var totalWeek = days.reduce(function (a, b) { return a + b.v; }, 0);
    var chart = days.map(function (x) {
      var h = totalWeek === 0 ? 8 : Math.max(8, Math.round((x.v / max) * 104));
      return '<div class="col-b"><div class="v-" style="height:' + h + 'px;opacity:' + (totalWeek === 0 ? '.35' : '1') + '"></div><div class="lab">' + x.lab + '</div></div>';
    }).join('');
    if (totalWeek === 0) chart += '<div style="position:absolute;left:0;right:0;top:46px;text-align:center;color:var(--muted);font-size:13px">还没有练习记录，今天先练 3 句</div>';

    var heat = '';
    for (var j = 27; j >= 0; j--) {
      var dd = daysAgo(j), kk = dayKey(dd), st2 = store.stats[kk];
      var n = st2 ? (st2.mark || 0) : 0;
      var lv = n === 0 ? '' : n < 3 ? ' l1' : n < 6 ? ' l2' : ' l3';
      heat += '<i class="' + lv + '" title="' + kk + ' · ' + n + ' 句"></i>';
    }

    return navHTML('stats') +
      '<div style="margin:22px 0 16px"><div class="eyebrow">Progress</div>' +
      '<h1 style="font-family:var(--serif);font-size:26px;margin:2px 0 4px;font-weight:600">数据</h1></div>' +
      '<div class="kpis">' +
        '<div class="kpi"><div class="k">累计自评</div><div class="v">' + totalMarks() + ' <small>句</small></div></div>' +
        '<div class="kpi"><div class="k">熟练</div><div class="v">' + m + ' <small>/ ' + l.sentences.length + '</small></div></div>' +
        '<div class="kpi"><div class="k">连续</div><div class="v">' + streak() + ' <small>天</small></div></div>' +
        '<div class="kpi"><div class="k">单词</div><div class="v">' + allWords().length + ' <small>个</small></div></div>' +
      '</div>' +
      '<div class="grid" style="grid-template-columns:1.5fr 1fr;margin-top:18px">' +
        '<div class="col"><section class="card"><div class="card-h"><h2>最近 7 天</h2><span class="more">按自评句数</span></div>' +
        '<div class="chart" style="position:relative">' + chart + '</div></section>' +
        '<section class="card"><div class="card-h"><h2>近 28 天打卡</h2><span class="more">颜色越深练得越多</span></div>' +
        '<div class="heat">' + heat + '</div>' +
        '<p class="small muted" style="margin:12px 0 0">本期已练 ' + p + ' 句，拿下 ' + m + ' 句。</p></section></div>' +
        '<div class="col"><section class="card"><div class="card-h"><h2>本期掌握度</h2></div>' +
        '<div class="bar" style="height:10px"><i style="width:' + pct(m, l.sentences.length) + '%"></i></div>' +
        '<p class="small muted" style="margin:10px 0 0">' + m + ' / ' + l.sentences.length + ' 句已「拿下」，' + (l.sentences.length - p) + ' 句还没开始。</p></section>' +
        '<section class="card"><div class="card-h"><h2>复习队列</h2></div>' +
        '<p class="small muted" style="margin:0">现在到期 <b>' + dueCount() + '</b> 句。间隔：再来 30 分钟 · 还行 1 天 · 拿下 3→7→14 天。</p>' +
        '<button class="btn sm" style="margin-top:12px" data-act="nav" data-view="review">去复习</button></section></div>' +
      '</div>';
  }

  /* ============================ analysis / mnemonic ============================ */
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
      '<h3 class="blk">七个手法</h3><div class="card" style="padding:6px 18px">' + dev + '</div>' +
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

  /* ============================ router ============================ */
  function syncHash() {
    var h = '#/today';
    if (S.view === 'lesson') h = '#/lesson/' + S.lessonId + '/' + S.mode;
    else if (S.view === 'library') h = '#/library';
    else if (S.view === 'words') h = '#/words';
    else if (S.view === 'review') h = '#/review';
    else if (S.view === 'stats') h = '#/stats';
    if (location.hash !== h) { try { history.replaceState(null, '', h); } catch (e) {} }
  }

  function readRoute() {
    var h = decodeURIComponent((location.hash || '').replace(/^#\/?/, ''));
    var p = h.split('/');
    if (p[0] === 'lesson' && p[1]) {
      S.view = 'lesson'; S.lessonId = p[1];
      var m = p[2] || 'read';
      S.mode = ['read', 'shadow', 'recall', 'words', 'analysis', 'mnemonic'].indexOf(m) >= 0 ? m : 'read';
      S.cur = 0;
    } else if (p[0] === 'library') S.view = 'library';
    else if (p[0] === 'words') S.view = 'words';
    else if (p[0] === 'review') { S.view = 'review'; S.queue = dueItems(); S.qi = 0; }
    else if (p[0] === 'stats') S.view = 'stats';
    else S.view = 'today';
  }

  function render(keepScroll) {
    var y = window.scrollY;
    syncHash();
    var html = '';
    if (S.view === 'today') html = todayHTML();
    else if (S.view === 'library') html = libraryHTML();
    else if (S.view === 'lesson') html = lessonHTML();
    else if (S.view === 'words') html = wordsHTML();
    else if (S.view === 'review') html = reviewHTML();
    else html = statsHTML();
    app.innerHTML = '<div class="shell">' + html + '</div>';
    if (keepScroll) window.scrollTo(0, y); else window.scrollTo(0, 0);
    afterRender();
  }

  function afterRender() {
    var inp = document.getElementById('wsearch');
    if (inp) {
      inp.addEventListener('input', function () {
        S.search = inp.value;
        var list = S.view === 'lesson' ? curLesson().vocab.map(function (v) { return { v: v }; }) : allWords();
        var grid = document.querySelector('.word-grid');
        var wrap = document.querySelector('.words-host');
        var tmp = document.createElement('div');
        tmp.innerHTML = wordsUI(list);
        var ng = tmp.querySelector('.word-grid');
        if (grid && ng) grid.replaceWith(ng);
        else if (grid) grid.outerHTML = tmp.innerHTML;
      });
    }
    if (S.view !== 'lesson' || S.mode !== 'shadow') return;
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
        var dev = Math.round(((mine - d) / d) * 100);
        vm.textContent = mine.toFixed(1) + 's' + (Math.abs(dev) >= 12 ? '（' + (dev > 0 ? '+' : '') + dev + '%）' : '（合拍）');
      }
    });
    var btn = document.getElementById('recBtn');
    if (btn && rec.mr && rec.mr.state === 'recording') btn.classList.add('recording');
  }

  /* ============================ actions ============================ */
  function goLesson(mode) {
    S.view = 'lesson'; S.mode = mode; S.cur = 0; S.reveal = false;
    S.fullMode = false; audio.pause(); render();
  }

  function markSent(l, n, level) {
    var p = store.progress[l.id] || (store.progress[l.id] = {});
    var prev = p[n] || { reps: 0 };
    var reps = level === 2 ? (prev.reps || 0) + 1 : 0;
    var intervals = [0, 1, 3, 7, 14];
    var days = intervals[Math.min(reps, intervals.length - 1)];
    if (level === 0) days = 0.02;
    else if (level === 1) days = Math.max(1, days);
    p[n] = { level: level, reps: reps, due: Date.now() + days * 864e5, at: Date.now() };
    save();
  }

  app.addEventListener('click', function (e) {
    var el = e.target.closest('[data-act]');
    if (!el) return;
    var act = el.dataset.act;
    var l = S.view === 'lesson' ? curLesson() : null;

    switch (act) {
      case 'nav':
        S.view = el.dataset.view;
        if (S.view === 'review') { S.queue = dueItems(); S.qi = 0; }
        S.reveal = false; audio.pause(); S.fullMode = false; render(); return;
      case 'open':
        S.lessonId = el.dataset.id; goLesson('read'); return;
      case 'go':
        if (el.dataset.mode === 'review') { S.view = 'review'; S.queue = dueItems(); S.qi = 0; render(); }
        else goLesson(el.dataset.mode);
        return;
      case 'go-mode':
        S.lessonId = el.dataset.id; goLesson(el.dataset.mode); return;
      case 'mode':
        S.mode = el.dataset.mode; S.cur = 0; S.reveal = false; audio.pause(); S.fullMode = false; render(); return;
      case 'toggle-zh': S.showZh = !S.showZh; render(true); return;
      case 'toggle-tip': S.showTip = !S.showTip; render(true); return;
      case 'rate': S.rate = Number(el.dataset.rate); render(true); return;
      case 'loop': S.loop = !S.loop; render(true); return;
      case 'play': {
        var s = l.sentences[S.cur];
        playFile(srcOf(l, s.n), { rate: S.rate, loop: S.loop });
        if (S.mode === 'read') bump('listen');
        return;
      }
      case 'full': S.fullMode = true; playFile(l.audioDir + '/full.mp3', { rate: 1 }); return;
      case 'slow': playFile(srcOf(l, l.sentences[S.cur].n), { rate: 0.7 }); return;
      case 'nav-sent': {
        var d = Number(el.dataset.d);
        S.cur = Math.max(0, Math.min(l.sentences.length - 1, S.cur + d));
        S.reveal = false; render(); return;
      }
      case 'rec': startRec(); return;
      case 'myrec': playRec(); return;
      case 'cmp': compare(); return;
      case 'reveal': S.reveal = !S.reveal; render(true); return;
      case 'mark':
      case 'rmark': {
        var lv = Number(el.dataset.l);
        if (act === 'mark') {
          var cs = l.sentences[S.cur];
          markSent(l, cs.n, lv);
          bump('mark');
          toast(['再来：30 分钟后再练', '还行：明天再练', '拿下：3 天后再复习'][lv]);
          S.cur = Math.min(l.sentences.length - 1, S.cur + 1);
          S.reveal = false; render();
        } else {
          var it = S.queue[S.qi];
          markSent(lesson(it.lessonId), it.n, lv);
          bump('mark'); S.qi++; S.reveal = false; render();
        }
        return;
      }
      case 'rplay': {
        var rl = lesson(el.dataset.id);
        playFile(srcOf(rl, Number(el.dataset.n)), { rate: 1 }); return;
      }
      case 'filter': S.wordFilter = el.dataset.f; render(true); return;
      case 'wflip':
        S.flipped[el.dataset.w] = !S.flipped[el.dataset.w];
        bump('words'); render(true); return;
      case 'spk': e.stopPropagation(); speak(el.dataset.w); return;
    }
  });

  app.addEventListener('click', function (e) {
    var row = e.target.closest('.sent');
    if (!row) return;
    var l = curLesson(), n = Number(row.dataset.n);
    S.cur = n - 1;
    playFile(srcOf(l, n), { rate: S.rate, loop: S.loop });
    bump('listen');
    highlight(n);
  });

  document.addEventListener('keydown', function (e) {
    if (/input|textarea/i.test(e.target.tagName || '')) return;
    if (S.view !== 'lesson') return;
    var l = curLesson();
    if (e.code === 'Space') {
      e.preventDefault();
      playFile(srcOf(l, l.sentences[S.cur].n), { rate: S.rate, loop: S.loop });
    }
    if (e.key === 'ArrowRight') { S.cur = Math.min(l.sentences.length - 1, S.cur + 1); render(); }
    if (e.key === 'ArrowLeft') { S.cur = Math.max(0, S.cur - 1); render(); }
    if (e.key.toLowerCase() === 'r' && S.mode === 'shadow') startRec();
    if (e.key === 'Escape') { S.view = 'today'; render(); }
  });

  /* ============================ boot ============================ */
  S.lessonId = LIB.lessons[0].id;
  readRoute();
  render();
  window.addEventListener('hashchange', function () {
    var before = S.view + '|' + S.mode + '|' + S.lessonId;
    readRoute();
    if (before !== S.view + '|' + S.mode + '|' + S.lessonId) render();
  });
})();
