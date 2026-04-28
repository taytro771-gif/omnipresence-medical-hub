import { Store } from '../state/store.js';
import { GeminiAPI } from '../api/gemini.js';

export const Settings = {
    render() {
        const key = Store.state.geminiKey;
        
        return `
            <div class="fade-in">
                <header style="margin-bottom: 3rem;">
                    <h1 class="section-title">الإعدادات وتفعيل <span class="text-gradient">الذكاء الاصطناعي</span></h1>
                    <p style="color:var(--text-secondary); font-size:1.1rem;">قم بربط المنصة بمفتاح Gemini API الخاص بك لتفعيل التحليل الفوري والتقييم الذكي.</p>
                </header>

                <div class="glass-panel" style="max-width: 800px; margin: 0 auto;">
                    <div style="margin-bottom: 2rem;">
                        <label style="display: block; margin-bottom: 1rem; color: var(--gold-accent); font-weight: 700;">Gemini API Key</label>
                        <input type="password" id="gemini-key-input" 
                            style="width: 100%; background: var(--bg-tertiary); border: 1px solid var(--glass-border); border-radius: 12px; padding: 1rem; color: var(--text-primary); font-family: var(--font-mono);"
                            placeholder="أدخل المفتاح هنا..."
                            value="${key}"
                        >
                        <p style="font-size: 0.85rem; color: var(--text-secondary); margin-top: 1rem; line-height: 1.8;">
                            * يمكنك الحصول على مفتاح مجاني من <a href="https://aistudio.google.com/app/apikey" target="_blank" style="color: var(--status-distinction);">Google AI Studio</a>.
                            <br>
                            * يتم حفظ المفتاح محلياً في متصفحك فقط ولا يتم إرساله إلى أي خادم خارجي سوى Google.
                        </p>
                    </div>

                    <div style="display: flex; gap: 1rem;">
                        <button class="btn btn-primary" id="save-settings-btn">حفظ الإعدادات</button>
                        <button class="btn" style="background: var(--bg-tertiary); color: var(--status-danger);" id="reset-app-btn">مسح كافة البيانات (Reset)</button>
                    </div>
                    
                    <div id="settings-status" style="margin-top: 1.5rem; text-align: center;"></div>
                </div>
            </div>
        `;
    },

    attachEvents() {
        const saveBtn = document.getElementById('save-settings-btn');
        const resetBtn = document.getElementById('reset-app-btn');
        const keyInput = document.getElementById('gemini-key-input');
        const status = document.getElementById('settings-status');

        saveBtn.addEventListener('click', () => {
            const key = keyInput.value.trim();
            if (!key) {
                status.innerHTML = '<span style="color:var(--status-danger)">يرجى إدخال مفتاح صالح.</span>';
                return;
            }

            GeminiAPI.setApiKey(key);
            Store.state.geminiKey = key;
            Store.save();
            
            status.innerHTML = '<span style="color:var(--status-success)">تم حفظ الإعدادات وتفعيل النظام بنجاح!</span>';
            
            // Refresh sidebar
            window.OmniApp.renderSidebar();
        });

        resetBtn.addEventListener('click', () => {
            if (confirm('تحذير: سيتم مسح جميع تقدمك في الدورة والبيانات المحفوظة. هل أنت متأكد؟')) {
                Store.reset();
            }
        });
    }
};
