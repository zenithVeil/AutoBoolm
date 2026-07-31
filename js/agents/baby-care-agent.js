// ========================================
// AutiBloom - Baby Care Agent
// Specialized support for autistic parents
// ========================================

class BabyCareAgent {
    constructor() {
        this.llm = new LocalLLMClient();
        this.privacy = new PrivacyEngine();
        this.memory = new ConversationMemory();
        this.knowledgeBase = this.loadKnowledgeBase();
        this.emergencyProtocols = this.loadEmergencyProtocols();
        console.log('👶 Baby Care Agent initialized');
    }

    loadKnowledgeBase() {
        return {
            feeding: {
                title: "🍼 Feeding Support",
                topics: {
                    breastfeeding: {
                        tips: [
                            "Find a comfortable, supported position",
                            "Use pillows to support your arms and baby",
                            "Latch: mouth wide open, nipple to roof of mouth",
                            "Feed on demand - watch for hunger cues",
                            "Switch sides to maintain supply"
                        ],
                        sensory_tips: [
                            "Use dim, soft lighting",
                            "Wear comfortable, non-restrictive clothing",
                            "Listen to calming music or white noise",
                            "Take deep breaths during feeding"
                        ]
                    },
                    bottle_feeding: {
                        tips: [
                            "Hold baby in semi-upright position",
                            "Tilt bottle so milk fills the nipple",
                            "Pace feeding: pause every 5-10 sucks",
                            "Burp halfway through and after"
                        ],
                        sensory_tips: [
                            "Use slow-flow nipples to reduce overwhelm",
                            "Warm milk to body temperature",
                            "Prepare bottles in advance when possible"
                        ]
                    },
                    solids: {
                        tips: [
                            "Start around 6 months when showing readiness",
                            "Begin with single-ingredient purees",
                            "Introduce one food at a time",
                            "Watch for allergic reactions"
                        ],
                        sensory_tips: [
                            "Use soft, non-slip bowls and spoons",
                            "Let baby touch and explore food",
                            "Prepare for mess - it's part of learning"
                        ]
                    }
                }
            },
            sleep: {
                title: "😴 Sleep Support",
                topics: {
                    baby_sleep: {
                        tips: [
                            "Follow sleep cues: yawning, rubbing eyes, fussiness",
                            "Create a calming, consistent bedtime routine",
                            "Use white noise or gentle lullabies",
                            "Keep room dark and cool (68-72°F)",
                            "Put baby down drowsy but awake"
                        ],
                        sensory_tips: [
                            "Use blackout curtains",
                            "Choose soft, breathable sleepwear",
                            "Use a sleep sack instead of blankets",
                            "Keep room quiet or use consistent white noise"
                        ]
                    },
                    parent_self_care: {
                        tips: [
                            "Sleep when baby sleeps (even short naps help)",
                            "Accept help from partners, family, or friends",
                            "Practice grounding before trying to sleep",
                            "Create a comfortable sleep environment for yourself"
                        ],
                        sensory_tips: [
                            "Use a weighted blanket if it helps",
                            "Wear comfortable sleepwear",
                            "Use earplugs or white noise for yourself"
                        ]
                    }
                }
            },
            crying: {
                title: "😢 Understanding Crying",
                topics: {
                    reasons: {
                        causes: [
                            "🍼 Hunger - rooting, sucking motions, fussing",
                            "😴 Tiredness - yawning, rubbing eyes, arching back",
                            "💧 Discomfort - wet diaper, too hot/cold, gas",
                            "🤗 Need comfort - wanting to be held, skin-to-skin",
                            "🎯 Overstimulation - too much noise, light, activity"
                        ]
                    },
                    coping: {
                        strategies: [
                            "Take a 5-minute break if feeling overwhelmed",
                            "Use noise-canceling headphones or earplugs",
                            "Place baby safely in crib and step away",
                            "Call a support person if needed",
                            "Remember: crying is communication, not failure"
                        ],
                        safe_steps: [
                            "1. Check basic needs (hunger, diaper, temperature)",
                            "2. Try comfort measures (rocking, swaddling, shushing)",
                            "3. If overwhelmed, place baby safely in crib",
                            "4. Take a moment to breathe and reset",
                            "5. Return to baby when feeling calmer"
                        ]
                    }
                }
            },
            routine: {
                title: "📋 Daily Routines",
                topics: {
                    newborn: {
                        title: "Newborn (0-3 months)",
                        schedule: [
                            "🌅 7:00 AM - Wake & Feed",
                            "🕐 8:30 AM - Wake window & Tummy time",
                            "💤 9:30 AM - Nap",
                            "🍼 11:00 AM - Feed",
                            "🎨 12:30 PM - Wake window & Play",
                            "💤 1:30 PM - Nap",
                            "🍼 3:00 PM - Feed",
                            "🎨 4:30 PM - Wake window & Play",
                            "💤 5:30 PM - Cat nap",
                            "🛁 7:00 PM - Feed & Bedtime routine",
                            "🌙 8:00 PM - Sleep"
                        ]
                    },
                    infant: {
                        title: "Infant (3-6 months)",
                        schedule: [
                            "🌅 7:00 AM - Wake & Feed",
                            "🎨 8:00 AM - Play & Tummy time",
                            "💤 9:30 AM - Morning nap",
                            "🍼 11:00 AM - Feed",
                            "🎨 12:00 PM - Play & Practice skills",
                            "💤 1:30 PM - Afternoon nap",
                            "🍼 3:30 PM - Feed",
                            "🎨 4:30 PM - Play & Outdoor time",
                            "🛁 6:00 PM - Bath & Bedtime routine",
                            "🍼 7:00 PM - Feed",
                            "🌙 7:30 PM - Sleep"
                        ]
                    }
                }
            },
            sensory: {
                title: "🌿 Sensory Support for Parents",
                topics: {
                    immediate: {
                        strategies: [
                            "🎧 Wear noise-reducing headphones or earplugs",
                            "💡 Use soft, dimmable lighting",
                            "🧘 Take 2-minute breathing breaks",
                            "🫂 Use a weighted blanket or lap pad",
                            "🌿 Step outside for fresh air if possible"
                        ]
                    },
                    long_term: {
                        strategies: [
                            "Create a sensory-friendly nursery",
                            "Build a support network of understanding people",
                            "Schedule regular breaks - even 5 minutes helps",
                            "Use visual schedules and reminders",
                            "Practice self-compassion - you're doing hard work"
                        ]
                    }
                }
            }
        };
    }

    loadEmergencyProtocols() {
        return {
            immediate_help: {
                title: "⚠️ Need Immediate Support?",
                steps: [
                    "If you're feeling overwhelmed, follow these steps:",
                    "",
                    "1️⃣ Place baby safely in their crib or bassinet",
                    "2️⃣ Step into another room for 5 minutes",
                    "3️⃣ Take deep breaths (inhale 4, hold 4, exhale 4)",
                    "4️⃣ Use grounding techniques (5-4-3-2-1)",
                    "5️⃣ Call a support person or crisis line if needed",
                    "6️⃣ Return to baby when you feel calmer"
                ],
                resources: [
                    "📞 Crisis Text Line: Text HOME to 741741",
                    "📞 Postpartum Support International: 1-800-944-4773",
                    "📞 National Parent Helpline: 1-855-427-2736",
                    "📞 Emergency Services: 911"
                ]
            }
        };
    }

    async process(input, userId) {
        console.log('👶 Baby Care Agent: Processing...');

        // Check for emergencies
        const emergency = this.detectEmergency(input);
        if (emergency) {
            return this.handleEmergency(emergency);
        }

        // Detect topic
        const { topic, category } = this.detectTopic(input);

        // Generate response
        let response = await this.generateResponse(input, topic, category);

        // Add practical strategies
        const strategies = this.getStrategies(topic, category);
        if (strategies) {
            response += '\n\n📋 **Practical Strategies:**\n' + strategies;
        }

        // Add sensory-friendly tips
        const sensoryTips = this.getSensoryTips(topic);
        if (sensoryTips) {
            response += '\n\n🌿 **Sensory-Friendly Tips for You:**\n' + sensoryTips;
        }

        // Store in memory
        this.memory.store(userId, {
            user: input,
            bot: response,
            topic: topic
        });

        return response;
    }

    detectEmergency(text) {
        const lowerText = text.toLowerCase();
        const emergencyKeywords = [
            'overwhelmed', 'can\'t do this', 'want to hurt',
            'crisis', 'emergency', 'need help now',
            'self harm', 'hurt myself'
        ];
        
        for (const keyword of emergencyKeywords) {
            if (lowerText.includes(keyword)) {
                return 'immediate_help';
            }
        }
        return null;
    }

    handleEmergency(type) {
        const protocol = this.emergencyProtocols[type];
        let response = `⚠️ **${protocol.title}**\n\n`;
        response += protocol.steps.join('\n');
        if (protocol.resources) {
            response += '\n\n📞 **Resources:**\n' + protocol.resources.join('\n');
        }
        return response;
    }

    detectTopic(text) {
        const lowerText = text.toLowerCase();
        const topics = {
            feeding: ['feed', 'hungry', 'milk', 'bottle', 'breast', 'eat', 'solids'],
            sleep: ['sleep', 'nap', 'tired', 'rest', 'bedtime', 'night'],
            crying: ['cry', 'fuss', 'upset', 'scream', 'colic'],
            routine: ['routine', 'schedule', 'daily', 'plan', 'structure'],
            sensory: ['sensory', 'overload', 'noise', 'lights', 'overwhelm']
        };

        let bestMatch = { topic: 'general', category: 'general' };

        for (const [topic, keywords] of Object.entries(topics)) {
            for (const keyword of keywords) {
                if (lowerText.includes(keyword)) {
                    bestMatch = { topic, category: 'general' };
                    break;
                }
            }
        }

        return bestMatch;
    }

    async generateResponse(input, topic, category) {
        const prompt = `You are AutiBloom, a gentle, supportive AI assistant for autistic parents caring for babies.

User's question: "${input}"

Provide an empathetic, practical, and clear response. Focus on:
1. Acknowledging the parent's effort and feelings
2. Offering practical strategies
3. Including sensory-friendly tips
4. Being warm and supportive

Format with clear sections and emojis for readability.`;

        try {
            const response = await this.llm.generate(prompt);
            return response || this.fallbackResponse(input, topic);
        } catch (e) {
            return this.fallbackResponse(input, topic);
        }
    }

    fallbackResponse(input, topic) {
        const topicData = this.knowledgeBase[topic];
        if (!topicData) {
            return `🌸 I'm here to help with your parenting journey.

I can support you with:
• 🍼 Feeding guidance
• 😴 Sleep tips
• 😢 Understanding crying
• 📋 Daily routines
• 🌿 Sensory support

What would you like to talk about? 💙`;
        }

        let response = `🌸 **${topicData.title}**\n\n`;
        
        // Get first category
        const firstCategory = Object.values(topicData.topics)[0];
        if (firstCategory && firstCategory.tips) {
            response += '**Tips:**\n';
            firstCategory.tips.forEach(tip => {
                response += `• ${tip}\n`;
            });
        }

        return response;
    }

    // ========================================
    // FIXED: getStrategies() - Properly returns strategies
    // ========================================
    getStrategies(topic, category) {
        const topicData = this.knowledgeBase[topic];
        if (!topicData) return null;
        
        // Get the first category data
        const data = Object.values(topicData.topics)[0];
        if (!data) return null;
        
        let strategies = '';
        
        // Add tips if they exist
        if (data.tips && data.tips.length > 0) {
            strategies += data.tips.slice(0, 4).map((tip, i) => `${i+1}. ${tip}`).join('\n');
        }
        
        // Add strategies if they exist
        if (data.strategies && data.strategies.length > 0) {
            strategies += '\n\n' + data.strategies.map(s => `• ${s}`).join('\n');
        }
        
        // Add safe steps if they exist
        if (data.safe_steps && data.safe_steps.length > 0) {
            strategies += '\n\n**Safe Steps:**\n' + data.safe_steps.map(s => `• ${s}`).join('\n');
        }
        
        // Add causes if they exist
        if (data.causes && data.causes.length > 0) {
            strategies += '\n\n**Common Causes:**\n' + data.causes.map(c => `• ${c}`).join('\n');
        }
        
        return strategies || null;
    }

    // ========================================
    // FIXED: getSensoryTips() - Properly returns sensory tips
    // ========================================
    getSensoryTips(topic) {
        const topicData = this.knowledgeBase[topic];
        if (!topicData) return null;
        
        // Check all topics for sensory tips
        for (const [key, data] of Object.entries(topicData.topics)) {
            if (data.sensory_tips && data.sensory_tips.length > 0) {
                return data.sensory_tips.map(tip => `• ${tip}`).join('\n');
            }
        }
        
        return null;
    }
}

window.BabyCareAgent = BabyCareAgent;