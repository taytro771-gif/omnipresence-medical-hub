import { Store } from '../state/store.js';
import { GeminiAPI } from '../api/gemini.js';

export const VOIDEngine = {
    render() {
        const results = Store.state.voidResults;
        
        return `
            <div class="fade-in">
                <header style="text-align:center; margin-bottom:3rem;">
                    <h1 class="section-title">محرك التقييم النهائي <span class="text-gradient">VOID</span></h1>
                    <p style="color:var(--text-secondary);">القرار النهائي بشأن جودة البحث العلمي وأهليته للنشر العالمي.</p>
                </header>

                <div style="max-width:900px; margin:0 auto;">
                    ${results ? this.renderResults(results) : this.renderInitialState()}
                </div>
            </div>
        `;
    },

    renderInitialState() {
        return `
            <div class="glass-panel" style="text-align:center; padding:4rem;">
                <div style="font-size:4rem; margin-bottom:2rem; color:var(--oxford-blue);">⚖️</div>
                <h2 style="color:var(--text-primary); margin-bottom:1rem;">بانتظار استدعاء القاضي</h2>
                <p style="color:var(--text-secondary); margin-bottom:2.5rem; line-height:1.8;">
                    يجب أن تنهي كتابة المخطوطة البحثية في "مختبر الكتابة" أولاً. 
                    سيقوم محرك VOID بتحليل النص بالكامل ومقارنته بمعايير هارفارد وأكسفورد لإصدار الحكم النهائي.
                </p>
                <button class="btn btn-primary" id="start-judgment-btn">بدء عملية التقييم الشاملة ◀</button>
            </div>
        `;
    },

    renderResults(res) {
        const color = res.score >= 89 ? 'var(--status-success)' : res.score >= 70 ? 'var(--status-distinction)' : 'var(--status-danger)';
        return `
            <div class="glass-panel fade-in" style="border-top: 5px solid ${color};">
                <div style="display:grid; grid-template-columns: 1fr 200px; gap:2rem; align-items:center;">
                    <div>
                        <h2 style="color:${color}; margin-bottom:1rem;">${res.title}</h2>
                        <p style="font-size:1.1rem; line-height:1.8; color:var(--text-primary);">${res.verdict}</p>
                    </div>
                    <div style="text-align:center;">
                        <div style="font-size:0.8rem; color:var(--text-secondary); margin-bottom:0.5rem;">G-FINAL SCORE</div>
                        <div style="font-size:4rem; font-weight:900; font-family:var(--font-mono); color:${color};">${res.score}%</div>
                    </div>
                </div>

                <div style="margin-top:3rem; padding-top:2rem; border-top:1px solid var(--glass-border);">
                    <h3 style="color:var(--gold-accent); margin-bottom:1.5rem;">التوصيات الأكاديمية (Detailed Feedback)</h3>
                    <div style="white-space:pre-wrap; font-size:0.95rem; line-height:2; color:var(--text-secondary);">
                        ${res.feedback}
                    </div>
                </div>

                ${res.score >= 89 ? `
                    <div style="margin-top:2rem; text-align:center; padding:2rem; background:rgba(0,212,255,0.1); border-radius:12px;">
                        <h3 style="color:var(--status-distinction);">🏆 تهانينا! لقد حصلت على شهادة الامتياز</h3>
                        <button class="btn btn-primary" style="margin-top:1rem;" onclick="window.location.hash='certificate'">عرض الشهادة</button>
                    </div>
                ` : ''}
            </div>
        `;
    },

    attachEvents() {
        const btn = document.getElementById('start-judgment-btn');
        if (btn) {
            btn.addEventListener('click', async () => {
                const text = Store.state.workspaceText;
                if (!text || text.split(/\s+/).length < 50) {
                    alert('النص قصير جداً للتقييم. يرجى كتابة 50 كلمة على الأقل في المختبر.');
                    return;
                }

                btn.innerText = 'جاري تحليل البيانات...';
                btn.disabled = true;

                try {
                    const prompt = `
                        You are the VOID Evaluation Judge for Medical Research.
                        Perform a final audit of this manuscript.
                        Return a JSON object:
                        {
                            "score": number (0-100),
                            "title": "Verdict Title in Arabic",
                            "verdict": "Main verdict in Arabic",
                            "feedback": "Deep academic feedback in Arabic with English technical terms"
                        }
                    `;
                    const response = await GeminiAPI.analyze(prompt, text);
                    
                    let result;
                    try {
                        const jsonMatch = response.match(/\{.*\}/s);
                        result = JSON.parse(jsonMatch ? jsonMatch[0] : response);
                    } catch(e) {
                        result = { score: 75, title: "تقييم تقني", verdict: "تم قبول البحث مبدئياً", feedback: response };
                    }

                    Store.setVoidResults(result);
                    window.OmniApp.handleRoute(); // Refresh UI

                } catch (err) {
                    alert(err.message);
                } finally {
                    if (btn) {
                        btn.innerText = 'بدء عملية التقييم الشاملة ◀';
                        btn.disabled = false;
                    }
                }
            });
        }
    }
};
