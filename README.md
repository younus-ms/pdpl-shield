# درع PDPL / PDPL Shield

![screenshot](docs/screenshot.png)

---

## العربية

### ما هو المشروع

أداة تقييم جاهزية للامتثال لنظام حماية البيانات الشخصية المصري (قانون 151 لسنة 2020): بتسأل عن المؤسسة ونشاطها، وتطلع نتيجة وتقرير وخطة عمل.

الصورة اللي فوق من التشغيل الفعلي: خطوة «بيانات المؤسسة» في التقييم (اسم المؤسسة، القطاع، عدد السجلات، الأنشطة، نطاق التقييم).

### اللي بيعمل

- تقييم على خطوات: بيانات المؤسسة، الأسئلة، النتائج، خطة العمل، التقرير.
- أسئلة مبنية على مواد القانون، وتقييم كامل أو سريع للبنود الجوهرية.
- نتيجة ودرجة جاهزية، وخطة عمل، وتقرير قابل للطباعة (تنسيق طباعة مخصص).
- سجل وإعدادات، وتصدير، وواجهة عربي وإنجليزي.
- مواد مرجعية في `docs/`: خريطة مواد القانون، المنهجية، الحالة القانونية، الحدود، ودليل الاستخدام.

### التشغيل

```bash
# بدون خادم
open index.html

# أو خادم بسيط
python3 -m http.server 8080
```

### اللي اتجرّب واللي ما اتجرّبش

اتجرّب هنا في 12 ديسمبر 2026:

- خدمت `index.html` على خادم محلي وفتحته في Chrome headless وصورته. الصورة فوق من التشغيل الفعلي، وهي أول خطوة في التقييم.

ما اتجرّبش:

- ما اتعملش تقييم كامل من الأول للآخر في الجلسة دي، ولا تصدير التقرير.
- الطباعة اتعرضت في تنسيق الطباعة بس، ما اطبعتش على ورق.
- الأداة أداة تقييم، وليست استشارة قانونية ولا شهادة امتثال، والحدود دي مكتوبة في `docs/04-limitations.md`.

### الملفات الجاهزة على Drive

https://drive.google.com/drive/folders/1jb4W1nkZel6pEjUD1lgSKTU8zVa5aV6w

- `pdpl-shield-v2.0.0.zip` نسخة كاملة

---

## English

### What this is

A readiness assessment tool for compliance with the Egyptian Personal Data Protection Law (Law 151 of 2020). It asks about the organisation and its activity, then produces a score, a report and an action plan.

The image above is a real run: the organisation details step of the assessment (name, sector, record count, activities, assessment scope).

### What works

- A step-by-step assessment: organisation details, questions, results, action plan, report.
- Questions mapped to articles of the law, with a full assessment or a quick pass over the essential items.
- A score and readiness rating, an action plan, and a printable report with dedicated print styles.
- A log, settings, export, and Arabic and English.
- Reference material in `docs/`: article map, methodology, legal status, limitations, and a user guide.

### How to run

```bash
# no server
open index.html

# or a simple server
python3 -m http.server 8080
```

### What was tested and what was not

Tested here on December 12, 2026:

- Served `index.html` from a local server, opened it in headless Chrome and captured it. The image above is that run, showing the first assessment step.

Not tested:

- A full assessment was not completed end to end in this session, and the report export was not exercised.
- Printing was checked in the print stylesheet only, not on paper.
- This is an assessment tool, not legal advice and not a compliance certificate. Those limits are written in `docs/04-limitations.md`.

### Files on Drive

https://drive.google.com/drive/folders/1jb4W1nkZel6pEjUD1lgSKTU8zVa5aV6w

- `pdpl-shield-v2.0.0.zip`: the full build
