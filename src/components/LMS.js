import { Store } from '../state/store.js';
import { Curriculum } from '../data/curriculum.js';
import { GeminiAPI } from '../api/gemini.js';

export const LMS = {
    render() {
        const phase = Curriculum.find(p => p.id === Store.state.currentPhase) || Curriculum[0];
        const isCompleted = Store.state.phasesCompleted.includes(phase.id);

        return `
            <div class="lms-container fade-in">
                <header style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem;">
                    <div>
                        <h1 class="section-title" style="margin-bottom: 0.5rem;">${phase.title}</h1>
                        <p style="color: var(--gold-accent);">${phase.subtitle}</p>
                    </div>
                    <div style="text-align: left; font-family: var(--font-mono); color: var(--text-secondary);">
                        PHASE ${phase.id} / 9
                    </div>
                </header>

                <div style="display: grid; grid-template-columns: 1fr 400px; gap: 2rem; height: calc(100vh - 250px);">
                    <!-- Theory Section -->
                    <div class="glass-panel" style="overflow-y: auto;">
                        <div class="academic-content">
                            ${this.parseMarkdown(phase.theory)}
                        </div>
                    </div>

                    <!-- Action Section -->
                    <div style="display: flex; flex-direction: column; gap: 1.5rem;">
                        <div class="glass-panel" style="border-right: 4px solid var(--status-distinction);">
                            <h4 style="color: var(--status-distinction); margin-bottom: 1rem;">المهمة المطلوبة (Gate Check)</h4>
                            <p style="font-size: 0.95rem; line-height: 1.8;">${phase.requirement}</p>
                        </div>

                        <div class="glass-panel" style="flex: 1; display: flex; flex-direction: column; gap: 1rem;">
                            <textarea id="lms-input" 
                                style="flex: 1; background: transparent; border: none; color: var(--text-primary); font-family: var(--font-mono); font-size: 1rem; resize: none; outline: none;"
                                placeholder="اكتب إجابتك هنا باللغة الإنجليزية..."
                            >${Store.state.userProgress[phase.id] || ''}</textarea>
                            
                            <div id="ai-feedback" style="font-size: 0.85rem; color: var(--text-secondary); min-height: 40px; padding: 0.5rem; border-top: 1px solid var(--glass-border);">
                                ينتظر نظام التقييم إرسال إجابتك...
                            </div>

                            <div style="display: flex; justify-content: space-between; align-items: center;">
                                <div style="font-family: var(--font-mono); font-size: 0.8rem; color: var(--text-secondary);">
                                    <span id="word-count">0</span> words
                                </div>
                                <button class="btn btn-primary" id="submit-phase-btn">إرسال للتقييم (Gemini)</button>
                            </div>
                        </div>

                        <div style="display: flex; gap: 1rem;">
                            <button class="btn" style="flex: 1; background: var(--bg-tertiary);" id="prev-phase-btn" ${phase.id === 1 ? 'disabled' : ''}>المرحلة السابقة</button>
                            <button class="btn" style="flex: 1; background: var(--oxford-blue);" id="next-phase-btn" ${!isCompleted ? 'disabled' : ''}>المرحلة التالية</button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    },

    parseMarkdown(text) {
        return text
            .replace(/### (.*?)\n/g, '<h3 style="color:var(--gold-accent); margin-top:1.5rem; margin-bottom:1rem;">$1</h3>')
            .replace(/\*\*([^*]+)\*\*/g, '<strong style="color:var(--status-distinction)">$1</strong>')
            .replace(/- (.*?)\n/g, '<li style="margin-right: 1.5rem; margin-bottom:0.5rem;">$1</li>')
            .replace(/\n/g, '<br>');
    },

    attachEvents() {
        const input = document.getElementById('lms-input');
        const feedback = document.getElementById('ai-feedback');
        const submitBtn = document.getElementById('submit-phase-btn');
        const wordCount = document.getElementById('word-count');
        const nextBtn = document.getElementById('next-phase-btn');
        const prevBtn = document.getElementById('prev-phase-btn');

        input.addEventListener('input', () => {
            const words = input.value.trim() ? input.value.trim().split(/\s+/).length : 0;
            wordCount.innerText = words;
        });

        submitBtn.addEventListener('click', async () => {
            const text = input.value;
            if (text.length < 20) {
                feedback.innerHTML = '<span style="color:var(--status-danger)">النص قصير جداً. يرجى كتابة إجابة أكاديمية مفصلة.</span>';
                return;
            }

            submitBtn.innerText = 'جاري التحليل...';
            submitBtn.disabled = true;

            try {
                const phase = Curriculum.find(p => p.id === Store.state.currentPhase);
                const prompt = GeminiAPI.prompts.phaseCheck(phase.id, phase.title);
                
                const responseText = await GeminiAPI.analyze(prompt, text);
                
                // Try to parse JSON from AI response
                let result;
                try {
                    const jsonMatch = responseText.match(/\{.*\}/s);
                    result = JSON.parse(jsonMatch ? jsonMatch[0] : responseText);
                } catch(e) {
                    result = { pass: true, feedback: responseText, suggestions: "" };
                }

                if (result.pass) {
                    feedback.innerHTML = `<span style="color:var(--status-success)">✓ ${result.feedback}</span>`;
                    Store.completePhase(phase.id, text);
                    nextBtn.disabled = false;
                } else {
                    feedback.innerHTML = `<span style="color:var(--status-danger)">✗ ${result.feedback}</span><br><small>${result.suggestions}</small>`;
                }
            } catch (err) {
                feedback.innerHTML = `<span style="color:var(--status-danger)">${err.message}</span>`;
            } finally {
                submitBtn.innerText = 'إرسال للتقييم (Gemini)';
                submitBtn.disabled = false;
            }
        });

        nextBtn.addEventListener('click', () => {
            if (Store.state.currentPhase < 9) {
                Store.setPhase(Store.state.currentPhase + 1);
                window.OmniApp.handleRoute(); // Refresh UI
            }
        });

        prevBtn.addEventListener('click', () => {
            if (Store.state.currentPhase > 1) {
                Store.setPhase(Store.state.currentPhase - 1);
                window.OmniApp.handleRoute(); // Refresh UI
            }
        });
    }
};
