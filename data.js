/**
 * Dr. Ali Mohammed Nasser Al-Asfour — Medical Excellence Hub
 * OMNIPRESENCE Engine: Full Encyclopedia, Phase Logic, Storage, Multi-Agent Swarm
 */

const HubEngine = (function () {

    // ─────────────────────────────────────────
    // MODULE 1: HYPER-DENSE ENCYCLOPEDIA
    // ─────────────────────────────────────────
    const EncyclopediaDB = {
        "Apoptosis": {
            source: "Robbins Basic Pathology",
            definition: "A pathway of cell death induced by a tightly regulated intracellular program in which cells destined to die activate enzymes that degrade their own nuclear DNA and cytoplasmic proteins.",
            snomed: "SNOMED CT: 341009", icd11: "ICD-11: No direct mapping",
            deepContext: "Intrinsic (mitochondrial) pathway triggered by DNA damage activates BAX/BAK. Extrinsic pathway via FAS-L/TNF. Key executioner: Caspase-3.",
            harvardPreview: "HARVARD STANDARD: Distinguish apoptosis (non-inflammatory) from necrosis (inflammatory). Misuse triggers a Semantic penalty in VOID scoring."
        },
        "Myocardial Infarction": {
            source: "Harrison's Principles of Internal Medicine",
            definition: "Myocardial necrosis resulting from acute restriction of blood supply to a portion of the heart.",
            snomed: "SNOMED CT: 22298006", icd11: "ICD-11: BA41",
            deepContext: "Type 1 MI: atherosclerotic plaque rupture. Biomarker: hs-cTnI. ECG: ST elevation or new LBBB in STEMI. Time-to-balloon <90 min.",
            harvardPreview: "OXFORD PEARL: Cite the Fourth Universal Definition of MI when used in observational research protocols."
        },
        "Appendicitis": {
            source: "Bailey & Love's Short Practice of Surgery",
            definition: "Inflammation of the vermiform appendix, typically caused by luminal obstruction by faecolith or lymphoid hyperplasia.",
            snomed: "SNOMED CT: 74400008", icd11: "ICD-11: DB10",
            deepContext: "Visceral peri-umbilical pain shifts to somatic RLQ (McBurney's point). Alvarado score ≥7 = high probability. USS/CT for atypical cases.",
            harvardPreview: "HARVARD SURGICAL: Reference Alvarado/AIR scoring if discussing triage methodology. Sensitivity vs specificity trade-off mandatory."
        },
        "Logistic Regression": {
            source: "Biostatistics Omniscience DB",
            definition: "A statistical model using a logistic function to model a binary dependent variable.",
            snomed: "N/A", icd11: "N/A",
            deepContext: "Assumes independence of observations and linearity of log-odds. Check multicollinearity (VIF<10), Hosmer-Lemeshow goodness-of-fit, ROC-AUC.",
            harvardPreview: "HARVARD STAT LAB: Failure to check multicollinearity before logistic regression results in an immediate Statistical penalty."
        },
        "Sepsis": {
            source: "Harrison's Principles of Internal Medicine",
            definition: "Life-threatening organ dysfunction caused by a dysregulated host response to infection (Sepsis-3 definition, Singer et al., JAMA 2016).",
            snomed: "SNOMED CT: 91302008", icd11: "ICD-11: 1G40",
            deepContext: "SOFA score ≥2 = organ dysfunction. qSOFA (RR≥22, AMS, SBP≤100) for bedside screening. Septic shock = vasopressor + lactate >2 mmol/L.",
            harvardPreview: "OXFORD CRITICAL CARE: Always cite Sepsis-3 consensus criteria (2016). Using older SIRS-based definitions is a major Semantic error."
        },
        "Randomized Controlled Trial": {
            source: "Evidence-Based Medicine (Greenhalgh)",
            definition: "An experimental study in which participants are randomly allocated to intervention or control groups to assess causality.",
            snomed: "N/A", icd11: "N/A",
            deepContext: "Gold standard for causality. CONSORT 2010 checklist mandatory for reporting. Key elements: allocation concealment, blinding, ITT analysis.",
            harvardPreview: "HARVARD EBM: Any RCT manuscript missing CONSORT flow diagram will receive a Syntax penalty. Blinding must be explicitly described."
        },
        "Diabetes Mellitus Type 2": {
            source: "Harrison's Principles of Internal Medicine",
            definition: "A chronic metabolic disorder characterized by insulin resistance and relative insulin deficiency resulting in hyperglycaemia.",
            snomed: "SNOMED CT: 44054006", icd11: "ICD-11: 5A11",
            deepContext: "Diagnostic: FPG ≥7.0 mmol/L or HbA1c ≥48 mmol/mol (6.5%). First-line: Metformin. Cardiovascular outcome trials (EMPA-REG, LEADER) now guide 2nd line.",
            harvardPreview: "HARVARD ENDOCRINE: Cite ADA Standards of Care (current year) for all management protocols. Using outdated guidelines is a critical Semantic error."
        },
        "Cox Proportional Hazards": {
            source: "Survival Analysis (Klein & Moeschberger)",
            definition: "A semi-parametric regression model assessing the effect of covariates on the hazard (instantaneous rate) of an event over time.",
            snomed: "N/A", icd11: "N/A",
            deepContext: "Assumes proportional hazards — verify with Schoenfeld residuals. Report Hazard Ratios with 95% CI. Kaplan-Meier curves for visual display.",
            harvardPreview: "HARVARD STAT: Always test the proportional hazards assumption. Violation without correction triggers a -15 Statistical penalty."
        },
        "PICO Framework": {
            source: "Evidence-Based Medicine Methodology",
            definition: "A structured clinical question format: Population, Intervention, Comparison, Outcome — used to define researchable questions.",
            snomed: "N/A", icd11: "N/A",
            deepContext: "FINER refinement: Feasible, Interesting, Novel, Ethical, Relevant. A PICO statement must be specific enough to guide literature search strategy.",
            harvardPreview: "OXFORD METHODS: A vague PICO that omits Comparison or Outcome will result in immediate rejection at Phase 1 gate."
        },
        "Systematic Review": {
            source: "Cochrane Handbook for Systematic Reviews",
            definition: "A review that uses explicit, systematic methods to collate and synthesize evidence addressing a specific research question.",
            snomed: "N/A", icd11: "N/A",
            deepContext: "PRISMA 2020 checklist mandatory. GRADE framework for evidence quality. Risk of Bias assessed with RoB-2 (RCTs) or ROBINS-I (observational).",
            harvardPreview: "HARVARD EVIDENCE: Missing PRISMA flow diagram or GRADE table = automatic Syntax penalty of 15 points."
        },
        "Stroke (Ischaemic)": {
            source: "Harrison's Principles of Internal Medicine",
            definition: "Sudden neurological deficit from focal cerebral ischaemia due to arterial occlusion (thrombotic or embolic).",
            snomed: "SNOMED CT: 422504002", icd11: "ICD-11: 8B11",
            deepContext: "NIHSS for severity. CT to exclude haemorrhage before thrombolysis (IV tPA <4.5h). ASPECTS score for infarct extent. MT up to 24h in selected cases.",
            harvardPreview: "OXFORD NEUROLOGY: Time-metrics (door-to-needle, door-to-groin) are mandatory reportable outcomes in stroke intervention studies."
        },
        "Kaplan-Meier Analysis": {
            source: "Statistical Omniscience DB",
            definition: "A non-parametric method for estimating the survival function from lifetime data, depicting the probability of survival over time.",
            snomed: "N/A", icd11: "N/A",
            deepContext: "Log-rank test for group comparison. Censoring must be non-informative. Report median survival with 95% CI. Number at risk table mandatory.",
            harvardPreview: "HARVARD STAT: Kaplan-Meier without a number-at-risk table will incur a -10 point Syntax penalty."
        },
        "Hypertension": {
            source: "Harrison's Principles of Internal Medicine",
            definition: "Sustained elevation of systemic arterial blood pressure (≥130/80 mmHg, ACC/AHA 2017) leading to end-organ damage.",
            snomed: "SNOMED CT: 38341003", icd11: "ICD-11: BA00",
            deepContext: "Primary (essential) HTN: 95% cases. Secondary causes: renal artery stenosis, primary hyperaldosteronism, phaeochromocytoma. ABPM gold standard for diagnosis.",
            harvardPreview: "OXFORD CARDIOLOGY: Specify which BP classification system used (ESC 2018 vs ACC/AHA 2017). Different thresholds = major Semantic error if inconsistent."
        },
        "Meta-Analysis": {
            source: "Cochrane Handbook for Systematic Reviews",
            definition: "A statistical technique that combines results from multiple independent studies to obtain a pooled estimate of effect.",
            snomed: "N/A", icd11: "N/A",
            deepContext: "Fixed-effects (homogeneous studies) vs random-effects (I²>50%). Funnel plot for publication bias (Egger's test). Forest plot with pooled OR/RR/MD.",
            harvardPreview: "HARVARD EVIDENCE: Failing to report I² heterogeneity statistic or choosing wrong effects model = automatic -20 Statistical penalty."
        },
        "Informed Consent": {
            source: "Declaration of Helsinki / Belmont Report",
            definition: "A process by which a participant voluntarily confirms willingness to participate in research after being informed of all relevant aspects.",
            snomed: "SNOMED CT: 182981038", icd11: "N/A",
            deepContext: "Three pillars: Disclosure, Comprehension, Voluntariness. Waiver of consent permissible only in specific IRB-approved emergency research scenarios.",
            harvardPreview: "HARVARD ETHICS: All research manuscripts must state IRB/Ethics committee approval number and confirm written informed consent. Absence = Ethical penalty."
        },
        "STROBE Checklist": {
            source: "Epidemiology Methodology Standards",
            definition: "Strengthening the Reporting of Observational Studies in Epidemiology — 22-item checklist for cohort, case-control, and cross-sectional studies.",
            snomed: "N/A", icd11: "N/A",
            deepContext: "Mandatory for Q1 observational study reporting. Items cover title, abstract, introduction, methods, results, and discussion. Available at strobe-statement.org.",
            harvardPreview: "HARVARD EPIMETHOD: Submitting an observational study without STROBE compliance = automatic Syntax score reduction."
        },
        "Power Calculation": {
            source: "Statistical Omniscience DB",
            definition: "Pre-study calculation determining the minimum sample size required to detect a clinically meaningful effect with specified power (typically 80%) and alpha (0.05).",
            snomed: "N/A", icd11: "N/A",
            deepContext: "Four parameters: α (Type I error), β (Type II error=1-power), effect size (Cohen's d/OR/RR), and variance. G*Power or R for computation.",
            harvardPreview: "HARVARD STAT: Underpowered studies (<80%) with post-hoc power analysis are penalised. Always perform a priori power calculation."
        },
        "Pneumonia": {
            source: "Harrison's Principles of Internal Medicine",
            definition: "Acute infection of the pulmonary parenchyma caused by bacteria, viruses, or fungi, classified as CAP, HAP, or VAP.",
            snomed: "SNOMED CT: 233604007", icd11: "ICD-11: CA40",
            deepContext: "CURB-65 score guides CAP severity. Blood cultures before antibiotics. CXR/CT for diagnosis. CAP: amoxicillin ± macrolide. HAP: broad-spectrum coverage.",
            harvardPreview: "OXFORD PULM: Specify CAP vs HAP vs VAP clearly. Misclassification = Semantic penalty. CURB-65 score must be reported in severity studies."
        },
        "Bias in Research": {
            source: "Evidence-Based Medicine Methodology",
            definition: "Any systematic error in study design, conduct, or analysis that results in an incorrect estimate of the true intervention effect.",
            snomed: "N/A", icd11: "N/A",
            deepContext: "Selection bias, information bias, confounding bias. Addressed by: randomisation, blinding, matching, restriction, regression adjustment, sensitivity analysis.",
            harvardPreview: "HARVARD METHODS: Every observational study must include a Bias section in discussion. Absence = automatic Methodological penalty."
        },
        "P-Value Interpretation": {
            source: "Statistical Omniscience DB",
            definition: "The probability of obtaining test results at least as extreme as observed, assuming the null hypothesis is true. It does NOT measure effect size or clinical significance.",
            snomed: "N/A", icd11: "N/A",
            deepContext: "Report exact p-values (p=0.032 not p<0.05). Always pair with 95% CI and effect size. Statistical significance ≠ clinical significance.",
            harvardPreview: "HARVARD STAT: Dichotomising p-values as 'significant/non-significant' without CI and effect size = -15 Statistical penalty."
        }
    };

    // ─────────────────────────────────────────
    // MODULE 2: 9-PHASE CONTENT DEFINITIONS
    // ─────────────────────────────────────────
    const PhaseContent = [
        {
            id: 1, name: "PICO & FINER Genesis",
            theory: "Every landmark study begins with a single, crystalline question. The PICO framework (Population, Intervention, Comparison, Outcome) structures your research question so it is searchable, answerable, and defensible. FINER criteria (Feasible, Interesting, Novel, Ethical, Relevant) ensure your question warrants a study at all. Without a rigorous PICO/FINER statement, every subsequent step collapses.",
            requirement: "Write a complete PICO statement that includes: a specific Population, a defined Intervention, a named Comparison group, and a measurable Outcome. Must also address FINER criteria.",
            placeholder: "Example: In adult patients (≥18 years) with type 2 diabetes (P), does adding empagliflozin to standard care (I) compared to metformin monotherapy (C) reduce 3-year MACE risk (O)? FINER: Feasible via existing RCT data; Novel given EMPA-REG gaps; Ethical with standard IRB approval.",
            keywords: ["population", "intervention", "comparison", "outcome"]
        },
        {
            id: 2, name: "Literature Synthesis",
            theory: "A systematic search is the intellectual backbone of your research. You must interrogate MEDLINE, Embase, and Cochrane with Boolean operators. PRISMA 2020 governs how you report the process. Critical appraisal distinguishes high-quality evidence from noise. A narrative review is not acceptable — you must apply inclusion/exclusion criteria and report the PRISMA flow.",
            requirement: "Describe your search strategy: databases used, Boolean search string, inclusion/exclusion criteria, and key findings from at least 3 landmark studies you identified.",
            placeholder: "Search: MEDLINE + Embase. String: ('type 2 diabetes' OR 'T2DM') AND ('SGLT2 inhibitor' OR 'empagliflozin') AND ('cardiovascular' OR 'MACE'). Inclusion: RCTs, adults, ≥12 months follow-up. Key papers: EMPA-REG OUTCOME (Zinman 2015), CANVAS (Neal 2017), DECLARE-TIMI (Wiviott 2019)...",
            keywords: ["database", "search", "inclusion", "exclusion", "study"]
        },
        {
            id: 3, name: "Methodology Forging",
            theory: "Study design is destiny. An RCT provides the highest causality evidence but demands randomisation and blinding. Cohort studies track exposure forward in time. Case-control studies work backward from outcomes. Each design has mandatory reporting standards: CONSORT (RCTs), STROBE (observational), PRISMA (reviews). Your methodology must justify why this design answers your PICO and must pre-specify all outcomes to avoid outcome switching.",
            requirement: "State your study design with justification, sampling method, sample size calculation (with alpha, power, and effect size), and the reporting guideline you will follow.",
            placeholder: "Design: Prospective cohort study. Justification: PICO requires longitudinal follow-up without randomisation barriers. Sample: n=312 (power=0.80, α=0.05, HR=1.45, G*Power). Reporting: STROBE checklist. Sampling: consecutive recruitment from 3 tertiary centres...",
            keywords: ["design", "sample", "power", "reporting"]
        },
        {
            id: 4, name: "Ethical Clearance",
            theory: "Research ethics are not bureaucratic formalities — they are the moral foundation of science. The Declaration of Helsinki (1964, revised 2013) and the Belmont Report establish three pillars: Respect for Persons (autonomy), Beneficence, and Justice. Every study involving humans requires IRB/Ethics Committee approval, written informed consent, and must balance risks vs benefits. Data must be anonymised per GDPR/HIPAA standards.",
            requirement: "Document: IRB/ethics committee name, approval type, consent procedure, data anonymisation method, and how conflicts of interest are managed.",
            placeholder: "Ethics: Approved by [Institution] IRB, Reference: [IRB-2024-XXX]. Consent: Written informed consent obtained from all participants. Anonymisation: Patient IDs replaced with coded identifiers stored in encrypted database. No conflicts of interest declared. Study registered on ClinicalTrials.gov: NCT0XXXXXXX...",
            keywords: ["irb", "ethics", "consent", "approval"]
        },
        {
            id: 5, name: "Statistical Blueprint",
            theory: "Statistical planning before data collection is mandatory. You must pre-specify every analysis: primary and secondary endpoints, statistical tests, covariates for adjustment, and sensitivity analyses. The CONSORT/STROBE methods section must describe: primary outcome analysis, subgroup analyses (limited and pre-specified), missing data handling (multiple imputation, not listwise deletion), and the alpha level (0.05 unless Bonferroni-corrected).",
            requirement: "Define: primary statistical test, covariates, software (R/Stata/SPSS), how missing data will be handled, and any subgroup analyses.",
            placeholder: "Primary analysis: Cox proportional hazards regression (time-to-MACE). Covariates: age, sex, HbA1c, eGFR, baseline CV disease. Software: R 4.3 (survival, mice packages). Missing data: Multiple imputation by chained equations (MICE, m=20). Subgroup: pre-specified by eGFR (<60 vs ≥60). Schoenfeld residuals for PH assumption...",
            keywords: ["analysis", "software", "missing", "covariate"]
        },
        {
            id: 6, name: "Data Collection Protocol",
            theory: "Data quality is the difference between publishable science and retraction. A standardised Case Report Form (CRF) eliminates measurement variability. All data collectors require training. Source data verification ensures CRF accuracy against medical records. Electronic data capture (EDC) systems with audit trails are the Q1 standard. Define your primary and secondary endpoints with exact measurement criteria before data collection begins.",
            requirement: "Describe CRF design, data validation procedures, training for data collectors, and how data integrity will be ensured.",
            placeholder: "CRF: Structured eCRF in REDCap with built-in range checks and mandatory fields. Training: 4-hour standardised training for all 6 data collectors, followed by concordance testing (κ>0.80 required). Validation: 10% random source data verification by independent monitor. Primary endpoint: 3-point MACE (CV death, non-fatal MI, non-fatal stroke) adjudicated by blinded committee...",
            keywords: ["crf", "data", "collection", "validation"]
        },
        {
            id: 7, name: "Results & Analysis (R/Stata)",
            theory: "Results are reported without interpretation — that belongs in Discussion. Present your primary outcome first, then secondary outcomes. Every continuous variable: mean±SD or median[IQR] depending on distribution (Shapiro-Wilk test). Every categorical variable: n(%). Effect estimates always with 95% CI. Tables must be self-explanatory. Figures must have axis labels and units. Use the statistical simulator to execute your analyses.",
            requirement: "Use the R/Stata simulator below to run your primary analysis. Report results in the format: HR [95% CI] = X.XX [X.XX–X.XX], p=X.XXX.",
            placeholder: "Execute your analysis in the terminal. Try: summary(coxph(Surv(time_mace, event) ~ treatment + age + sex, data=study_data))",
            keywords: ["result", "hazard", "confidence", "significant", "table"]
        },
        {
            id: 8, name: "Discussion & Critical Review",
            theory: "The Discussion is the intellectual climax of your paper. Structure: (1) State primary finding, (2) Compare to existing literature — agree and disagree with specific citations, (3) Explain mechanisms behind findings, (4) Acknowledge limitations honestly (selection bias, confounding, generalisability), (5) State clinical implications, (6) Recommend future research directions. Do NOT repeat Results data. Avoid overclaiming causality in observational studies.",
            requirement: "Write a structured Discussion that includes: your primary finding, comparison to 2+ prior studies, mechanistic explanation, at least 2 limitations, and clinical/policy implications.",
            placeholder: "The present study demonstrated that empagliflozin significantly reduced 3-year MACE risk (HR 0.73 [0.61–0.87], p=0.001), consistent with EMPA-REG OUTCOME (HR 0.86, Zinman 2015) but with a larger effect size potentially attributable to... This finding is biologically plausible given SGLT2 inhibitor mechanisms including... Limitations include the observational design with residual confounding despite multivariable adjustment...",
            keywords: ["finding", "limitation", "literature", "mechanism", "implication"]
        },
        {
            id: 9, name: "Q1 Journal Formatting",
            theory: "Publication-ready manuscripts must conform to target journal requirements: IMRaD structure (Introduction, Methods, Results, Discussion), word limits, reference style (Vancouver or APA), abstract structure (structured 250-word max), title (≤15 words, no abbreviations), author contributions (CRediT taxonomy), funding declaration, and conflict of interest statement. Journals like NEJM, Lancet, JAMA, and BMJ have exact formatting guides.",
            requirement: "State your target journal, confirm IMRAD structure compliance, write a structured 250-word abstract, and list all required declaration statements.",
            placeholder: "Target: The Lancet Diabetes & Endocrinology (IF=44.5). Abstract (structured, 250 words): Background: Cardiovascular mortality remains the leading cause of death in T2DM... Methods: Prospective cohort study of 312 adults... Results: Empagliflozin significantly reduced MACE risk (HR 0.73, p=0.001)... Interpretation: These findings support the routine use of... Declarations: Ethics approval IRB-2024-XXX. No conflicts of interest. Funded by [institution]...",
            keywords: ["abstract", "journal", "imrad", "declaration", "conflict"]
        }
    ];

    // ─────────────────────────────────────────
    // MODULE 3: STORAGE ENGINE
    // ─────────────────────────────────────────
    const StorageEngine = {
        KEYS: {
            PHASE: 'hub_phase',
            PHASES_DATA: 'hub_phases_data',
            WORKSPACE_TEXT: 'hub_workspace_text',
            OMNI_PENALTY: 'hub_omni_penalty',
            VOID_RESULT: 'voidResult'
        },
        save: function (key, value) {
            try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { }
        },
        load: function (key, fallback) {
            try {
                const v = localStorage.getItem(key);
                return v !== null ? JSON.parse(v) : fallback;
            } catch (e) { return fallback; }
        },
        wipe: function () {
            Object.values(this.KEYS).forEach(k => localStorage.removeItem(k));
        }
    };

    // ─────────────────────────────────────────
    // MODULE 4: MULTI-AGENT SWARM
    // ─────────────────────────────────────────
    const Agents = {
        Methodology: {
            name: "Methodology Agent",
            evaluate: function (input, phaseId) {
                if (!input || input.trim().length < 60) {
                    return { pass: false, msg: "Input too brief. Academic standards require substantive detail (minimum 60 characters)." };
                }
                const phase = PhaseContent[phaseId - 1];
                if (!phase) return { pass: false, msg: "Phase not found." };

                const text = input.toLowerCase();
                const missing = phase.keywords.filter(kw => !text.includes(kw));

                if (missing.length > 0) {
                    return { pass: false, msg: `Gate check failed. Missing required elements: [${missing.join(', ')}]. Review the phase theory and try again.` };
                }
                return { pass: true, msg: `✓ Phase ${phaseId} gate cleared. Harvard/Oxford standard compliance verified. Advancing to next phase.` };
            }
        },
        Statistical: {
            name: "Statistical Agent",
            evaluate: function (sampleSize, effectSize) {
                const power = 1 - Math.exp(-sampleSize * (effectSize * 0.1));
                if (power < 0.80) {
                    return { pass: false, score: power, msg: `Statistical power insufficient (${(power * 100).toFixed(1)}%). Minimum 80% required. Increase sample size or effect size.` };
                }
                return { pass: true, score: power, msg: `Statistical power robust (${(power * 100).toFixed(1)}%). Q1 Journal threshold exceeded.` };
            }
        },
        Omniscience: {
            name: "Omniscience Agent",
            checkHallucination: function (text) {
                const violations = [
                    { phrase: "miracle cure", penalty: 25 },
                    { phrase: "100% effective", penalty: 20 },
                    { phrase: "proves that", penalty: 15 },
                    { phrase: "clearly shows", penalty: 10 },
                    { phrase: "definitely causes", penalty: 15 },
                    { phrase: "always results", penalty: 10 }
                ];
                let totalPenalty = 0;
                let found = [];
                for (let v of violations) {
                    if (text.toLowerCase().includes(v.phrase)) {
                        totalPenalty += v.penalty;
                        found.push(`"${v.phrase}" (-${v.penalty}pts)`);
                    }
                }
                if (found.length > 0) {
                    return { pass: false, penalty: totalPenalty, msg: `Unscientific language detected: ${found.join(', ')}. Total Gfinal deduction: ${totalPenalty} points.` };
                }
                return { pass: true, penalty: 0, msg: "Semantic integrity verified. No hallucinations or unscientific language detected." };
            }
        },
        VOIDJudge: {
            name: "VOID Judge — Gfinal Algorithm",
            calculateGfinal: function (syntaxScore, semanticScore, statisticalScore, ethicalScore) {
                const w1 = 0.15, w2 = 0.35, w3 = 0.30, w4 = 0.20;
                const gFinal = (w1 * syntaxScore) + (w2 * semanticScore) + (w3 * statisticalScore) + (w4 * ethicalScore);
                let verdict, wipe = false, distinction = false, grade = "";

                if (gFinal < 55) {
                    verdict = "VOID. Progress Annihilation Initiated.";
                    wipe = true; grade = "F";
                } else if (gFinal < 70) {
                    verdict = "Marginal Pass. Significant improvement required.";
                    grade = "C";
                } else if (gFinal < 89) {
                    verdict = "Technical Pass. Certificate Denied. Forge and resubmit.";
                    grade = "B";
                } else {
                    verdict = "DISTINCTION. Platinum Certificate Unlocked.";
                    distinction = true; grade = "A+";
                }
                return { score: gFinal.toFixed(1), verdict, wipe, distinction, grade };
            }
        }
    };

    // ─────────────────────────────────────────
    // MODULE 5: SEQUENCE GATING (with persistence)
    // ─────────────────────────────────────────
    const SequenceGating = {
        get currentPhase() {
            return StorageEngine.load(StorageEngine.KEYS.PHASE, 1);
        },
        set currentPhase(v) {
            StorageEngine.save(StorageEngine.KEYS.PHASE, v);
        },
        totalPhases: 9,
        get phases() {
            const saved = StorageEngine.load(StorageEngine.KEYS.PHASES_DATA, null);
            if (saved) return saved;
            return PhaseContent.map((p, i) => ({
                id: p.id, name: p.name, locked: i !== 0, completed: false
            }));
        },
        savePhases: function (phases) {
            StorageEngine.save(StorageEngine.KEYS.PHASES_DATA, phases);
        },
        unlockNext: function () {
            const phases = this.phases;
            const cp = this.currentPhase;
            if (cp < this.totalPhases) {
                phases[cp - 1].completed = true;
                phases[cp].locked = false;
                this.savePhases(phases);
                this.currentPhase = cp + 1;
                return true;
            }
            phases[cp - 1].completed = true;
            this.savePhases(phases);
            return false;
        },
        reset: function () {
            StorageEngine.wipe();
        }
    };

    return { EncyclopediaDB, PhaseContent, Agents, SequenceGating, StorageEngine };

})();

window.HubEngine = HubEngine;
