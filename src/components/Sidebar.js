export const Sidebar = {
    render() {
        return `
            <div class="logo-container">
                <h1 class="logo-text">OMNIPRESENCE</h1>
                <p style="color:var(--gold-accent); font-size:0.7rem; letter-spacing:2px; margin-top:5px;">RESEARCH DOMINATION</p>
            </div>

            <nav class="nav-menu">
                <a href="#dashboard" class="nav-link">
                    <span>🏠</span> لوحة التحكم
                </a>
                <a href="#lms" class="nav-link">
                    <span>🔬</span> المختبر الأكاديمي
                </a>
                <a href="#workspace" class="nav-link">
                    <span>✍️</span> مختبر الكتابة
                </a>
                <a href="#encyclopedia" class="nav-link">
                    <span>📚</span> الموسوعة الطبية
                </a>
                <a href="#void" class="nav-link">
                    <span>⚖️</span> محرك التقييم (VOID)
                </a>
                <div style="height: 1px; background: var(--glass-border); margin: 1rem 0;"></div>
                <a href="#settings" class="nav-link">
                    <span>⚙️</span> الإعدادات (Gemini)
                </a>
            </nav>

            <div style="margin-top: auto; padding-top: 2rem; border-top: 1px solid var(--glass-border);">
                <div style="font-family: var(--font-mono); font-size: 0.7rem; color: var(--text-secondary); line-height: 2;">
                    <div>● Methodology Agent: <span style="color:var(--status-success)">ONLINE</span></div>
                    <div>● Statistical Agent: <span style="color:var(--status-success)">ONLINE</span></div>
                    <div>● Gemini AI Link: <span id="gemini-status" style="color:var(--status-danger)">DISCONNECTED</span></div>
                </div>
            </div>
        `;
    },

    attachEvents() {
        // Update Gemini status indicator
        const key = localStorage.getItem('omni_gemini_key');
        const indicator = document.getElementById('gemini-status');
        if (indicator) {
            if (key) {
                indicator.innerText = 'CONNECTED';
                indicator.style.color = 'var(--status-success)';
            } else {
                indicator.innerText = 'DISCONNECTED';
                indicator.style.color = 'var(--status-danger)';
            }
        }
    }
};
