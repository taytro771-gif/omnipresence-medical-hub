/**
 * Central State Management for OMNIPRESENCE
 */

export const Store = {
    state: {
        currentPhase: 1,
        phasesCompleted: [],
        workspaceText: '',
        geminiKey: localStorage.getItem('omni_gemini_key') || '',
        userProgress: {}, // Stores data for each phase
        voidResults: null,
        notifications: []
    },

    init() {
        const saved = localStorage.getItem('omni_state');
        if (saved) {
            this.state = { ...this.state, ...JSON.parse(saved) };
        }
        this.notify();
    },

    save() {
        localStorage.setItem('omni_state', JSON.stringify(this.state));
        this.notify();
    },

    setPhase(id) {
        this.state.currentPhase = id;
        this.save();
    },

    completePhase(id, data) {
        if (!this.state.phasesCompleted.includes(id)) {
            this.state.phasesCompleted.push(id);
        }
        this.state.userProgress[id] = data;
        this.save();
    },

    updateWorkspace(text) {
        this.state.workspaceText = text;
        this.save();
    },

    setVoidResults(results) {
        this.state.voidResults = results;
        this.save();
    },

    reset() {
        localStorage.removeItem('omni_state');
        location.reload();
    },

    // Simple observer pattern
    listeners: [],
    subscribe(fn) {
        this.listeners.push(fn);
    },
    notify() {
        this.listeners.forEach(fn => fn(this.state));
    }
};
