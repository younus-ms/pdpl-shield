/* درع PDPL — PDPL Shield
 * questions.js — بنك الأسئلة وربطه بمواد القانون.
 * كل سؤال: المعرّف، المحور، المادة، الوزن (1–3)، هل هو عائق حرج،
 * النص بالعربية والإنجليزية، وسبب السؤال، وما المطلوب، والدليل المقبول.
 * الأسئلة المنطبقة تُحدَّد من أنشطة المؤسسة في الملف التعريفي (needs).
 */
(function (global) {
  'use strict';
  var PDPL = global.PDPL || (global.PDPL = {});

  PDPL.domains = [
    { id: 'gov',    w: 3, ar: 'الحوكمة والمسؤولية',        en: 'Governance and accountability' },
    { id: 'rec',    w: 3, ar: 'حصر البيانات وسجلاتها',      en: 'Data mapping and records' },
    { id: 'basis',  w: 3, ar: 'الأساس القانوني والموافقة',  en: 'Lawful basis and consent' },
    { id: 'notice', w: 2, ar: 'الإشعار والشفافية',          en: 'Notice and transparency' },
    { id: 'rights', w: 3, ar: 'حقوق أصحاب البيانات',        en: 'Data subject rights' },
    { id: 'sec',    w: 3, ar: 'الأمن التقني والتنظيمي',     en: 'Technical and organisational security' },
    { id: 'breach', w: 3, ar: 'التعامل مع الاختراق والإبلاغ', en: 'Breach handling and notification' },
    { id: 'mkt',    w: 2, ar: 'التسويق الإلكتروني المباشر', en: 'Direct electronic marketing' },
    { id: 'sens',   w: 3, ar: 'البيانات الحساسة والصحية',   en: 'Sensitive and health data' },
    { id: 'proc',   w: 2, ar: 'المعالجون والأطراف الثالثة', en: 'Processors and third parties' },
    { id: 'xb',     w: 2, ar: 'النقل خارج الحدود',          en: 'Cross-border transfer' },
    { id: 'ret',    w: 2, ar: 'الاحتفاظ والإتلاف',          en: 'Retention and destruction' },
    { id: 'lic',    w: 3, ar: 'الترخيص والتعامل مع المركز', en: 'Licensing and the regulator' }
  ];

  PDPL.questions = [
    /* ---------- 1) الحوكمة ---------- */
    {
      id: 'gov.1', domain: 'gov', article: '8', weight: 3, critical: true, role: 'management', effort: 'S',
      ar: { q: 'هل عيّنت المؤسسة مسؤولًا لحماية البيانات كتابةً، وسجّلته في سجل المركز، وأعلنت التعيين؟',
            help: 'المادة 8 تُلزم الممثل القانوني بتعيين موظف متخصص لحماية البيانات وتسجيله في سجل المركز وإعلان التعيين. المادة 39 تعاقب الإخلال بغرامة 200 ألف إلى 2 مليون جنيه. غياب المسؤول يعطّل الترخيص نفسه.',
            fix: 'أصدر قرار تعيين مكتوبًا يحدد الصلاحيات والاستقلالية، وسجّل المسؤول عبر بوابة المركز (يتطلب اختبارًا حسب الفئة)، وأعلن التعيين داخليًا.',
            evidence: 'قرار التعيين + كود تسجيل المسؤول في المركز + إعلان داخلي.' },
      en: { q: 'Has the organisation appointed a data protection officer in writing, registered them with the Centre and announced the appointment?',
            help: 'Article 8 requires the legal representative to appoint a specialised employee, register them in the Centre\'s register and announce it publicly. Article 39 sets a fine of EGP 200,000 to 2 million for failing Article 8. No DPO means no licence.',
            fix: 'Issue a written appointment defining authority and independence, register the officer on the Centre\'s portal (an examination applies per category), and announce it internally.',
            evidence: 'Appointment decision + registration code + internal announcement.' }
    },
    {
      id: 'gov.2', domain: 'gov', article: '4, 9', weight: 3, critical: false, role: 'management', effort: 'M',
      ar: { q: 'هل توجد سياسة مكتوبة لحماية البيانات معتمدة من الإدارة العليا؟',
            help: 'المادة 4 تُلزم المتحكم باتخاذ التدابير التنظيمية والتقنية، والمادة 9 تجعل المسؤول مسؤولًا عن تنفيذ السياسات. السياسة هي ما يطلبه المركز عند التفتيش أولًا.',
            fix: 'اعتمد سياسة قصيرة تغطي: الأدوار، أنواع البيانات، الأساس القانوني، حقوق الأفراد، الأمن، الاحتفاظ، الإبلاغ عن الاختراق، والمراجعة السنوية.',
            evidence: 'سياسة موقّعة بتاريخ ورقم إصدار.' },
      en: { q: 'Is there a written data protection policy approved by senior management?',
            help: 'Article 4 requires technical and organisational measures; Article 9 makes the DPO responsible for implementing them. A policy is the first thing an inspection asks for.',
            fix: 'Approve a short policy covering roles, data categories, lawful basis, individual rights, security, retention, breach reporting and annual review.',
            evidence: 'Signed, dated, versioned policy.' }
    },
    {
      id: 'gov.3', domain: 'gov', article: '9', weight: 2, critical: false, role: 'dpo', effort: 'M',
      ar: { q: 'هل يتلقى الموظفون توعية وتدريبًا دوريًا موثّقًا على حماية البيانات؟',
            help: 'المادة 9.8 تُلزم المسؤول بتنظيم برامج التدريب اللازمة. معظم حوادث التسريب في العيادات سببها سلوك بشري: مشاركة سجل مريض على واتساب أو تركه على المكتب.',
            fix: 'تدريب تعريفي عند الانضمام + جلسة سنوية، وسجل حضور، ومادة توعية قصيرة عن التعامل مع سجلات المرضى.',
            evidence: 'سجل حضور ومواد تدريب بتاريخ.' },
      en: { q: 'Do staff receive documented, recurring data protection awareness training?',
            help: 'Article 9.8 requires the DPO to organise the necessary training. Most clinic leaks are human: a patient record shared on WhatsApp or left on a desk.',
            fix: 'Induction training plus an annual session, an attendance record, and a short briefing on handling patient records.',
            evidence: 'Attendance log and dated training material.' }
    },
    {
      id: 'gov.4', domain: 'gov', article: '9', weight: 2, critical: false, role: 'dpo', effort: 'M',
      ar: { q: 'هل تُجرى مراجعة دورية (سنويًا على الأقل) لأنظمة حماية البيانات وتُوثَّق نتائجها؟',
            help: 'المادة 9.1 تُلزم المسؤول بتقييم الأنظمة دوريًا وتوثيق النتائج وإصدار التوصيات. المراجعة الموثّقة هي ما يُظهر للمركز أن المؤسسة تراقب نفسها.',
            fix: 'استخدم قائمة تحقق هذه الأداة كأساس للمراجعة السنوية، واحفظ التقرير مع خطة المعالجة.',
            evidence: 'تقرير مراجعة بتاريخ + توصيات + متابعة التنفيذ.' },
      en: { q: 'Is there a periodic (at least annual) review of data protection systems, with documented results?',
            help: 'Article 9.1 requires the DPO to assess systems periodically, document results and issue recommendations. A documented review shows the Centre the organisation monitors itself.',
            fix: 'Use this tool\'s checklist as the basis of the annual review and keep the report with its remediation plan.',
            evidence: 'Dated review report + recommendations + follow-up.' }
    },
    {
      id: 'gov.5', domain: 'gov', article: '9, 32', weight: 2, critical: false, role: 'dpo', effort: 'S',
      ar: { q: 'هل هناك مسؤول محدد للرد على طلبات أصحاب البيانات وجهة اتصال معلنة مع المركز؟',
            help: 'المادة 32 تُلزم بالرد على الطلبات خلال ستة أيام عمل، والمادة 9.2 و9.5 تجعل المسؤول نقطة الاتصال. طلب مريض بلا رد خلال المدة يعرّض المؤسسة لغرامة 100 ألف إلى مليون جنيه (المادة 37).',
            fix: 'حدد شخصًا بديلًا للمسؤول، وبريدًا ورقمًا للطلبات، وآلية تتبع لكل طلب.',
            evidence: 'قائمة أدوار + قناة اتصال معلنة + سجل طلبات.' },
      en: { q: 'Is there a named person who handles data subject requests and a published contact point for the Centre?',
            help: 'Article 32 requires a reply within six working days; Articles 9.2 and 9.5 make the DPO the contact. An unanswered patient request exposes the organisation to a fine of EGP 100,000 to 1 million (Article 37).',
            fix: 'Name a deputy for the DPO, publish an email and phone for requests, and track each request.',
            evidence: 'Role list + published contact + request log.' }
    }
    ,
    /* ---------- 2) حصر البيانات ---------- */
    {
      id: 'rec.1', domain: 'rec', article: '4', weight: 3, critical: false, role: 'dpo', effort: 'M',
      ar: { q: 'هل توجد قائمة محدّثة بأنواع البيانات الشخصية التي تحفظها المؤسسة وأماكن حفظها؟',
            help: 'المادة 4.9 تُلزم بسجل يوصف فيه فئات البيانات. لا يمكن حماية ما لا تعرف مكانه، وهذا أول طلب في أي تفتيش أو تحقيق في اختراق.',
            fix: 'احصر المصادر: ملف المرضى، الاستقبال، الواتساب، الحجوزات، كاميرات، جهات التأمين. اكتب لكل نوع مكانه ومن يصل إليه.',
            evidence: 'جدول أنواع البيانات والأماكن والمالكين.' },
      en: { q: 'Is there an up-to-date list of the personal data the organisation holds and where it is kept?',
            help: 'Article 4.9 requires a record describing data categories. You cannot protect what you cannot locate, and this is the first thing an inspection or breach investigation asks for.',
            fix: 'Map the sources: patient files, reception, WhatsApp, bookings, cameras, insurers. For each type note its location and who can access it.',
            evidence: 'A table of data types, locations and owners.' }
    },
    {
      id: 'rec.2', domain: 'rec', article: '4', weight: 3, critical: false, role: 'dpo', effort: 'L',
      ar: { q: 'هل يوجد سجل لأنشطة المعالجة يذكر الغرض والأساس القانوني والمستقبلين ومدة الاحتفاظ وإجراءات الأمن؟',
            help: 'المادة 4.9 تطلب هذه العناصر تحديدًا. السجل هو الوثيقة التي يبني عليها المركز تقييمه للترخيص.',
            fix: 'استخدم ورقة واحدة لكل نشاط: الغرض، الأساس القانوني، فئات البيانات، المستقبلون، مدة الاحتفاظ، الوسائل الأمنية.',
            evidence: 'سجل أنشطة معالجة مكتمل وموقّع.' },
      en: { q: 'Is there a record of processing activities stating purpose, lawful basis, recipients, retention period and security measures?',
            help: 'Article 4.9 names these elements specifically, and the Centre relies on this record when assessing a licence.',
            fix: 'Use one row per activity: purpose, lawful basis, data categories, recipients, retention, security.',
            evidence: 'A completed, signed record of processing activities.' }
    },
    {
      id: 'rec.3', domain: 'rec', article: '26', weight: 2, critical: false, role: 'management', effort: 'S',
      ar: { q: 'هل تعرف تقديرًا لعدد السجلات الشخصية لكل فئة؟',
            help: 'العدد يحدد فئة الترخيص والرسوم وفئة مسؤول حماية البيانات (حتى 100 ألف، حتى 2 مليون، أكثر). تقدير خاطئ يعني ترخيصًا غير مطابق.',
            fix: 'قدّر عدد المرضى/العملاء النشطين + الموظفين + الموردين، واكتبه مع تاريخ التقدير.',
            evidence: 'ورقة تقدير بأرقام ومصدرها.' },
      en: { q: 'Do you have an estimate of the number of personal data records per category?',
            help: 'Volume sets the licence band, the fee and the DPO category (up to 100,000, up to 2 million, above). A wrong estimate means a mismatched licence.',
            fix: 'Estimate active patients/customers, staff and suppliers, and record the figure with its date.',
            evidence: 'An estimation sheet with numbers and their source.' }
    },
    /* ---------- 3) الأساس القانوني والموافقة ---------- */
    {
      id: 'basis.1', domain: 'basis', article: '2, 6', weight: 3, critical: false, role: 'dpo', effort: 'M',
      ar: { q: 'هل كل نشاط معالجة له أساس قانوني محدد ومسجّل (موافقة، تنفيذ عقد، التزام قانوني، مصلحة مشروعة)؟',
            help: 'المادة 2 تحظر جمع البيانات أو معالجتها دون موافقة صريحة إلا حيث يجيز القانون، والمادة 6 تحدد الحالات المشروعة. معالجة بلا أساس واضح = غرامة 100 ألف إلى مليون جنيه (المادة 36).',
            fix: 'اكتب الأساس لكل نشاط. العلاج الطبي يستند عادةً إلى تنفيذ الخدمة والالتزام القانوني، لا إلى موافقة قابلة للسحب.',
            evidence: 'سجل يربط كل نشاط بأساسه القانوني.' },
      en: { q: 'Does every processing activity have a specific, recorded lawful basis (consent, contract, legal obligation, legitimate interest)?',
            help: 'Article 2 bars collecting or processing data without express consent unless the law permits it; Article 6 lists the lawful cases. Processing without a clear basis carries a fine of EGP 100,000 to 1 million (Article 36).',
            fix: 'Write the basis for each activity. Medical treatment usually rests on delivering the service and legal duties, not on withdrawable consent.',
            evidence: 'A record linking each activity to its lawful basis.' }
    },
    {
      id: 'basis.2', domain: 'basis', article: '2', weight: 3, critical: false, role: 'frontdesk', effort: 'M',
      ar: { q: 'هل تُسجَّل الموافقة بشكل يوضح الغرض وتاريخ الموافقة وصيغتها؟',
            help: 'اللائحة التنفيذية (المادة 2) تطلب سجلًا إلكترونيًا آمنًا للموافقة وتاريخها وصيغتها. موافقة شفهية بلا إثبات لا قيمة لها عند الاعتراض.',
            fix: 'استمارة قصيرة منفصلة عن العقد، بخانة اختيار غير محددة مسبقًا، ويُحفظ التاريخ والغرض.',
            evidence: 'نموذج موافقة + سجل موافقات مؤرخ.' },
      en: { q: 'Is consent recorded with the purpose, date and the form in which it was given?',
            help: 'Executive Regulations Article 2 requires a secured electronic register of consent, its date and form. An unrecorded verbal consent proves nothing in a dispute.',
            fix: 'A short form separate from the contract, with an unticked box, storing date and purpose.',
            evidence: 'Consent form + dated consent register.' }
    },
    {
      id: 'basis.3', domain: 'basis', article: '2', weight: 2, critical: false, role: 'frontdesk', effort: 'S',
      ar: { q: 'هل الموافقة منفصلة عن الشروط الأخرى وليست شرطًا للحصول على الخدمة؟',
            help: 'الموافقة يجب أن تكون حرة. ربط العلاج أو الحجز بالموافقة على التسويق يبطل الموافقة ويحوّلها إلى مخالفة.',
            fix: 'افصل خانة التسويق عن خانة الخدمة، ولا تمنع الخدمة عند رفض التسويق.',
            evidence: 'نماذج الاستقبال والحجز.' },
      en: { q: 'Is consent separate from other terms and not a condition of service?',
            help: 'Consent must be freely given. Tying treatment or booking to marketing consent invalidates it and turns it into a breach.',
            fix: 'Separate the marketing box from the service box and never withhold service for refusing marketing.',
            evidence: 'Reception and booking forms.' }
    },
    {
      id: 'basis.4', domain: 'basis', article: '2', weight: 2, critical: false, role: 'dpo', effort: 'S',
      ar: { q: 'هل يمكن لصاحب البيانات سحب موافقته بسهولة، وهل يُنفَّذ السحب فعليًا؟',
            help: 'المادة 2.2 تمنح حق سحب الموافقة. السحب الذي لا يوقف الرسائل أو المعالجة مخالفة مستمرة.',
            fix: 'كلمة إلغاء في كل رسالة، ونموذج سحب في الاستقبال، وتحديث السجل خلال يوم عمل.',
            evidence: 'قناة سحب + أمثلة تنفيذ مسجلة.' },
      en: { q: 'Can a data subject withdraw consent easily, and is withdrawal actually carried out?',
            help: 'Article 2.2 grants a right to withdraw. A withdrawal that does not stop messages or processing is a continuing breach.',
            fix: 'An opt-out word in every message, a withdrawal form at reception, and a register updated within one working day.',
            evidence: 'Withdrawal channel + recorded examples.' }
    }
    ,
    /* ---------- 4) الإشعار والشفافية ---------- */
    {
      id: 'notice.1', domain: 'notice', article: '3', weight: 3, critical: false, role: 'dpo', effort: 'S',
      ar: { q: 'هل يوجد إشعار خصوصية مكتوب بالعربية يوضح الغرض من جمع البيانات وحقوق صاحبها؟',
            help: 'المادة 3.1 تشترط أن تكون أغراض الجمع مشروعة ومحددة ومعلومة لصاحب البيانات. الإشعار هو وسيلة الإعلام، وغيابه يعني أن الغرض غير معلن.',
            fix: 'صفحة واحدة بالعربية: من نجمع بياناته، لأي غرض، من يراها، مدة الحفظ، الحقوق، وكيفية التواصل.',
            evidence: 'نص الإشعار بتاريخ إصداره ونسخته.' },
      en: { q: 'Is there a written privacy notice in Arabic stating the purpose of collection and the data subject\'s rights?',
            help: 'Article 3.1 requires lawful, specified purposes made known to the data subject. The notice is how they are made known; without it the purpose is undeclared.',
            fix: 'One Arabic page: whose data, for what purpose, who sees it, how long it is kept, rights, and how to make contact.',
            evidence: 'Notice text with issue date and version.' }
    },
    {
      id: 'notice.2', domain: 'notice', article: '3, 4', weight: 2, critical: false, role: 'frontdesk', effort: 'S',
      ar: { q: 'هل الإشعار متاح عند نقطة الجمع نفسها (الاستقبال، الاستمارات، الموقع)؟',
            help: 'إشعار على الموقع فقط لا يغطي بيانات تُجمع على ورق في الاستقبال. الإعلام يجب أن يحدث عند الجمع.',
            fix: 'لوحة قصيرة عند الاستقبال، وسطر في الاستمارة، ورابط في الموقع، وتدريب الموظف على شرحه في جملتين.',
            evidence: 'صور للمواد في مكانها.' },
      en: { q: 'Is the notice available at the point of collection (reception, forms, website)?',
            help: 'A website notice does not cover data collected on paper at reception. Notice must arrive at collection.',
            fix: 'A short board at reception, a line on the form, a website link, and staff able to explain it in two sentences.',
            evidence: 'Photos of the materials in place.' }
    },
    {
      id: 'notice.3', domain: 'notice', article: '3', weight: 1, critical: false, role: 'dpo', effort: 'S',
      ar: { q: 'هل يُراجع الإشعار ويُحدَّث عند تغيّر الغرض أو الأنظمة أو الأطراف الثالثة؟',
            help: 'الغرض المعلن يجب أن يطابق المعالجة الفعلية. إشعار قديم يخفي تغييرًا في الاستخدام يعد إخلالًا بمبدأ الشفافية.',
            fix: 'رقم إصدار وتاريخ على كل نسخة، ومراجعة سنوية، وسجل بالتغييرات.',
            evidence: 'سجل إصدارات الإشعار.' },
      en: { q: 'Is the notice reviewed and updated when purposes, systems or third parties change?',
            help: 'The declared purpose must match actual processing. A stale notice hiding a change in use breaches transparency.',
            fix: 'Version and date on every copy, an annual review, and a change log.',
            evidence: 'Notice version history.' }
    },
    /* ---------- 5) حقوق أصحاب البيانات ---------- */
    {
      id: 'rights.1', domain: 'rights', article: '2, 32', weight: 3, critical: false, role: 'dpo', effort: 'M',
      ar: { q: 'هل توجد إجراءات مكتوبة للتعامل مع طلبات الاطلاع والتصحيح والمحو والاعتراض؟',
            help: 'المادة 2 تمنح ستة حقوق، والمادة 32 تُلزم بالرد خلال ستة أيام عمل. الرفض بلا سبب مكتوب أو الصمت يعرّض المؤسسة للغرامة في المادة 37.',
            fix: 'نموذج طلب، وقناة استلام، ومسؤول، ومدة رد، ونموذج رفض مسبب، وسجل لكل طلب.',
            evidence: 'إجراء مكتوب + نموذج طلب + سجل.' },
      en: { q: 'Are there written procedures for access, correction, erasure and objection requests?',
            help: 'Article 2 grants six rights and Article 32 requires a reply within six working days. Unreasoned refusal or silence exposes the organisation to the Article 37 fine.',
            fix: 'A request form, a receiving channel, an owner, a response deadline, a reasoned refusal template and a register.',
            evidence: 'Written procedure + request form + register.' }
    },
    {
      id: 'rights.2', domain: 'rights', article: '32, 10', weight: 3, critical: false, role: 'frontdesk', effort: 'S',
      ar: { q: 'هل تُنفَّذ الطلبات فعليًا خلال المدة، وهل يُتحقق من هوية مقدم الطلب؟',
            help: 'المادة 10 تشترط طلبًا مكتوبًا والتحقق من المستندات، والمادة 32 تحدد ستة أيام عمل. تسليم سجل مريض لشخص غير مخوّل أخطر من التأخير.',
            fix: 'تحقق من الهوية أو التوكيل، وسجّل تاريخ الاستلام والرد، وراجع الطلبات المتأخرة أسبوعيًا.',
            evidence: 'سجل طلبات بتواريخ الاستلام والرد.' },
      en: { q: 'Are requests actually completed within the deadline, with the requester\'s identity verified?',
            help: 'Article 10 requires a written request and verification of documents; Article 32 sets six working days. Handing a patient file to the wrong person is worse than a delay.',
            fix: 'Verify identity or authority, log receipt and reply dates, and review overdue requests weekly.',
            evidence: 'Request register with receipt and reply dates.' }
    },
    {
      id: 'rights.3', domain: 'rights', article: '2', weight: 2, critical: false, role: 'dpo', effort: 'S',
      ar: { q: 'هل تُشرح الحقوق لأصحاب البيانات بلغة بسيطة عند التسجيل أو أول زيارة؟',
            help: 'الحقوق غير المعلومة عمليًا غير قابلة للممارسة، والمركز يقيس ذلك بوجود قناة واضحة وشكاوى مسجلة.',
            fix: 'سطر في الاستمارة + بطاقة قصيرة + تدريب موظف الاستقبال.',
            evidence: 'مواد إعلامية + عينة استمارة.' },
      en: { q: 'Are the rights explained to data subjects in plain language at registration or first visit?',
            help: 'Rights nobody knows about cannot be exercised, and the Centre measures this by the existence of a clear channel and recorded complaints.',
            fix: 'A line on the form, a short card, and reception training.',
            evidence: 'Awareness materials + sample form.' }
    },
    {
      id: 'rights.4', domain: 'rights', article: '2', weight: 1, critical: false, role: 'management', effort: 'S',
      ar: { q: 'هل سعر خدمة تنفيذ الحقوق محدد بما لا يجاوز قرار المركز (الحد الأقصى 20 ألف جنيه)؟',
            help: 'المادة 2 تجيز تحميل صاحب البيانات تكلفة الخدمة بحد أقصى 20 ألف جنيه وفق قرار المركز، باستثناء الإبلاغ عن الاختراق.',
            fix: 'قائمة أسعار معلنة للطلبات، مع مجانية الإبلاغ عن الاختراق.',
            evidence: 'قائمة أسعار معتمدة.' },
      en: { q: 'Is the fee for exercising rights set within the Centre\'s decision (maximum EGP 20,000)?',
            help: 'Article 2 allows charging the data subject the cost of the service, capped at EGP 20,000 per the Centre\'s decision, except breach notification.',
            fix: 'A published fee list for requests, with breach notification free of charge.',
            evidence: 'Approved fee list.' }
    }
    ,
    /* ---------- 6) الأمن ---------- */
    {
      id: 'sec.1', domain: 'sec', article: '4, 13', weight: 3, critical: false, role: 'it', effort: 'M',
      ar: { q: 'هل الوصول إلى سجلات المرضى/العملاء مقصور على من يحتاجه، بحسابات فردية وكلمات مرور قوية؟',
            help: 'المادة 4.6 توجب التدابير التقنية لحماية البيانات، والمادة 13 تشددها للبيانات الحساسة. حساب مشترك واحد يعني أنك لا تستطيع إثبات من اطّلع على السجل.',
            fix: 'حساب منفصل لكل موظف، أقل صلاحية لازمة، تعطيل الحساب عند انتهاء العمل، ومراجعة الصلاحيات كل ثلاثة أشهر.',
            evidence: 'قائمة صلاحيات مؤرخة + سياسة الحسابات.' },
      en: { q: 'Is access to patient/customer records limited to those who need it, with individual accounts and strong passwords?',
            help: 'Article 4.6 requires technical measures to protect data and Article 13 tightens them for sensitive data. One shared account means you cannot show who viewed a record.',
            fix: 'A separate account per employee, least privilege, disablement on exit, and a quarterly access review.',
            evidence: 'Dated access list + account policy.' }
    },
    {
      id: 'sec.2', domain: 'sec', article: '4', weight: 3, critical: false, role: 'it', effort: 'M',
      ar: { q: 'هل تُشفَّر البيانات الحساسة أثناء التخزين (قاعدة البيانات/الملفات/الأجهزة المحمولة)؟',
            help: 'سرقة لابتوب أو نسخة احتياطية غير مشفرة تعني اختراقًا كاملًا. التشفير هو ما يقلل الأثر ويخفف العقوبة العملية عند التحقيق.',
            fix: 'تشفير أقراص الأجهزة المحمولة، وتشفير قاعدة البيانات أو الأعمدة الحساسة، وإدارة مفاتيح موثقة.',
            evidence: 'إعدادات التشفير + سجل المفاتيح.' },
      en: { q: 'Is sensitive data encrypted at rest (database, files, portable devices)?',
            help: 'A stolen laptop or unencrypted backup is a full breach. Encryption limits the impact and the practical exposure in an investigation.',
            fix: 'Disk encryption on portable devices, database or column encryption for sensitive fields, and documented key management.',
            evidence: 'Encryption settings + key register.' }
    },
    {
      id: 'sec.3', domain: 'sec', article: '4', weight: 3, critical: false, role: 'it', effort: 'S',
      ar: { q: 'هل كل نقل للبيانات يتم عبر قنوات مشفرة (TLS)، وهل أُغلقت القنوات غير الآمنة مثل الواتساب الشخصي والبريد غير المشفر؟',
            help: 'إرسال سجل مريض عبر واتساب شخصي أو بريد غير مشفر نقل غير آمن. المادة 4.5 تمنع إتاحة البيانات بغير ما يجيزه القانون.',
            fix: 'قناة معتمدة لتبادل الملفات الطبية، ومنع البريد الشخصي، وسياسة مكتوبة لما يجوز إرساله.',
            evidence: 'سياسة القنوات + إعدادات الخادم.' },
      en: { q: 'Is all data movement over encrypted channels (TLS), with insecure routes such as personal WhatsApp and unencrypted email closed off?',
            help: 'Sending a patient record over personal WhatsApp or unencrypted email is insecure transfer, and Article 4.5 bars making data available outside what the law allows.',
            fix: 'An approved channel for medical files, a ban on personal email, and a written rule on what may be sent.',
            evidence: 'Channel policy + server configuration.' }
    },
    {
      id: 'sec.4', domain: 'sec', article: '4', weight: 2, critical: false, role: 'it', effort: 'M',
      ar: { q: 'هل توجد نسخ احتياطية منتظمة، وهل جُرّب استعادتها فعليًا؟',
            help: 'نسخة لم تُجرَّب ليست نسخة. فقدان سجلات المرضى بلا استعادة يضرّ المرضى ويخلق واجب إبلاغ.',
            fix: 'نسخ يومية، نسخة خارج المبنى أو سحابية مشفرة، واختبار استعادة كل ثلاثة أشهر بتوقيت مستغرق موثق.',
            evidence: 'سجل نسخ + تقرير اختبار استعادة.' },
      en: { q: 'Are there regular backups, and has a restore actually been tested?',
            help: 'An untested backup is not a backup. Losing patient records without a restore harms patients and creates a notification duty.',
            fix: 'Daily backups, an off-site or encrypted cloud copy, and a quarterly restore test with a documented duration.',
            evidence: 'Backup log + restore test report.' }
    },
    {
      id: 'sec.5', domain: 'sec', article: '4, 13', weight: 2, critical: false, role: 'it', effort: 'M',
      ar: { q: 'هل تُسجَّل عمليات الوصول إلى البيانات الحساسة وتُراجع (من اطّلع، متى، على ماذا)؟',
            help: 'المادة 9.1 تطلب مراقبة أنظمة الحماية، واللائحة تطلب سجلًا آمنًا. بلا سجلات لا يمكن كشف الاطلاع غير المبرر أو إثبات براءة الموظف.',
            fix: 'تفعيل سجلات الوصول على نظام السجلات الطبية، وحفظها مدة كافية، ومراجعة أسبوعية للأنماط الشاذة.',
            evidence: 'عينة سجلات + سجل مراجعة.' },
      en: { q: 'Are accesses to sensitive data logged and reviewed (who, when, what)?',
            help: 'Article 9.1 requires monitoring protective systems and the Regulations require a secured register. Without logs, unjustified access cannot be detected or a staff member cleared.',
            fix: 'Enable access logging on the records system, retain it long enough, and review unusual patterns weekly.',
            evidence: 'Sample logs + review record.' }
    },
    /* ---------- 7) الاختراق ---------- */
    {
      id: 'breach.1', domain: 'breach', article: '7', weight: 3, critical: true, role: 'dpo', effort: 'M',
      ar: { q: 'هل توجد خطة استجابة للاختراق تحدد من يبلّغ المركز خلال 72 ساعة ومن يبلّغ أصحاب البيانات؟',
            help: 'المادة 7 تُلزم بالإبلاغ خلال 72 ساعة من العلم بالواقعة، وإبلاغ أصحاب البيانات خلال ثلاثة أيام عمل. التأخير نفسه مخالفة مستقلة (المادة 38: 300 ألف إلى 3 ملايين جنيه).',
            fix: 'اكتب خطة من صفحتين: من يكتشف، من يجمع الوقائع، من يبلّغ المركز، نموذج البلاغ، ومن يخاطب المرضى.',
            evidence: 'خطة موقّعة بأسماء وأرقام + نموذج بلاغ.' },
      en: { q: 'Is there a breach response plan naming who reports to the Centre within 72 hours and who notifies data subjects?',
            help: 'Article 7 requires reporting within 72 hours of becoming aware and notifying data subjects within three working days. The delay itself is a separate offence (Article 38: EGP 300,000 to 3 million).',
            fix: 'A two-page plan: who detects, who gathers facts, who reports, the report template, and who contacts patients.',
            evidence: 'Signed plan with names and numbers + report template.' }
    },
    {
      id: 'breach.2', domain: 'breach', article: '7', weight: 3, critical: false, role: 'dpo', effort: 'S',
      ar: { q: 'هل يوجد سجل للحوادث يحتوي وقت العلم بالواقعة ووقت الإبلاغ والوصف والأثر والإجراءات؟',
            help: 'المادة 7 واللائحة (المادة 5) تحدد العناصر المطلوبة في السجل. سجل ناقص يعني بلاغًا ناقصًا وقدرة أقل على الدفاع.',
            fix: 'سجل بسيط بستة أعمدة مطابقة للمادة 5 من اللائحة، يُملأ حتى في الحوادث الصغيرة.',
            evidence: 'نموذج سجل + حوادث مسجلة.' },
      en: { q: 'Is there an incident register capturing the time of awareness, time of reporting, description, impact and measures?',
            help: 'Article 7 and Regulations Article 5 set the required elements. A thin register means a thin report and a weaker defence.',
            fix: 'A simple register with the six fields matching Regulations Article 5, completed even for small incidents.',
            evidence: 'Register template + recorded incidents.' }
    },
    {
      id: 'breach.3', domain: 'breach', article: '7', weight: 2, critical: false, role: 'dpo', effort: 'S',
      ar: { q: 'هل توجد قوالب جاهزة لإبلاغ المركز وإبلاغ أصحاب البيانات، بالعربية؟',
            help: 'لحظة الاختراق ليست وقت الصياغة. القالب الجاهز يقلل زمن الإبلاغ ويضمن ذكر كل عنصر تطلبه المادة 7.',
            fix: 'قالب بلاغ للمركز، وقالب رسالة للمرضى بلغة واضحة، معتمدان مسبقًا.',
            evidence: 'نسختان معتمدتان.' },
      en: { q: 'Are ready Arabic templates in place for the Centre report and the data subject notification?',
            help: 'A breach is not the moment to start drafting. Ready templates shorten reporting time and make sure every Article 7 element appears.',
            fix: 'A Centre report template and a plain-language patient message, both pre-approved.',
            evidence: 'Two approved templates.' }
    },
    {
      id: 'breach.4', domain: 'breach', article: '9', weight: 1, critical: false, role: 'dpo', effort: 'M',
      ar: { q: 'هل جُرّبت الخطة مرة على الأقل (تمرين طاولة) وسُجّلت الملاحظات؟',
            help: 'الخطة غير المجرّبة تنكشف عند أول حادث. التمرين يكشف الفراغات: من يملك كلمة المرور، من يتصل بالمركز، من يكتب البيان.',
            fix: 'تمرين ساعة واحدة سنويًا بسيناريو تسريب، مع تقرير بما فشل.',
            evidence: 'تقرير تمرين بتاريخ.' },
      en: { q: 'Has the plan been exercised at least once (tabletop) with findings recorded?',
            help: 'An untested plan fails at the first incident. A drill exposes the gaps: who holds the password, who calls the Centre, who writes the statement.',
            fix: 'A one-hour annual drill with a leak scenario and a report of what failed.',
            evidence: 'Dated drill report.' }
    }
    ,
    /* ---------- 8) التسويق الإلكتروني ---------- */
    {
      id: 'mkt.1', domain: 'mkt', article: '17, 26', weight: 3, critical: true, role: 'management', effort: 'M', needs: ['marketing'],
      ar: { q: 'هل حصلت المؤسسة على ترخيص أو تصريح من المركز لممارسة التسويق الإلكتروني المباشر؟',
            help: 'المادة 26.3 تجعل التسويق المباشر نشاطًا مرخّصًا، واللائحة (المادة 30) تشترط الترخيص. التسويق بلا ترخيص مخالفة للمادة 45 بغرامة 500 ألف إلى 5 ملايين جنيه.',
            fix: 'قدّم طلب ترخيص/تصريح تسويق إلكتروني عبر بوابة المركز، أو أوقف الحملات حتى الحصول عليه.',
            evidence: 'رقم الطلب أو الترخيص.' },
      en: { q: 'Does the organisation hold a Centre licence or permit for direct electronic marketing?',
            help: 'Article 26.3 makes direct marketing a licensed activity and Regulations Article 30 requires the licence. Marketing without one breaches Article 45, fined EGP 500,000 to 5 million.',
            fix: 'Apply for the marketing licence or permit through the Centre portal, or pause campaigns until it is issued.',
            evidence: 'Application or licence number.' }
    },
    {
      id: 'mkt.2', domain: 'mkt', article: '17', weight: 3, critical: true, role: 'management', effort: 'M', needs: ['marketing'],
      ar: { q: 'هل كل رسالة تسويقية تُرسل بعد موافقة صريحة سابقة من المستلم؟',
            help: 'المادة 17 تحظر الاتصال الإلكتروني للتسويق المباشر دون موافقة سابقة، والمادة 43 تعاقب بغرامة 200 ألف إلى 2 مليون جنيه. القوائم المشتراة أو أرقام المرضى القديمة لا تُعد موافقة.',
            fix: 'ابنِ قائمة موافقات صريحة بتاريخها ومصدرها، واستبعد أي رقم لا يملك إثبات موافقة.',
            evidence: 'قائمة موافقات مؤرخة بمصدرها.' },
      en: { q: 'Is every marketing message sent only after prior express consent from the recipient?',
            help: 'Article 17 bars electronic marketing contact without prior consent and Article 43 sets a fine of EGP 200,000 to 2 million. Purchased lists or old patient numbers are not consent.',
            fix: 'Build an explicit consent list with dates and source, and exclude any number without proof of consent.',
            evidence: 'Dated consent list with its source.' }
    },
    {
      id: 'mkt.3', domain: 'mkt', article: '17', weight: 2, critical: false, role: 'frontdesk', effort: 'S', needs: ['marketing'],
      ar: { q: 'هل تتضمن كل رسالة هوية المرسل وعنوانه وغرض التسويق وآلية إلغاء واضحة؟',
            help: 'المادة 17 تشترط خمسة عناصر في كل رسالة. رسالة بلا اسم المرسل أو بلا طريقة إلغاء لا تستوفي الشرط ولو كانت الموافقة موجودة.',
            fix: 'قالب رسالة واحد يحتوي: اسم المؤسسة، رقم التواصل، سطر أن الرسالة تسويقية، وكلمة إلغاء تعمل فعليًا.',
            evidence: 'قالب معتمد + عينة مرسلة.' },
      en: { q: 'Does every message carry the sender\'s identity, address, marketing purpose and a clear opt-out?',
            help: 'Article 17 requires five elements in each message. A message with no sender name or no working opt-out fails the test even where consent exists.',
            fix: 'One message template with the organisation name, a contact number, a line stating it is marketing, and an opt-out that actually works.',
            evidence: 'Approved template + sent sample.' }
    },
    {
      id: 'mkt.4', domain: 'mkt', article: '18', weight: 2, critical: false, role: 'dpo', effort: 'S', needs: ['marketing'],
      ar: { q: 'هل يُحفظ سجل الموافقات التسويقية ثلاث سنوات من آخر رسالة، ويُحذف الرقم عند الإلغاء؟',
            help: 'المادة 18.3 توجب حفظ سجل الموافقة ثلاث سنوات، واللائحة (المادة 18) توجب محو البيانات عند سحب الموافقة. الاحتفاظ بعد الإلغاء مخالفة.',
            fix: 'سجل موافقات بمدة احتفاظ ثلاث سنوات، وإجراء محو فوري عند الإلغاء مع إثبات.',
            evidence: 'سجل موافقات + إثبات محو.' },
      en: { q: 'Are marketing consent records kept for three years from the last message, and is the contact erased on opt-out?',
            help: 'Article 18.3 requires keeping consent records three years; Regulations Article 18 requires erasing the data when consent is withdrawn. Keeping it after opt-out is a breach.',
            fix: 'A consent register with a three-year retention rule and immediate, evidenced erasure on opt-out.',
            evidence: 'Consent register + erasure evidence.' }
    },
    /* ---------- 9) البيانات الحساسة ---------- */
    {
      id: 'sens.1', domain: 'sens', article: '12, 26', weight: 3, critical: true, role: 'management', effort: 'M', needs: ['health'],
      ar: { q: 'هل حصلت المؤسسة على ترخيص المركز للتعامل مع البيانات الشخصية الحساسة (بيانات صحية)؟',
            help: 'المادة 12 تمنع جمع أو تخزين أو معالجة البيانات الحساسة إلا بترخيص من المركز، والمادة 26.6 تنص على ترخيص خاص. المخالفة في المادة 41: حبس لا يقل عن ثلاثة أشهر وغرامة 500 ألف إلى 5 ملايين جنيه.',
            fix: 'قدّم طلب ترخيص البيانات الحساسة، وأرفق سجل المعالجة وإجراءات الأمن ومسؤول حماية البيانات.',
            evidence: 'رقم الطلب أو الترخيص.' },
      en: { q: 'Does the organisation hold the Centre\'s licence for sensitive personal data (health data)?',
            help: 'Article 12 bars collecting, storing or processing sensitive data without a Centre licence and Article 26.6 provides a specific one. Article 41 sets at least three months\' imprisonment and a fine of EGP 500,000 to 5 million.',
            fix: 'Apply for the sensitive data licence with the processing record, security measures and DPO details.',
            evidence: 'Application or licence number.' }
    },
    {
      id: 'sens.2', domain: 'sens', article: '12', weight: 3, critical: false, role: 'frontdesk', effort: 'S', needs: ['health'],
      ar: { q: 'هل تحصل المؤسسة على موافقة كتابية صريحة لمعالجة البيانات الصحية، وموافقة ولي الأمر لبيانات الأطفال؟',
            help: 'المادة 12 تشترط الموافقة الكتابية الصريحة، وبيانات الأطفال تُعد حساسة دائمًا وتتطلب موافقة الولي.',
            fix: 'استمارة موافقة كتابية منفصلة عن العقد، مع خانة موافقة الولي في ملفات الأطفال.',
            evidence: 'نماذج موافقة موقّعة.' },
      en: { q: 'Does the organisation obtain express written consent for health data, and guardian consent for children\'s data?',
            help: 'Article 12 requires express written consent, and children\'s data is always sensitive and needs guardian consent.',
            fix: 'A written consent form separate from the contract, with a guardian consent field in children\'s files.',
            evidence: 'Signed consent forms.' }
    },
    {
      id: 'sens.3', domain: 'sens', article: '13', weight: 2, critical: false, role: 'management', effort: 'S', needs: ['health'],
      ar: { q: 'هل وقّع كل من يعمل على البيانات الصحية تعهد سرية؟',
            help: 'المادة 13 تلزم المسؤول والموظفين بسياسات أمن البيانات الحساسة، وتعهد السرية هو أبسط إثبات.',
            fix: 'تعهد سرية ضمن عقد العمل أو ملحق له، يوقّعه الأطباء والتمريض والاستقبال والمقاولون.',
            evidence: 'تعهدات موقّعة لكل العاملين.' },
      en: { q: 'Has everyone working with health data signed a confidentiality undertaking?',
            help: 'Article 13 binds the DPO and staff to the security policies for sensitive data, and a confidentiality undertaking is the simplest evidence.',
            fix: 'A confidentiality clause in the employment contract or an annex, signed by doctors, nursing, reception and contractors.',
            evidence: 'Signed undertakings for all staff.' }
    },
    {
      id: 'sens.4', domain: 'sens', article: '12, 13', weight: 2, critical: false, role: 'it', effort: 'M', needs: ['health'],
      ar: { q: 'هل الوصول إلى الملفات الطبية مقيّد بمن يعالج المريض فقط، مع منع تصوير الشاشات أو طباعة الملفات بلا سبب؟',
            help: 'انتشار صور تقارير طبية على الهواتف من أشهر أسباب الشكاوى. المادة 4.5 تمنع إتاحة البيانات بغير ما يجيزه القانون.',
            fix: 'صلاحيات حسب الطبيب المعالج، منع تصوير الشاشات، وطابعة تُسحب أوراقها فورًا.',
            evidence: 'سياسة وصول + إعدادات النظام.' },
      en: { q: 'Is access to medical files limited to those treating the patient, with screen photography and unnecessary printing blocked?',
            help: 'Photos of medical reports on phones are a common source of complaints, and Article 4.5 bars making data available outside what the law allows.',
            fix: 'Access by treating clinician, screen-photography rules, and a printer whose output is collected immediately.',
            evidence: 'Access policy + system settings.' }
    }
    ,
    {
      id: 'sens.5', domain: 'sens', article: '12', weight: 3, critical: false, role: 'management', effort: 'M', needs: ['children'],
      ar: { q: 'هل تحصل المؤسسة على موافقة ولي الأمر قبل جمع بيانات الأطفال، وتقتصر على ما يلزم للنشاط؟',
            help: 'المادة 12 تعتبر بيانات الأطفال حساسة دائمًا وتشترط موافقة الولي، وتمنع اشتراط تقديم بيانات إضافية للمشاركة في نشاط.',
            fix: 'نموذج موافقة ولي أمر، وحصر الحقول في الحد اللازم، ومراجعة نماذج التسجيل.',
            evidence: 'نماذج موافقة + نماذج تسجيل معدلة.' },
      en: { q: 'Does the organisation obtain guardian consent before collecting children\'s data, limited to what the activity needs?',
            help: 'Article 12 treats children\'s data as always sensitive, requires guardian consent, and bars conditioning participation on extra data.',
            fix: 'A guardian consent form, fields trimmed to the minimum, and revised registration forms.',
            evidence: 'Consent forms + revised registration forms.' }
    },
    /* ---------- 10) المعالجون ---------- */
    {
      id: 'proc.1', domain: 'proc', article: '5', weight: 3, critical: false, role: 'legal', effort: 'M', needs: ['processors'],
      ar: { q: 'هل يوجد عقد مكتوب مع كل معالج (شركة السجلات الطبية، السحابة، مختبر خارجي، شركة رسائل) يحدد التعليمات والأمن والمحو؟',
            help: 'المادة 5 تُلزم المعالج بالعمل بتعليمات مكتوبة، وبالمحو أو التسليم عند انتهاء المدة. بلا عقد تبقى المسؤولية على المؤسسة وحدها.',
            fix: 'ملحق حماية بيانات لكل عقد: نطاق المعالجة، الأمن، الإخطار عن الاختراق، المناولون الفرعيون، المحو عند الإنهاء، وحق التدقيق.',
            evidence: 'عقود أو ملاحق موقّعة.' },
      en: { q: 'Is there a written contract with every processor (records system vendor, cloud, external lab, messaging provider) covering instructions, security and deletion?',
            help: 'Article 5 requires processors to act on written instructions and to erase or return data at the end of the term. Without a contract the organisation carries the liability alone.',
            fix: 'A data protection annex to each contract: processing scope, security, breach notice, sub-processors, deletion on termination, audit right.',
            evidence: 'Signed contracts or annexes.' }
    },
    {
      id: 'proc.2', domain: 'proc', article: '4, 5', weight: 2, critical: false, role: 'legal', effort: 'M', needs: ['processors'],
      ar: { q: 'هل تُقيَّم الجهة قبل التعاقد (أين تُخزَّن البيانات، ما شهاداتها الأمنية، هل تشارك بيانات مع أطراف أخرى)؟',
            help: 'المادة 4.3 تجيز تفويض المعالجة بعقد مكتوب، لكن الاختيار السيئ لا ينقل المسؤولية. المركز يسأل عن المعالجين بالاسم.',
            fix: 'قائمة تحقق من 10 بنود قبل التعاقد، وتوثيق قرار الاختيار.',
            evidence: 'تقييم موقّع لكل معالج.' },
      en: { q: 'Is the provider assessed before contracting (where data is stored, security certifications, whether it shares data with others)?',
            help: 'Article 4.3 permits delegating processing under a written contract, but a poor choice does not move the liability. The Centre asks for processors by name.',
            fix: 'A ten-item checklist before contracting, with the selection decision documented.',
            evidence: 'Signed assessment per processor.' }
    },
    {
      id: 'proc.3', domain: 'proc', article: '5', weight: 2, critical: false, role: 'dpo', effort: 'S', needs: ['processors'],
      ar: { q: 'هل توجد قائمة محدّثة بالمعالجين ونطاق عمل كل منهم؟',
            help: 'المادة 5.9 تُلزم المعالج بسجل لعمليات المعالجة، والمتحكم يحتاج القائمة نفسها لإثبات سيطرته.',
            fix: 'جدول: الجهة، الخدمة، أنواع البيانات، مكان التخزين، تاريخ العقد، تاريخ آخر تقييم.',
            evidence: 'قائمة معالجين مؤرخة.' },
      en: { q: 'Is there an up-to-date list of processors and what each handles?',
            help: 'Article 5.9 requires a processor\'s record of processing, and the controller needs the same list to show control.',
            fix: 'A table: provider, service, data types, storage location, contract date, last assessment.',
            evidence: 'Dated processor list.' }
    },
    /* ---------- 11) خارج الحدود ---------- */
    {
      id: 'xb.1', domain: 'xb', article: '14', weight: 3, critical: false, role: 'it', effort: 'S', needs: ['crossborder'],
      ar: { q: 'هل تعرف بدقة أي بيانات تُخزَّن أو تُعالج خارج مصر (سحابة، فرع، مزود خارجي)؟',
            help: 'المادة 14 تمنع النقل خارج مصر إلا بمستوى حماية مماثل وبترخيص أو تصريح من المركز. لا يمكن الامتثال دون معرفة أين تذهب البيانات.',
            fix: 'ارسم مسار البيانات: النظام، المزود، البلد، آلية النقل، ومن يصل إليه.',
            evidence: 'خريطة تدفق بيانات بالبلدان.' },
      en: { q: 'Do you know exactly which data is stored or processed outside Egypt (cloud, branch, foreign provider)?',
            help: 'Article 14 bars transfer outside Egypt without equivalent protection and a Centre licence or permit. Compliance is impossible without knowing where data goes.',
            fix: 'Map the path: system, provider, country, transfer mechanism, who can reach it.',
            evidence: 'Data flow map with countries.' }
    },
    {
      id: 'xb.2', domain: 'xb', article: '14', weight: 3, critical: false, role: 'legal', effort: 'M', needs: ['crossborder'],
      ar: { q: 'هل حصلت المؤسسة على ترخيص أو تصريح النقل خارج الحدود؟',
            help: 'المادة 26.8 تنص على ترخيص أو تصريح للنقل عبر الحدود، والمخالفة في المادة 42: حبس لا يقل عن ثلاثة أشهر وغرامة 500 ألف إلى 5 ملايين جنيه.',
            fix: 'قدّم طلب الترخيص، أو انقل التخزين إلى داخل مصر، أو أوقف المعالجة الخارجية.',
            evidence: 'رقم الطلب أو الترخيص.' },
      en: { q: 'Does the organisation hold a cross-border transfer licence or permit?',
            help: 'Article 26.8 provides a licence or permit for cross-border transfer, and Article 42 sets at least three months\' imprisonment and a fine of EGP 500,000 to 5 million.',
            fix: 'Apply for the licence, move storage inside Egypt, or stop the external processing.',
            evidence: 'Application or licence number.' }
    },
    {
      id: 'xb.3', domain: 'xb', article: '15, 16', weight: 2, critical: false, role: 'legal', effort: 'S', needs: ['crossborder'],
      ar: { q: 'إذا اعتمدت على استثناءات المادة 15 (موافقة صريحة أو حالات محددة)، هل هي موثقة ومرتبطة بالحالة الصحيحة؟',
            help: 'المادة 15 تسمح بالنقل بموافقة صريحة في حالات محددة (الرعاية الصحية، تنفيذ عقد، تعاون قضائي…). التوسع في تفسيرها بلا توثيق مخاطرة.',
            fix: 'وثّق لكل نقل: الحالة، الموافقة، ومن أقرّها. استشر محاميًا قبل الاعتماد على الاستثناء.',
            evidence: 'ملف توثيق لكل عملية نقل.' },
      en: { q: 'Where you rely on the Article 15 exceptions (express consent or listed cases), are they documented and matched to the right case?',
            help: 'Article 15 allows transfer on express consent in listed cases (health care, contract performance, judicial cooperation and others). Broadening that reading without documentation is a risk.',
            fix: 'Document each transfer: the case, the consent, who approved it. Take legal advice before relying on an exception.',
            evidence: 'A documentation file per transfer.' }
    }
    ,
    /* ---------- 12) الاحتفاظ والإتلاف ---------- */
    {
      id: 'ret.1', domain: 'ret', article: '3, 4', weight: 3, critical: false, role: 'dpo', effort: 'M',
      ar: { q: 'هل لكل فئة بيانات مدة احتفاظ محددة مكتوبة ومبررة؟',
            help: 'المادة 3.4 تمنع الاحتفاظ أطول من اللازم، والمادة 4.7 تُلزم بالمحو بعد انتهاء الغرض. الاحتفاظ الدائم «لأنه قد يُحتاج» مخالفة صريحة.',
            fix: 'جدول: فئة البيانات، الغرض، المدة، السند (قانوني أو تعاقدي)، ومن ينفذ المحو.',
            evidence: 'جدول مدد احتفاظ معتمد.' },
      en: { q: 'Does every data category have a written, justified retention period?',
            help: 'Article 3.4 bars keeping data longer than necessary and Article 4.7 requires erasure once the purpose ends. Keeping everything "just in case" is a direct breach.',
            fix: 'A table: category, purpose, period, basis (legal or contractual), and who executes deletion.',
            evidence: 'Approved retention schedule.' }
    },
    {
      id: 'ret.2', domain: 'ret', article: '4', weight: 2, critical: false, role: 'it', effort: 'M',
      ar: { q: 'هل يُنفَّذ المحو أو الإخفاء الهوية فعليًا عند انتهاء المدة، مع إثبات؟',
            help: 'المادة 4.7 تُلزم بالمحو الفوري بعد انتهاء الغرض، أو بإخفاء الهوية إن وجد سبب قانوني للاحتفاظ.',
            fix: 'مهمة دورية (كل ثلاثة أشهر) تحذف المنتهي وتوثّق العدد والتاريخ، ونسخة من السجل تبقى للمركز.',
            evidence: 'سجل عمليات محو.' },
      en: { q: 'Is erasure or anonymisation actually carried out at the end of the period, with evidence?',
            help: 'Article 4.7 requires immediate erasure once the purpose ends, or anonymisation where a legal reason to keep data exists.',
            fix: 'A quarterly job that deletes expired data and records the count and date, keeping a log for the Centre.',
            evidence: 'Deletion log.' }
    },
    {
      id: 'ret.3', domain: 'ret', article: '4', weight: 1, critical: false, role: 'it', effort: 'S',
      ar: { q: 'هل طريقة الإتلاف آمنة (حذف آمن، فرم أوراق، محو أجهزة قبل التخلص منها)؟',
            help: 'المادة 4.6 توجب منع الإتلاف أو التعديل غير المشروع. إلقاء أوراق المرضى في القمامة تسريب كامل بلا أي اختراق.',
            fix: 'ماكينة فرم، وسياسة محو للأجهزة قبل بيعها أو التخلص منها، ومزود إتلاف موثّق.',
            evidence: 'سياسة إتلاف + سجل.' },
      en: { q: 'Is destruction secure (secure wipe, shredding, device sanitisation before disposal)?',
            help: 'Article 4.6 requires preventing unlawful destruction or alteration. Throwing patient papers in the bin is a full leak without any intrusion.',
            fix: 'A shredder, a device-wipe policy before sale or disposal, and a documented destruction provider.',
            evidence: 'Destruction policy + log.' }
    },
    /* ---------- 13) الترخيص والمركز ---------- */
    {
      id: 'lic.1', domain: 'lic', article: '4, 26, 45', weight: 3, critical: true, role: 'management', effort: 'L',
      ar: { q: 'هل تقدّمت المؤسسة بطلب ترخيص أو تصريح للمركز، وهل حصلت عليه؟',
            help: 'المادة 4.10 تُلزم بالحصول على ترخيص أو تصريح، والمادة 45 تعاقب المخالفة بغرامة 500 ألف إلى 5 ملايين جنيه. انتهت المهلة الانتقالية في نهاية أكتوبر 2026 دون إعلان تمديد.',
            fix: 'أنشئ ملفًا على بوابة المركز (يتطلب رقم سجل تجاري)، وأكمل مسؤول حماية البيانات، وقدّم الطلب مع خطة الامتثال وسجل المعالجة.',
            evidence: 'رقم الطلب أو الترخيص + تاريخ التقديم.' },
      en: { q: 'Has the organisation applied for a Centre licence or permit, and obtained it?',
            help: 'Article 4.10 requires a licence or permit and Article 45 fines a breach at EGP 500,000 to 5 million. The transitional period ended in late October 2026 with no announced extension.',
            fix: 'Create a portal profile (commercial register number needed), complete the DPO, and file with the compliance plan and processing record.',
            evidence: 'Application or licence number + filing date.' }
    },
    {
      id: 'lic.2', domain: 'lic', article: '27', weight: 2, critical: false, role: 'management', effort: 'S',
      ar: { q: 'هل تتابع حالة الطلب وما يطلبه المركز من مستندات إضافية؟',
            help: 'المادة 27 تجعل الطلب معلّقًا حتى استكمال المستندات، وتعتبر الصمت 90 يومًا رفضًا. متابعة الطلب أهم من تقديمه.',
            fix: 'سجل بالطلبات والمستندات المطلوبة وتواريخها، ومراجعة أسبوعية للبريد الرسمي.',
            evidence: 'سجل متابعة الطلب.' },
      en: { q: 'Are you tracking the application and any additional documents the Centre requests?',
            help: 'Article 27 keeps an application pending until documents are complete and treats 90 days of silence as refusal. Following up matters more than filing.',
            fix: 'A register of applications, requested documents and dates, reviewed weekly against the official mailbox.',
            evidence: 'Application tracking register.' }
    },
    {
      id: 'lic.3', domain: 'lic', article: '4, 30', weight: 2, critical: false, role: 'dpo', effort: 'S',
      ar: { q: 'هل يمكنك تقديم السجلات والإجراءات للمركز عند التفتيش خلال مدة معقولة؟',
            help: 'المادة 4.12 تُلزم بتقديم التسهيلات اللازمة للتفتيش، والمادة 30 تسمح بإنذار ثم إيقاف الترخيص عند الإخلال. ملف منظم يقلب نتيجة الزيارة.',
            fix: 'مجلد امتثال واحد (سياسة، سجلات، عقود، سجل اختراقات، سجل طلبات) بنسخة ورقية وإلكترونية.',
            evidence: 'فهرس المجلد + محتواه.' },
      en: { q: 'Can you produce the records and procedures to the Centre on inspection within a reasonable time?',
            help: 'Article 4.12 requires giving the facilities needed for inspection and Article 30 allows a warning then suspension of the licence. An organised file changes the outcome of a visit.',
            fix: 'One compliance folder (policy, records, contracts, breach register, request register) in paper and electronic form.',
            evidence: 'Folder index + contents.' }
    },
    {
      id: 'lic.4', domain: 'lic', article: '33', weight: 2, critical: false, role: 'legal', effort: 'S',
      ar: { q: 'هل هناك إجراء للتعامل مع شكاوى أصحاب البيانات وقرارات المركز خلال المدد المحددة؟',
            help: 'المادة 33 تمنح صاحب البيانات حق الشكوى للمركز، وتُلزم المنشأة بتنفيذ القرار خلال سبعة أيام عمل من الإخطار.',
            fix: 'قناة شكوى، وسجل شكاوى، ومسؤول تنفيذ قرارات المركز، ومتابعة المدة السبعة أيام.',
            evidence: 'سجل شكاوى + إجراء مكتوب.' },
      en: { q: 'Is there a procedure for data subject complaints and Centre decisions within the stated deadlines?',
            help: 'Article 33 gives the data subject a right to complain to the Centre and requires the organisation to implement the decision within seven working days of notification.',
            fix: 'A complaint channel, a complaints register, an owner for implementing Centre decisions, and tracking of the seven-day window.',
            evidence: 'Complaints register + written procedure.' }
    }
  ];
})(typeof window !== 'undefined' ? window : globalThis);
