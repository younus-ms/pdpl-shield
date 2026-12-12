/* درع PDPL — PDPL Shield
 * storage.js — الحالة الافتراضية، الحفظ المحلي، والنسخ الاحتياطي.
 * لا يوجد أي اتصال بالشبكة: كل شيء يبقى في متصفح المستخدم.
 */
(function (global) {
  'use strict';
  var PDPL = global.PDPL || (global.PDPL = {});
  var KEY = 'pdpl-shield-state-v2';

  PDPL.defaultState = function () {
    return {
      schema: 2,
      version: PDPL.meta.version,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      profile: {
        name: '', sector: 'clinic', records: 'opt1', assessor: '', mode: 'full',
        activities: ['health', 'processors']
      },
      answers: {},
      plan: {},
      ack: false,
      settings: { lang: 'ar', defaultLang: 'ar' },
      log: []
    };
  };

  var memory = null; /* بديل عند منع localStorage (بعض إعدادات المتصفح) */

  PDPL.storage = {
    available: (function () {
      try { global.localStorage.setItem('__t', '1'); global.localStorage.removeItem('__t'); return true; }
      catch (e) { return false; }
    })(),

    load: function () {
      var raw = null;
      try { raw = global.localStorage.getItem(KEY); } catch (e) { raw = null; }
      if (!raw) raw = memory;
      if (!raw) return PDPL.defaultState();
      try {
        var s = JSON.parse(raw);
        var d = PDPL.defaultState();
        /* دمج آمن: نحفظ ما نعرفه فقط */
        return {
          schema: 2,
          version: s.version || d.version,
          createdAt: s.createdAt || d.createdAt,
          updatedAt: s.updatedAt || d.updatedAt,
          profile: Object.assign(d.profile, s.profile || {}),
          answers: s.answers || {},
          plan: s.plan || {},
          ack: !!s.ack,
          settings: Object.assign(d.settings, s.settings || {}),
          log: Array.isArray(s.log) ? s.log : []
        };
      } catch (e) {
        return PDPL.defaultState();
      }
    },

    save: function (state) {
      state.updatedAt = new Date().toISOString();
      var raw = JSON.stringify(state);
      memory = raw;
      try { global.localStorage.setItem(KEY, raw); } catch (e) { /* الذاكرة وحدها */ }
      return state;
    },

    clear: function () {
      memory = null;
      try { global.localStorage.removeItem(KEY); } catch (e) {}
    },

    toFile: function (state) {
      return JSON.stringify(state, null, 2);
    },

    fromFile: function (text) {
      var s = JSON.parse(text);
      if (!s || typeof s !== 'object' || !s.profile) throw new Error('bad file');
      return s;
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);
