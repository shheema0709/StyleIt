# StyleIt Python AI Backend (Scaffold)

This folder contains the FastAPI scaffold for integrating future Python AI/ML outfit recommendation models (such as visual embeddings, weather APIs, or LLM personal styling reasoning) with the StyleIt React frontend.

## Run Locally

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

The Vite frontend (`vite.config.js`) is already configured to proxy `/api/*` requests to `http://127.0.0.1:8000`.
