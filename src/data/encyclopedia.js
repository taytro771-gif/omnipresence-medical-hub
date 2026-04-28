export const Encyclopedia = {
    terms: [
        {
            name: "Apoptosis",
            category: "Clinical",
            source: "Robbins Basic Pathology",
            snomed: "341009",
            definition: "موت الخلية المبرمج. مسار منظم بدقة يتم فيه تفعيل إنزيمات داخل الخلية لتفكيك الحمض النووي والبروتينات الخاصة بها استجابة لإشارات محددة.",
            deepContext: "المسار الداخلي (الميتوكوندريا) ينشط عبر تلف الحمض النووي، مما يفعل بروتينات BAX/BAK. المسار الخارجي ينشط عبر مستقبلات الموت (FAS-L). المحرك الأساسي هو إنزيمات Caspases.",
            harvardStandard: "التمييز الأساسي بين الـ Apoptosis (لا يسبب التهاب) والـ Necrosis (موت خلوي مرضي يسبب التهاباً شديداً). في الأبحاث، الخلط بينهما يعتبر خطأ علمي فادح."
        },
        {
            name: "Randomized Controlled Trial (RCT)",
            category: "Methodology",
            source: "CONSORT Guidelines",
            snomed: "N/A",
            definition: "التجربة السريرية المعشاة. دراسة يتم فيها توزيع المشاركين عشوائياً إلى مجموعتين أو أكثر لمقارنة تدخلات طبية (أدوية، جراحة، أو سلوك).",
            deepContext: "هي المعيار الذهبي لإثبات السببية (Causality). التوزيع العشوائي (Randomization) يضمن توزيع العوامل المربكة (Confounding variables) بشكل متساوٍ بين المجموعات.",
            harvardStandard: "يجب الالتزام ببيان CONSORT عند النشر. عدم ذكر طريقة التعمية (Blinding) أو طريقة التوزيع العشوائي يؤدي إلى رفض البحث فوراً في مجلات Q1."
        },
        {
            name: "P-Value",
            category: "Statistics",
            source: "Statistical Omniscience DB",
            snomed: "N/A",
            definition: "القيمة الاحتمالية. هي احتمالية الحصول على النتائج المرصودة (أو نتائج أكثر تطرفاً) إذا كانت الفرضية الصفرية (Null Hypothesis) صحيحة.",
            deepContext: "لا تدل على أهمية النتيجة سريرياً (Clinical significance)، بل تدل فقط على الأهمية الإحصائية. تعتمد بشكل كبير على حجم العينة؛ العينات الضخمة تعطي P-value صغيرة حتى للفروق التافهة.",
            harvardStandard: "تجنب استخدام P<0.05. اكتب القيمة الدقيقة (مثال: p=0.024). الأهم من الـ P-value هو ذكر مجال الثقة (95% Confidence Interval) لأنه يوضح حجم التأثير (Effect Size)."
        },
        {
            name: "Myocardial Infarction",
            category: "Clinical",
            source: "Harrison's Principles of Internal Medicine",
            snomed: "22298006",
            definition: "احتشاء عضلة القلب (الجلطة القلبية). نخر (Necrosis) في خلايا عضلة القلب ناتج عن نقص حاد ومطول في التروية الدموية (Ischemia).",
            deepContext: "يحدث غالباً بسبب تمزق لويحة تصلب الشرايين (Atherosclerotic plaque) مما يؤدي لتكوين خثرة تسد الشريان التاجي. الارتفاع الحاد في إنزيمات القلب (Troponin) هو المعيار التشخيصي الأساسي.",
            harvardStandard: "في الأبحاث، يجب التمييز بوضوح بين Type 1 MI (انسداد الشريان التاجي بسبب خثرة) و Type 2 MI (عدم توازن بين حاجة القلب للأكسجين وما يصله)."
        },
        {
            name: "Cox Proportional Hazards Model",
            category: "Statistics",
            source: "Survival Analysis (Klein)",
            snomed: "N/A",
            definition: "نموذج إحصائي يستخدم في تحليل البقاء (Survival Analysis) لتقييم تأثير عدة متغيرات معاً على الوقت المستغرق لحدوث حدث معين (مثل الوفاة أو الانتكاسة).",
            deepContext: "يعتمد على فرضية 'المخاطر النسبية الثابتة' (Proportional Hazards Assumption)، بمعنى أن نسبة الخطر بين مجموعتين يجب أن تكون ثابتة مع مرور الزمن ولا تتقاطع.",
            harvardStandard: "من الخطأ استخدام النموذج دون اختبار فرضية الـ Proportional Hazards (عبر فحص Schoenfeld residuals). المجلات المرموقة تطلب إثبات هذا الاختبار في المنهجية."
        }
    ]
};
