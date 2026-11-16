/* 口语练习工作站 · 地形图步道
   结构：store → 地图生成 → 视图（今日/图谱/档案/会话/单句）→ 路由 → 事件
   核心机制：播放 → 留白（等你说）→ 推进；练习时地图反相成夜间导航。
*/
(function () {
  'use strict';

  var LIB = window.LIBRARY;

  /* B 阶段精讲：把 detail.js 的覆盖层合并进课程 */
  if (window.DETAIL) {
    LIB.lessons.forEach(function (l) {
      var d = window.DETAIL[l.id];
      if (!d) return;
      if (d.sentences && d.sentences.length) {
        d.sentences.forEach(function (s2, i) { if (!s2.n) s2.n = i + 1; });
        l.sentences = d.sentences;
      }
      if (d.starts) l.starts = d.starts;
      (d.zh || []).forEach(function (z, i) { if (l.sentences[i] && z) l.sentences[i].zh = z; });
      (d.tips || []).forEach(function (t, i) { if (l.sentences[i] && t) l.sentences[i].tip = t; });
      if (d.vocab) l.vocab = d.vocab;
      if (d.chunks) l.chunks = d.chunks;
      if (d.grammar) l.grammar = d.grammar;
      if (d.logic) l.logic = d.logic;
      if (d.mnemonic) l.mnemonic = d.mnemonic;
    });
  }
  var app = document.getElementById('app');
  var toastEl = document.getElementById('toast');

  /* ============================== store ============================== */
  var KEY = 'oral-lab-v3';
  function emptyStore() { return { progress: {}, stats: {}, log: [], goal: 10, pending: [] }; }
  function loadStore() {
    var d = null;
    try { d = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) {}
    if (!d) {
      ['oral-lab-v2', 'oral-lab-v1'].some(function (k) {
        try {
          var o = JSON.parse(localStorage.getItem(k) || 'null');
          if (o) { d = emptyStore(); d.progress = o.progress || {}; d.stats = o.stats || {}; return true; }
        } catch (e) {}
        return false;
      });
    }
    if (!d) d = emptyStore();
    d.progress = d.progress || {}; d.stats = d.stats || {}; d.log = d.log || []; d.goal = d.goal || 10; d.pending = d.pending || [];
    return d;
  }
  var store = loadStore();
  function save() { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) {} }

  /* ============================== 状态 ============================== */
  var S = { view: 'today', lens: 'structure', current: '001', drill: { lessonId: '001', n: 1 }, session: null, hl: [], rate: 1, showNext: true, vmode: 'cards', vq: '', vfilter: 'all', vopen: {}, flash: null };

  /* ============================== 工具 ============================== */
  function pad(n) { return n < 10 ? '0' + n : '' + n; }
  function dayKey(d) { d = d || new Date(); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function daysAgo(n) { var d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - n); return d; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function toast(m) {
    toastEl.textContent = m; toastEl.classList.add('show');
    clearTimeout(toast._t); toast._t = setTimeout(function () { toastEl.classList.remove('show'); }, 2200);
  }
  function lesson(id) { for (var i = 0; i < LIB.lessons.length; i++) if (LIB.lessons[i].id === id) return LIB.lessons[i]; return LIB.lessons[0]; }
  function prog(l, n) { return (store.progress[l.id] || {})[n] || null; }
  function mastered(l) { var c = 0; l.sentences.forEach(function (s) { var p = prog(l, s.n); if (p && p.level >= 2) c++; }); return c; }
  function masteredSet(l) { var o = {}; l.sentences.forEach(function (s) { var p = prog(l, s.n); if (p && p.level >= 2) o[s.n] = 1; }); return o; }
  function dueItems() {
    var now = Date.now(), out = [];
    LIB.lessons.forEach(function (l) {
      l.sentences.forEach(function (s) {
        var p = prog(l, s.n);
        if (p && p.due && p.due <= now) out.push({ lessonId: l.id, n: s.n });
      });
    });
    return out.sort(function (a, b) { return a.n - b.n; });
  }
  function statToday() { return store.stats[dayKey()] || { listen: 0, shadow: 0, mark: 0 }; }
  function bump(k) {
    var d = store.stats[dayKey()] || (store.stats[dayKey()] = { listen: 0, shadow: 0, mark: 0 });
    d[k] = (d[k] || 0) + 1; save();
  }
  function streak() {
    var n = 0, i = 0;
    var t = store.stats[dayKey()];
    if (!t || !(t.listen + t.shadow + t.mark)) i = 1;
    for (; i < 400; i++) {
      var d = store.stats[dayKey(daysAgo(i))];
      if (d && (d.listen + d.shadow + d.mark) > 0) n++; else break;
    }
    return n;
  }
  function markSent(l, n, level) {
    var p = store.progress[l.id] || (store.progress[l.id] = {});
    var prev = p[n] || { reps: 0 };
    var reps = level === 2 ? (prev.reps || 0) + 1 : 0;
    var days = [0, 1, 3, 7, 14][Math.min(reps, 4)];
    if (level === 0) days = 0.02; else if (level === 1) days = Math.max(1, days);
    p[n] = { level: level, reps: reps, due: Date.now() + days * 864e5, at: Date.now() };
    save();
  }

  /* ============================== 图标 ============================== */
  var I = {
    play: '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 1.4v9.2L10.4 6z" fill="currentColor"/></svg>',
    pause: '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.6 1.6h2.4v8.8H2.6zM7 1.6h2.4v8.8H7z" fill="currentColor"/></svg>',
    next: '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 1.6L7.6 6 2 10.4zM8.4 1.6h1.8v8.8H8.4z" fill="currentColor"/></svg>',
    flame: '<svg viewBox="0 0 16 16" fill="none" stroke-width="1.4" aria-hidden="true"><path d="M8 2c.8 2.6-2 3.4-2 6a2 2 0 004 0c0-1.3-.6-2-.6-2 1.4.7 2.6 2.3 2.6 4.6a4 4 0 11-8 0C4 6 8 5 8 2z"/></svg>',
    arrow: '<svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M2 6h8M6.6 2.6L10 6l-3.4 3.4"/></svg>'
  };

  /* ============================== 音频 ============================== */
  var audio = new Audio();
  audio.preload = 'auto';
  var lastDur = 2.4;
  function srcOf(l, n) { return l.audioDir + '/s' + pad(n) + '.mp3'; }
  function playSentence(l, n, rate) {
    audio.pause();
    audio.src = srcOf(l, n);
    audio.playbackRate = rate || 1;
    audio.loop = false;
    var p = audio.play();
    if (p && p.catch) p.catch(function () { toast('音频没有加载：请通过 start.command 打开'); });
  }
  audio.addEventListener('loadedmetadata', function () { if (isFinite(audio.duration)) lastDur = audio.duration; });
  audio.addEventListener('timeupdate', function () {
    var bar = document.getElementById('warmbar');
    if (bar && audio.duration) bar.style.width = Math.min(100, (audio.currentTime / audio.duration) * 100) + '%';
  });

  /* ============================== 地图 ============================== */
  var VW = 1200, VH = 560;
  function routePoints(count) {
    var n = count || 15, pts = [], span = 960;
    for (var i = 0; i < n; i++) {
      var t = n > 1 ? i / (n - 1) : 0;
      pts.push([120 + t * span, 300 + 74 * Math.sin(t * n * 0.55 + 0.35) - t * 36]);
    }
    return pts;
  }
  function contour(cx, cy, r, seed, amp) {
    var pts = [];
    for (var a = 0; a <= 72; a++) {
      var th = a / 72 * Math.PI * 2;
      var rr = r * (1 + amp * Math.sin(3 * th + seed) + amp * 0.55 * Math.sin(5 * th + seed * 1.7));
      pts.push((cx + rr * Math.cos(th) * 1.42).toFixed(1) + ' ' + (cy + rr * Math.sin(th) * 0.72).toFixed(1));
    }
    return 'M' + pts.join(' L') + ' Z';
  }
  function mapSVG(o) {
    o = o || {};
    var pts = routePoints(o.count);
    var ms = o.mastered || {};
    var hl = o.hl || [];
    var progIdx = o.progress == null ? 0 : o.progress;

    var rings = '', bands = '';
    for (var k = 1; k <= 8; k++) {
      var cd = contour(600, 246, 26 + k * 26, 1.3 + k * 0.11, 0.10);
      rings += '<path d="' + cd + '"/>';
      if (k === 3) bands += '<path d="' + cd + '" fill="rgba(240,163,94,.06)" stroke="none"/>';
      if (k === 6) bands += '<path d="' + cd + '" fill="rgba(120,198,174,.05)" stroke="none"/>';
    }
    for (var m = 1; m <= 5; m++) {
      var cd2 = contour(236, 372, 22 + m * 24, 2.6 + m * 0.2, 0.13);
      rings += '<path d="' + cd2 + '"/>';
      if (m === 3) bands += '<path d="' + cd2 + '" fill="rgba(167,154,212,.06)" stroke="none"/>';
    }
    for (var q = 1; q <= 4; q++) rings += '<path d="' + contour(1002, 168, 18 + q * 22, 4.1 + q * 0.17, 0.11) + '"/>';

    var lake = '<path d="M846 372 C876 344 936 336 972 356 C1006 375 1008 412 978 428 C944 446 878 442 852 420 C838 408 836 386 846 372 Z" fill="var(--water)" opacity=".9"/>' +
      '<path d="M872 386 C896 372 934 370 956 382" fill="none" stroke="var(--surface)" stroke-width="1.2" opacity=".55"/>';

    var veg = '<path d="M300 150 C356 128 420 140 436 168 C452 196 416 220 366 216 C318 212 288 186 300 150 Z" fill="var(--veg)" opacity=".75"/>' +
      '<path d="M120 250 C160 232 206 240 216 262 C226 284 200 300 164 296 C130 292 110 272 120 250 Z" fill="var(--veg)" opacity=".5"/>';

    var d = 'M' + pts.map(function (p) { return p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join(' L');
    var route = '<path d="' + d + '" fill="none" stroke="var(--route)" stroke-width="' + (o.compact ? 4.5 : 3) + '" stroke-linejoin="round" stroke-linecap="round"/>';

    var ticks = '';
    pts.forEach(function (p, i) {
      var n = i + 1;
      var filled = ms[n] || hl.indexOf(n) >= 0;
      var isCur = n === progIdx;
      var r = isCur ? 7 : 4.4;
      ticks += '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="' + r + '" fill="' + (isCur ? 'var(--c2)' : filled ? 'var(--c3)' : 'var(--surface)') + '" stroke="' + (isCur ? 'var(--c2)' : filled ? 'var(--c3)' : 'var(--route)') + '" stroke-width="' + (isCur ? 2.5 : 1.4) + '" data-tick="' + n + '"/>';
      if (isCur) ticks += '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="13" fill="none" stroke="var(--route)" stroke-width="1" opacity=".45"/>';
    });

    var stations = '';
    var stationIdx = [0, 3, 6, 9, 12].filter(function (x) { return x < pts.length; });
    if (!o.compact) stationIdx.forEach(function (idx, si) {
      var p = pts[idx];
      stations += '<g><rect x="' + (p[0] - 13).toFixed(1) + '" y="' + (p[1] - 40).toFixed(1) + '" width="26" height="26" rx="3" fill="var(--bg)" stroke="var(--muted)" stroke-width="1"/>' +
        '<text x="' + p[0].toFixed(1) + '" y="' + (p[1] - 22).toFixed(1) + '" text-anchor="middle" font-size="13" font-family="sans-serif" font-weight="600" fill="var(--ink-2)">' + (si + 1) + '</text></g>';
    });

    var you = '';
    if (progIdx > 0 && !o.compact) {
      var yp = pts[Math.min(progIdx - 1, 14)];
      you = '<text x="' + (yp[0] - 16).toFixed(1) + '" y="' + (yp[1] + 30).toFixed(1) + '" font-size="11" font-family="sans-serif" fill="var(--route-2)">你在这里</text>';
    }

    var vb = o.compact ? '60 175 1080 270' : ('0 0 ' + VW + ' ' + VH);
    return '<svg class="map" viewBox="' + vb + '"' + (o.compact ? ' preserveAspectRatio="xMidYMid meet"' : '') + ' role="img" aria-label="本期路线图">' +
      bands +
      '<g fill="none" stroke="var(--contour)" stroke-width="1" opacity=".9">' + rings + '</g>' +
      veg + lake + route + stations + ticks + you + '</svg>';
  }

  /* ============================== 顶栏 ============================== */
  function topbar(active) {
    var items = [['today', '今日'], ['library', '素材库'], ['vocab', '词汇'], ['atlas', '图谱'], ['vault', '档案']];
    var st = streak();
    return '<div class="topbar">' +
      '<div class="brand"><b>口语练习工作站</b><span>Trail ' + S.current + '</span></div>' +
      '<nav class="nav">' + items.map(function (it) {
        return '<a href="#/' + it[0] + '" class="' + (active === it[0] ? 'on' : '') + '">' + it[1] + '</a>';
      }).join('') + '</nav>' +
      '<div class="top-right"><span class="coord">' + dayKey().replace(/-/g, '.') + '</span>' +
      '<span class="streak">' + I.flame + (st > 0 ? '连续 ' + st + ' 天' : '今天开始') + '</span></div></div>';
  }

  /* ============================== 今日 ============================== */
  function todayHTML() {
    var l = lesson(S.current);
    var ms = masteredSet(l), m = mastered(l), due = dueItems(), st = statToday();

    var stations = [
      ['01', '热身', '全篇听一遍', st.listen > 0],
      ['02', '回声', '播一句，留一句给你', st.shadow > 0],
      ['03', '抽背', '5 句，只看中文', st.mark > 0],
      ['04', '输出', '60 秒，说自己的版本', false],
      ['05', '收队', '记下今天的进度', false]
    ];

    var plate = '<div class="plate"><div class="graticule"></div>' +
      mapSVG({ mastered: ms, progress: Math.max(1, m), count: l.sentences.length }) +
      '<div class="status">已拿下 <b>' + m + '</b> / ' + l.sentences.length + ' 句<br>到期复习 <b>' + due.length + '</b> 句</div>' +
      '</div>';

    var rail = '<aside class="rail">' +
      '<div class="stat-tile" style="--c:var(--c1)"><span>连续</span><b>' + streak() + '<i>天</i></b></div>' +
      '<div class="stat-tile" style="--c:var(--c2)"><span>今日自评</span><b>' + (statToday().mark || 0) + '<i>句</i></b></div>' +
      '<div class="stat-tile" style="--c:var(--c3)"><span>已拿下</span><b>' + m + '<i>/ ' + l.sentences.length + '</i></b></div>' +
      '<div class="stat-tile" style="--c:var(--c4)"><span>到期复习</span><b>' + due.length + '<i>句</i></b></div>' +
      '<button class="go" data-act="start">开始走这段路 ' + I.play + '</button>' +
      '<p class="hint">五站 · 约 10 分钟' + (due.length ? ' · 含 ' + due.length + ' 句复习' : '') + '</p>' +
      '</aside>';

    return '<div class="today-grid"><div>' + plate + '</div>' + rail + '</div>' +
      '<div class="stations">' + stations.map(function (s) {
        return '<div class="station' + (s[3] ? ' done' : '') + '"><i>' + s[0] + '</i><b><span class="sd c' + (4 - s[0].slice(-1) * 1 + 0) + '"></span>' + s[1] + '</b><span>' + s[2] + '</span></div>';
      }).join('') + '</div>' +
      '<div class="anchor"><p class="en">' + esc(l.sentences[0].en) + '</p>' +
      '<p class="zh">' + esc(l.sentences[0].zh) + ' 今天这一段，从第 1 句到第 ' + l.sentences.length + ' 句。</p>' +
      '<div class="meta"><span>第 ' + l.id + ' 期 · ' + l.sentences.length + ' 句</span><span>' + l.level + '</span>' +
      '<a href="#/atlas">看这段路怎么拆</a></div>' +
      '<div class="tagrow">' + l.tags.map(function (t, i) { return '<span class="tagx" style="--c:var(--c' + ((i % 5) + 1) + ')">' + esc(t) + '</span>'; }).join('') + '</div></div>';
  }

  /* ============================== 图谱 ============================== */
  function stripTags(s) { return String(s).replace(/<[^>]+>/g, ''); }
  function sentencesWithWord(l, w) {
    var aliases = {
      grow: ['grow', 'grew', 'grown'], improve: ['improve', 'improved'], learn: ['learn', 'learned', 'learnt'],
      matter: ['matter', 'matters'], limit: ['limit', 'limits'], challenge: ['challenge'],
      version: ['version'], person: ['person'], success: ['success'], care: ['care']
    };
    var forms = aliases[w] || [w];
    var out = [];
    l.sentences.forEach(function (s) {
      var low = s.en.toLowerCase();
      if (forms.some(function (f) { return low.indexOf(f) >= 0; })) out.push(s.n);
    });
    return out;
  }

  /* ============================== 图幅 ============================== */
  function parseIntake(text) {
    var m = text.match(/https?:\/\/[^\s，。；]+/);
    var url = m ? m[0] : '';
    var plat = '主题';
    if (/douyin\.com|iesdouyin/.test(url)) plat = '抖音';
    else if (/xiaohongshu|xhslink/.test(url)) plat = '小红书';
    else if (/bilibili|b23\.tv/.test(url)) plat = 'B站';
    else if (/ted\.com/.test(url)) plat = 'TED';
    else if (/youtube|youtu\.be/.test(url)) plat = 'YouTube';
    else if (/weixin|qq\.com/.test(url)) plat = '视频号';
    else if (url) plat = '链接';
    return { url: url, plat: plat };
  }

  /* ============================== 词汇 ============================== */
  function allVocab() {
    var map = {};
    LIB.lessons.forEach(function (l) {
      (l.vocab || []).forEach(function (v) {
        var k = v.w.toLowerCase();
        if (!map[k]) map[k] = { w: v.w, ipa: v.ipa, pos: v.pos, cn: v.cn, ex: v.ex, level: v.level, lessons: [] };
        if (map[k].lessons.indexOf(l.id) < 0) map[k].lessons.push(l.id);
      });
    });
    var rmap = {};
    (window.ROOTS || []).forEach(function (r) { r.words.forEach(function (w) { rmap[w.toLowerCase()] = r; }); });
    var arr = Object.keys(map).map(function (k) {
      var v = map[k];
      v.root = rmap[k] || null;
      v.tag = (window.VOCAB_META || {})[v.w] || "";
      return v;
    });
    arr.sort(function (a, b) { return a.w.toLowerCase() < b.w.toLowerCase() ? -1 : 1; });
    return arr;
  }

  function vocabFiltered() {
    var arr = allVocab(), q = (S.vq || "").trim().toLowerCase();
    if (S.vfilter === "core" || S.vfilter === "hard") arr = arr.filter(function (v) { return v.level === S.vfilter; });
    if (S.vfilter === "root") arr = arr.filter(function (v) { return !!v.root; });
    if (S.vfilter === "old") arr = arr.filter(function (v) { return v.tag === "古语"; });
    if (q) arr = arr.filter(function (v) { return v.w.toLowerCase().indexOf(q) >= 0 || (v.cn || "").indexOf(q) >= 0; });
    return arr;
  }

  function vocabHTML() {
    var all = allVocab();
    var core = all.filter(function (v) { return v.level === "core"; }).length;
    var hard = all.filter(function (v) { return v.level === "hard"; }).length;
    var rooted = all.filter(function (v) { return !!v.root; }).length;

    var head = '<div style="display:flex;align-items:flex-end;justify-content:space-between;gap:16px;margin:26px 0 6px;flex-wrap:wrap">' +
      '<div><div style="display:flex;align-items:center;gap:10px"><h1 style="font-family:var(--serif);font-size:26px;margin:0;font-weight:400">词汇</h1>' +
      '<span class="tagx" style="--c:var(--c1)">' + all.length + ' 词</span></div>' +
      '<p style="margin:6px 0 0;color:var(--muted);font-size:13px">来自 ' + LIB.lessons.length + ' 期 · 核心 ' + core + ' · 难词 ' + hard + ' · 已归词根 ' + rooted + '</p></div>' +
      '<div class="vmodes">' +
      [['cards', '卡片'], ['roots', '词根'], ['flash', '闪卡']].map(function (m) {
        return '<button class="vtab' + (S.vmode === m[0] ? ' on' : '') + '" data-act="vmode" data-m="' + m[0] + '">' + m[1] + '</button>';
      }).join('') + '</div></div>';

    var bar = '<div class="vbar">' +
      ['all|全部', 'core|核心', 'hard|难词', 'root|有词根', 'old|古语'].map(function (x) {
        var k = x.split('|');
        return '<button class="chip' + (S.vfilter === k[0] ? ' on' : '') + '" data-act="vfilter" data-f="' + k[0] + '">' + k[1] + '</button>';
      }).join('') +
      '<input id="vsearch" class="vsearch" placeholder="搜词或释义" value="' + esc(S.vq) + '">' +
      '</div>';

    if (S.vmode === 'roots') {
      var groups = (window.ROOTS || []).map(function (r) {
        var ws = all.filter(function (v) { return v.root && v.root.key === r.key; });
        return { r: r, ws: ws };
      }).filter(function (g) { return g.ws.length; });
      var noRoot = all.filter(function (v) { return !v.root; });
      return head + bar +
        '<div class="roots">' + groups.map(function (g) {
          return '<section class="root-block"><div class="root-head"><b>' + esc(g.r.label) + '</b>' +
            '<span>' + esc(g.r.meaning) + '</span><em>' + g.ws.length + ' 词</em></div>' +
            '<p class="root-note">' + esc(g.r.note) + '</p>' +
            '<div class="root-words">' + g.ws.map(function (v) {
              return '<button class="vchip" data-act="vflip" data-w="' + esc(v.w) + '"><b>' + esc(v.w) + '</b><i>' + esc(v.ipa) + '</i><span>' + esc(v.cn) + '</span></button>';
            }).join('') + '</div></section>';
        }).join('') + '</div>' +
        '<p style="margin:26px 0 0;color:var(--muted);font-size:12.5px">另有 ' + noRoot.length + ' 个基础词没有明显词根，可在「卡片」里单独看。</p>';
    }

    if (S.vmode === 'flash') {
      if (!S.flash) S.flash = vocabFiltered()[Math.floor(Math.random() * Math.max(1, vocabFiltered().length))] || null;
      var f = S.flash;
      if (!f) return head + bar + '<div class="empty">没有匹配的词。</div>';
      return head + bar + '<div class="flash-wrap">' +
        '<div class="flash-card' + (S.vopen[f.w] ? ' on' : '') + '" data-act="vflip" data-w="' + esc(f.w) + '">' +
        '<div class="flash-word">' + esc(f.w) + '</div>' +
        (S.vopen[f.w]
          ? '<div class="flash-ipa">' + esc(f.ipa) + '　' + esc(f.pos) + '</div><div class="flash-cn">' + esc(f.cn) + '</div><div class="flash-ex">' + esc(f.ex) + '</div>'
          : '<div class="flash-hint">点一下看释义</div>') +
        '</div>' +
        '<div class="flash-actions"><button class="btn" data-act="vnext">换一个</button>' +
        '<span style="color:var(--muted);font-size:12px">' + (S.vopen[f.w] ? '再点一次收起' : '') + '</span></div></div>';
    }

    var list = vocabFiltered();
    if (!list.length) return head + bar + '<div class="empty">没有匹配的词。</div>';
    return head + bar + '<div class="vgrid">' + list.map(function (v) {
      var open = S.vopen[v.w];
      return '<div class="vcard' + (open ? ' open' : '') + '" data-act="vflip" data-w="' + esc(v.w) + '">' +
        '<div class="vtop"><span class="vw">' + esc(v.w) + '</span>' +
        (v.tag ? '<span class="vtag">' + esc(v.tag) + '</span>' : '') + '</div>' +
        '<div class="vipa">' + esc(v.ipa) + '</div>' +
        '<div class="vcn">' + esc(v.pos) + ' ' + esc(v.cn) + '</div>' +
        (open ? '<div class="vex">' + esc(v.ex) + '</div>' : '') +
        '<div class="vfoot">' + (v.root ? '<span class="vroot">' + esc(v.root.label) + '</span>' : '<span class="vroot muted">—</span>') +
        '<span class="vles">' + (v.lessons.length > 2 ? '多期' : '第 ' + v.lessons.join('、') + ' 期') + '</span></div>' +
        '</div>';
    }).join('') + '</div>';
  }

  function sheetsHTML() {
    var total = Math.max(6, LIB.lessons.length + 1);
    var cells = '';
    for (var i = 1; i <= total; i++) {
      var l = LIB.lessons.filter(function (x) { return Number(x.id) === i; })[0];
      if (l) {
        var m = mastered(l);
        cells += '<a class="sheet" href="#/today" data-sheet="' + l.id + '" style="box-shadow:inset 0 2px 0 var(--c' + ((Number(l.id) % 5) + 1) + ')">' +
          '<div class="sheet-map">' + mapSVG({ mastered: masteredSet(l), progress: Math.max(1, m), compact: true, count: Math.min(15, l.sentences.length) }) + '</div>' +
          '<div class="sheet-body"><div class="sheet-code">图幅 ' + esc(l.id) + '</div>' +
          '<h3>' + esc(l.title) + '</h3>' +
          '<p>' + l.sentences.length + ' 句 · ' + esc(l.level) + ' · 已拿下 ' + m + '</p></div></a>';
      } else {
        cells += '<div class="sheet empty-sheet"><div class="sheet-code">图幅 ' + ('00' + i).slice(-3) + '</div>' +
          '<p>未收录</p><small>从下面贴一个链接进来</small></div>';
      }
    }

    var q = store.pending.slice().reverse();
    var queue = q.length ? q.map(function (it) {
      var t = new Date(it.at);
      var plat = it.plat || parseIntake(it.text).plat;
      return '<div class="qitem"><div><div><span class="plat">' + esc(plat) + '</span><span class="link">' + esc(it.text) + '</span></div>' +
        '<div class="when">' + t.getFullYear() + '.' + pad(t.getMonth() + 1) + '.' + pad(t.getDate()) + ' ' + pad(t.getHours()) + ':' + pad(t.getMinutes()) + ' · 待加工</div></div>' +
        '<div style="display:flex;gap:8px;align-items:center">' +
        '<button class="copy" data-act="q-copy" data-url="' + esc(it.url || '') + '">复制给我</button>' +
        '<button class="del" data-act="q-del" data-id="' + it.id + '">删除</button></div></div>';
    }).join('') : '<div class="empty" style="padding:18px 0">队列是空的。贴一个抖音链接，或写一句想练的主题。</div>';

    return '<h1 style="font-family:var(--serif);font-size:26px;margin:26px 0 4px;font-weight:400">素材库</h1>' +
      '<p style="margin:0 0 22px;color:var(--muted);font-size:13.5px;max-width:660px">一期是一幅图幅。已收录的在这里，没收录的排队等加工——你给链接，或者让我去找。</p>' +
      '<div class="sheets">' + cells + '</div>' +
      '<div class="intake">' +
      '<h2>收录新素材</h2>' +
      '<p class="hint">贴分享文案或链接，我会把链接和平台解析出来放进队列。<b>浏览器抓不了抖音的视频</b>，所以加进队列后点「复制给我」，把那条粘进对话，我在这边加工。</p>' +
      '<div class="form"><textarea id="intake" placeholder="https://v.douyin.com/…  或  找一段关于坚持的英文演讲"></textarea>' +
      '<button class="btn primary" data-act="q-add">加入队列</button></div>' +
      '<div class="queue">' + queue + '</div>' +
      '</div>';
  }

  function atlasHTML() {
    var l = lesson('001');
    var ms = masteredSet(l);
    var lens = [['structure', '结构'], ['words', '词'], ['grammar', '语法'], ['mnemonic', '口诀']];

    var map = '<div class="plate" style="margin-top:0"><div class="graticule"></div>' +
      mapSVG({ mastered: ms, progress: Math.max(1, mastered(l)), hl: S.hl, count: l.sentences.length }) +
      '<div class="status">点刻度去练<br>点右边的行高亮</div></div>';

    var body = '';
    if (S.lens === 'structure') {
      body = l.logic.flow.map(function (f) {
        var r = String(f.range).split(/[–-]/).map(Number);
        var from = r[0], to = r[1] || r[0], hl = [];
        for (var i = from; i <= to; i++) hl.push(i);
        return '<div class="band" data-hl="' + hl.join(',') + '"><div><div class="name">' + esc(f.name) + '</div><div class="range">第 ' + esc(f.range) + ' 句</div></div><p>' + esc(f.note) + '</p></div>';
      }).join('') +
        '<h3 style="font-family:var(--serif);font-size:18px;font-weight:400;margin:28px 0 4px">七个手法</h3>' +
        '<div>' + l.logic.devices.map(function (d) {
          return '<div class="row"><span class="n">' + esc(d.where) + '</span><span class="t">' + esc(d.name) + '<small>' + esc(d.why) + '</small></span><span class="r"></span></div>';
        }).join('') + '</div>';
    } else if (S.lens === 'words') {
      body = l.vocab.map(function (v) {
        var ns = sentencesWithWord(l, v.w);
        return '<div class="wrow" data-hl="' + ns.join(',') + '"><span class="w">' + esc(v.w) + '</span><span class="ipa">' + esc(v.ipa) + '</span>' +
          '<span class="cn">' + esc(v.cn) + (ns.length ? '<em>第 ' + ns.join('、') + ' 句</em>' : '') + '</span></div>';
      }).join('');
    } else if (S.lens === 'grammar') {
      body = l.grammar.map(function (g) {
        var ns = g.s || [];
        return '<div class="row" data-hl="' + ns.join(',') + '"><span class="n">' + (ns.length ? ns.join('·') : '—') + '</span>' +
          '<span class="t">' + esc(g.t) + '<small>' + esc(stripTags(g.body)).slice(0, 62) + '…</small></span>' +
          '<span class="r">' + esc(g.ex.split(' ').slice(0, 3).join(' ')) + '…</span></div>';
      }).join('');
    } else {
      body = l.mnemonic.blocks.map(function (b) {
        return '<div class="band"><div><div class="name">' + esc(b.hook) + '</div><div class="range">第 ' + esc(b.range) + ' 句</div></div><p>' + esc(b.img) + '</p></div>';
      }).join('') +
        '<div style="margin-top:18px;font-family:var(--serif);font-size:16px;line-height:2.2">' +
        l.mnemonic.nails.map(function (n, i) { return '<span style="margin-right:14px"><b style="color:var(--route);font-size:11px">' + (i + 1) + '</b> ' + esc(n) + '</span>'; }).join('') + '</div>' +
        '<p style="margin-top:16px;color:var(--ink-2);font-size:13.5px;line-height:1.9">' + esc(l.mnemonic.initials) + '<br><span style="color:var(--muted)">' + esc(l.mnemonic.sentence) + '</span></p>';
    }

    return '<h1 style="font-family:var(--serif);font-size:26px;margin:26px 0 0;font-weight:400">这段路怎么拆</h1>' +
      '<div class="lenses">' + lens.map(function (x) {
        return '<button class="' + (S.lens === x[0] ? 'on' : '') + '" data-lens="' + x[0] + '">' + x[1] + '</button>';
      }).join('') + '</div>' +
      '<div class="split"><div class="sticky">' + map + '</div><div>' + body + '</div></div>';
  }

  /* ============================== 档案 ============================== */
  function vaultHTML() {
    var l = lesson('001');
    var m = mastered(l), due = dueItems();
    var days = [];
    for (var i = 6; i >= 0; i--) {
      var d = store.stats[dayKey(daysAgo(i))];
      days.push({ lab: '日一二三四五六'[daysAgo(i).getDay()], v: d ? (d.mark || 0) : 0 });
    }
    var vals = days.map(function (x) { return x.v; });
    var profW = 300, profH = 78, padP = 4;
    var vmax = Math.max.apply(null, vals.concat([1]));
    var profPts = vals.map(function (v, i) {
      return [padP + i * ((profW - 2 * padP) / (vals.length - 1)), profH - padP - (v / vmax) * (profH - 2 * padP)];
    });
    var line = 'M' + profPts.map(function (p) { return p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join(' L');
    var area = line + ' L' + (profW - padP) + ' ' + (profH - padP) + ' L' + padP + ' ' + (profH - padP) + ' Z';
    var profile = '<svg viewBox="0 0 ' + profW + ' ' + profH + '" style="width:100%;max-width:340px;display:block" role="img" aria-label="最近七天自评曲线">' +
      '<path d="' + area + '" fill="var(--route-soft)" opacity=".55"/>' +
      '<path d="' + line + '" fill="none" stroke="var(--route)" stroke-width="1.8"/>' +
      profPts.map(function (p, i) { return vals[i] ? '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="3" fill="var(--route)"/>' : ''; }).join('') +
      '<path d="M' + padP + ' ' + (profH - padP) + ' H' + (profW - padP) + '" stroke="var(--rule)" stroke-width="1"/>' +
      '</svg>' +
      '<div style="display:flex;justify-content:space-between;max-width:340px;font-size:11px;color:var(--muted);margin-top:4px">' +
      days.map(function (x) { return '<span>' + x.lab + '</span>'; }).join('') + '</div>';

    var words = '';
    LIB.lessons.forEach(function (ll) {
      words += ll.vocab.map(function (v) {
        var ns = sentencesWithWord(ll, v.w);
        return '<div class="wrow" data-go="drill" data-n="' + (ns[0] || 1) + '"><span class="w">' + esc(v.w) + '</span><span class="ipa">' + esc(v.ipa) + '</span>' +
          '<span class="cn">' + esc(v.cn) + (ns.length ? '<em>第 ' + ns.join('、') + ' 句</em>' : '') + '</span></div>';
      }).join('');
    });

    return '<div class="split" style="margin-top:30px">' +
      '<div><h1 style="font-family:var(--serif);font-size:24px;margin:0 0 12px;font-weight:400">词表</h1>' +
      '<div style="display:flex;gap:16px;font-size:12px;color:var(--muted);margin-bottom:6px;border-top:1px solid var(--rule);padding-top:10px"><span>共 ' + i18nCount() + ' 个</span><span>英式音标</span><span>点一行去听那句</span></div>' +
      '<div class="rows">' + words + '</div></div>' +
      '<div><h1 style="font-family:var(--serif);font-size:24px;margin:0 0 12px;font-weight:400">记录</h1>' +
      '<div style="display:grid;grid-template-columns:1fr 1fr;border-top:1px solid var(--rule)">' +
      '<div style="padding:14px 0;border-bottom:1px solid var(--rule-2)"><div style="font-size:12px;color:var(--muted)">连续</div><div style="font-family:var(--serif);font-size:28px">' + streak() + ' 天</div></div>' +
      '<div style="padding:14px 0;border-bottom:1px solid var(--rule-2)"><div style="font-size:12px;color:var(--muted)">拿下</div><div style="font-family:var(--serif);font-size:28px">' + m + ' / ' + l.sentences.length + '</div></div>' +
      '<div style="padding:14px 0;border-bottom:1px solid var(--rule-2)"><div style="font-size:12px;color:var(--muted)">到期复习</div><div style="font-family:var(--serif);font-size:28px">' + due.length + ' 句</div></div>' +
      '<div style="padding:14px 0;border-bottom:1px solid var(--rule-2)"><div style="font-size:12px;color:var(--muted)">今天自评</div><div style="font-family:var(--serif);font-size:28px">' + (statToday().mark || 0) + ' 句</div></div>' +
      '</div>' +
      '<div style="margin-top:22px"><div style="font-size:12px;color:var(--muted);margin-bottom:8px">最近 7 天自评</div>' + profile + '</div>' +
      '<div style="margin-top:24px">' + (due.length
        ? '<button class="btn" style="border-color:var(--route);color:var(--route-2);margin-top:6px" data-act="review">复习这 ' + due.length + ' 句</button>'
        : '<p style="color:var(--muted);font-size:13px">今天没有到期句子。</p>') + '</div></div></div>';
  }
  function i18nCount() { var n = 0; LIB.lessons.forEach(function (l) { n += l.vocab.length; }); return n; }

  /* ============================== 会话 ============================== */
  var timers = { tick: null };
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function newSession() {
    var due = dueItems();
    var q = due.length >= 3 ? due.map(function (d) { return d.n; }).slice(0, 6) : shuffle([1, 2, 4, 5, 7, 8, 9, 10, 11, 13, 14]).slice(0, 5);
    return {
      stage: 0, echoIdx: 0, phase: 'idle', blankLeft: 0, blankTotal: 0,
      recallQ: q, recallIdx: 0, revealed: false,
      t0: Date.now(), stats: { heard: 0, echoed: 0, recalled: 0, mastered: 0 }, rate: 1
    };
  }
  function startSession() { S.session = newSession(); S.view = 'session'; render(); }
  function stopAudio() { audio.pause(); audio.onended = null; clearInterval(timers.tick); }

  function sessionHTML() {
    var s = S.session, l = lesson(S.current);
    if (!s) { S.view = 'today'; return todayHTML(); }
    var stages = ['热身', '回声', '抽背', '输出', '收队'];
    var top = '<div class="s-top"><span>第 ' + l.id + ' 期 · ' + (s.stage < 4 ? '第 ' + (s.stage + 1) + ' 站' : '已完成') + '</span>' +
      '<span class="stages">' + stages.map(function (x, i) {
        return '<span class="' + (i === s.stage ? 'on' : i < s.stage ? 'done' : '') + '">' + (i + 1) + ' ' + x + '</span>';
      }).join('') + '</span><button class="linkbtn" data-act="quit">结束</button></div>';

    if (s.stage === 0) {
      return '<div class="session">' + top + '<div class="s-stage">' +
        '<p class="s-zh">第 1 站 · 热身</p>' +
        '<h1 class="s-sentence">' + esc(l.sentences[0].en) + '</h1>' +
        '<p class="s-tip">先把整段听一遍，不用跟，只熟悉节奏。</p>' +
        '<div class="signal"><div class="track"><div class="seg play" id="warmbar" style="width:0;left:0;background:var(--blaze-night);opacity:.55"></div></div><div class="lbl"><span>全篇原声</span><span><b>00:42</b></span></div></div>' +
        '<div class="s-actions"><button class="btn primary" data-act="warm">' + I.play + ' 听全篇 42 秒</button>' +
        '<button class="btn" data-act="stage" data-to="1">直接进第 2 站 ' + I.arrow + '</button></div></div></div>';
    }

    if (s.stage === 1) {
      var sent = l.sentences[s.echoIdx];
      return '<div class="session">' + top + '<div class="s-stage">' +
        '<p class="s-zh">第 ' + (s.echoIdx + 1) + ' / ' + l.sentences.length + ' 句 · ' +
        (s.phase === 'blank' ? '轮到你说' : s.phase === 'play' ? '听原声' : '准备好就开始') + '</p>' +
        '<h1 class="s-sentence">' + esc(sent.en) + '</h1>' +
        '<p class="s-zh">' + esc(sent.zh) + '</p>' +
        '<p class="s-tip">' + esc(sent.tip) + '</p>' +
        (S.showNext && l.sentences[s.echoIdx + 1] ? (function () {
          var nx = l.sentences[s.echoIdx + 1];
          return '<div class="nextline"><span>下一句</span><p>' + esc(nx.en) + '</p>' +
            (nx.zh ? '<p class="nl-zh">' + esc(nx.zh) + '</p>' : '') + '</div>';
        })() : '') +
        '<div class="signal"><div class="track">' +
        '<div class="seg play" style="width:50%"></div><div class="seg blank" style="left:50%;right:0"></div>' +
        (s.phase === 'blank' ? '<div class="head" style="left:' + (50 + 50 * (1 - s.blankLeft / (s.blankTotal || 1))) + '%"></div>' : '') +
        '</div><div class="lbl"><span>原声</span><span>' + (s.phase === 'blank' ? '你的回声 · <b>' + s.blankLeft.toFixed(1) + 's</b>' : '留给你说') + '</span></div></div>' +
        '<div class="s-actions">' +
        (s.phase === 'play' ? '<button class="btn primary" data-act="echo-pause">' + I.pause + ' 暂停</button>'
          : s.phase === 'blank' ? '<button class="btn primary" data-act="echo-next">' + I.next + ' 说完了</button>'
            : '<button class="btn primary" data-act="echo-play">' + I.play + ' 播这一句</button>') +
        '<button class="btn" data-act="echo-slow">0.75×</button>' +
        '<button class="btn" data-act="echo-skip">跳过</button>' +
        '<button class="btn" data-act="toggle-next">' + (S.showNext ? '隐藏下一句' : '看下一句') + '</button></div></div></div>';
    }

    if (s.stage === 2) {
      if (s.recallIdx >= s.recallQ.length) {
        return '<div class="session">' + top + '<div class="s-stage"><p class="s-zh">抽背结束。</p>' +
          '<div class="s-actions"><button class="btn primary" data-act="stage" data-to="3">进第 4 站 · 输出 ' + I.arrow + '</button></div></div></div>';
      }
      var rs = l.sentences[s.recallQ[s.recallIdx] - 1];
      return '<div class="session">' + top + '<div class="s-stage s-card">' +
        '<p class="s-zh">第 3 站 · 抽背 ' + (s.recallIdx + 1) + ' / ' + s.recallQ.length + '</p>' +
        '<h1 class="s-sentence">' + esc(rs.zh) + '</h1>' +
        '<p class="s-tip">先说出口，再点开对照。</p>' +
        '<div class="answer' + (s.revealed ? '' : ' hidden') + '">' + esc(rs.en) + '</div>' +
        '<div class="s-actions"><button class="btn" data-act="reveal">' + (s.revealed ? '收起' : '看原文') + '</button>' +
        '<button class="btn" data-act="recall-play">' + I.play + ' 听这句</button></div>' +
        '<div class="rate"><button data-act="recall-rate" data-l="0">再来</button>' +
        '<button data-act="recall-rate" data-l="1">还行</button>' +
        '<button data-act="recall-rate" data-l="2">拿下</button></div></div></div>';
    }

    if (s.stage === 3) {
      return '<div class="session">' + top + '<div class="s-stage s-card">' +
        '<p class="s-zh">第 4 站 · 输出</p>' +
        '<h1 class="s-sentence" style="font-size:clamp(24px,3.4vw,38px)">用同一副骨架，说 40 秒你自己的版本。</h1>' +
        '<div style="margin-top:18px;color:var(--chalk-2);font-size:15px;line-height:2.2;border-top:1px solid var(--night-3);padding-top:16px">' +
        '我不在乎 ______，因为 ______。<br>我唯一需要超越的人，是 ______。<br>这才是真正重要的。</div>' +
        '<div class="s-actions"><button class="btn primary" data-act="stage" data-to="4">说完了，收队 ' + I.arrow + '</button>' +
        '<button class="btn" data-act="stage" data-to="2">回上一站</button></div></div></div>';
    }

    var mins = Math.max(1, Math.round((Date.now() - s.t0) / 60000));
    return '<div class="session">' + top + '<div class="s-stage">' +
      '<h1 class="s-sentence" style="font-size:clamp(28px,3.6vw,42px)">今天这一段，走完了。</h1>' +
      '<p class="s-zh">' + mins + ' 分钟 · 第 ' + l.id + ' 期</p>' +
      '<div class="summary"><div><b>' + s.stats.heard + '</b><span>听过</span></div>' +
      '<div><b>' + s.stats.echoed + '</b><span>跟读</span></div>' +
      '<div><b>' + s.stats.recalled + '</b><span>抽背</span></div>' +
      '<div><b>' + mastered(l) + '</b><span>累计拿下 / ' + l.sentences.length + '</span></div></div>' +
      '<div class="s-actions"><button class="btn primary" data-act="back-map">回到路线图 ' + I.arrow + '</button>' +
      '<button class="btn" data-act="start">再走一遍</button></div></div></div>';
  }

  function echoPlay() {
    var l = lesson(S.current), s = S.session;
    if (!s) return;
    clearInterval(timers.tick);
    s.phase = 'play';
    render(true);
    playSentence(l, l.sentences[s.echoIdx].n, s.rate);
    audio.onended = function () {
      if (!S.session || S.session.phase !== 'play') return;
      beginBlank();
    };
  }
  function beginBlank() {
    var s = S.session;
    var dur = Math.max(1.2, (lastDur || 2.4) * 1.0);
    s.phase = 'blank'; s.blankTotal = dur; s.blankLeft = dur;
    s.stats.echoed++; bump('shadow');
    render(true);
    clearInterval(timers.tick);
    timers.tick = setInterval(function () {
      if (!S.session || S.session.phase !== 'blank') { clearInterval(timers.tick); return; }
      S.session.blankLeft = Math.max(0, S.session.blankLeft - 0.1);
      var head = document.querySelector('.signal .head');
      if (head) head.style.left = (50 + 50 * (1 - S.session.blankLeft / (S.session.blankTotal || 1))) + '%';
      var lbl = document.querySelector('.signal .lbl b');
      if (lbl) lbl.textContent = S.session.blankLeft.toFixed(1) + 's';
      if (S.session.blankLeft <= 0) { clearInterval(timers.tick); echoNext(); }
    }, 100);
  }
  function echoNext() {
    var s = S.session;
    clearInterval(timers.tick);
    s.phase = 'idle';
    if (s.echoIdx >= 14) { s.stage = 2; s.recallIdx = 0; s.revealed = false; render(); return; }
    s.echoIdx++;
    render(true);
    setTimeout(function () { if (S.session && S.session.stage === 1 && S.session.phase === 'idle') echoPlay(); }, 400);
  }

  /* ============================== 单句 ============================== */
  function drillHTML() {
    var l = lesson(S.drill.lessonId), n = S.drill.n, s = l.sentences[n - 1], p = prog(l, n);
    var words = l.vocab.filter(function (v) { return sentencesWithWord(l, v.w).indexOf(n) >= 0; });
    var gram = l.grammar.filter(function (g) { return (g.s || []).indexOf(n) >= 0; });
    return '<div class="drill">' +
      '<div class="idx">第 ' + l.id + ' 期 · 第 ' + n + ' / ' + l.sentences.length + ' 句' + (p ? ' · ' + ['再来', '还行', '拿下'][p.level] : '') + '</div>' +
      '<p class="en">' + esc(s.en) + '</p>' +
      '<p class="zh">' + esc(s.zh) + '</p>' +
      '<p class="tip">' + esc(s.tip) + '</p>' +
      '<div class="s-actions"><button class="btn primary" data-act="drill-play">' + I.play + ' 原声</button>' +
      '<button class="btn" data-act="drill-slow">' + (S.rate === 0.75 ? '1.0×' : '0.75×') + '</button>' +
      '<button class="btn" data-act="drill-again">再一遍</button></div>' +
      '<div class="marks">' + (words.length ? '<span>本句的词：<b>' + words.map(function (w) { return w.w; }).join('、') + '</b></span>' : '') +
      (gram.length ? '<span>语法：<b>' + gram.map(function (g) { return g.t; }).join('；') + '</b></span>' : '') + '</div>' +
      '<div class="rate"><button data-act="drill-rate" data-l="0">再来</button>' +
      '<button data-act="drill-rate" data-l="1">还行</button>' +
      '<button data-act="drill-rate" data-l="2">拿下</button></div>' +
      '<div class="drill-nav"><a class="linkbtn" href="#/drill/' + l.id + '/' + Math.max(1, n - 1) + '">‹ 上一句</a>' +
      '<a class="linkbtn" href="#/atlas">回图谱</a>' +
      '<a class="linkbtn" href="#/drill/' + l.id + '/' + Math.min(l.sentences.length, n + 1) + '">下一句 ›</a></div></div>';
  }

  /* ============================== 路由 ============================== */
  function parseRoute() {
    var h = (location.hash || '').replace(/^#\/?/, ''), p = h.split('/');
    if (p[0] === 'library' || p[0] === 'sheets') { S.view = 'sheets'; return; }
    if (p[0] === 'vocab') { S.view = 'vocab'; if (p[1]) S.vmode = p[1]; return; }
    if (p[0] === 'atlas') { S.view = 'atlas'; return; }
    if (p[0] === 'vault') { S.view = 'vault'; return; }
    if (p[0] === 'session') {
      S.view = 'session';
      if (!S.session) S.session = newSession();
      var st = Number(p[1]);
      if (!isNaN(st) && st >= 0 && st <= 4) S.session.stage = st;
      return;
    }
    if (p[0] === 'drill' && p[1]) { S.view = 'drill'; S.drill.lessonId = p[1]; S.drill.n = Math.min(lesson(p[1]).sentences.length, Math.max(1, Number(p[2]) || 1)); return; }
    S.view = 'today';
  }
  function sync() {
    var h = '#/today';
    if (S.view === 'sheets') h = '#/library';
    else if (S.view === 'vocab') h = '#/vocab/' + S.vmode;
    else if (S.view === 'atlas') h = '#/atlas';
    else if (S.view === 'vault') h = '#/vault';
    else if (S.view === 'session') h = '#/session';
    else if (S.view === 'drill') h = '#/drill/' + S.drill.lessonId + '/' + S.drill.n;
    if (location.hash !== h) { try { history.replaceState(null, '', h); } catch (e) {} }
  }
  function render(keep) {
    var y = window.scrollY;
    sync();
    document.body.classList.remove('night');
    var html = S.view === 'today' ? todayHTML()
      : S.view === 'sheets' ? sheetsHTML()
      : S.view === 'vocab' ? vocabHTML()
      : S.view === 'atlas' ? atlasHTML()
        : S.view === 'vault' ? vaultHTML()
          : S.view === 'session' ? sessionHTML() : drillHTML();
    var navActive = S.view === 'session' ? 'today' : S.view === 'drill' ? 'atlas' : S.view === 'sheets' ? 'library' : S.view;
    app.innerHTML = '<div class="shell">' + topbar(navActive) + html + '</div>';
    if (keep) window.scrollTo(0, y); else window.scrollTo(0, 0);
  }

  /* ============================== 事件 ============================== */
  document.addEventListener('click', function (e) {
    var sheet = e.target.closest('[data-sheet]');
    if (sheet) { S.current = sheet.dataset.sheet; S.drill.lessonId = S.current; }

    var lens = e.target.closest('[data-lens]');
    if (lens) { S.lens = lens.dataset.lens; S.hl = []; render(true); return; }

    var tick = e.target.closest('[data-tick]');
    if (tick) { location.hash = '#/drill/001/' + tick.dataset.tick; return; }

    var go = e.target.closest('[data-go]');
    if (go) { location.hash = '#/drill/001/' + go.dataset.n; return; }

    var hlEl = e.target.closest('[data-hl]');
    if (hlEl && S.view === 'atlas') {
      var v = hlEl.dataset.hl;
      S.hl = v ? v.split(',').map(Number) : [];
      render(true); return;
    }

    var el = e.target.closest('[data-act]');
    if (!el) return;
    var act = el.dataset.act, s = S.session;

    switch (act) {
      case 'vmode': S.vmode = el.dataset.m; S.vopen = {}; S.flash = null; render(); return;
      case 'vfilter': S.vfilter = el.dataset.f; S.flash = null; render(true); return;
      case 'vflip': S.vopen[el.dataset.w] = !S.vopen[el.dataset.w]; render(true); return;
      case 'vnext': S.flash = null; S.vopen = {}; render(); return;
      case 'q-add': {
        var ta = document.getElementById('intake');
        var val = (ta && ta.value || '').trim();
        if (!val) { toast('先贴一个链接或写一句主题'); return; }
        var parsed = parseIntake(val);
        store.pending.push({ id: Date.now(), text: val, url: parsed.url, plat: parsed.plat, at: Date.now() });
        save(); render(); toast('已加入队列'); return;
      }
      case 'q-copy': {
        var u = el.dataset.url || '';
        var msg = '加工这条口语素材：' + (u || '（见原文）');
        var done = function () { toast('已复制，粘到对话里发我'); };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(msg).then(done).catch(function () { toast('复制失败，手动选中链接吧'); });
        } else {
          var ta2 = document.createElement('textarea');
          ta2.value = msg; document.body.appendChild(ta2); ta2.select();
          try { document.execCommand('copy'); done(); } catch (e) { toast('复制失败'); }
          document.body.removeChild(ta2);
        }
        return;
      }
      case 'q-del': {
        var id = Number(el.dataset.id);
        store.pending = store.pending.filter(function (x) { return x.id !== id; });
        save(); render(); return;
      }
      case 'start': startSession(); return;
      case 'quit': stopAudio(); S.session = null; S.view = 'today'; render(); return;
      case 'stage':
        if (!s) return;
        stopAudio();
        if (el.dataset.to === '1') { s.stage = 1; s.echoIdx = 0; s.phase = 'idle'; }
        else if (el.dataset.to === '2') { s.stage = 2; s.recallIdx = 0; s.revealed = false; }
        else if (el.dataset.to === '3') { s.stage = 3; }
        else if (el.dataset.to === '4') { s.stage = 4; }
        render(); return;
      case 'warm': {
        if (!s) return;
        s.stats.heard = 15; bump('listen');
        stopAudio();
        audio.src = lesson(S.current).audioDir + '/full.mp3';
        audio.playbackRate = 1; audio.play();
        el.textContent = '正在播…';
        setTimeout(function () { if (S.session && S.session.stage === 0) { S.session.stage = 1; render(); } }, 43000);
        return;
      }
      case 'echo-play': echoPlay(); return;
      case 'echo-pause': stopAudio(); if (s) s.phase = 'idle'; render(true); return;
      case 'echo-next': echoNext(); return;
      case 'echo-again': echoPlay(); return;
      case 'echo-slow': if (s) s.rate = 0.75; echoPlay(); return;
      case 'toggle-next': S.showNext = !S.showNext; render(true); return;
      case 'echo-skip': if (s) { s.echoIdx = Math.min(14, s.echoIdx + 1); s.phase = 'idle'; render(true); } return;
      case 'reveal': if (s) { s.revealed = !s.revealed; render(true); } return;
      case 'recall-play': if (s) playSentence(lesson(S.current), s.recallQ[s.recallIdx], 1); return;
      case 'recall-rate': {
        if (!s) return;
        var lr = lesson(S.current), lvl = Number(el.dataset.l);
        markSent(lr, s.recallQ[s.recallIdx], lvl); bump('mark');
        s.stats.recalled++; if (lvl === 2) s.stats.mastered++;
        s.recallIdx++; s.revealed = false; render(); return;
      }
      case 'back-map': stopAudio(); S.session = null; S.view = 'today'; render(); return;
      case 'drill-play': playSentence(lesson(S.drill.lessonId), S.drill.n, S.rate); bump('listen'); return;
      case 'drill-slow': S.rate = S.rate === 0.75 ? 1 : 0.75; playSentence(lesson(S.drill.lessonId), S.drill.n, S.rate); render(true); return;
      case 'drill-again': playSentence(lesson(S.drill.lessonId), S.drill.n, S.rate); return;
      case 'drill-rate': {
        var ld = lesson(S.drill.lessonId), lv = Number(el.dataset.l);
        markSent(ld, S.drill.n, lv); bump('mark');
        toast(['30 分钟后再练', '明天再练', '3 天后再见'][lv]);
        S.drill.n = Math.min(lesson(S.drill.lessonId).sentences.length, S.drill.n + 1); render(); return;
      }
      case 'review': startSession(); return;
    }
  });

  document.addEventListener('keydown', function (e) {
    if (/input|textarea/i.test(e.target.tagName || '')) return;
    if (e.code === 'Space') {
      if (S.view === 'drill') { e.preventDefault(); playSentence(lesson(S.drill.lessonId), S.drill.n, S.rate); }
      else if (S.view === 'session' && S.session && S.session.stage === 1) {
        e.preventDefault();
        if (S.session.phase === 'play') { stopAudio(); S.session.phase = 'idle'; render(true); }
        else echoPlay();
      }
    }
    if (S.view === 'drill') {
      if (e.key === 'ArrowRight') { S.drill.n = Math.min(lesson(S.drill.lessonId).sentences.length, S.drill.n + 1); render(); }
      if (e.key === 'ArrowLeft') { S.drill.n = Math.max(1, S.drill.n - 1); render(); }
    }
  });

  /* ============================== 启动 ============================== */
  parseRoute();
  render();
  window.addEventListener('hashchange', function () {
    parseRoute();
    if (S.view !== 'session') stopAudio();
    render();
  });
})();
