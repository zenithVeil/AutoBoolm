// ========================================
// AutiBloom - Local LLM Client
// Uses Ollama for private, local AI
// ========================================

class LocalLLMClient {
    constructor() {
        this.baseUrl = 'http://localhost:11434';
        this.model = 'llama3:8b';
        this.available = false;
        this.fallbackMode = true;
        this.initialize();
    }

    async initialize() {
        try {
            const response = await fetch(`${this.baseUrl}/api/tags`, {
                signal: AbortSignal.timeout(3000)
            });
            if (response.ok) {
                this.available = true;
                this.fallbackMode = false;
                console.log('✅ Local LLM available');
            } else {
                this.available = false;
                this.fallbackMode = true;
                console.warn('⚠️ Local LLM not available, using fallback');
            }
        } catch (e) {
            this.available = false;
            this.fallbackMode = true;
            console.warn('⚠️ Could not connect to Ollama');
        }
    }

    async generate(prompt, options = {}) {
        if (!this.available || this.fallbackMode) {
            return this.fallbackGenerate(prompt);
        }

        try {
            const response = await fetch(`${this.baseUrl}/api/generate`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    model: options.model || this.model,
                    prompt: prompt,
                    stream: false,
                    temperature: options.temperature || 0.7,
                    max_tokens: options.maxTokens || 400,
                }),
                signal: AbortSignal.timeout(10000)
            });

            if (!response.ok) throw new Error(`HTTP ${response.status}`);
            const data = await response.json();
            return data.response || this.fallbackGenerate(prompt);
        } catch (e) {
            console.error('LLM failed:', e);
            this.fallbackMode = true;
            return this.fallbackGenerate(prompt);
        }
    }

    fallbackGenerate(prompt) {
        const lower = prompt.toLowerCase();
        
        // Baby care responses
        const topics = {
            'feeding': `🍼 **Feeding Support**

Here are some gentle tips:

1. Follow hunger cues - rooting, sucking motions, fussiness
2. Feed on demand - babies know when they're hungry
3. Burp regularly - during and after feeds
4. Stay calm - your calm helps baby stay calm

**Sensory-friendly tips:**
• Use dim lighting
• Wear comfortable clothing
• Take breaks if needed

Would you like more detailed guidance? 💙`,

            'sleep': `😴 **Sleep Support**

**Baby sleep tips:**
• Follow sleep cues (yawning, rubbing eyes)
• Create a calming bedtime routine
• Keep room dark and quiet
• Use white noise if helpful

**For you:**
• Sleep when baby sleeps
• Accept help from others
• Be kind to yourself

You're doing great. Sleep deprivation is real - take care of yourself. 🌸`,

            'crying': `😢 **Understanding Crying**

Babies cry to communicate. Common reasons:
• Hungry
• Tired
• Dirty diaper
• Need comfort
• Overstimulated

**If you're overwhelmed:**
1. Place baby safely in crib
2. Step away for 5 minutes
3. Take deep breaths
4. Return when calmer

You're not failing - you're learning. This is hard, and you're doing it. 💙`,

            'routine': `📋 **Daily Routine Ideas**

Sample rhythm:
🌅 Morning: Wake, feed, play
☀️ Midday: Feed, tummy time, rest
🌙 Evening: Calm play, bath, feed, sleep

**Tip:** Follow your baby's cues, not the clock.
Every baby is different - adapt what works for you.`,

            'sensory': `🌿 **Sensory Support for You**

Parenting can be overwhelming. Try:

**Immediate:**
• Wear noise-reducing headphones
• Use soft lighting
• Take 2-minute breathing breaks
• Use weighted blanket or lap pad

**Long-term:**
• Create sensory-friendly spaces
• Build a support network
• Schedule regular breaks

Your sensory needs matter too. Self-care is part of good parenting. 💪`,

            'anxiety': `💙 **Parenting Anxiety**

You're not alone. Try this grounding exercise:

5 things you can SEE
4 things you can TOUCH
3 things you can HEAR
2 things you can SMELL
1 thing you can TASTE

Take slow, deep breaths. You've got this. 🌸`
        };

        for (const [topic, response] of Object.entries(topics)) {
            if (lower.includes(topic)) return response;
        }

        return `🌸 I hear you. Parenting is a journey, and you're doing your best.

I can help with:
• 🍼 Feeding guidance
• 😴 Sleep tips
• 😢 Understanding crying
• 📋 Daily routines
• 🌿 Sensory support
• 💙 Emotional wellbeing

What would you like to talk about? You're not alone. 💙`;
    }

    async isAvailable() {
        await this.initialize();
        return this.available && !this.fallbackMode;
    }
}

window.LocalLLMClient = LocalLLMClient;