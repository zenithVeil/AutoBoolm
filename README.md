# 🌸 AutiBloom

**Gentle AI-powered support for autistic parents navigating baby care.**

[![Assistive Innovation Challenge](https://img.shields.io/badge/Assistive%20Innovation-Challenge-blue)](https://assistive-innovation-challenge.devpost.com/)
[![Privacy First](https://img.shields.io/badge/Privacy-First-green)](https://github.com/yourusername/AutiBloom)

---

## 🎯 What is AutiBloom?

AutiBloom is a **privacy-first, AI-powered companion** designed specifically for **autistic parents** caring for babies. It provides:

- 🍼 **Feeding guidance** with sensory-friendly tips
- 😴 **Sleep support** for baby and parent
- 😢 **Crying interpretation** and coping strategies
- 📋 **Daily routine planning** with visual schedules
- 🌿 **Sensory overload management** for parents
- 💙 **Emotional support** and grounding techniques

**All conversations stay on your device.** No data is stored in the cloud without your explicit consent.

---

## 🏗️ Architecture
┌─────────────────────────────────────────────────────┐
│ AutiBloom │
├─────────────────────────────────────────────────────┤
│ ┌─────────────────┐ ┌────────────────────────┐ │
│ │ User Interface │ │ Orchestrator Agent │ │
│ │ (Web/Mobile) │◄──►│ (Routes queries) │ │
│ └─────────────────┘ └──────────┬─────────────┘ │
│ │ │
│ ┌──────────────────────────────────┼─────────────┐ │
│ │ Local Secure Zone │ │ │
│ │ ┌────────────────┐ ┌─────────▼───────────┐ │ │
│ │ │ Privacy Engine │ │ Baby Care Agent │ │ │
│ │ │ (Anonymization)│ │ (Specialized) │ │ │
│ │ └────────────────┘ └─────────────────────┘ │ │
│ │ │ │
│ │ ┌────────────────┐ ┌─────────────────────┐ │ │
│ │ │ Local LLM │ │ Conversation │ │ │
│ │ │ (Ollama) │ │ Memory │ │ │
│ │ └────────────────┘ └─────────────────────┘ │ │
│ └───────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────┘

---

## 🛠️ Tech Stack

- **Frontend**: Vanilla HTML/CSS/JS
- **AI Engine**: Local LLM via Ollama (Llama 3 8B) with fallback
- **Privacy**: Local-only data storage, anonymization, encryption
- **Accessibility**: WCAG 2.1 AA compliant, voice support
- **PWA**: Works offline, installable on mobile

---

## 🚀 Quick Start

### 1. Clone the Repository
```bash
git clone https://github.com/yourusername/AutiBloom.git
cd AutiBloom