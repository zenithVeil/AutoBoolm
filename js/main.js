// ========================================
// AutiBloom - Main Application
// ========================================

class AutiBloomApp {
    constructor() {
        this.orchestrator = new OrchestratorAgent();
        this.privacy = new PrivacyEngine();
        this.llm = new LocalLLMClient();
        this.memory = new ConversationMemory();
        this.userId = this.getUserId();
        this.isProcessing = false;
        this.voiceEnabled = false;
        this.darkMode = false;
        this.isListening = false;
        this.recognition = null;
        
        this.initializeUI();
        this.setupEventListeners();
        this.checkLLMStatus();
        this.loadPreferences();
        this.showWelcomeMessage();
        
        console.log('🌸 AutiBloom initialized');
        console.log(`👤 User: ${this.userId}`);
    }

    getUserId() {
        let userId = localStorage.getItem('autibloom_user_id');
        if (!userId) {
            userId = 'user_' + Date.now() + '_' + Math.random().toString(36).substring(2, 7);
            localStorage.setItem('autibloom_user_id', userId);
        }
        return userId;
    }

    initializeUI() {
        this.chatContainer = document.getElementById('chat-container');
        this.userInput = document.getElementById('user-input');
        this.sendButton = document.getElementById('send-btn');
        this.statusDot = document.getElementById('status-dot');
        this.statusText = document.getElementById('status-text');
        this.voiceButton = document.getElementById('voice-input-btn');
        this.themeToggle = document.getElementById('theme-toggle');
        this.clearButton = document.getElementById('clear-btn');
        this.llmStatusText = document.getElementById('llm-status-text');
        
        this.setupQuickActions();
    }

    setupEventListeners() {
        // Send message
        this.sendButton.addEventListener('click', () => this.handleUserInput());
        
        // Enter to send (Shift+Enter for new line)
        this.userInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                this.handleUserInput();
            }
        });

        // Voice input
        if (this.voiceButton) {
            this.voiceButton.addEventListener('click', () => this.toggleVoiceInput());
        }

        // Theme toggle
        if (this.themeToggle) {
            this.themeToggle.addEventListener('click', () => this.toggleTheme());
        }

        // Clear chat
        if (this.clearButton) {
            this.clearButton.addEventListener('click', () => this.clearChat());
        }

        // Auto-resize textarea
        this.userInput.addEventListener('input', () => {
            this.userInput.style.height = 'auto';
            this.userInput.style.height = Math.min(this.userInput.scrollHeight, 120) + 'px';
        });
    }

    setupQuickActions() {
        const quickButtons = document.querySelectorAll('.quick-btn');
        quickButtons.forEach(button => {
            button.addEventListener('click', () => {
                const query = button.getAttribute('data-query');
                this.userInput.value = query;
                this.handleUserInput();
            });
        });
    }

    async handleUserInput() {
        const message = this.userInput.value.trim();
        if (!message || this.isProcessing) return;

        this.userInput.value = '';
        this.userInput.style.height = 'auto';

        this.addMessage('user', message);
        this.setStatus('typing');

        this.isProcessing = true;

        try {
            const response = await this.orchestrator.processQuery(message, this.userId);
            this.addMessage('bot', response);
            this.setStatus('online');

            if (this.voiceEnabled) {
                this.speakResponse(response);
            }

        } catch (error) {
            console.error('Error:', error);
            this.addMessage('bot', '🌸 I\'m having trouble processing that. Could you rephrase your question?');
            this.setStatus('online');
        } finally {
            this.isProcessing = false;
        }
    }

    addMessage(type, text) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${type}`;
        messageDiv.textContent = text;
        
        const timestamp = document.createElement('span');
        timestamp.className = 'timestamp';
        timestamp.textContent = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        messageDiv.appendChild(timestamp);
        
        this.chatContainer.appendChild(messageDiv);
        this.chatContainer.scrollTop = this.chatContainer.scrollHeight;
    }

    showWelcomeMessage() {
        setTimeout(() => {
            const welcome = `🌸 Welcome to AutiBloom! I'm here to support you on your parenting journey.

I can help with:
• 🍼 Feeding guidance (breast, bottle, solids)
• 😴 Sleep tips for baby and you
• 😢 Understanding and responding to crying
• 📋 Creating daily routines
• 🌿 Sensory support for autistic parents
• 💙 Emotional wellbeing and self-care

How are you feeling today? What would you like support with? 💙`;
            
            this.addMessage('bot', welcome);
        }, 500);
    }

    setStatus(status) {
        if (this.statusDot) {
            this.statusDot.className = 'status-dot ' + status;
        }
        if (this.statusText) {
            const statusMap = {
                'online': 'Online',
                'typing': 'Thinking...',
                'offline': 'Offline'
            };
            this.statusText.textContent = statusMap[status] || status;
        }
    }

    async checkLLMStatus() {
        const available = await this.llm.isAvailable();
        if (this.llmStatusText) {
            this.llmStatusText.textContent = available ? '✅ Available' : '⚠️ Fallback Mode';
            this.llmStatusText.className = available ? 'available' : 'unavailable';
        }
    }

    // ===== Voice Features =====
    toggleVoiceInput() {
        if (!('webkitSpeechRecognition' in window || 'SpeechRecognition' in window)) {
            alert('Voice input is not supported in this browser. Please use Chrome or Edge.');
            return;
        }

        if (this.isListening) {
            this.stopListening();
        } else {
            this.startListening();
        }
    }

    startListening() {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        this.recognition = new SpeechRecognition();
        this.recognition.continuous = false;
        this.recognition.interimResults = true;
        this.recognition.lang = 'en-US';

        this.recognition.onresult = (event) => {
            const transcript = Array.from(event.results)
                .map(result => result[0].transcript)
                .join('');
            
            if (event.results[0].isFinal) {
                this.userInput.value = transcript;
                setTimeout(() => this.handleUserInput(), 300);
                this.stopListening();
            } else {
                this.userInput.value = transcript;
            }
        };

        this.recognition.onerror = (event) => {
            console.warn('Voice error:', event.error);
            this.stopListening();
        };

        this.recognition.start();
        this.isListening = true;
        if (this.voiceButton) {
            this.voiceButton.textContent = '🔴';
            this.voiceButton.style.background = '#E17055';
        }
    }

    stopListening() {
        if (this.recognition) {
            this.recognition.stop();
        }
        this.isListening = false;
        if (this.voiceButton) {
            this.voiceButton.textContent = '🎤';
            this.voiceButton.style.background = '';
        }
    }

    speakResponse(text) {
        if (!window.speechSynthesis) return;
        
        window.speechSynthesis.cancel();
        
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.rate = 0.9;
        utterance.pitch = 1.1;
        utterance.volume = 1;
        
        const voices = window.speechSynthesis.getVoices();
        const preferredVoice = voices.find(v => v.lang.startsWith('en') && v.name.includes('Female'));
        if (preferredVoice) utterance.voice = preferredVoice;
        
        window.speechSynthesis.speak(utterance);
        this.voiceEnabled = true;
    }

    // ===== Theme =====
    toggleTheme() {
        this.darkMode = !this.darkMode;
        document.body.classList.toggle('dark-mode', this.darkMode);
        localStorage.setItem('autibloom_theme', this.darkMode ? 'dark' : 'light');
        if (this.themeToggle) {
            this.themeToggle.textContent = this.darkMode ? '☀️' : '🌙';
        }
    }

    loadPreferences() {
        const theme = localStorage.getItem('autibloom_theme');
        if (theme === 'dark') {
            this.toggleTheme();
        }
    }

    // ===== Clear Chat =====
    clearChat() {
        if (confirm('Clear all messages?')) {
            this.chatContainer.innerHTML = '';
            this.showWelcomeMessage();
            this.orchestrator.clearHistory(this.userId);
        }
    }
}

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
    window.app = new AutiBloomApp();
});