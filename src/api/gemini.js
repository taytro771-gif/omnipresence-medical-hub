/**
 * Gemini API Integration Module
 * Handles direct communication with Google's Generative Language API
 */

export const GeminiAPI = {
    // المفتاح الخاص بك مدمج هنا مباشرة
    apiKey: 'AIzaSyDtR7FgzNgWpmhvztoUPS-bKbbTXPVicmM',

    setApiKey(key) {
        this.apiKey = key;
        localStorage.setItem('omni_gemini_key', key);
    },

    getApiKey() {
        // نتحقق أولاً من المفتاح المكتوب يدوياً هنا
        if (this.apiKey && this.apiKey !== 'ضع_مفتاح_GEMINI_الخاص_بك_هنا') {
            return this.apiKey;
        }
        // إذا لم يوجد، نبحث في الذاكرة المحلية
        return localStorage.getItem('omni_gemini_key') || '';
    },

    async analyze(prompt, text) {
        const key = this.getApiKey();
        
        console.log("Attempting AI Analysis with Key:", key ? "Key Found (Starts with " + key.substring(0,4) + ")" : "KEY NOT FOUND");

        if (!key || key === 'AIzaSyDtR7FgzNgWpmhvztoUPS-bKbbTXPVicmM' === false && !key) {
             throw new Error("يرجى إدخال API Key الخاص بـ Gemini في الإعدادات أولاً.");
        }

        const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${key}`;

        const payload = {
            contents: [{
                parts: [{
                    text: `${prompt}\n\nText to analyze:\n${text}`
                }]
            }],
            generationConfig: {
                temperature: 0.2,
                topK: 1,
                topP: 1,
                maxOutputTokens: 2048,
            }
        };

        try {
            const response = await fetch(endpoint, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            if (!response.ok) {
                const error = await response.json();
                console.error("Gemini API Error Detail:", error);
                throw new Error(error.error?.message || "فشل الاتصال بـ Gemini API");
            }

            const data = await response.json();
            return data.candidates[0].content.parts[0].text;
        } catch (err) {
            console.error("Gemini Execution Error:", err);
            throw err;
        }
    },

    prompts: {
        phaseCheck: (phaseId, phaseTitle) => `
            You are the OMNIPRESENCE Medical Research Judge. 
            Evaluating Phase ${phaseId}: ${phaseTitle}.
            Analyze the following text for methodological soundness and academic integrity.
            Rules:
            1. Must be in English.
            2. Must meet the specific requirements of Phase ${phaseId}.
            3. Identify any "hallucinations" (unscientific claims).
            Return a JSON object: { "pass": boolean, "feedback": "Arabic text feedback", "suggestions": "English technical suggestions" }
        `,
        manuscriptAudit: `
            Analyze this medical manuscript for Q1 Journal standards.
            Check:
            - Syntax (IMRaD structure, STROBE/CONSORT compliance)
            - Semantic (Academic tone, NO miracle claims)
            - Statistical (Correct reporting of p-values, CI)
            - Ethical (IRB, COI mentioned)
            Provide a detailed report in Arabic with technical notes in English.
        `
    }
};
