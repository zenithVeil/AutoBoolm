// ========================================
// AutiBloom - Privacy & Anonymization Engine
// Protecting sensitive parent & baby data
// ========================================

class PrivacyEngine {
    constructor() {
        this.userMapping = new Map();
        this.auditLogs = [];
        this.sessionId = 'session_' + Date.now();
        this.piiPatterns = this.loadPIIPatterns();
        console.log('🔐 Privacy Engine initialized');
    }

    loadPIIPatterns() {
        return {
            names: {
                patterns: [
                    /\b[A-Z][a-z]+ [A-Z][a-z]+\b/g,
                    /\b[A-Z][a-z]+\b/g,
                ],
                replacement: '[NAME]',
                sensitivity: 'high'
            },
            email: {
                patterns: [
                    /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/g
                ],
                replacement: '[EMAIL]',
                sensitivity: 'high'
            },
            phone: {
                patterns: [
                    /\b\d{3}[-.]?\d{3}[-.]?\d{4}\b/g,
                    /\b\d{10}\b/g,
                    /\b\(\d{3}\)\s?\d{3}-\d{4}\b/g
                ],
                replacement: '[PHONE]',
                sensitivity: 'high'
            },
            baby: {
                patterns: [
                    /\b(?:baby|child|son|daughter|toddler|infant|newborn)\s+[A-Z][a-z]+\b/gi,
                    /\b[0-9]+\s+(?:week|month|year)s?\s+old\b/gi,
                ],
                replacement: '[BABY]',
                sensitivity: 'high'
            },
            dates: {
                patterns: [
                    /\b\d{1,2}[/-]\d{1,2}[/-]\d{2,4}\b/g,
                    /\b(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\s+\d{1,2},?\s+\d{4}\b/g,
                ],
                replacement: '[DATE]',
                sensitivity: 'medium'
            }
        };
    }

    async anonymize(text, userId = null) {
        if (!text) return text;
        
        let anonymized = text;
        const replacements = [];

        for (const [type, rule] of Object.entries(this.piiPatterns)) {
            for (const pattern of rule.patterns) {
                const matches = text.match(pattern) || [];
                for (const match of matches) {
                    if (match.length < 2) continue;
                    const placeholder = this.generatePlaceholder(type, match);
                    anonymized = anonymized.replace(match, placeholder);
                    replacements.push({
                        original: match,
                        placeholder: placeholder,
                        type: type,
                        sensitivity: rule.sensitivity
                    });
                }
            }
        }

        if (userId) {
            if (!this.userMapping.has(userId)) {
                this.userMapping.set(userId, []);
            }
            this.userMapping.get(userId).push(...replacements);
        }

        this.auditLog('anonymize', { 
            userId, 
            replacementCount: replacements.length
        });

        return anonymized;
    }

    generatePlaceholder(type, original) {
        const hash = this.hashString(original);
        return `[${type.toUpperCase()}_${hash.substring(0, 8)}]`;
    }

    hashString(str) {
        let hash = 0;
        for (let i = 0; i < str.length; i++) {
            const char = str.charCodeAt(i);
            hash = ((hash << 5) - hash) + char;
            hash = hash & hash;
        }
        return Math.abs(hash).toString(36);
    }

    async deanonymize(text, userId) {
        if (!text || !userId) return text;
        const replacements = this.userMapping.get(userId) || [];
        let deanonymized = text;
        for (const replacement of replacements) {
            deanonymized = deanonymized.replace(replacement.placeholder, replacement.original);
        }
        return deanonymized;
    }

    auditLog(action, data) {
        const log = {
            action,
            data,
            timestamp: new Date().toISOString(),
            sessionId: this.sessionId
        };
        this.auditLogs.push(log);
        try {
            const logs = JSON.parse(localStorage.getItem('autibloom_audit') || '[]');
            logs.push(log);
            if (logs.length > 100) logs.shift();
            localStorage.setItem('autibloom_audit', JSON.stringify(logs));
        } catch (e) {}
    }

    getConsentSettings(userId) {
        const key = `autibloom_consent_${userId}`;
        const stored = localStorage.getItem(key);
        if (stored) return JSON.parse(stored);
        return {
            storeConversations: true,
            allowAnonymizedAnalytics: false,
            allowCloudProcessing: false,
            allowVoiceData: true,
            dataRetentionDays: 30
        };
    }

    updateConsentSettings(userId, settings) {
        const key = `autibloom_consent_${userId}`;
        localStorage.setItem(key, JSON.stringify(settings));
        this.auditLog('consent_update', { userId, settings });
    }

    clearUserData(userId) {
        this.userMapping.delete(userId);
        localStorage.removeItem(`autibloom_consent_${userId}`);
        localStorage.removeItem(`autibloom_chat_${userId}`);
        this.auditLog('data_clear', { userId });
    }
}

window.PrivacyEngine = PrivacyEngine;