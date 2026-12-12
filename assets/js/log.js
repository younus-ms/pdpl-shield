/* درع PDPL — PDPL Shield
 * log.js — سجل نشاط مفصّل وقابل للتصدير.
 * كل إجراء يُسجَّل: الوقت، نوع الحدث، والتفاصيل. يُقصّ عند 5000 سطر.
 */
(function (global) {
  'use strict';
  var PDPL = global.PDPL || (global.PDPL = {});
  var MAX = 5000;

  PDPL.log = {
    push: function (state, actionKey, detail) {
      if (!state.log) state.log = [];
      state.log.push({
        ts: new Date().toISOString(),
        action: actionKey,
        detail: detail === undefined || detail === null ? '' : String(detail)
      });
      if (state.log.length > MAX) state.log = state.log.slice(-MAX);
      return state;
    },

    /* CSV بترميز UTF-8 مع BOM حتى تظهر العربية سليمة في Excel */
    toCsv: function (state, lang) {
      var rows = [['time', 'event', 'event_ar', 'detail']];
      (state.log || []).forEach(function (e) {
        rows.push([e.ts, e.action, PDPL.t(e.action, 'ar'), e.detail]);
      });
      var csv = rows.map(function (r) {
        return r.map(function (c) {
          var s = String(c === undefined || c === null ? '' : c);
          return '"' + s.replace(/"/g, '""') + '"';
        }).join(',');
      }).join('\r\n');
      return '\ufeff' + csv;
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);
