/* درع PDPL — PDPL Shield
 * scoring.js — منطق التقييم: الأسئلة المنطبقة، الدرجات، العوائق، خطة العمل، التراخيص.
 * الدوال نقية (لا تلمس الواجهة ولا التخزين) لتسهيل الاختبار.
 */
(function (global) {
  'use strict';
  var PDPL = global.PDPL || (global.PDPL = {});

  var SCORE = { yes: 1, partial: 0.5, no: 0, unknown: 0, na: null };

  /* الأسئلة المنطبقة على الملف التعريفي ونطاق التقييم */
  PDPL.applicableQuestions = function (profile, mode) {
    profile = profile || {};
    var acts = profile.activities || [];
    return PDPL.questions.filter(function (q) {
      if (q.needs && q.needs.length) {
        for (var i = 0; i < q.needs.length; i++) {
          if (acts.indexOf(q.needs[i]) === -1) return false;
        }
      }
      if (mode === 'quick') return q.weight === 3 || q.critical;
      return true;
    });
  };

  PDPL.levelOf = function (score) {
    if (score >= 90) return 4;
    if (score >= 75) return 3;
    if (score >= 55) return 2;
    if (score >= 35) return 1;
    return 0;
  };

  /* النتيجة الكاملة */
  PDPL.computeResults = function (state) {
    var profile = state.profile || {};
    var answers = state.answers || {};
    var qs = PDPL.applicableQuestions(profile, profile.mode);
    var perDomain = {};
    var totalW = 0, totalS = 0, answered = 0;
    var critical = [], gaps = [], unknowns = [];

    PDPL.domains.forEach(function (d) {
      perDomain[d.id] = { id: d.id, w: 0, s: 0, answered: 0, total: 0 };
    });

    qs.forEach(function (q) {
      var a = answers[q.id];
      var dom = perDomain[q.domain];
      dom.total++;
      if (!a) return;
      answered++;
      var v = SCORE[a];
      if (v === null || v === undefined) { dom.total--; return; } /* لا ينطبق: يُستثنى */
      dom.answered++;
      dom.w += q.weight;
      dom.s += q.weight * v;
      totalW += q.weight;
      totalS += q.weight * v;

      if (v < 1) {
        var item = { q: q, answer: a, score: v, severity: (1 - v) * q.weight * (q.critical ? 2 : 1) };
        if (q.critical && v < 0.5) critical.push(item);
        if (a === 'unknown') unknowns.push(item);
        gaps.push(item);
      }
    });

    var overall = totalW > 0 ? Math.round((totalS / totalW) * 100) : 0;
    var domains = PDPL.domains.map(function (d) {
      var p = perDomain[d.id];
      return {
        id: d.id, ar: d.ar, en: d.en, weight: d.w,
        score: p.w > 0 ? Math.round((p.s / p.w) * 100) : null,
        answered: p.answered, total: p.total
      };
    }).filter(function (d) { return d.total > 0; });

    var level = PDPL.levelOf(overall);
    var capped = critical.length > 0 && level > 1;

    gaps.sort(function (a, b) { return b.severity - a.severity; });

    return {
      overall: overall,
      level: level,
      levelCapped: capped,
      effectiveLevel: capped ? 1 : level,
      answered: answered,
      applicable: qs.length,
      coverage: qs.length ? Math.round((answered / qs.length) * 100) : 0,
      complete: answered === qs.length,
      domains: domains,
      critical: critical,
      gaps: gaps,
      unknowns: unknowns
    };
  };

  /* الأولوية تُشتق من الوزن ونوع الإجابة، لا من رقم مجرد:
     عائق حرج غير مكتمل، أو بند حرج (وزن 3) غير منفّذ = P1
     بند مرتفع (وزن 2) غير منفّذ = P2، وما دون ذلك = P3 */
  PDPL.priorityOf = function (item) {
    var q = item.q, v = item.score;
    if (v >= 1) return null;
    if (q.critical && v < 1) return 'P1';
    if (q.weight === 3 && v < 1) return 'P1';
    if (q.weight === 2 && v < 1) return 'P2';
    return 'P3';
  };

  PDPL.dueFor = function (priority, from) {
    var d = new Date(from || Date.now());
    var days = priority === 'P1' ? 14 : priority === 'P2' ? 45 : 90;
    d.setDate(d.getDate() + days);
    return d.toISOString().slice(0, 10);
  };

  /* خطة العمل: تُبنى من الفجوات، وتُدمج مع تعديلات المستخدم المحفوظة */
  PDPL.buildActions = function (state, results) {
    var existing = state.plan || {};
    var now = Date.now();
    return results.gaps.map(function (item) {
      var q = item.q;
      var pr = PDPL.priorityOf(item);
      var saved = existing[q.id] || {};
      return {
        qid: q.id,
        domain: q.domain,
        article: q.article,
        weight: q.weight,
        critical: !!q.critical,
        answer: item.answer,
        unknown: item.answer === 'unknown',
        priority: pr,
        effort: q.effort || 'M',
        role: q.role || 'dpo',
        due: saved.due || PDPL.dueFor(pr, now),
        status: saved.status || 'open',
        owner: saved.owner || '',
        note: saved.note || '',
        title: q, /* يُقرأ النص حسب اللغة عند العرض */
        severity: item.severity
      };
    }).sort(function (a, b) {
      var order = { P1: 0, P2: 1, P3: 2 };
      if (order[a.priority] !== order[b.priority]) return order[a.priority] - order[b.priority];
      return b.severity - a.severity;
    });
  };

  /* التراخيص والتصاريح المتوقعة من الملف التعريفي */
  PDPL.licenceNeeds = function (profile) {
    profile = profile || {};
    var acts = profile.activities || [];
    var out = [{ key: 'lic.basic', reason: 'law' }, { key: 'lic.dpo', reason: 'law' }];
    if (acts.indexOf('marketing') > -1) out.push({ key: 'lic.marketing', reason: 'act' });
    if (acts.indexOf('health') > -1 || acts.indexOf('children') > -1) out.push({ key: 'lic.sensitive', reason: 'act' });
    if (acts.indexOf('crossborder') > -1) out.push({ key: 'lic.crossborder', reason: 'act' });
    if (acts.indexOf('cctv') > -1) out.push({ key: 'lic.cctv', reason: 'act' });
    return out;
  };

  PDPL.dpoCategory = function (profile) {
    var r = (profile || {}).records;
    if (r === 'opt1') return { cat: 'C', note: true };
    if (r === 'opt2') return { cat: 'B', note: true };
    if (r === 'opt3') return { cat: 'A', note: true };
    return { cat: '', note: false };
  };

  PDPL.SCORE = SCORE;
})(typeof window !== 'undefined' ? window : globalThis);
