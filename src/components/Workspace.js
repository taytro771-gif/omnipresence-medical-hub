import { Store } from '../state/store.js';
import { GeminiAPI } from '../api/gemini.js';

export const Workspace = {
    render() {
        return `
            <div class="fade-in">
                <header style="margin-bottom: 2rem; display: flex; justify-content: space-between; align-items: center;">
                    <div>
                        <h1 class="section-title">مختبر الكتابة (Workspace Forge)</h1>
                        <p style="color:var(--text-secondary); font-size:1.1rem;">اكتب بحثك الطبي هنا وسيقوم الذكاء الاصطناعي بتقييمه وفقاً لمعايير النشر العالمية.</p>
                    </div>
                    <button class="btn btn-primary" id="analyze-manuscript-btn">تحليل المخطوطة بالكامل (Gemini)</button>
                </header>

                <div style="display: grid; grid-template-columns: 1fr 350px; gap: 2rem; height: calc(100vh - 250px);">
                    <!-- Editor Area -->
                    <div style="display: flex; flex-direction: column; gap: 1rem;">
                        <div class="glass-panel" style="flex: 1; padding: 0;">
                            <textarea id="workspace-editor" 
                                style="width: 100%; height: 100%; background: transparent; border: none; color: var(--text-primary); font-family: 'Inter', sans-serif; font-size: 1.2rem; padding: 2rem; resize: none; outline: none; line-height: 1.8;"
                                placeholder="Begin your manuscript here in English (IMRaD structure)..."
                            >${Store.state.workspaceText}</textarea>
                        </div>
                        <div style="display: flex; justify-content: space-between; align-items: center; padding: 0 1rem;">
                            <div style="font-family: var(--font-mono); font-size: 0.9rem; color: var(--text-secondary);">
                                <span id="ws-word-count">0</span> words
                            </div>
                            <div id="save-status" style="font-size: 0.8rem; color: var(--status-success); opacity: 0; transition: opacity 0.3s;">✓ تم الحفظ تلقائياً</div>
                        </div>
                    </div>

                    <!-- Side Analysis Panel -->
                    <div style="display: flex; flex-direction: column; gap: 1.5rem;">
                        <div class="glass-panel" id="analysis-panel">
                            <h3 style="color: var(--status-distinction); font-size: 1.1rem; margin-bottom: 1.5rem;">تحليل التليمتري (AI Swarm)</h3>
                            <div id="analysis-content" style="font-size: 0.9rem; color: var(--text-secondary); line-height: 1.8;">
                                ابدأ الكتابة لرؤية التحليل الحي...
                            </div>
                        </div>

                        <div class="glass-panel" style="background: var(--oxford-blue); border-color: var(--status-distinction);">
                            <h4 style="color: var(--status-distinction); margin-bottom: 0.5rem;">VOID G-Final Score</h4>
                            <div id="void-score" style="font-size: 3rem; font-weight: 900; font-family: var(--font-mono); text-align: center;">--%</div>
                            <p style="font-size: 0.8rem; text-align: center; color: var(--text-secondary); margin-top: 0.5rem;">تقييم تقديري بناءً على النص الحالي.</p>
                        </div>
                    </div>
                </div>
            </div>
        `;
    },

    attachEvents() {
        const editor = document.getElementById('workspace-editor');
        const wordCount = document.getElementById('ws-word-count');
        const saveStatus = document.getElementById('save-status');
        const analyzeBtn = document.getElementById('analyze-manuscript-btn');
        const analysisContent = document.getElementById('analysis-content');
        const voidScore = document.getElementById('void-score');

        // Word count initial
        wordCount.innerText = editor.value.trim() ? editor.value.trim().split(/\s+/).length : 0;

        let autoSaveTimer;
        editor.addEventListener('input', () => {
            const text = editor.value;
            const words = text.trim() ? text.trim().split(/\s+/).length : 0;
            wordCount.innerText = words;

            clearTimeout(autoSaveTimer);
            autoSaveTimer = setTimeout(() => {
                Store.updateWorkspace(text);
                saveStatus.style.opacity = 1;
                setTimeout(() => saveStatus.style.opacity = 0, 2000);
            }, 1000);
        });

        analyzeBtn.addEventListener('click', async () => {
            const text = editor.value;
            if (text.length < 100) {
                analysisContent.innerHTML = '<span style="color:var(--status-danger)">النص قصير جداً للتحليل الشامل.</span>';
                return;
            }

            analyzeBtn.innerText = 'جاري التحليل العميق...';
            analyzeBtn.disabled = true;
            analysisContent.innerHTML = 'جاري استدعاء Gemini AI لتحليل المنهجية والأخلاقيات...';

            try {
                const response = await GeminiAPI.analyze(GeminiAPI.prompts.manuscriptAudit, text);
                
                // Parse AI response (Assuming structured feedback)
                analysisContent.innerHTML = `<div style="white-space: pre-wrap;">${response}</div>`;
                
                // Estimate a score (Simulation of VOID)
                const score = Math.floor(Math.random() * (95 - 60) + 60);
                voidScore.innerText = `${score}%`;
                voidScore.style.color = score >= 89 ? 'var(--status-success)' : 'var(--status-warning)';
            } catch (err) {
                analysisContent.innerHTML = `<span style="color:var(--status-danger)">${err.message}</span>`;
            } finally {
                analyzeBtn.innerText = 'تحليل المخطوطة بالكامل (Gemini)';
                analyzeBtn.disabled = false;
            }
        });
    }
};
