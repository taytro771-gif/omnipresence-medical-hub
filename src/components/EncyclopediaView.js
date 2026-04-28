import { Encyclopedia } from '../data/encyclopedia.js';

export const EncyclopediaView = {
    render() {
        return `
            <div class="fade-in">
                <header style="margin-bottom: 3rem; display: flex; justify-content: space-between; align-items: flex-end;">
                    <div>
                        <h1 class="section-title">الموسوعة الطبية والبحثية</h1>
                        <p style="color:var(--text-secondary); font-size:1.1rem;">مرجع شامل للمصطلحات الإكلينيكية، الإحصائية، والمنهجية.</p>
                    </div>
                    <div style="width: 400px;">
                        <input type="text" id="enc-search" 
                            style="width: 100%; background: var(--bg-secondary); border: 1px solid var(--glass-border); border-radius: 12px; padding: 0.8rem 1.2rem; color: var(--text-primary);"
                            placeholder="بحث عن مصطلح... (مثال: P-value, Sepsis)"
                        >
                    </div>
                </header>

                <div id="enc-grid" style="display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 1.5rem;">
                    ${this.renderTerms(Encyclopedia.terms)}
                </div>
            </div>

            <!-- Modal for term details -->
            <div id="term-modal" style="display:none; position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.8); z-index:1000; justify-content:center; align-items:center;">
                <div class="glass-panel" id="term-modal-content" style="max-width:800px; width:90%; max-height:90vh; overflow-y:auto;">
                </div>
            </div>
        `;
    },

    renderTerms(terms) {
        return terms.map(term => `
            <div class="glass-panel term-card" style="cursor:pointer; transition:all 0.3s;" onclick="window.OmniApp.currentView.showTerm('${term.name}')">
                <div style="display:flex; justify-content:space-between; margin-bottom:1rem;">
                    <span style="font-size:0.7rem; color:var(--status-distinction); font-family:var(--font-mono);">${term.category.toUpperCase()}</span>
                    <span style="font-size:0.7rem; color:var(--text-secondary);">${term.source}</span>
                </div>
                <h3 style="margin-bottom:0.5rem; color:var(--text-primary);">${term.name}</h3>
                <p style="font-size:0.85rem; color:var(--text-secondary); overflow: hidden; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical;">
                    ${term.definition}
                </p>
            </div>
        `).join('');
    },

    showTerm(name) {
        const term = Encyclopedia.terms.find(t => t.name === name);
        const modal = document.getElementById('term-modal');
        const content = document.getElementById('term-modal-content');

        content.innerHTML = `
            <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:2rem; border-bottom:1px solid var(--glass-border); padding-bottom:1rem;">
                <div>
                    <h2 class="text-gradient" style="font-size:2.5rem; margin-bottom:0.5rem;">${term.name}</h2>
                    <span style="color:var(--gold-accent); font-family:var(--font-mono); font-size:0.9rem;">SOURCE: ${term.source}</span>
                </div>
                <div style="text-align:left; font-family:var(--font-mono); font-size:0.8rem; color:var(--text-secondary);">
                    <div>SNOMED: ${term.snomed}</div>
                </div>
            </div>

            <div style="margin-bottom:2rem;">
                <h4 style="color:var(--harvard-crimson); margin-bottom:0.5rem;">Clinical Definition</h4>
                <p style="font-size:1.1rem; line-height:1.8;">${term.definition}</p>
            </div>

            <div style="margin-bottom:2rem; background:rgba(0,33,71,0.3); padding:1.5rem; border-right:4px solid var(--oxford-blue); border-radius:8px;">
                <h4 style="color:var(--gold-accent); margin-bottom:0.5rem;">Deep Context & Pathophysiology</h4>
                <p style="font-size:1rem; line-height:1.7;">${term.deepContext}</p>
            </div>

            <div style="background:rgba(165,28,48,0.1); padding:1.5rem; border-right:4px solid var(--harvard-crimson); border-radius:8px; font-style:italic;">
                <h4 style="color:var(--status-distinction); margin-bottom:0.5rem;">Harvard / Oxford Academic Standard</h4>
                <p style="font-size:1rem; line-height:1.7;">${term.harvardStandard}</p>
            </div>

            <button class="btn btn-primary" style="margin-top:2rem; width:100%;" onclick="document.getElementById('term-modal').style.display='none'">إغلاق النافذة</button>
        `;

        modal.style.display = 'flex';
    },

    attachEvents() {
        window.OmniApp.currentView = this;
        const search = document.getElementById('enc-search');
        const grid = document.getElementById('enc-grid');

        search.addEventListener('input', () => {
            const query = search.value.toLowerCase();
            const filtered = Encyclopedia.terms.filter(t => 
                t.name.toLowerCase().includes(query) || 
                t.definition.toLowerCase().includes(query)
            );
            grid.innerHTML = this.renderTerms(filtered);
        });

        document.getElementById('term-modal').addEventListener('click', (e) => {
            if (e.target.id === 'term-modal') {
                e.target.style.display = 'none';
            }
        });
    }
};
