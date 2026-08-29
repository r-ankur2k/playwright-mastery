<div align="center">

# 🎭 Playwright Mastery (Vibe Coded Website)

### From Basics to Advanced — A Complete 463-Topic Interactive Guide

[![Topics](https://img.shields.io/badge/topics-463-brightgreen)](#-sections)
[![Sections](https://img.shields.io/badge/sections-15-blue)](#-sections)
[![License](https://img.shields.io/badge/license-MIT-yellow)](#-license)
[![Made with ❤️](https://img.shields.io/badge/made%20with-%E2%9D%A4%EF%B8%8F-red)](#)

**🌐 [Live Website](https://r-ankur2k.github.io/playwright-mastery/)**

</div>

---

## ✨ Overview

**Playwright Mastery** is a fully interactive, self-contained study guide for **[Playwright](https://playwright.dev)** — Microsoft's modern end-to-end testing framework. Whether you're brand new to automation or preparing for a senior-level interview, this guide delivers **463 detailed topics** spanning fundamentals, advanced architecture, and expert interview preparation.

> 💡 **Just open `index.html` in your browser — no build step, no dependencies, no server required.**

---

## 🗺️ Sections

| Section | Focus | Topics |
|:-------:|-------|:------:|
| **s1** | Fundamentals | 32 |
| **s2** | Interactions | 26 |
| **s3** | Test Runner | 22 |
| **s4** | Architecture | 19 |
| **s5** | Network & API | 22 |
| **s6** | Visual & A11y | 15 |
| **s7** | Mobile | 15 |
| **s8** | Authentication | 14 |
| **s9** | Debugging | 13 |
| **s10** | Advanced | 21 |
| **s11** | Test Types | 13 |
| **s12** | Integrations | 14 |
| **s13** | Expert | 17 |
| **s14** | 💼 Interview Q&As | 200 |
| **s15** | 📋 Reference Cheat Sheets | 20 |
| | **Total** | **463** |

---

## 🧠 What Makes This Guide Unique

Each topic card is structured around three color-coded pillars designed for real engineering comprehension:

<div align="center">

| 🟣 **WHY** | 🟪 **HOW** | 🩷 **WHEN** |
|:----------:|:----------:|:-----------:|
| Production context, trade-offs, & architecture reasoning | Implementation mechanics & syntax patterns | Trigger conditions & real-world use-cases |

</div>

> 🚫 **No one-liners.** Every section is a multi-sentence, detailed explanation grounded in production engineering concerns — flakiness, execution speed, debugging overhead, and CI scaling.

---

## 🚀 Getting Started

🌐 **Try it live**: [https://r-ankur2k.github.io/playwright-mastery/](https://r-ankur2k.github.io/playwright-mastery/)

Or run it locally:

```bash
# Clone the repository
git clone https://github.com/r-ankur2k/playwright-mastery.git

# Open the interactive guide
cd playwright-mastery
start index.html        # Windows
open index.html         # macOS
```

### Keyboard Shortcut
> 🎹 Toggle the floating sidebar navigation with **`Ctrl+B`** (Windows/Linux) or **`Cmd+B`** (macOS).

---

## 📁 Project Structure

```
playwright-mastery/
├── index.html              # Single-page interactive viewer
├── styles.css              # Styling & visual design (792 lines)
├── app.js                  # Main application logic
├── app-full.js             # Bundled full app
├── data.js                 # Primary dataset (463 topics, loaded by index.html)
├── data/                   # Sectioned data files
│   ├── _schema.js
│   ├── s1-fundamentals.js  ...  s15-reference.js
├── generate-data.js        # Data generation script
├── split-data-to-sections.js
└── README.md
```

---

## 🛠️ Customization

Want to add your own topics? Each section file in `data/` follows a consistent schema (see `data/_schema.js`). Drop a new topic object in, save, and refresh — the live app picks it up instantly.

---

## 📜 License

This project is released under the **MIT License**. Feel free to use, modify, and share it for personal or commercial learning.

---

<div align="center">

### ⭐ If this guide helped you, consider leaving a star!

**Happy Testing!** 🎭✨

</div>
