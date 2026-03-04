# NexusHub Setup

## Prerequisites
- Node.js 18+, Python 3.10+, [Ollama](https://ollama.ai) installed

## 1. Backend
```bash
cd backend
pip install -r requirements.txt
python app.py          # auto-seeds DB on first run → http://localhost:5000
```

## 2. Frontend
```bash
cd frontend
npm install
npm run dev            # → http://localhost:5173
```

## 3. Ollama (AI Chat)
```bash
ollama pull llama3.2   # or any model you have
ollama serve           # runs on :11434 by default
```

## 4. Build for Production
```bash
cd frontend && npm run build   # outputs to dist/
```

## Config
| Env Var | Default | Purpose |
|---|---|---|
| `OLLAMA_URL` | `http://localhost:11434` | Ollama endpoint |
| `OLLAMA_MODEL` | `llama3.2` | Model name |

## Structure
```
nexus-hub/
├── backend/      Flask API + SQLite DB
└── frontend/     React TypeScript PWA (Vite)
```
