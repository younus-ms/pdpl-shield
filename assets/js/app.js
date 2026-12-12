/* درع PDPL — PDPL Shield
 * app.js — الواجهة: العرض، التنقل، الحفظ، والتصدير.
 * لا إطار عمل ولا اتصال بالشبكة. كل شيء يُبنى من PDPL.i18n و PDPL.questions.
 */
(function (global) {
  'use strict';
  var PDPL = global.PDPL;
  var t = function (k) { return PDPL.t(k); };
  var state, results = null;
  var ui = { view: 'profile', domainIndex: 0 };

  /* ---------- أدوات ---------- */
  function esc(s) {
    return String(s === undefined || s === null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function $(sel, root) { return (root || document).querySelector(sel); }
  function save() { PDPL.storage.save(state); }
  function log(key, detail) { PDPL.log.push(state, key, detail); save(); }
  function today() { return new Date().toISOString().slice(0, 10); }
  function fmtDate(iso) {
    if (!iso) return '';
    var d = new Date(iso);
    if (isNaN(d)) return iso;
    var p = function (n) { return (n < 10 ? '0' : '') + n; };
    return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()) + ' ' + p(d.getHours()) + ':' + p(d.getMinutes());
  }
  function download(name, content, mime) {
    var blob = content instanceof Uint8Array ? new Blob([content], { type: mime }) : new Blob([content], { type: mime || 'text/plain;charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url; a.download = name;
    document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(url); a.remove(); }, 1500);
  }
  function toast(msg) {
    var box = $('#toast');
    box.textContent = msg;
    box.classList.add('show');
    clearTimeout(box._t);
    box._t = setTimeout(function () { box.classList.remove('show'); }, 2600);
  }
  function safeName() {
    return (state.profile.name || 'pdpl').replace(/[\\/:*?"<>|]+/g, '-').slice(0, 40);
  }
  function currentResults() {
    results = PDPL.computeResults(state);
    return results;
  }

  /* ---------- الهيكل ---------- */
  var VIEWS = ['profile', 'assessment', 'results', 'plan', 'report', 'logs', 'settings'];

  function renderHeader() {
    var r = currentResults();
    $('#appTitle').textContent = t('app.title');
    $('#appTag').textContent = t('app.tagline');
    $('#disclaimerBar').textContent = t('disclaimer.short');
    $('#scoreChip').innerHTML = r.answered ? '<span dir="ltr"><b>' + r.overall + '</b>/100</span>' : '';
    $('#langBtn').textContent = state.settings.lang === 'ar' ? 'EN' : 'ع';
    var nav = $('#nav');
    nav.innerHTML = ['profile', 'assessment', 'results', 'plan', 'report', 'logs', 'settings'].map(function (v) {
      return '<button class="tab' + (ui.view === v ? ' active' : '') + '" data-nav="' + v + '">' + esc(t('nav.' + v)) + '</button>';
    }).join('');
    nav.querySelectorAll('[data-nav]').forEach(function (b) {
      b.onclick = function () { ui.view = b.getAttribute('data-nav'); render(); };
    });
  }

  function render() {
    PDPL.lang = state.settings.lang; /* اللغة الحالية تُقرأ بها t() و pick() */
    document.documentElement.lang = state.settings.lang;
    document.documentElement.dir = PDPL.dir(state.settings.lang);
    renderHeader();
    var v = $('#view');
    if (ui.view === 'profile') renderProfile(v);
    else if (ui.view === 'assessment') renderAssessment(v);
    else if (ui.view === 'results') renderResults(v);
    else if (ui.view === 'plan') renderPlan(v);
    else if (ui.view === 'report') renderReport(v);
    else if (ui.view === 'logs') renderLogs(v);
    else renderSettings(v);
  }

  /* ---------- 1) الملف التعريفي ---------- */
  function renderProfile(v) {
    var p = state.profile;
    var sectors = ['clinic', 'hospital', 'pharmacy', 'lab', 'store', 'training', 'other'];
    var acts = ['health', 'children', 'marketing', 'cctv', 'crossborder', 'processors', 'website'];
    var recs = ['opt1', 'opt2', 'opt3', 'unknown'];
    v.innerHTML =
      '<section class="card">' +
      '<h2>' + esc(t('profile.title')) + '</h2>' +
      '<p class="muted">' + esc(t('profile.hint')) + '</p>' +
      '<div class="grid2">' +
      '<label class="field"><span>' + esc(t('profile.name')) + ' *</span>' +
      '<input id="pName" type="text" value="' + esc(p.name) + '" placeholder="' + esc(t('profile.name.ph')) + '"></label>' +
      '<label class="field"><span>' + esc(t('profile.assessor')) + '</span>' +
      '<input id="pAssessor" type="text" value="' + esc(p.assessor) + '"></label>' +
      '<label class="field"><span>' + esc(t('profile.sector')) + '</span><select id="pSector">' +
      sectors.map(function (s) { return '<option value="' + s + '"' + (p.sector === s ? ' selected' : '') + '>' + esc(t('profile.sector.' + s)) + '</option>'; }).join('') +
      '</select></label>' +
      '<label class="field"><span>' + esc(t('profile.records')) + '</span><select id="pRecords">' +
      recs.map(function (r) { return '<option value="' + r + '"' + (p.records === r ? ' selected' : '') + '>' + esc(t('profile.records.' + r)) + '</option>'; }).join('') +
      '</select><small class="muted">' + esc(t('profile.records.help')) + '</small></label>' +
      '</div>' +
      '<fieldset class="field"><legend>' + esc(t('profile.activities')) + '</legend>' +
      '<div class="acts-grid">' + acts.map(function (a) {
        return '<label class="check"><input type="checkbox" data-act="' + a + '"' + (p.activities.indexOf(a) > -1 ? ' checked' : '') + '><span>' + esc(t('profile.act.' + a)) + '</span></label>';
      }).join('') + '</div>' +
      '</fieldset>' +
      '<fieldset class="field"><legend>' + esc(t('profile.mode')) + '</legend>' +
      ['full', 'quick'].map(function (m) {
        return '<label class="check"><input type="radio" name="mode" value="' + m + '"' + (p.mode === m ? ' checked' : '') + '><span>' + esc(t('profile.mode.' + m)) + '</span></label>';
      }).join('') +
      '</fieldset>' +
      '<div class="actions"><button class="btn primary" id="btnStart">' + esc(t('btn.next')) + ' →</button></div>' +
      '</section>';

    $('#btnStart').onclick = function () {
      p.name = $('#pName').value.trim();
      p.assessor = $('#pAssessor').value.trim();
      p.sector = $('#pSector').value;
      p.records = $('#pRecords').value;
      p.activities = Array.prototype.slice.call(v.querySelectorAll('[data-act]:checked')).map(function (c) { return c.getAttribute('data-act'); });
      var m = v.querySelector('input[name=mode]:checked');
      p.mode = m ? m.value : 'full';
      if (!p.name) { toast(t('profile.required')); return; }
      log('log.profile.saved', p.name + ' | ' + p.sector + ' | ' + p.activities.join(','));
      ui.view = 'assessment'; ui.domainIndex = 0;
      render();
    };
  }

  /* ---------- 2) التقييم ---------- */
  function applicableByDomain() {
    var qs = PDPL.applicableQuestions(state.profile, state.profile.mode);
    return PDPL.domains.map(function (d) {
      return { d: d, items: qs.filter(function (q) { return q.domain === d.id; }) };
    }).filter(function (g) { return g.items.length > 0; });
  }

  function renderAssessment(v) {
    var groups = applicableByDomain();
    if (ui.domainIndex >= groups.length) ui.domainIndex = groups.length - 1;
    if (ui.domainIndex < 0) ui.domainIndex = 0;
    var g = groups[ui.domainIndex];
    var total = groups.reduce(function (s, x) { return s + x.items.length; }, 0);
    var done = groups.reduce(function (s, x) {
      return s + x.items.filter(function (q) { return !!state.answers[q.id]; }).length;
    }, 0);
    var pct = total ? Math.round((done / total) * 100) : 0;

    var opts = ['yes', 'partial', 'no', 'unknown', 'na'];
    var body = g.items.map(function (q) {
      var a = state.answers[q.id] || '';
      return '<article class="q" data-q="' + q.id + '">' +
        '<div class="qhead"><h3>' + esc(PDPL.pick(q, 'q')) + '</h3>' +
        '<span class="badge w' + q.weight + '">' + esc(t('assess.weight.' + q.weight)) + '</span>' +
        '<span class="art">' + esc(t('assess.article')) + ' ' + esc(q.article) + '</span>' +
        (q.critical ? '<span class="badge crit">' + esc(t('badge.critical')) + '</span>' : '') + '</div>' +
        '<div class="opts">' + opts.map(function (o) {
          return '<label class="opt' + (a === o ? ' sel' : '') + '"><input type="radio" name="' + q.id + '" value="' + o + '"' + (a === o ? ' checked' : '') + '><span>' + esc(t('opt.' + o)) + '</span></label>';
        }).join('') + '</div>' +
        '<details class="qhelp"><summary>' + esc(t('assess.help')) + '</summary>' +
        '<p>' + esc(PDPL.pick(q, 'help')) + '</p>' +
        '<p><b>' + esc(t('assess.fix')) + ':</b> ' + esc(PDPL.pick(q, 'fix')) + '</p>' +
        '<p><b>' + esc(t('assess.evidence')) + ':</b> ' + esc(PDPL.pick(q, 'evidence')) + '</p>' +
        '</details></article>';
    }).join('');

    v.innerHTML =
      '<section class="card">' +
      '<div class="progwrap"><div class="prog"><div id="progressBar" style="width:' + pct + '%"></div></div>' +
      '<span id="progressText" class="muted">' + esc(t('assess.progress')) + ' ' + done + ' ' + esc(t('assess.of')) + ' ' + total + '</span></div>' +
      '<div class="domainbar"><h2>' + esc(state.settings.lang === 'ar' ? g.d.ar : g.d.en) + '</h2>' +
      '<span class="muted" dir="ltr">' + (ui.domainIndex + 1) + ' / ' + groups.length + '</span></div>' +
      body +
      '<div class="actions">' +
      '<button class="btn" id="btnPrev"' + (ui.domainIndex === 0 ? ' disabled' : '') + '>← ' + esc(t('btn.prev')) + '</button>' +
      (ui.domainIndex < groups.length - 1
        ? '<button class="btn primary" id="btnNext">' + esc(t('btn.next')) + ' →</button>'
        : '<button class="btn primary" id="btnDone">' + esc(t('btn.finish')) + '</button>') +
      '</div></section>';

    v.querySelectorAll('input[type=radio]').forEach(function (inp) {
      inp.onchange = function () {
        var qid = inp.name, val = inp.value;
        state.answers[qid] = val;
        log('log.answer.set', qid + '=' + val);
        var art = inp.closest('.q');
        art.querySelectorAll('.opt').forEach(function (o) { o.classList.remove('sel'); });
        inp.closest('.opt').classList.add('sel');
        var d2 = groups.reduce(function (s, x) {
          return s + x.items.filter(function (q) { return !!state.answers[q.id]; }).length;
        }, 0);
        var p2 = total ? Math.round((d2 / total) * 100) : 0;
        $('#progressBar').style.width = p2 + '%';
        $('#progressText').textContent = t('assess.progress') + ' ' + d2 + ' ' + t('assess.of') + ' ' + total;
      };
    });

    if ($('#btnPrev')) $('#btnPrev').onclick = function () { ui.domainIndex--; render(); window.scrollTo(0, 0); };
    if ($('#btnNext')) $('#btnNext').onclick = function () { ui.domainIndex++; render(); window.scrollTo(0, 0); };
    if ($('#btnDone')) $('#btnDone').onclick = function () {
      log('log.assessment.completed', 'answered=' + done + '/' + total);
      ui.view = 'results'; render(); window.scrollTo(0, 0);
    };
  }

  /* ---------- 3) النتائج ---------- */
  function levelName(level) { return t('level.' + level); }

  function renderResults(v) {
    var r = currentResults();
    var lvl = r.levelCapped ? r.effectiveLevel : r.level;
    var crit = r.critical.map(function (c) {
      return '<li><b>' + esc(PDPL.pick(c.q, 'q')) + '</b><br><span class="muted">' + esc(t('assess.article')) + ' ' + esc(c.q.article) + ' — ' + esc(PDPL.pick(c.q, 'fix')) + '</span></li>';
    }).join('');
    var gaps = r.gaps.slice(0, 8).map(function (g) {
      return '<tr><td>' + esc(PDPL.pick(g.q, 'q')) + '</td><td class="num">' + esc(g.q.article) + '</td><td>' + esc(t('opt.' + g.answer)) + '</td></tr>';
    }).join('');
    var doms = r.domains.map(function (d) {
      var s = d.score === null ? 0 : d.score;
      var cls = s >= 75 ? 'good' : s >= 50 ? 'mid' : 'bad';
      return '<div class="domrow"><span class="domname">' + esc(state.settings.lang === 'ar' ? d.ar : d.en) + '</span>' +
        '<span class="minibar"><i class="' + cls + '" style="width:' + s + '%"></i></span>' +
        '<span class="num">' + (d.score === null ? '—' : d.score + '%') + '</span>' +
        '<span class="muted small">' + d.answered + '/' + d.total + '</span></div>';
    }).join('');

    v.innerHTML =
      '<section class="card">' +
      (r.complete ? '' : '<div class="warn">' + esc(t('results.incomplete')) + '</div>') +
      '<div class="scorewrap"><div class="gauge"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="52" class="track"/><circle cx="60" cy="60" r="52" class="fill" style="stroke-dasharray:' + (r.overall * 3.267) + ' 400"/></svg>' +
      '<div class="gv"><b>' + r.overall + '</b><small>/100</small></div></div>' +
      '<div class="scoremeta"><div class="lvl l' + lvl + '">' + esc(levelName(lvl)) + '</div>' +
      (r.levelCapped ? '<p class="muted small">' + esc(t('results.critical')) + '</p>' : '') +
      '<p class="muted small">' + esc(t('results.coverage')) + ': ' + r.coverage + '% (' + r.answered + '/' + r.applicable + ')</p>' +
      '<p class="muted small">' + esc(t('level.note')) + '</p></div></div>' +

      '<h3>' + esc(t('results.critical')) + '</h3>' +
      (crit ? '<ul class="critlist">' + crit + '</ul>' : '<p class="ok">' + esc(t('results.noCritical')) + '</p>') +

      '<h3>' + esc(t('results.domains')) + '</h3><div class="doms">' + doms + '</div>' +

      (gaps ? '<h3>' + esc(t('results.gaps')) + '</h3><table class="tbl"><thead><tr><td>' + esc(t('plan.action')) + '</td><td>' + esc(t('assess.article')) + '</td><td>' + esc(t('plan.status')) + '</td></tr></thead><tbody>' + gaps + '</tbody></table>' : '') +
      (r.unknowns.length ? '<p class="muted small">' + esc(t('results.unknowns')) + ': ' + r.unknowns.length + '</p>' : '') +
      '<p class="muted">' + esc(t('results.next')) + '</p>' +
      '<div class="actions"><button class="btn primary" id="toPlan">' + esc(t('nav.plan')) + ' →</button></div>' +
      '</section>';

    $('#toPlan').onclick = function () { ui.view = 'plan'; render(); window.scrollTo(0, 0); };
  }

  /* ---------- 4) خطة العمل ---------- */
  function renderPlan(v) {
    var r = currentResults();
    var actions = PDPL.buildActions(state, r);
    var statuses = ['open', 'progress', 'done', 'risk'];
    if (!actions.length) {
      v.innerHTML = '<section class="card"><h2>' + esc(t('plan.title')) + '</h2><p class="ok">' + esc(t('plan.empty')) + '</p></section>';
      return;
    }
    var rows = actions.map(function (a, i) {
      var q = a.title;
      return '<tr data-row="' + a.qid + '">' +
        '<td class="num">' + (i + 1) + '</td>' +
        '<td><span class="prio ' + a.priority + '">' + esc(t('prio.' + a.priority)) + '</span></td>' +
        '<td><b>' + esc(PDPL.pick(q, 'q')) + '</b><br><span class="muted small">' + esc(PDPL.pick(q, 'fix')) + '</span></td>' +
        '<td class="num">' + esc(a.article) + '</td>' +
        '<td><select data-f="owner" data-qid="' + a.qid + '">' + ['', 'management', 'dpo', 'it', 'frontdesk', 'legal'].map(function (ro) {
          return '<option value="' + ro + '"' + (a.owner === ro ? ' selected' : '') + '>' + (ro ? esc(t('role.' + ro)) : '—') + '</option>';
        }).join('') + '</select></td>' +
        '<td><input type="date" data-f="due" data-qid="' + a.qid + '" value="' + esc(a.due) + '"></td>' +
        '<td><select data-f="status" data-qid="' + a.qid + '">' + statuses.map(function (s) {
          return '<option value="' + s + '"' + (a.status === s ? ' selected' : '') + '>' + esc(t('plan.status.' + s)) + '</option>';
        }).join('') + '</select></td>' +
        '<td class="num">' + esc(t('effort.' + a.effort)) + '</td></tr>';
    }).join('');

    var counts = { P1: 0, P2: 0, P3: 0 };
    actions.forEach(function (a) { counts[a.priority] = (counts[a.priority] || 0) + 1; });
    v.innerHTML = '<section class="card wide"><h2>' + esc(t('plan.title')) + '</h2>' +
      '<p class="muted">' + esc(t('plan.hint')) + '</p>' +
      '<div class="kpis small-kpis"><div class="kpi"><b>' + counts.P1 + '</b><small>' + esc(t('prio.P1')) + '</small></div>' +
      '<div class="kpi"><b>' + counts.P2 + '</b><small>' + esc(t('prio.P2')) + '</small></div>' +
      '<div class="kpi"><b>' + counts.P3 + '</b><small>' + esc(t('prio.P3')) + '</small></div>' +
      '<div class="kpi"><b>' + actions.filter(function (a) { return a.status === 'done'; }).length + '</b><small>' + esc(t('plan.status.done')) + '</small></div></div>' +
      '<table class="tbl plan"><thead><tr>' +
      '<td>#</td><td>' + esc(t('plan.priority')) + '</td><td>' + esc(t('plan.action')) + '</td>' +
      '<td>' + esc(t('assess.article')) + '</td><td>' + esc(t('plan.owner')) + '</td>' +
      '<td>' + esc(t('plan.due')) + '</td><td>' + esc(t('plan.status')) + '</td><td>' + esc(t('plan.effort')) + '</td>' +
      '</tr></thead><tbody>' + rows + '</tbody></table></section>';

    v.querySelectorAll('[data-f]').forEach(function (inp) {
      inp.onchange = function () {
        var qid = inp.getAttribute('data-qid'), f = inp.getAttribute('data-f');
        state.plan[qid] = state.plan[qid] || {};
        state.plan[qid][f] = inp.value;
        log('log.plan.updated', qid + '.' + f + '=' + inp.value);
        toast(t('plan.status.' + (state.plan[qid].status || 'open')));
      };
    });
  }

  /* ---------- 5) التقرير ---------- */
  function renderReport(v) {
    var r = currentResults();
    var p = state.profile;
    var lvl = r.levelCapped ? r.effectiveLevel : r.level;
    var actions = PDPL.buildActions(state, r);
    var lic = PDPL.licenceNeeds(p);
    var cat = PDPL.dpoCategory(p);
    var lang = state.settings.lang;
    var domRows = r.domains.map(function (d) {
      return '<tr><td>' + esc(lang === 'ar' ? d.ar : d.en) + '</td><td class="num">' + (d.score === null ? '—' : d.score + '%') + '</td><td class="num">' + d.answered + '/' + d.total + '</td></tr>';
    }).join('');
    var actRows = actions.map(function (a) {
      return '<tr><td>' + esc(t('prio.' + a.priority)) + '</td><td>' + esc(PDPL.pick(a.title, 'q')) + '<br><span class="muted small">' + esc(PDPL.pick(a.title, 'fix')) + '</span></td>' +
        '<td class="num">' + esc(a.article) + '</td><td>' + (a.owner ? esc(t('role.' + a.owner)) : '—') + '</td><td class="num" dir="ltr">' + esc(a.due) + '</td><td>' + esc(t('plan.status.' + a.status)) + '</td></tr>';
    }).join('');
    var licRows = lic.map(function (l) {
      return '<li>' + esc(t(l.key)) + '</li>';
    }).join('') + (cat.cat ? '<li>' + esc(t('lic.dpo.cat')) + ': <b>' + cat.cat + '</b> — ' + esc(t('lic.dpo.catNote')) + '</li>' : '');

    v.innerHTML = '<section class="card wide report" id="reportBody">' +
      '<header class="rep-head"><div><h1>' + esc(t('report.title')) + '</h1>' +
      '<p class="muted">' + esc(t('app.title')) + ' · v' + esc(PDPL.meta.version) + '</p></div>' +
      '<div class="rep-meta"><div>' + esc(t('report.org')) + ': <b>' + esc(p.name || '—') + '</b></div>' +
      '<div>' + esc(t('report.assessor')) + ': ' + esc(p.assessor || '—') + '</div>' +
      '<div>' + esc(t('report.generated')) + ': ' + esc(fmtDate(new Date().toISOString())) + '</div>' +
      '<div>' + esc(t('report.scope')) + ': ' + esc(t('profile.mode.' + (p.mode || 'full'))) + '</div>' +
      '<div>' + esc(t('profile.sector')) + ': ' + esc(t('profile.sector.' + (p.sector || 'clinic'))) + '</div>' +
      '<div>' + esc(t('profile.activities')) + ': ' + esc((p.activities || []).map(function (a) { return t('profile.act.' + a); }).join(' · ') || '—') + '</div></div></header>' +

      '<div class="box disc"><b>' + esc(t('disclaimer.short')) + '</b><p>' + esc(t('disclaimer.long')) + '</p></div>' +

      '<div class="kpis"><div class="kpi"><span dir="ltr"><b>' + r.overall + '</b>/100</span><small>' + esc(t('results.overall')) + '</small></div>' +
      '<div class="kpi"><b>' + esc(levelName(lvl)) + '</b><small>' + esc(t('results.level')) + '</small></div>' +
      '<div class="kpi"><b>' + r.coverage + '%</b><small>' + esc(t('results.coverage')) + '</small></div>' +
      '<div class="kpi"><b>' + r.critical.length + '</b><small>' + esc(t('results.critical')) + '</small></div></div>' +

      (r.complete ? '' : '<p class="warn">' + esc(t('results.incomplete')) + '</p>') +

      '<h2>' + esc(t('results.domains')) + '</h2>' +
      '<table class="tbl"><thead><tr><td>' + esc(t('results.domains')) + '</td><td>' + esc(t('results.overall')) + '</td><td>' + esc(t('assess.progress')) + '</td></tr></thead><tbody>' + domRows + '</tbody></table>' +

      '<h2>' + esc(t('report.licences')) + '</h2><ul class="liclist">' + licRows + '</ul>' +
      '<p class="muted small">' + esc(t('report.licences.note')) + (p.records === 'opt1' ? ' ' + esc(t('lic.note.small')) : '') + '</p>' +

      (r.critical.length ? '<h2>' + esc(t('results.critical')) + '</h2><ul class="critlist">' + r.critical.map(function (c) {
        return '<li><b>' + esc(PDPL.pick(c.q, 'q')) + '</b><br><span class="muted small">' + esc(t('assess.article')) + ' ' + esc(c.q.article) + '</span></li>';
      }).join('') + '</ul>' : '') +

      '<h2>' + esc(t('plan.title')) + '</h2>' +
      (actRows ? '<table class="tbl"><thead><tr><td>' + esc(t('plan.priority')) + '</td><td>' + esc(t('plan.action')) + '</td><td>' + esc(t('assess.article')) + '</td><td>' + esc(t('plan.owner')) + '</td><td>' + esc(t('plan.due')) + '</td><td>' + esc(t('plan.status')) + '</td></tr></thead><tbody>' + actRows + '</tbody></table>' : '<p class="ok">' + esc(t('plan.empty')) + '</p>') +

      '<h2>' + esc(t('report.method')) + '</h2><p class="small">' + esc(t('report.method.text')) + '</p>' +
      '<p class="small muted">' + esc(t('report.legal')) + ': ' + esc(PDPL.meta.law) + ' — ' + esc(PDPL.meta.regs) + '. ' + esc(t('report.snapshot')) + ' ' + esc(PDPL.meta.regulatorySnapshot) + '.</p>' +
      '<div class="box disc"><p>' + esc(t('disclaimer.long')) + '</p>' +
      '<p><b>' + esc(t('report.ack')) + ':</b> ' + (state.ack ? '✔ ' + esc(t('common.yes')) : '✖ ' + esc(t('common.no'))) + '</p></div>' +
      '</section>' +
      '<section class="card noprint"><div class="actions">' +
      '<label class="check"><input type="checkbox" id="ackBox"' + (state.ack ? ' checked' : '') + '><span>' + esc(t('disclaimer.ack')) + '</span></label>' +
      '</div><div class="actions">' +
      '<button class="btn primary" id="btnPdf">' + esc(t('btn.exportPdf')) + '</button>' +
      '<button class="btn" id="btnXlsx">' + esc(t('btn.exportXlsx')) + '</button>' +
      '</div></section>';

    $('#ackBox').onchange = function () {
      state.ack = this.checked;
      log('log.disclaimer.ack', state.ack ? 'accepted' : 'revoked');
    };
    $('#btnPdf').onclick = exportPdf;
    $('#btnXlsx').onclick = exportXlsx;
  }

  /* ---------- 6) السجل ---------- */
  function renderLogs(v) {
    var rows = (state.log || []).slice().reverse().slice(0, 300).map(function (e) {
      return '<tr><td class="num small" dir="ltr">' + esc(fmtDate(e.ts)) + '</td><td>' + esc(t(e.action)) + '<br><span class="muted small">' + esc(e.action) + '</span></td><td class="small">' + esc(e.detail) + '</td></tr>';
    }).join('');
    v.innerHTML = '<section class="card wide"><h2>' + esc(t('logs.title')) + '</h2>' +
      '<p class="muted">' + esc(t('logs.hint')) + '</p>' +
      (rows ? '<table class="tbl"><thead><tr><td>' + esc(t('logs.time')) + '</td><td>' + esc(t('logs.event')) + '</td><td>' + esc(t('logs.detail')) + '</td></tr></thead><tbody>' + rows + '</tbody></table>' : '<p class="muted">' + esc(t('logs.empty')) + '</p>') +
      '<div class="actions"><button class="btn" id="btnLogCsv">' + esc(t('btn.exportLog')) + ' (CSV)</button></div></section>';
    $('#btnLogCsv').onclick = function () {
      download('pdpl-log-' + safeName() + '-' + today() + '.csv', PDPL.log.toCsv(state), 'text/csv;charset=utf-8');
      log('log.log.export', 'entries=' + (state.log || []).length);
      toast(t('msg.exported'));
    };
  }

  /* ---------- 7) الإعدادات ---------- */
  function renderSettings(v) {
    v.innerHTML = '<section class="card"><h2>' + esc(t('settings.title')) + '</h2>' +
      '<label class="field"><span>' + esc(t('settings.language')) + '</span><select id="setLang">' +
      '<option value="ar"' + (state.settings.lang === 'ar' ? ' selected' : '') + '>العربية</option>' +
      '<option value="en"' + (state.settings.lang === 'en' ? ' selected' : '') + '>English</option></select></label>' +
      '<label class="field"><span>' + esc(t('settings.defaultLang')) + '</span><select id="setDefLang">' +
      '<option value="ar"' + (state.settings.defaultLang === 'ar' ? ' selected' : '') + '>العربية</option>' +
      '<option value="en"' + (state.settings.defaultLang === 'en' ? ' selected' : '') + '>English</option></select></label>' +
      '<h3>' + esc(t('settings.data')) + '</h3><p class="muted small">' + esc(t('settings.storage')) + '</p>' +
      '<div class="actions">' +
      '<button class="btn" id="btnBackup">' + esc(t('btn.exportJson')) + '</button>' +
      '<button class="btn" id="btnRestore">' + esc(t('btn.importJson')) + '</button>' +
      '<button class="btn danger" id="btnReset">' + esc(t('btn.reset')) + '</button>' +
      '<input type="file" id="fileIn" accept="application/json" hidden>' +
      '</div>' +
      '<p class="muted small">' + esc(PDPL.meta.law) + ' — ' + esc(PDPL.meta.regs) + ' · v' + esc(PDPL.meta.version) + ' · ' + esc(PDPL.meta.build) + '</p>' +
      '</section>';

    $('#setLang').onchange = function () {
      state.settings.lang = this.value;
      log('log.settings.lang', this.value);
      render();
    };
    $('#setDefLang').onchange = function () {
      state.settings.defaultLang = this.value;
      log('log.settings.lang', 'default=' + this.value);
    };
    $('#btnBackup').onclick = function () {
      download('pdpl-backup-' + safeName() + '-' + today() + '.json', PDPL.storage.toFile(state), 'application/json');
      log('log.export.json', 'size=' + JSON.stringify(state).length);
      toast(t('msg.exported'));
    };
    $('#btnRestore').onclick = function () { $('#fileIn').click(); };
    $('#fileIn').onchange = function () {
      var f = this.files && this.files[0];
      if (!f) return;
      var rd = new FileReader();
      rd.onload = function () {
        try {
          var s = PDPL.storage.fromFile(String(rd.result));
          var keepLang = state.settings.lang;
          state = s;
          state.settings = state.settings || { lang: keepLang, defaultLang: keepLang };
          PDPL.log.push(state, 'log.import.json', f.name);
          PDPL.storage.save(state);
          toast(t('settings.imported'));
          render();
        } catch (e) { toast(t('settings.importError')); }
      };
      rd.readAsText(f);
    };
    $('#btnReset').onclick = function () {
      if (!confirm(t('settings.resetConfirm'))) return;
      PDPL.storage.clear();
      state = PDPL.defaultState();
      state.settings.lang = state.settings.defaultLang;
      log('log.data.reset', 'all');
      toast(t('settings.resetDone'));
      ui.view = 'profile'; ui.domainIndex = 0;
      render();
    };
  }

  /* ---------- التصدير ---------- */
  function ensureAck() {
    if (!state.ack) { toast(t('disclaimer.ackRequired')); return false; }
    return true;
  }

  function exportPdf() {
    if (!ensureAck()) return;
    log('log.export.pdf', 'score=' + currentResults().overall);
    toast(t('msg.pdfHint'));
    setTimeout(function () { global.print(); }, 250);
  }

  function exportXlsx() {
    if (!ensureAck()) return;
    var r = currentResults();
    var p = state.profile;
    var lang = state.settings.lang;
    var T = function (k) { return PDPL.t(k, lang); };
    var head = function () { return { v: '', s: 'header' }; };
    var cells = function (arr) { return arr.map(function (x) { return { v: x, s: 'wrap' }; }); };

    var summary = [
      [{ v: T('report.title'), s: 'title' }],
      [],
      [T('report.org'), p.name || ''],
      [T('report.assessor'), p.assessor || ''],
      [T('report.generated'), fmtDate(new Date().toISOString())],
      [T('results.overall'), r.overall + ' / 100'],
      [T('results.level'), T('level.' + (r.levelCapped ? r.effectiveLevel : r.level))],
      [T('results.coverage'), r.coverage + '% (' + r.answered + '/' + r.applicable + ')'],
      [T('results.critical'), r.critical.length],
      [],
      [T('report.licences')]
    ].concat(PDPL.licenceNeeds(p).map(function (l) { return ['• ' + T(l.key)]; }))
     .concat([[T('lic.dpo.cat'), PDPL.dpoCategory(p).cat || '—'], [], [T('disclaimer.short')], [T('disclaimer.long')]]);

    var domSheet = [[T('results.domains'), T('results.overall'), T('assess.progress')]].concat(
      r.domains.map(function (d) { return [lang === 'ar' ? d.ar : d.en, d.score === null ? '—' : d.score + '%', d.answered + '/' + d.total]; }));

    var domName = function (id) {
      var d = PDPL.domains.filter(function (x) { return x.id === id; })[0];
      return d ? (lang === 'ar' ? d.ar : d.en) : id;
    };
    var answersSheet = [[T('results.domains'), T('plan.action'), T('assess.article'), T('assess.weight.2'), T('plan.status')]].concat(
      PDPL.applicableQuestions(p, p.mode).map(function (q) {
        var a = state.answers[q.id] || '';
        return [domName(q.domain), PDPL.pick(q, 'q'), q.article, q.weight, a ? T('opt.' + a) : '—'];
      }));

    var planSheet = [[T('plan.priority'), T('plan.action'), T('assess.fix'), T('assess.article'), T('plan.owner'), T('plan.due'), T('plan.status'), T('plan.effort')]].concat(
      PDPL.buildActions(state, r).map(function (a) {
        return [T('prio.' + a.priority), PDPL.pick(a.title, 'q'), PDPL.pick(a.title, 'fix'), a.article,
                a.owner ? T('role.' + a.owner) : '—', a.due, T('plan.status.' + a.status), T('effort.' + a.effort)];
      }));

    var logSheet = [[T('logs.time'), T('logs.event'), T('logs.detail')]].concat(
      (state.log || []).map(function (e) { return [e.ts, PDPL.t(e.action, 'ar') + ' / ' + PDPL.t(e.action, 'en'), e.detail]; }));

    PDPL.xlsx.download('pdpl-report-' + safeName() + '-' + today() + '.xlsx', [
      { name: lang === 'ar' ? 'الملخص' : 'Summary', rtl: lang === 'ar', cols: [34, 70], rows: summary },
      { name: lang === 'ar' ? 'المحاور' : 'Areas', rtl: lang === 'ar', cols: [40, 14, 14], rows: domSheet },
      { name: lang === 'ar' ? 'الإجابات' : 'Answers', rtl: lang === 'ar', cols: [30, 60, 14, 10, 18], rows: answersSheet },
      { name: lang === 'ar' ? 'خطة العمل' : 'Action plan', rtl: lang === 'ar', cols: [16, 55, 55, 12, 18, 14, 14, 12], rows: planSheet },
      { name: lang === 'ar' ? 'السجل' : 'Log', rtl: lang === 'ar', cols: [24, 28, 80], rows: logSheet }
    ]);
    log('log.export.xlsx', 'score=' + r.overall + ' actions=' + PDPL.buildActions(state, r).length);
    toast(t('msg.xlsxDone'));
  }

  /* ---------- التشغيل ---------- */
  function init() {
    state = PDPL.storage.load();
    PDPL.lang = state.settings.lang || state.settings.defaultLang || 'ar';
    if (!state.log.length) {
      PDPL.log.push(state, 'log.app.start', 'v' + PDPL.meta.version);
      save();
    }
    $('#langBtn').onclick = function () {
      state.settings.lang = state.settings.lang === 'ar' ? 'en' : 'ar';
      PDPL.lang = state.settings.lang;
      log('log.settings.lang', state.settings.lang);
      render();
    };
    render();
  }

  /* نقاط ربط للتشغيل الآلي والاختبار (لا تؤثر على الاستخدام العادي) */
  PDPL.app = {
    init: init,
    getState: function () { return state; },
    setState: function (s) { state = s; save(); },
    goto: function (v) { ui.view = v; render(); },
    results: function () { return currentResults(); },
    exportXlsx: exportXlsx,
    xlsxSheets: null
  };
  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
    else init();
  }
})(typeof window !== 'undefined' ? window : globalThis);
