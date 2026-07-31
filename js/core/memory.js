// ========================================
// AutiBloom - Conversation Memory
// ========================================

class ConversationMemory {
    constructor() {
        this.memories = new Map();
        this.maxHistory = 50;
        this.loadFromStorage();
    }

    loadFromStorage() {
        try {
            const stored = localStorage.getItem('autibloom_memories');
            if (stored) {
                const data = JSON.parse(stored);
                this.memories = new Map(Object.entries(data));
                console.log(`📚 Loaded ${this.memories.size} histories`);
            }
        } catch (e) {}
    }

    saveToStorage() {
        try {
            const data = Object.fromEntries(this.memories);
            localStorage.setItem('autibloom_memories', JSON.stringify(data));
        } catch (e) {}
    }

    store(userId, conversation) {
        if (!this.memories.has(userId)) {
            this.memories.set(userId, []);
        }
        const history = this.memories.get(userId);
        const entry = {
            ...conversation,
            timestamp: conversation.timestamp || new Date().toISOString()
        };
        history.push(entry);
        if (history.length > this.maxHistory) history.shift();
        this.saveToStorage();
    }

    getHistory(userId, limit = 10) {
        const history = this.memories.get(userId) || [];
        return history.slice(-limit);
    }

    getContext(userId, lastN = 5) {
        return this.getHistory(userId, lastN);
    }

    clearHistory(userId) {
        this.memories.delete(userId);
        this.saveToStorage();
    }

    getSummary(userId) {
        const history = this.getHistory(userId, 30);
        return {
            totalMessages: history.length,
            lastInteraction: history[history.length - 1]?.timestamp || null
        };
    }
}

window.ConversationMemory = ConversationMemory;