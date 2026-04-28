import { Store } from '../state/store.js';

export const Dashboard = {
    render() {
        const { phasesCompleted, workspaceText } = Store.state;
        const phaseCount = phasesCompleted.length;
        const wordCount = workspaceText.trim() ? workspaceText.trim().split(/\s+/).length : 0;
        
        return `
            <div class="fade-in">
                <header style="margin-bottom: 3rem;">
                    <h1 class="section-title">مرحباً بك في <span class="text-gradient">OMNIPRESENCE</span></h1>
                    <p style="color:var(--text-secondary); font-size:1.1rem;">أكاديمية د. علي العصفور للتميز في البحث الطبي. ابدأ رحلتك من الصفر إلى الاحتراف.</p>
                </header>

                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 1.5rem; margin-bottom: 3rem;">
                    <div class="glass-panel">
                        <div style="font-size: 0.9rem; color: var(--text-secondary); margin-bottom: 0.5rem;">المراحل المنجزة</div>
                        <div style="font-size: 2.5rem; font-weight: 900; font-family: var(--font-mono); color: var(--status-distinction);">${phaseCount}/9</div>
                        <div style="height: 4px; background: var(--bg-tertiary); border-radius: 2px; margin-top: 1rem; overflow: hidden;">
                            <div style="width: ${(phaseCount/9)*100}%; height: 100%; background: var(--status-distinction);"></div>
                        </div>
                    </div>

                    <div class="glass-panel">
                        <div style="font-size: 0.9rem; color: var(--text-secondary); margin-bottom: 0.5rem;">حجم المخطوطة</div>
                        <div style="font-size: 2.5rem; font-weight: 900; font-family: var(--font-mono); color: var(--gold-accent);">${wordCount.toLocaleString()} <span style="font-size: 1rem; font-weight: 400;">كلمة</span></div>
                        <div style="height: 4px; background: var(--bg-tertiary); border-radius: 2px; margin-top: 1rem; overflow: hidden;">
                            <div style="width: ${Math.min(100, (wordCount/2000)*100)}%; height: 100%; background: var(--gold-accent);"></div>
                        </div>
                    </div>

                    <div class="glass-panel">
                        <div style="font-size: 0.9rem; color: var(--text-secondary); margin-bottom: 0.5rem;">حالة الذكاء الاصطناعي</div>
                        <div style="font-size: 1.5rem; font-weight: 700; color: ${Store.state.geminiKey ? 'var(--status-success)' : 'var(--status-danger)'};">
                            ${Store.state.geminiKey ? 'Gemini 1.5 Active' : 'مطلوب API Key'}
                        </div>
                        <p style="font-size: 0.8rem; color: var(--text-secondary); margin-top: 0.5rem;">
                            ${Store.state.geminiKey ? 'النظام جاهز للتحليل العميق.' : 'يرجى إدخال المفتاح في الإعدادات لتفعيل التقييم.'}
                        </p>
                    </div>
                </div>

                <div style="display: grid; grid-template-columns: 2fr 1fr; gap: 2rem;">
                    <div class="glass-panel">
                        <h3 style="color: var(--gold-accent);">◀ الخطوة التالية</h3>
                        <p style="margin-bottom: 1.5rem; color: var(--text-secondary);">استأنف دورتك التدريبية من المرحلة ${Store.state.currentPhase}.</p>
                        <button class="btn btn-primary" onclick="window.location.hash='lms'">دخول المختبر الأكاديمي</button>
                    </div>
                    
                    <div class="glass-panel" style="border-right: 4px solid var(--harvard-crimson);">
                        <h3 style="color: var(--harvard-crimson);">معايير Q1</h3>
                        <ul style="list-style: none; color: var(--text-secondary); font-size: 0.9rem;">
                            <li style="margin-bottom: 0.5rem;">● الالتزام ببيان CONSORT</li>
                            <li style="margin-bottom: 0.5rem;">● دقة P-value و Confidence Intervals</li>
                            <li style="margin-bottom: 0.5rem;">● تجنب لغة المبالغة واليقين</li>
                        </ul>
                    </div>
                </div>
            </div>
        `;
    },

    attachEvents() {}
};
