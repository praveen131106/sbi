# ✨ SBI SmartAgent

**A UI prototype for an AI banking assistant.**

*Built for the SBI Hackathon @ GFF 2026*

---

> Student hackathon prototype. Not an official SBI product and not connected to any bank.

## 🚀 Overview

SBI SmartAgent is a **clickable front-end prototype** of an AI banking assistant. It shows how a customer would chat with an assistant, see spending, get fraud alerts, compare loans and track savings goals in one mobile app.

## What works today

| Part | Status |
|---|---|
| 12 mobile screens: login, home, chat, voice, spending, fraud alerts, loans, investments, goals, notifications, profile, splash | **Built** in React |
| Navigation, tabs and chat input | **Built** |
| Balances, transactions, offers and alerts | **Sample data** written in the code |
| Chat replies and voice transcript | **Scripted**: no AI model is called |
| Login | **Visual only**: every button opens the app |
| Backend, AI agents, payments | **Not built yet** (design below) |

## Planned architecture

These parts were proposed for the hackathon and are not in this repository:

- **Agents:** budgeting advice, fraud alerts, voice banking, bill payment, loan matching, and handoff to a human
- **Backend:** FastAPI with PostgreSQL
- **AI:** a tool-calling LLM that must ask for confirmation before any payment

## 💻 Technology

React 19, Vite, plain CSS. Linted with oxlint.

## 🛠️ Running Locally

1.  Clone the repository:
    ```bash
    git clone https://github.com/praveen131106/sbi.git
    ```
2.  Navigate to the project directory:
    ```bash
    cd sbi
    ```
3.  Install dependencies:
    ```bash
    npm install
    ```
4.  Start the development server:
    ```bash
    npm run dev
    ```

## 👨‍💻 Author

**Praveen Kumar Nayak**
*RGUKT Nuzvid Electronics and Communication Engineering*
