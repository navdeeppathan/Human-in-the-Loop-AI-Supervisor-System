# Human-in-the-Loop AI Supervisor System

This full-stack system simulates an **AI receptionist** that can:

- Answer customer questions automatically.
- Escalate to a human supervisor when it doesn’t know.
- Learn from supervisor answers automatically.
- Maintain a growing knowledge base.

---

## Tech Stack

| Layer        | Technology                  | Description                                                                 |
| ------------ | --------------------------- | --------------------------------------------------------------------------- |
| **Frontend** | React + Vite + TailwindCSS  | Supervisor dashboard (Pending requests + Knowledge base)                    |
| **Backend**  | Node.js + Express + MongoDB | API for Help Requests, Knowledge Base, Supervisor responses                 |
| **AI Agent** | Python + Flask              | Simulates AI receptionist — queries knowledge, escalates, receives webhooks |

---

## System Architecture

Customer → AI Agent (Flask)
├─ knows answer → replies immediately
└─ unknown → creates Help Request via Backend

Backend (Node + MongoDB)
├─ stores Help Requests (Pending / Resolved / Unresolved)
├─ stores Knowledge Base
└─ notifies AI Agent via webhook when supervisor replies

Supervisor (Frontend React UI)
├─ views pending requests
├─ sends replies
└─ updates knowledge base

---

## 🧠 Features

**AI Escalation Flow**

- AI receives “call”
- Checks local knowledge base (via backend)
- If unknown → creates Help Request
- Backend notifies supervisor (UI)
- Supervisor replies → Backend updates DB and notifies AI agent
- AI “texts” customer with the learned answer

  **Supervisor Dashboard**

- View and respond to pending help requests
- Add / update knowledge entries

**Knowledge Base**

- Stores learned answers from supervisors
- Used by AI to automatically answer future queries

---

## Prerequisites

- **Node.js 18+**
- **Python 3.10+**
- **MongoDB** (local or cloud e.g. MongoDB Atlas)
- **Git** for version control

---

## Setup Instructions

### Clone the repository

```bash
git clone https://github.com/<your-username>/Human-in-the-Loop-AI-Supervisor-System.git
cd Human-in-the-Loop-AI-Supervisor-System

-------------------------------------
Backend Setup (/backend)

Folder: backend

cd backend
npm install
cp .env.example .env


Configure .env

PORT=4000
MONGO_URI=mongodb://localhost:27017/hitl_db
AI_AGENT_WEBHOOK=http://localhost:9000/webhook
HELP_REQUEST_TIMEOUT_MINUTES=10

Run backend

npm run dev
or
npm start

Server runs at: http://localhost:4000


---------------------------------------
Frontend Setup (/frontend)
Folder: frontend
cd frontend
npm install

Optional .env
VITE_API_BASE=http://localhost:4000


Run frontend
npm run dev
UI runs at: http://localhost:5173

---------------------------------------
AI Agent Setup (/ai-agent)
cd ../ai-agent
python -m venv .venv
.\.venv\Scripts\activate        # on Windows
# OR: source .venv/bin/activate  # on macOS/Linux

python -m pip install flask requests python-dotenv


Create .env
FLASK_PORT=9000
BACKEND_BASE=http://localhost:4000
AI_AGENT_ID=python-agent-1


Run agent
python app.py

Agent runs at: http://localhost:9000


End-to-End Flow

Start all three services:

Backend → http://localhost:4000

Frontend → http://localhost:5173

AI Agent → http://localhost:9000



Simulate a customer call:

curl -X POST http://localhost:9000/call \
  -H "Content-Type: application/json" \
  -d '{"phone":"+911234567890","question":"Do you offer hair coloring?"}'




Check Supervisor UI → Pending Requests

The question appears in the pending list.

Supervisor replies via UI

Backend marks request as resolved.

Backend notifies AI agent via webhook.

AI agent logs:

[ai-followup] Texted +911234567890: Yes, we provide hair coloring services.


Learned Answers page

The question and answer are now saved for future use.

-----------------------------------------------------------------------
Folder Structure

Human-in-the-Loop-AI-Supervisor-System/
├─ backend/          # Node.js + Express + MongoDB
│  ├─ src/
│  ├─ .env
│  └─ server.js
│
├─ frontend/         # React + Vite + Tailwind
│  ├─ src/
│  ├─ .env
│  └─ vite.config.js
│
└─ ai-agent/         # Python + Flask AI Agent
   ├─ app.py
   ├─ .env



Example Data Flow

Caller: “Do you offer hair coloring?”
↓
AI Agent → checks knowledge base (none found)
↓
AI Agent → POST /api/help-requests
↓
Backend → stores request & notifies supervisor
↓
Supervisor → answers via Frontend UI
↓
Backend → POST /webhook to AI Agent
↓
AI Agent → “Texted +911234567890: Yes, we offer hair coloring.”
↓
Backend → saves to Knowledge Base
```
