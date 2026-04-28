import { Store } from '../state/store.js';

export const Certificate = {
    render() {
        const res = Store.state.voidResults;
        if (!res || res.score < 89) {
            return `<div class="fade-in" style="text-align:center; padding:5rem;">
                <h1 style="color:var(--status-danger);">عفواً! لم تحصل على درجة الامتياز بعد.</h1>
                <p style="color:var(--text-secondary);">يجب الحصول على 89% على الأقل في تقييم VOID لاستخراج الشهادة.</p>
                <button class="btn btn-primary" style="margin-top:2rem;" onclick="window.location.hash='void'">العودة للتقييم</button>
            </div>`;
        }

        const date = new Date().toLocaleDateString('ar-EG');
        const certId = Math.random().toString(36).substring(2, 10).toUpperCase();

        return `
            <div class="fade-in" style="padding:2rem; display:flex; justify-content:center;">
                <div id="cert-print-area" style="width:1000px; height:700px; background:white; color:#000; padding:4rem; border:20px solid var(--oxford-blue); position:relative; text-align:center; box-shadow:0 20px 50px rgba(0,0,0,0.5);">
                    
                    <!-- Decorative corner -->
                    <div style="position:absolute; top:0; right:0; width:150px; height:150px; background:var(--harvard-crimson); clip-path: polygon(100% 0, 0 0, 100% 100%);"></div>
                    
                    <h1 style="font-family:'Outfit', sans-serif; font-size:3.5rem; margin-bottom:0.5rem; color:var(--oxford-blue);">CERTIFICATE OF EXCELLENCE</h1>
                    <p style="font-size:1.2rem; letter-spacing:3px; margin-bottom:3rem;">DR. ALI AL-ASFOUR MEDICAL HUB</p>

                    <p style="font-size:1.5rem; margin-bottom:1rem;">This is to certify that the research manuscript entitled:</p>
                    <h2 style="font-style:italic; font-size:1.8rem; margin-bottom:2rem; border-bottom:2px solid #eee; display:inline-block; padding-bottom:10px;">"${Store.state.workspaceText.substring(0, 100)}..."</h2>

                    <p style="font-size:1.5rem; margin-bottom:1rem;">has achieved a VOID G-Final Score of:</p>
                    <div style="font-size:4rem; font-weight:900; color:var(--harvard-crimson); margin-bottom:2rem;">${res.score}% (Platinum Distinction)</div>

                    <p style="font-size:1.2rem; line-height:1.6; max-width:700px; margin:0 auto;">
                        Meeting the highest international standards of clinical methodology, statistical integrity, and ethical compliance as defined by the OMNIPRESENCE protocol.
                    </p>

                    <div style="margin-top:4rem; display:flex; justify-content:space-between; align-items:flex-end;">
                        <div style="text-align:right;">
                            <div style="font-family:'Fira Code'; font-size:0.9rem; color:#666;">Verification ID: ${certId}</div>
                            <div style="font-family:'Fira Code'; font-size:0.9rem; color:#666;">Date: ${date}</div>
                        </div>
                        <div style="text-align:center; border-top:2px solid #000; width:250px; padding-top:10px;">
                            <strong>Dr. Ali M. Nasser Al-Asfour</strong><br>
                            <small>Platform Director</small>
                        </div>
                    </div>

                    <div style="position:absolute; bottom:20px; left:20px; font-size:0.7rem; color:#ccc;">OMNIPRESENCE SECURE AUTHENTICATION SYSTEM</div>
                </div>
            </div>
            <div style="text-align:center; margin-top:2rem;">
                <button class="btn btn-primary" onclick="window.print()">طباعة الشهادة (PDF)</button>
            </div>
        `;
    },

    attachEvents() {}
};
