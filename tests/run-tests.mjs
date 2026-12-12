/* درع PDPL — PDPL Shield · اختبارات آلية
 * التشغيل: node tests/run-tests.mjs   (لا تحتاج أي حزم خارجية)
 * تتحقق من: النصوص، بنك الأسئلة، حساب الدرجات، الأولويات، التراخيص، ملف Excel، السجل.
 */
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const load = (f) => vm.runInThisContext(fs.readFileSync(path.join(root, 'assets/js', f), 'utf8'), { filename: f });

let pass = 0, fail = 0;
const ok = (cond, name, extra = '') => {
  if (cond) { pass++; console.log('  ✔ ' + name); }
  else { fail++; console.log('  ✘ ' + name + (extra ? ' — ' + extra : '')); }
};
const section = (t) => console.log('\n' + t);

load('i18n.js'); load('questions.js'); load('scoring.js'); load('xlsx.js'); load('storage.js'); load('log.js');
const P = globalThis.PDPL;

section('1) النصوص / i18n');
const arKeys = Object.keys(P.i18n.ar).filter(k => k !== 'dir');
const enKeys = Object.keys(P.i18n.en).filter(k => k !== 'dir');
ok(arKeys.length === enKeys.length, 'عدد المفاتيح متساوٍ في اللغتين', arKeys.length + ' vs ' + enKeys.length);
ok(arKeys.every(k => enKeys.includes(k)), 'كل مفتاح عربي له مقابل إنجليزي');
ok(enKeys.every(k => arKeys.includes(k)), 'لا مفاتيح إنجليزية زائدة');
ok(arKeys.every(k => String(P.i18n.ar[k]).trim().length > 0), 'لا نصوص عربية فارغة');
ok(enKeys.every(k => String(P.i18n.en[k]).trim().length > 0), 'لا نصوص إنجليزية فارغة');
ok(P.t('opt.yes', 'ar') !== 'opt.yes' && P.t('opt.yes', 'en') !== 'opt.yes', 't() يرجّع نصًا لا مفتاحًا');
ok(P.dir('ar') === 'rtl' && P.dir('en') === 'ltr', 'اتجاه الصفحة لكل لغة');

section('2) بنك الأسئلة');
const qs = P.questions;
const ids = qs.map(q => q.id);
ok(ids.length === new Set(ids).size, 'لا معرّفات مكررة', ids.length + ' سؤالًا');
ok(qs.every(q => P.domains.some(d => d.id === q.domain)), 'كل سؤال ينتمي لمحور معروف');
ok(qs.every(q => [1, 2, 3].includes(q.weight)), 'الأوزان بين 1 و3');
ok(qs.every(q => q.article && String(q.article).trim().length), 'كل سؤال له مرجع مادة');
ok(qs.every(q => q.ar && q.en && q.ar.q && q.en.q && q.ar.help && q.en.help && q.ar.fix && q.en.fix && q.ar.evidence && q.en.evidence),
  'لكل سؤال نص وشرح وإجراء ودليل بالعربية والإنجليزية');
const ACTIVITIES = ['health', 'children', 'marketing', 'cctv', 'crossborder', 'processors', 'website'];
ok(qs.every(q => !q.needs || q.needs.every(n => ACTIVITIES.includes(n))), 'شروط الانطباق تشير لأنشطة معروفة');
ok(P.domains.every(d => qs.some(q => q.domain === d.id)), 'كل محور فيه سؤال واحد على الأقل');
ok(qs.filter(q => q.critical).length >= 5, 'توجد عوائق حرجة معرّفة', String(qs.filter(q => q.critical).length));

section('3) الانطباق');
const profAll = { activities: ACTIVITIES.slice(), mode: 'full' };
ok(P.applicableQuestions(profAll, 'full').length === qs.length, 'كل الأسئلة تنطبق عند تفعيل كل الأنشطة');
const profClinic = { activities: ['health', 'processors'], mode: 'full' };
const clinicQs = P.applicableQuestions(profClinic, 'full');
ok(clinicQs.length < qs.length, 'الأسئلة الشرطية تُستثنى', String(clinicQs.length));
ok(!clinicQs.some(q => q.needs && q.needs.includes('marketing')), 'أسئلة التسويق لا تنطبق على عيادة بلا تسويق');
const quick = P.applicableQuestions(profClinic, 'quick');
ok(quick.length < clinicQs.length && quick.every(q => q.weight === 3 || q.critical), 'النطاق السريع يقتصر على الحرِج');

section('4) حساب الدرجات');
const mkState = (answers, profile = profClinic) => ({ profile, answers, plan: {} });
const allYes = mkState(Object.fromEntries(qs.map(q => [q.id, 'yes'])));
let r = P.computeResults(allYes);
ok(r.overall === 100, 'كل الإجابات نعم = 100', String(r.overall));
const allNo = mkState(Object.fromEntries(qs.map(q => [q.id, 'no'])));
r = P.computeResults(allNo);
ok(r.overall === 0, 'كل الإجابات لا = 0', String(r.overall));
ok(r.critical.length > 0, 'العوائق الحرجة تُكتشف');
const critFail = mkState(Object.fromEntries(qs.map(q => [q.id, q.critical ? 'no' : 'yes'])));
const rc = P.computeResults(critFail);
ok(rc.overall >= 75 && rc.levelCapped && rc.effectiveLevel === 1, 'المستوى يُقيَّد عند وجود عائق حرج', 'overall=' + rc.overall);
const noCritFail = mkState(Object.fromEntries(qs.map(q => [q.id, 'yes'])));
ok(!P.computeResults(noCritFail).levelCapped, 'لا تقييد بلا عوائق حرجة');
const allNa = mkState(Object.fromEntries(qs.map(q => [q.id, 'na'])));
r = P.computeResults(allNa);
ok(r.overall === 0 && r.applicable === clinicQs.length, 'لا ينطبق يُستثنى من المقام');
const half = mkState(Object.fromEntries(qs.map(q => [q.id, 'partial'])));
r = P.computeResults(half);
ok(r.overall === 50, 'الجزئي = 50', String(r.overall));
const unknownOnly = mkState(Object.fromEntries(qs.map(q => [q.id, 'unknown'])));
r = P.computeResults(unknownOnly);
ok(r.unknowns.length === clinicQs.length, '«لا أعرف» يُعلَّم للتحقق');
const empty = mkState({});
r = P.computeResults(empty);
ok(r.answered === 0 && r.coverage === 0 && !r.complete, 'حالة بلا إجابات متسقة');
ok(P.levelOf(95) === 4 && P.levelOf(80) === 3 && P.levelOf(60) === 2 && P.levelOf(40) === 1 && P.levelOf(10) === 0, 'حدود المستويات');

section('5) خطة العمل');
const mix = {};
qs.forEach((q, i) => { mix[q.id] = ['yes', 'partial', 'no', 'unknown'][i % 4]; });
const st = mkState(mix);
r = P.computeResults(st);
const acts = P.buildActions(st, r);
ok(acts.length === r.gaps.length, 'إجراء لكل فجوة');
ok(acts.every(a => ['P1', 'P2', 'P3'].includes(a.priority)), 'كل إجراء له أولوية');
const order = { P1: 0, P2: 1, P3: 2 };
ok(acts.every((a, i) => i === 0 || order[acts[i - 1].priority] <= order[a.priority]), 'الترتيب حسب الأولوية');
ok(acts.filter(a => a.critical && a.priority !== 'P1').length === 0, 'العائق الحرج دائمًا P1');
ok(acts.every(a => /^\d{4}-\d{2}-\d{2}$/.test(a.due)), 'صيغة تاريخ الاستحقاق');
const st2 = mkState(mix);
st2.plan = { [acts[0].qid]: { status: 'done', owner: 'it', due: '2027-01-01' } };
const acts2 = P.buildActions(st2, P.computeResults(st2));
const same = acts2.find(a => a.qid === acts[0].qid);
ok(same.status === 'done' && same.owner === 'it' && same.due === '2027-01-01', 'تعديلات المستخدم تبقى بعد إعادة الحساب');

section('6) التراخيص');
const keys = (p) => P.licenceNeeds(p).map(l => l.key);
ok(keys(profClinic).includes('lic.basic') && keys(profClinic).includes('lic.sensitive'), 'عيادة: ترخيص أساسي + بيانات حساسة');
ok(!keys(profClinic).includes('lic.marketing'), 'عيادة بلا تسويق: لا ترخيص تسويق');
ok(keys({ activities: ['marketing'] }).includes('lic.marketing'), 'التسويق يستدعي ترخيصه');
ok(keys({ activities: ['cctv'] }).includes('lic.cctv'), 'الكاميرات تستدعي ترخيصها');
ok(keys({ activities: ['crossborder'] }).includes('lic.crossborder'), 'النقل خارج الحدود يستدعي تصريحه');
ok(P.dpoCategory({ records: 'opt1' }).cat === 'C' && P.dpoCategory({ records: 'opt3' }).cat === 'A', 'فئة مسؤول الحماية حسب الحجم');
ok(P.dpoCategory({ records: 'unknown' }).cat === '', 'حجم غير معروف = بلا فئة');

section('7) ملف Excel');
const sheets = [
  { name: 'ملخص', rtl: true, cols: [30, 60], rows: [[{ v: 'عنوان', s: 'title' }], ['اسم', 'قيمة & <اختبار>'], [1, 2.5]] },
  { name: 'Answers', rtl: false, cols: [10], rows: [['id'], ['gov.1']] }
];
const bytes = P.xlsx.build(sheets);
ok(bytes instanceof Uint8Array && bytes.length > 800, 'تم توليد بايتات', String(bytes.length));
ok(bytes[0] === 0x50 && bytes[1] === 0x4B, 'توقيع ZIP صحيح');
const asText = Buffer.from(bytes).toString('latin1');
ok(asText.includes('xl/worksheets/sheet2.xml'), 'ورقتان داخل الملف');
ok(asText.includes('rightToLeft="1"'), 'خصائص RTL مكتوبة');
ok(asText.includes('&amp;') && asText.includes('&lt;'), 'تهريب XML للأحرف الخاصة');
fs.writeFileSync('/tmp/pdpl-test.xlsx', Buffer.from(bytes));

section('8) السجل');
const s3 = P.defaultState();
P.log.push(s3, 'log.answer.set', 'gov.1=no');
P.log.push(s3, 'log.export.xlsx', 'score=42, "quoted"');
const csv = P.log.toCsv(s3);
ok(csv.charCodeAt(0) === 0xFEFF, 'CSV يبدأ بـ BOM ليعرض العربية في Excel');
ok(csv.includes('""quoted""'), 'علامات التنصيص تُهرَّب');
ok(s3.log.length === 2 && s3.log[0].ts, 'كل حدث له وقت');

section('9) التخزين والنسخ');
const d = P.defaultState();
ok(d.profile && d.settings.lang === 'ar' && Array.isArray(d.log), 'الحالة الافتراضية مكتملة');
const round = P.storage.fromFile(P.storage.toFile(d));
ok(round.profile.mode === 'full', 'نسخة JSON تُقرأ مرة أخرى');
let threw = false;
try { P.storage.fromFile('{"x":1}'); } catch (e) { threw = true; }
ok(threw, 'ملف غير صالح يُرفض');

console.log('\n' + (fail === 0 ? '✔ كل الاختبارات نجحت' : '✘ إخفاقات: ' + fail) + ' — نجح ' + pass + ' / ' + (pass + fail));
process.exit(fail === 0 ? 0 : 1);
