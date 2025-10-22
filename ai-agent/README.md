# AI Agent (Python) — Human-in-the-Loop Supervisor System

This service simulates the AI receptionist that receives customer calls, checks its knowledge base, and escalates to a human supervisor if needed.

It communicates with the Node.js backend via REST APIs and receives supervisor answers via webhook.

---

## 🧩 Features

- Simulates an AI that can:
  - Receive incoming "calls" (via HTTP)
  - Look up known answers in the knowledge base
  - Create help requests in the backend when it doesn't know
  - Receive supervisor answers (via webhook) and text the customer back (simulated)
- Uses **Flask** for HTTP handling
- Uses **requests** to call backend endpoints
- Reads environment variables via **python-dotenv**

---

## ⚙️ Requirements

- Python 3.10+
- Backend service running (default: `http://localhost:4000`)

---

## 🚀 Setup

1. **Create a virtual environment**
   python -m venv .venv
   .\.venv\Scripts\activate

2. **Install dependencies**
   python -m pip install flask requests python-dotenv

3. **Create .env file**

FLASK_PORT=9000
BACKEND_BASE=http://localhost:4000
AI_AGENT_ID=python-agent-1

4. **Run the app**
   python app.py

**Simulate a call:**
curl -X POST http://localhost:9000/call -H "Content-Type: application/json" -d '{"phone":"+911234567890","question":"Do you offer hair coloring?"}'

5. **Future Improvements**

Integrate with LiveKit SDK for real voice calls

Use embeddings (OpenAI) for fuzzy question matching

Add logging, retry, and persistent storage for AI history
