/**
 * OMNIPRESENCE - Comprehensive Academic Curriculum
 * The definitive guide from Zero to Hero in Medical Research.
 */

const Curriculum = {
    phases: [
        {
            id: 1,
            title: "Phase 1: Idea Generation & PICO Genesis",
            subtitle: "من استنباط الفكرة حتى صياغة السؤال البحثي المحكم",
            theory: `
### 1. كيف تولد فكرة بحثية قوية؟ (Idea Generation)
في الطب، الأبحاث لا تأتي من الفراغ. تأتي من **الممارسة السريرية (Clinical Practice)**. الفكرة الأقوى هي التي تحل مشكلة حقيقية تواجهك في المستشفى أو العيادة.
- **الفجوات المعرفية (Knowledge Gaps):** عندما تجد أن التوصيات (Guidelines) غير واضحة حول حالة معينة، أو هناك تعارض بين دراستين قويتين.
- **الملاحظة السريرية:** ملاحظة عرض جانبي متكرر لدواء جديد، أو استجابة غير متوقعة لعلاج.

### 2. معايير الفكرة الناجحة: FINER Criteria
قبل أن تضيع وقتك في فكرة، يجب إخضاعها لمعيار FINER:
- **F (Feasible - قابلة للتنفيذ):** هل تملك الوقت، المال، المرضى، والخبرة التقنية لإنجازها؟
- **I (Interesting - مثيرة للاهتمام):** هل النتيجة ستغير ممارسة طبية أو تضيف فهماً جديداً؟
- **N (Novel - جديدة):** هل تضيف شيئاً جديداً لما هو معروف؟ (ليس بالضرورة اكتشافاً جديداً 100%، قد يكون تطبيقه في مجتمعك، أو على عينة أكبر).
- **E (Ethical - أخلاقية):** هل يمكن الحصول على موافقة لجنة الأخلاقيات (IRB)؟ هل فيها ضرر للمريض؟
- **R (Relevant - ذات صلة):** هل تهم تخصصك والمجتمع الطبي والسياسات الصحية؟

### 3. صياغة السؤال البحثي: The PICO Framework
الفكرة المجردة لا تكفي؛ يجب تحويلها إلى سؤال بحثي دقيق (Research Question) باستخدام PICO:
- **P (Population/Patient):** شريحة المرضى (مثال: البالغون المصابون بالسكري من النوع الثاني مع أمراض قلبية).
- **I (Intervention/Exposure):** التدخل أو التعرض (مثال: دواء Empagliflozin، أو التدخين في الدراسات المراقبة).
- **C (Comparison):** مجموعة المقارنة (مثال: العلاج الوهمي Placebo، أو دواء Metformin، أو غير المدخنين).
- **O (Outcome):** النتيجة المراد قياسها بدقة (مثال: نسبة الوفيات القلبية MACE خلال 3 سنوات).

**مثال تطبيقي:**
"في المرضى البالغين المصابين بالسكري من النوع 2 (P)، هل إضافة Empagliflozin (I) مقارنة بالعلاج القياسي (C) يقلل من خطر الوفيات القلبية الوعائية (O)؟"
            `,
            requirement: "اكتب سؤالك البحثي مستخدماً صيغة PICO. يجب أن يتضمن النص الكلمات: Population, Intervention, Comparison, Outcome.",
            keywords: ["population", "intervention", "comparison", "outcome"],
            placeholder: "مثال: In adult patients with severe COVID-19 (Population), does the administration of Dexamethasone (Intervention) compared to standard care (Comparison) reduce 28-day mortality (Outcome)?"
        },
        {
            id: 2,
            title: "Phase 2: Literature Search & Synthesis",
            subtitle: "استراتيجيات البحث المتقدمة في قواعد البيانات الطبية",
            theory: `
### 1. البحث ليس مجرد Google
البحث الأكاديمي يتطلب استخدام قواعد بيانات طبية موثوقة:
- **PubMed/MEDLINE:** القاعدة الأساسية لكل الأبحاث الطبية.
- **Embase:** ممتازة للأبحاث الدوائية وتغطي مجلات أوروبية لا تغطيها PubMed.
- **Cochrane Library:** المعيار الذهبي للمراجعات المنهجية (Systematic Reviews).

### 2. لغة البحث: MeSH Terms
محركات البحث الطبية لا تفهم الكلمات كما نفهمها. "Heart Attack" بالنسبة لك هي "Myocardial Infarction" بالنسبة لـ PubMed.
لذلك نستخدم **MeSH (Medical Subject Headings)**. وهو قاموس PubMed.
- بدلاً من البحث عن Cancer، نبحث عن "Neoplasms"[MeSH].

### 3. العمليات المنطقية (Boolean Operators)
- **AND:** لتضييق البحث. (Diabetes AND Metformin) سيبحث عن الأبحاث التي تحتوي الكلمتين معاً.
- **OR:** لتوسيع البحث وتضمين المترادفات. (Cancer OR Neoplasm OR Tumor).
- **NOT:** لاستبعاد مصطلح. (Hepatitis NOT Viral).

### 4. بناء استراتيجية البحث (Search Strategy)
مثال لبحث متقدم:
((("Diabetes Mellitus, Type 2"[MeSH]) OR ("T2DM"[Title/Abstract])) AND (("Empagliflozin") OR ("SGLT2 Inhibitors"[MeSH]))) AND ("Cardiovascular Diseases"[MeSH])

### 5. فلترة النتائج (Inclusion & Exclusion Criteria)
يجب تحديد معايير صارمة:
- **Inclusion (الشمول):** الأبحاث السريرية (RCTs)، البشر، اللغة الإنجليزية، العقد الأخير.
- **Exclusion (الاستبعاد):** أبحاث الحيوانات، تقارير الحالة (Case Reports)، الأطفال (إذا كان بحثك عن البالغين).
            `,
            requirement: "اكتب استراتيجية البحث الخاصة بك. حدد قواعد البيانات المستخدمة (Databases)، سلسلة البحث المنطقية (Search String)، ومعايير الشمول والاستبعاد (Inclusion/Exclusion).",
            keywords: ["database", "search", "inclusion", "exclusion"],
            placeholder: "Databases: PubMed, Embase.\nSearch String: (COVID-19 OR SARS-CoV-2) AND (Dexamethasone) AND (Mortality).\nInclusion: RCTs, adult humans, English language.\nExclusion: Animal studies, case reports, pediatric populations."
        },
        {
            id: 3,
            title: "Phase 3: Study Design Mastery",
            subtitle: "اختيار التصميم المنهجي المناسب للإجابة على سؤالك",
            theory: `
### 1. هرم الأدلة الطبية (Hierarchy of Evidence)
ليست كل الأبحاث متساوية في القوة العلمية (Causality).
1. **Systematic Reviews & Meta-Analyses:** الأقوى، تدمج نتائج عدة دراسات.
2. **RCT (Randomized Controlled Trials):** المعيار الذهبي لإثبات السببية (Causality). يتم توزيع المرضى عشوائياً (Randomization) لمنع التحيز (Bias).
3. **Cohort Studies:** دراسات أترابية. نتابع مجموعة سليمة (مكشوفة لعامل معين ومجموعة غير مكشوفة) للأمام في الزمن (Prospective) لنرى من سيصاب بالمرض. ممتازة لدراسة عوامل الخطر (Risk factors).
4. **Case-Control Studies:** نأتي بمرضى (Cases) وأصحاء (Controls) وننظر للخلف في الزمن (Retrospective) لنبحث عن التعرض لعامل الخطر. ممتازة للأمراض النادرة.
5. **Cross-Sectional Studies:** دراسات مقطعية. نأخذ لقطة (Snapshot) للمجتمع في لحظة واحدة لقياس مدى الانتشار (Prevalence). لا تثبت السببية إطلاقاً.
6. **Case Reports / Case Series:** أضعف الأدلة، تصف حالة أو حالات نادرة.

### 2. دلائل كتابة التقارير (Reporting Guidelines)
كل تصميم له "قائمة تحقق" عالمية يجب اتباعها لقبول البحث في مجلات Q1:
- **CONSORT:** لأبحاث RCT.
- **STROBE:** للأبحاث المراقبة (Cohort, Case-Control, Cross-Sectional).
- **PRISMA:** لـ Systematic Reviews.

### 3. اختيار التصميم لسؤالك
- هل تقيّم فعالية دواء جديد؟ -> **RCT**
- هل تدرس تأثير التدخين على السرطان مدى 20 عاماً؟ -> **Prospective Cohort** (لا يجوز أخلاقياً إجبار الناس على التدخين في RCT).
- هل تدرس سبب مرض نادر جداً؟ -> **Case-Control**
            `,
            requirement: "حدد تصميم دراستك (Study Design)، مع التبرير العلمي (Justification) لاختيار هذا التصميم. واذكر الدليل الإرشادي (Reporting Guideline) الذي ستتبعه (مثل CONSORT أو STROBE).",
            keywords: ["design", "justification", "guideline"],
            placeholder: "Design: Retrospective Cohort Study.\nJustification: It is the most appropriate design to evaluate the long-term risk of exposure over 10 years without the ethical barriers of randomization.\nGuideline: STROBE checklist."
        },
        {
            id: 4,
            title: "Phase 4: Ethical Clearance & Integrity",
            subtitle: "المعايير الأخلاقية، الموافقة، وحماية البيانات",
            theory: `
### 1. الأسس الأخلاقية للبحث الطبي
البحث على البشر يحكمه تاريخ من الكوارث التي أدت لظهور قوانين صارمة:
- **إعلان هلسنكي (Declaration of Helsinki):** الوثيقة الأساسية للأخلاقيات. صحة المريض تتفوق على أي مصلحة علمية.
- **تقرير بلمونت (Belmont Report):** وضع المبادئ الثلاثة:
  1. احترام الأشخاص (الاستقلالية والموافقة).
  2. الإحسان (تعظيم الفائدة وتقليل الضرر).
  3. العدالة (التوزيع العادل لأعباء وفوائد البحث).

### 2. لجنة الأخلاقيات (IRB - Institutional Review Board)
لا يجوز البدء بأي بحث طبي (حتى لو كان استبياناً أو مراجعة لملفات مرضى قديمة) دون موافقة لجنة الأخلاقيات (IRB / REC). المجلات الراقية سترفض بحثك فوراً إذا لم تذكر رقم الموافقة.

### 3. الموافقة المستنيرة (Informed Consent)
يجب أن يوقع المريض على نموذج الموافقة وهو بكامل أهليته، بعد فهمه لـ:
- هدف البحث، الإجراءات، المخاطر، الفوائد، حقه في الانسحاب في أي وقت دون التأثير على علاجه.
- **الإعفاء (Waiver of Consent):** قد تسمح لجنة الأخلاقيات بالإعفاء من الموافقة في الدراسات الاسترجاعية (Retrospective) إذا كانت البيانات مجهلة تماماً وكان الاتصال بالمرضى مستحيلاً.

### 4. الخصوصية والسرية (Anonymization & Confidentiality)
قوانين مثل HIPAA و GDPR تتطلب إزالة أي معلومات تدل على المريض (الاسم، الرقم القومي، الهاتف) واستبدالها برموز (Codes).

### 5. تضارب المصالح (Conflicts of Interest)
يجب الإفصاح عن أي دعم مالي أو صلة بشركات أدوية قد تؤثر على حيادية البحث.
            `,
            requirement: "اكتب بيان الأخلاقيات. يجب أن تذكر موافقة لجنة IRB، وإجراءات الحصول على الموافقة المستنيرة (Informed Consent)، وكيفية حماية بيانات المرضى (Anonymization)، وإعلان عدم تضارب المصالح (Conflict of Interest).",
            keywords: ["irb", "consent", "conflict"],
            placeholder: "Ethics: The study protocol was approved by the Institutional Review Board (IRB) of [Hospital Name] (Approval No. 12345). Written informed consent was obtained from all participants. Data was anonymized. The authors declare no conflict of interest."
        },
        {
            id: 5,
            title: "Phase 5: Statistical Blueprint & Power",
            subtitle: "التخطيط الإحصائي المسبق لحماية قوة البحث",
            theory: `
### 1. حساب حجم العينة (Sample Size & Power)
لا يمكنك جمع مرضى عشوائياً. يجب حساب العدد المطلوب مقدماً لتجنب:
- دراسة صغيرة جداً: ستكون قاصرة إحصائياً (Underpowered - Type II Error).
- دراسة كبيرة جداً: هدر للمال والوقت (مخالفة أخلاقية).
**متطلبات الحساب (باستخدام G*Power):**
- **Alpha (مستوى الدلالة):** عادة 0.05 (فرصة 5% للوقوع في Type I Error).
- **Power (القوة):** عادة 80% (فرصة إيجاد الفرق إن كان موجوداً حقاً).
- **Effect Size:** حجم الأثر المتوقع بناءً على دراسات سابقة.

### 2. المتغيرات والبيانات (Variables)
- **مستمرة (Continuous):** كالعمر، ضغط الدم. (توزع طبيعي = Mean±SD. توزع غير طبيعي = Median, IQR).
- **فئوية (Categorical):** كالجنس، فصيلة الدم. (تمثل كأعداد ونسب مئوية N, %).

### 3. اختيار الاختبار الإحصائي المناسب
- لمقارنة متغير مستمر بين مجموعتين (طبيعي): **Independent T-test**.
- لمقارنة متغير مستمر بين 3 مجموعات فأكثر: **ANOVA**.
- لمقارنة متغير فئوي بين مجموعات: **Chi-Square Test**.
- للبحث عن علاقة سبب ونتيجة مع وجود عوامل مربكة (Confounders): **Regression Analysis** (Logistic للنتائج الفئوية، Linear للمستمرة).
- لدراسة الوقت حتى حدوث حدث (Time-to-Event كالموت): **Survival Analysis** (Kaplan-Meier, Cox Proportional Hazards).

### 4. القيمة الاحتمالية P-Value و 95% CI
P-value أقل من 0.05 تعني أن النتيجة ذات دلالة إحصائية، لكنها لا تدل على الأهمية السريرية (Clinical Significance). الأهم هو **Confidence Interval (95% CI)** لأنه يعطي نطاق التأثير الحقيقي.
            `,
            requirement: "حدد خطتك الإحصائية: البرنامج المستخدم، مستوى الدلالة (Alpha)، قوة الاختبار (Power)، والاختبارات الإحصائية الرئيسية للنتائج الأولية.",
            keywords: ["power", "alpha", "test", "software"],
            placeholder: "Statistical Analysis: Sample size was calculated for 80% power and alpha 0.05. Continuous variables will be compared using T-tests, and categorical using Chi-square. Multivariable Logistic Regression will be used for the primary outcome. Software: R version 4.3.0."
        },
        {
            id: 6,
            title: "Phase 6: Data Collection Protocol",
            subtitle: "جمع البيانات، تنظيفها، والموثوقية",
            theory: `
### 1. استمارة جمع البيانات (CRF - Case Report Form)
يجب بناء استمارة إلكترونية (eCRF) محكمة لتجنب الأخطاء البشرية. أفضل نظام للأبحاث الطبية هو **REDCap**.
- **لا للأسئلة المفتوحة:** استخدم الخيارات المتعددة والقوائم المنسدلة كلما أمكن.
- **حدود المنطق (Range Checks):** (مثال: لا تقبل قيمة ضغط دم فوق 300).
- **الحقول الإجبارية:** لمنع نقص البيانات (Missing Data).

### 2. تدريب جامعي البيانات (Data Collectors Training)
إذا كان لديك فريق يجمع البيانات، يجب توحيد المفاهيم:
- كيف يقاس الضغط؟ هل هو من الذراع اليمين أم اليسار؟ المريض جالس أم مستلق؟
- اختبار التوافق (Inter-rater reliability) باستخدام **Cohen's Kappa**.

### 3. التعامل مع البيانات المفقودة (Missing Data)
مهما كنت دقيقاً، ستكون هناك بيانات ناقصة.
- حذف المريض تماماً (Listwise Deletion): خطأ فادح ويقلل القوة.
- **Multiple Imputation:** التقنية الحديثة لتعويض البيانات الناقصة بناءً على خوارزميات تتوقع الرقم الناقص استناداً للبيانات الأخرى للمريض.

### 4. تنظيف البيانات (Data Cleaning)
قبل أي تحليل، افحص البيانات للبحث عن القيم الشاذة (Outliers). مثلاً: عمر مريض مسجل 150 سنة!
            `,
            requirement: "صف طريقة جمع بياناتك، نظام الـ CRF المستخدم (مثل REDCap)، وكيف ستتعامل مع جودة البيانات والبيانات المفقودة (Missing Data).",
            keywords: ["collection", "crf", "missing"],
            placeholder: "Data Collection: Data will be prospectively entered into a secure electronic Case Report Form (eCRF) using REDCap. Range checks will be applied to prevent erroneous entries. Missing data will be handled using Multiple Imputation."
        },
        {
            id: 7,
            title: "Phase 7: Results & Data Analysis",
            subtitle: "كتابة قسم النتائج والتحليل الإحصائي الفعلي",
            theory: `
### 1. هيكل قسم النتائج
قسم النتائج يجب أن يكون جافاً، مباشراً، وبدون أي تفسير شخصي (التفسير مكانه הDiscussion).
- **الفقرة الأولى (Table 1):** وصف خصائص المرضى الأساسية (Baseline characteristics).
- **الفقرة الثانية:** النتيجة الأولية (Primary Outcome) بكل وضوح (مثال: RR, 95% CI, p-value).
- **الفقرة الثالثة:** النتائج الثانوية والتحليل الفرعي (Secondary Outcomes & Subgroups).

### 2. التعبير عن الأرقام كالمحترفين
- **لا تكتب:** "الدواء كان ممتازاً وقلل الوفيات جداً."
- **اكتب:** "Treatment significantly reduced mortality compared to control (12% vs 20%; Relative Risk [RR] 0.60, 95% CI 0.45-0.80, p=0.002)."
- **تجنب P<0.05 المبهمة:** اكتب الرقم الفعلي (p=0.032). فقط إذا كان صغيراً جداً يكتب p<0.001.

### 3. الجداول والأشكال (Tables & Figures)
المحكمون ينظرون للـ Abstract ثم الـ Tables مباشرة.
- **Table 1:** مخصص دائماً للديموغرافيا وخصائص المرضى (العمر، الجنس، الأمراض المزمنة).
- **Forest Plot:** ممتاز لتمثيل تأثير العلاج في المجموعات الفرعية (Subgroups) والمراجعات المنهجية.
- **Kaplan-Meier Curve:** لتمثيل تحليل البقاء (Survival).
            `,
            requirement: "اكتب فقرة من النتائج توضح النتيجة الأولية لدراستك (افتراضية إن لزم). يجب أن تحتوي على حجم الأثر (Effect Size)، ومجال الثقة (95% CI)، وقيمة P-value دقيقة.",
            keywords: ["result", "ci", "p-value", "significant"],
            placeholder: "Results: A total of 500 patients were included. The primary outcome occurred in 15% of the intervention group versus 25% of the control group, representing a significant reduction in risk (Relative Risk 0.60; 95% Confidence Interval [CI] 0.45 to 0.80; p=0.003)."
        },
        {
            id: 8,
            title: "Phase 8: Discussion & Critical Review",
            subtitle: "كيف تناقش نتائجك باحترافية أكاديمية",
            theory: `
### 1. بنية الـ Discussion القياسية (قاعدة الـ 5 فقرات)
الـ Discussion هو المكان الذي تقنع فيه المجلة بأهمية بحثك، وهو أسهل مكان لارتكاب أخطاء كارثية تسبب الرفض.
- **الفقرة 1 (الاستنتاج الرئيسي):** ابدأ بقوة. لخص أهم نتيجة وجدتها (بدون تكرار الأرقام بكثرة).
- **الفقرة 2 و 3 (المقارنة مع الأدبيات):** هل تتفق نتيجتك مع الدراسات السابقة؟ إذا نعم، لماذا بحثك مهم؟ (ربما عينتك أكبر). إذا اختلفت معهم، لماذا؟ (ربما اختلاف في الجرعة، أو العرق).
- **الفقرة 4 (التفسير الميكانيكي/الفسيولوجي):** كيف تفسر نتيجتك من الناحية الطبية البحتة الميكانيكية (Pathophysiology)؟
- **الفقرة 5 (Limitations - نقطة الضعف):** اعترف بنقاط ضعف بحثك بصدق. (مثال: الدراسة استرجاعية، العينة صغيرة، احتمال وجود Confounding bias). المجلات تحترم الباحث الذي يعرف حدود بحثه.
- **الفقرة 6 (الخلاصة والآثار السريرية):** سطران فقط. ماذا يعني هذا للطبيب الممارس غداً صباحاً في العيادة؟

### 2. محظورات الـ Discussion (Hallucinations)
- **تجنب كلمات اليقين المطلق:** لا تستخدم (Proves, 100%, Cure). استخدم (Suggests, Demonstrates, Associated with).
- **لا تستنتج السببية (Causality) من دراسة استرجاعية أو مقطعية:** فقط الـ RCT القوية تثبت السببية. في الـ Observational قل (Association - ارتباط) وليس (Cause - يسبب).
- **لا تقدم نتائج جديدة:** أي نتيجة تُذكر هنا يجب أن تكون قد ذُكرت سلفاً في قسم Results.
            `,
            requirement: "اكتب مسودة الـ Discussion متضمنة: نتيجتك الرئيسية، مقارنة مع دراسات سابقة، ونقطة ضعف واحدة على الأقل (Limitation).",
            keywords: ["finding", "limitation", "study", "suggest"],
            placeholder: "Discussion: Our main finding suggests that the new intervention reduces risk compared to standard care. This aligns with a previous study by Smith et al., which showed similar trends. However, our study is limited by its retrospective design, which makes it susceptible to selection bias. Therefore, a large-scale RCT is required to confirm causality."
        },
        {
            id: 9,
            title: "Phase 9: Q1 Journal Formatting & Submission",
            subtitle: "التنسيق النهائي، العنوان، المستخلص، والتقديم",
            theory: `
### 1. كتابة العنوان (Title)
العنوان هو إعلان بحثك. يجب أن يكون جذاباً ودقيقاً.
- معيار STROBE ينصح بتضمين نوع الدراسة في العنوان (مثال: Risk of MI in T2DM patients: A retrospective cohort study).
- لا تستخدم اختصارات غير معروفة في العنوان.

### 2. المستخلص (Abstract)
المستخلص هو الجزء الوحيد الذي يقرأه 90% من الناس، وبناءً عليه يقرر المحرر (Editor) إرسال بحثك للتحكيم أو رفضه فوراً (Desk Reject).
يجب أن يكون مهيكلاً (Structured) وبحدود 250 كلمة:
- Background, Methods, Results, Conclusion.
- يجب أن تحتوي الـ Results في المستخلص على البيانات الأساسية (العدد N، والنتيجة الأساسية مع P-value).

### 3. ترتيب المؤلفين (Authorship - ICMJE Criteria)
ليس كل من جمع عينة أو دقق إملائياً يستحق أن يكون مؤلفاً (Author). معايير ICMJE تشترط 4 أمور للمؤلف: مساهمة جوهرية في التصميم أو التحليل، وكتابة المسودة، والموافقة النهائية، وتحمل مسؤولية كل أجزاء البحث. من لا يحققها يوضع في الـ Acknowledgments.

### 4. رسالة التغطية (Cover Letter)
الرسالة التي ترسلها لمحرر المجلة. لا تكرر المستخلص! بل أجب على: لماذا بحثك مهم لقراء هذه المجلة تحديداً؟ وما هو الجديد الذي يضيفه للأدبيات العالمية؟
            `,
            requirement: "قم بكتابة عنوان بحثك (Title)، والمستخلص المهيكل (Structured Abstract)، وأسماء المؤلفين أو الانتماءات (Affiliations).",
            keywords: ["title", "abstract", "background", "methods", "results", "conclusion"],
            placeholder: "Title: Efficacy of Drug X: A Randomized Controlled Trial.\nAbstract:\nBackground: [Context]\nMethods: [Study Design]\nResults: [Key finding with p-value]\nConclusion: [Clinical implication]"
        }
    ]
};

if (typeof window !== 'undefined') {
    window.Curriculum = Curriculum;
} else {
    module.exports = Curriculum;
}
