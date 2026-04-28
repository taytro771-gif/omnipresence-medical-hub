/**
 * OMNIPRESENCE - Advanced Rule-Based NLP & AI Simulation Engine
 * This engine simulates deep AI capabilities for evaluating medical research texts.
 */

const AIEngine = (function () {

    // Helper: Count words
    const countWords = (text) => text.trim() ? text.trim().split(/\s+/).length : 0;

    // Helper: Check inclusion of an array of keywords
    const containsKeywords = (text, keywords) => {
        const t = text.toLowerCase();
        return keywords.filter(kw => t.includes(kw));
    };

    // Dictionary of unscientific / hallucination phrases
    const hallucinations = [
        { phrase: "miracle cure", penalty: 30, reason: "Uses sensationalist language 'miracle cure'. Medical research requires objective terminology." },
        { phrase: "100% effective", penalty: 25, reason: "Claims absolute certainty '100% effective'. Biology inherently contains variance." },
        { phrase: "proves that", penalty: 20, reason: "Uses 'proves'. Observational studies suggest or demonstrate associations, they rarely 'prove'." },
        { phrase: "clearly shows", penalty: 15, reason: "Uses 'clearly shows'. Prefer 'demonstrates' or 'suggests'." },
        { phrase: "definitely causes", penalty: 25, reason: "Asserts absolute causality. Use 'is strongly associated with' unless evaluating a definitive RCT." },
        { phrase: "always results", penalty: 20, reason: "Absolute claim 'always results'. Must account for statistical probability." },
        { phrase: "p<0.05", penalty: 15, reason: "Uses 'p<0.05' instead of reporting exact p-values (e.g., p=0.032). Exact values are a Q1 standard." },
        { phrase: "significant impact", penalty: 10, reason: "Ambiguous use of 'significant'. Specify if it is statistically significant or clinically significant." }
    ];

    // Reporting Guidelines keywords
    const guidelines = ["consort", "strobe", "prisma", "arrive", "care"];
    
    // Statistical indicators
    const statIndicators = ["confidence interval", "ci", "hazard ratio", "hr", "odds ratio", "or", "relative risk", "rr", "p-value", "p ="];

    return {
        /**
         * Evaluates user input against a specific phase's requirements
         */
        evaluatePhase: function (phaseId, text, phaseKeywords) {
            const wordCount = countWords(text);
            if (wordCount < 10) {
                return { pass: false, msg: "النص قصير جداً. الأبحاث الطبية تتطلب تفصيلاً ودقة أكاديمية. (الحد الأدنى 10 كلمات)." };
            }

            const foundKws = containsKeywords(text, phaseKeywords);
            const missing = phaseKeywords.filter(kw => !foundKws.includes(kw));

            if (missing.length > 0) {
                return { pass: false, msg: `فشل العبور (Gate Check Failed). النص يفتقر للعناصر الأساسية المطلوبة: [${missing.join(', ')}]. راجع الجانب النظري وأعد المحاولة.` };
            }

            return { pass: true, msg: `نجاح (Gate Cleared)! تم التحقق من استيفاء جميع معايير المرحلة ${phaseId} بنجاح.` };
        },

        /**
         * Deep Analysis of Workspace Manuscript
         */
        analyzeManuscript: function (text) {
            const wordCount = countWords(text);
            const t = text.toLowerCase();
            let semanticScore = 100;
            let syntaxScore = 100;
            let statScore = 100;
            let ethicsScore = 100;
            let feedback = [];

            // 1. Omniscience (Semantic & Hallucination Check)
            let hallFound = [];
            hallucinations.forEach(h => {
                if (t.includes(h.phrase.toLowerCase())) {
                    semanticScore -= h.penalty;
                    hallFound.push(`✗ ${h.reason} (Penalty: -${h.penalty})`);
                }
            });

            if (hallFound.length > 0) {
                feedback.push({ agent: "Omniscience", type: "danger", msg: hallFound.join('<br>') });
            } else if (wordCount > 50) {
                feedback.push({ agent: "Omniscience", type: "success", msg: "✓ الدلالات اللفظية (Semantics) سليمة. لا يوجد مصطلحات غير علمية أو ادعاءات مبالغ فيها." });
            }

            // 2. Methodology (Syntax & Structure Check)
            if (wordCount > 100) {
                const hasGuideline = guidelines.some(g => t.includes(g));
                if (!hasGuideline) {
                    syntaxScore -= 20;
                    feedback.push({ agent: "Methodology", type: "warning", msg: "⚠ لم يتم ذكر الدليل الإرشادي (Reporting Guideline) مثل STROBE أو CONSORT في المنهجية." });
                } else {
                    feedback.push({ agent: "Methodology", type: "success", msg: "✓ تم اكتشاف دليل إرشادي (CONSORT/STROBE). هيكلة المنهجية ممتازة." });
                }
                
                if (!t.includes("abstract") || !t.includes("methods") || !t.includes("results") || !t.includes("discussion")) {
                    syntaxScore -= 10;
                    feedback.push({ agent: "Methodology", type: "warning", msg: "⚠ هيكلة IMRaD غير مكتملة. تأكد من وجود العناوين الرئيسية (Methods, Results, Discussion)." });
                }
            }

            // 3. Statistical (Stats Check)
            if (t.includes("results") || wordCount > 200) {
                const hasStats = statIndicators.some(s => t.includes(s));
                if (!hasStats) {
                    statScore -= 25;
                    feedback.push({ agent: "Statistical", type: "danger", msg: "✗ قسم النتائج يفتقر للتوثيق الإحصائي الدقيق (95% CI, Exact P-values, Effect sizes)." });
                } else {
                    const exactP = /p\s*=\s*0\.\d+/.test(t);
                    if (!exactP && t.includes("p-value")) {
                        statScore -= 10;
                        feedback.push({ agent: "Statistical", type: "warning", msg: "⚠ استخدم قيم P الدقيقة (مثال: p=0.032) بدلاً من الاختصارات المبهمة (p<0.05)." });
                    } else if (exactP) {
                        feedback.push({ agent: "Statistical", type: "success", msg: "✓ تم رصد توثيق إحصائي دقيق (Exact P-values & CI)." });
                    }
                }
            }

            // 4. VOID Audit (Ethical & Final checks)
            if (wordCount > 200) {
                const hasEthics = t.includes("ethics") || t.includes("irb") || t.includes("consent");
                const hasConflict = t.includes("conflict") || t.includes("funding") || t.includes("declaration");
                
                if (!hasEthics) {
                    ethicsScore -= 30;
                    feedback.push({ agent: "VOID Audit", type: "danger", msg: "✗ لم يتم رصد فقرة الأخلاقيات (Ethics/IRB). هذا سيؤدي لرفض مباشر من المجلات المحكمة." });
                }
                if (!hasConflict) {
                    ethicsScore -= 15;
                    feedback.push({ agent: "VOID Audit", type: "danger", msg: "✗ إقرار تضارب المصالح (Conflicts of Interest) غير موجود." });
                }

                if (hasEthics && hasConflict) {
                    feedback.push({ agent: "VOID Audit", type: "success", msg: "✓ المعايير الأخلاقية والإقرارات مكتملة." });
                }
            }

            // Normalization
            semanticScore = Math.max(0, semanticScore);
            syntaxScore = Math.max(0, syntaxScore);
            statScore = Math.max(0, statScore);
            ethicsScore = Math.max(0, ethicsScore);

            // Calculate Gfinal
            const w1 = 0.15, w2 = 0.35, w3 = 0.30, w4 = 0.20;
            const gfinal = (w1 * syntaxScore) + (w2 * semanticScore) + (w3 * statScore) + (w4 * ethicsScore);

            return {
                wordCount,
                scores: { syntax: syntaxScore, semantic: semanticScore, stat: statScore, ethics: ethicsScore },
                gfinal: gfinal.toFixed(1),
                feedback
            };
        }
    };
})();

if (typeof window !== 'undefined') {
    window.AIEngine = AIEngine;
} else {
    module.exports = AIEngine;
}
