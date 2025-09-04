# 🔵 Focus Bubble (Built for UTD Students) – AI-Enhanced Focus & Productivity Chrome Extension

IN THE VERY INTIAL STAGES: what is coming for utd students?
1.GPT-4 or Claude-powered dynamic nudges based on your goals
2. Blackboard/Canvas calendar parsing (auto-detect assignment deadlines)
3.Machine learning to detect personal distraction patterns
4.Focus analytics dashboard


Focus Bubble is a Chrome extension designed to help students and professionals stay distraction-free, manage their time, and remain aligned with their daily goals. Built with behavior-aware logic and AI-inspired nudges, it detects when you're drifting off-task and gently brings your attention back to what matters.

---

## ✨ Features

- 🎯 **Daily Goal Tracker** – Set and display your main focus for the day
- ⏱ **Pomodoro Timer** – Run structured 25-minute work sessions with reset control
- 🚫 **Focus Mode Toggle** – Enable distraction detection and motivational overlays
- 🤖 **AI-Based Nudging System** – Smartly detects distraction patterns and interrupts them
- 🌐 **Live DOM Monitoring** – Tracks URLs and webpage content in real time

---

## 💻 Technologies Used

- **JavaScript (ES6+)**
- **HTML5 / CSS3**
- **Chrome APIs (Manifest V3, Tabs, Storage, Content Scripts)**
- **Modular JS Structure**: `popup.js`, `background.js`, `content.js`

---

## 🧠 How It Uses AI

Focus Bubble simulates intelligent assistant behavior by applying AI-style techniques:

| Feature | AI Logic |
|--------|----------|
| **DOM Scraping + URL Pattern Matching** | Monitors user tabs to detect distractions (e.g. YouTube, Reddit) based on current behavior and open websites |
| **Goal-Contextual Nudges** | Generates motivational prompts when off-task behavior is detected during “Focus Mode” |
| **Timing-Aware Interventions** | Reacts in real-time to trigger nudges when focus breaks are likely (e.g., mid-session browsing shifts) |

> These techniques simulate intelligent behavior and set the foundation for future LLM integration (GPT-4, Claude, etc.) for dynamic nudge generation and usage analytics.

---

## 🛠 Installation

1. Clone the repo:

```bash
git clone https://github.com/aos-dev777/focus-bubble.git
