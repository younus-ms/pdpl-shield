/* يولّد: docs/01-article-map.md و samples/sample-assessment.json من نفس بنك الأسئلة.
   التشغيل: node tests/export-artifacts.mjs */
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const load = (f) => vm.runInThisContext(fs.readFileSync(path.join(root, 'assets/js', f), 'utf8'), { filename: f });
load('i18n.js'); load('questions.js'); load('scoring.js'); load('storage.js'); load('log.js');
const P = globalThis.PDPL;

/* ---------- خريطة المواد ---------- */
let md = `# خريطة المواد — من كل سؤال إلى مادته\n\n`;
md += `> مولَّد آليًا من \`assets/js/questions.js\` عبر \`node tests/export-artifacts.mjs\`. لا تُحرّره يدويًا.\n\n`;
md += `| # | المحور | السؤال | المادة | الوزن | عائق حرج | ينطبق على |\n|---|---|---|---|---|---|---|\n`;
P.questions.forEach((q, i) => {
  const d = P.domains.find(x => x.id === q.domain);
  const needs = q.needs ? q.needs.join(', ') : 'الجميع';
  md += `| ${i + 1} | ${d.ar} | ${q.ar.q} | ${q.article} | ${q.weight} | ${q.critical ? 'نعم' : '—'} | ${needs} |\n`;
});
md += `\n## توزيع الأسئلة على المحاور\n\n| المحور | عدد الأسئلة | منها حرجة |\n|---|---|---|\n`;
P.domains.forEach(d => {
  const items = P.questions.filter(q => q.domain === d.id);
  md += `| ${d.ar} | ${items.length} | ${items.filter(q => q.critical).length} |\n`;
});
md += `\n**الإجمالي:** ${P.questions.length} سؤالًا في ${P.domains.length} محورًا.\n`;
fs.writeFileSync(path.join(root, 'docs/01-article-map.md'), md);

/* ---------- نموذج تقييم ---------- */
const s = P.defaultState();
s.profile = {
  name: 'مركز النور الطبي', sector: 'clinic', records: 'opt1',
  assessor: 'م. محمد سالم', mode: 'full',
  activities: ['health', 'marketing', 'processors', 'crossborder']
};
const yes = ['gov.1', 'gov.2', 'rec.1', 'rec.3', 'basis.1', 'notice.1', 'rights.1', 'sec.1', 'sec.3', 'breach.1', 'sens.1', 'sens.3', 'lic.1', 'ret.1'];
const partial = ['gov.3', 'notice.2', 'rights.2', 'sec.2', 'mkt.2', 'proc.1', 'xb.1', 'ret.2'];
P.questions.forEach(q => {
  s.answers[q.id] = yes.includes(q.id) ? 'yes' : partial.includes(q.id) ? 'partial' : q.id === 'sec.4' ? 'unknown' : 'no';
});
s.log = [{ ts: new Date().toISOString(), action: 'log.assessment.completed', detail: 'نموذج توضيحي' }];
fs.writeFileSync(path.join(root, 'samples/sample-assessment.json'), JSON.stringify(s, null, 2));
console.log('wrote docs/01-article-map.md and samples/sample-assessment.json');
