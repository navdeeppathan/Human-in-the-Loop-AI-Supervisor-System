---

## 💻 `frontend/README.md`
```markdown
# HITL Supervisor Frontend (React + Vite + Tailwind)

This is the simple web dashboard for **supervisors** to:
- View pending help requests
- Submit answers
- View learned knowledge base entries

---

## 🧩 Features

- Built with **React 18 + Vite + Tailwind CSS**
- Communicates with backend via REST API (`/api/help-requests`, `/api/knowledge`)
- Supports:
  - Pending requests list
  - Reply modal
  - Learned answers list + add/update

---

## ⚙️ Requirements

- Node.js 18+
- Backend running (default: `http://localhost:4000`)

---

## 🚀 Setup

1. **Create project**
   ```bash
   cd "C:\Human-in-the-Loop AI Supervisor System\frontend"
   npm create vite@latest frontend -- --template react
   cd frontend
   npm install
   ```
