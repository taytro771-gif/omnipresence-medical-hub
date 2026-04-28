import { Store } from './state/store.js';
import { Sidebar } from './components/Sidebar.js';
import { Dashboard } from './components/Dashboard.js';
import { LMS } from './components/LMS.js';
import { Workspace } from './components/Workspace.js';
import { EncyclopediaView } from './components/EncyclopediaView.js';
import { Settings } from './components/Settings.js';
import { VOIDEngine } from './components/VOIDEngine.js';
import { Certificate } from './components/Certificate.js';

class App {
    constructor() {
        this.mountPoint = document.getElementById('content-mount');
        this.sidebarPoint = document.getElementById('sidebar');
        
        this.routes = {
            'dashboard': Dashboard,
            'lms': LMS,
            'workspace': Workspace,
            'encyclopedia': EncyclopediaView,
            'void': VOIDEngine,
            'certificate': Certificate,
            'settings': Settings
        };

        this.init();
    }

    init() {
        Store.init();
        this.renderSidebar();
        
        window.addEventListener('hashchange', () => this.handleRoute());
        
        if (!window.location.hash) {
            window.location.hash = 'dashboard';
        } else {
            this.handleRoute();
        }
    }

    renderSidebar() {
        this.sidebarPoint.innerHTML = Sidebar.render();
        Sidebar.attachEvents();
    }

    handleRoute() {
        const route = window.location.hash.replace('#', '') || 'dashboard';
        const Component = this.routes[route];
        
        if (Component) {
            this.mountPoint.innerHTML = `<div class="fade-in">${Component.render()}</div>`;
            Component.attachEvents();
            
            document.querySelectorAll('.nav-link').forEach(link => {
                link.classList.toggle('active', link.getAttribute('href') === `#${route}`);
            });
        }
    }
}

window.addEventListener('DOMContentLoaded', () => {
    window.OmniApp = new App();
});
