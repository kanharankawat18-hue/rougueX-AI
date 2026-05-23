# ⚡ RougueX AI

> Brutally honest. Internet-native. Zero corporate filter.

A Grok-style AI chat interface powered by **Groq API** (LLaMA 3.3 70B) with a Gen-Z Hinglish personality.

---

## 🚀 Deployment (Public — Sabke liye)

### Step 1 — GitHub pe push karo
```bash
git add .
git commit -m "RougueX AI initial"
git push
```

### Step 2 — Backend → Railway pe deploy karo (FREE)
1. [railway.app](https://railway.app) pe jao → GitHub se login karo
2. "New Project" → "Deploy from GitHub repo" → ye repo select karo
3. **Root Directory** set karo: `backend`
4. Environment Variables mein add karo:
   ```
   GROQ_API_KEY = your_groq_api_key_here
   ```
5. Deploy hone ke baad **URL copy karo** (jaise `https://roguex-backend.railway.app`)

### Step 3 — Frontend mein backend URL daalo
`frontend/index.html` mein ye line update karo:
```js
const BACKEND_URL = "https://roguex-backend.railway.app"; // apna Railway URL
```

### Step 4 — Frontend → Vercel pe deploy karo (FREE)
1. [vercel.com](https://vercel.com) pe jao → GitHub se login karo
2. "New Project" → ye repo import karo
3. **Root Directory** set karo: `frontend`
4. Deploy karo — link mil jaayega 🔥

---

## 🗂️ Project Structure
```
roguex-ai/
├── backend/
│   ├── server.js       ← Express + Groq API
│   ├── package.json
│   ├── Procfile        ← Railway ke liye
│   └── .env            ← API key (sirf local)
├── frontend/
│   └── index.html      ← Full chat UI (HTML/CSS/JS)
└── vercel.json         ← Vercel config
```

---

## 🎭 Modes
- **Default** — Full RougueX personality
- **💀 Toxic Mode** — More savage, heavy roasting
- **🗿 Sigma Mode** — Cold one-liners only
- **🌙 Philosophy Mode** — Deep existential energy
- **⚡ Coder Mode** — Dev humor, debugging sarcasm

---

## 🔥 Tech Stack
- **Frontend**: Vanilla HTML/CSS/JS — Vercel
- **Backend**: Node.js + Express — Railway
- **AI**: Groq API (LLaMA 3.3 70B) — Free tier
