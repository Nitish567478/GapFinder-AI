# GapFinder AI

GapFinder AI helps students find learning gaps in their own study materials. Upload notes, a syllabus, or past papers, then use topic-focused quizzes, evidence-based feedback, and a personalized revision plan to decide what to study next.

## Features

- Student registration, sign-in, and a preloaded demo account
- PDF and TXT document upload with page-aware text extraction
- Topic mapping and past-paper topic analysis
- Source-grounded question generation and citations
- Quiz evaluation with Weak, Medium, Strong, and Not Assessed topic statuses
- Personalized revision plans that update after quiz attempts
- Saved student progress and learning analytics

## Technology

- Frontend: React, Vite, Tailwind CSS, React Router, Recharts
- Backend: FastAPI, SQLAlchemy, SQLite
- Retrieval: ChromaDB with a local TF-IDF fallback
- Document extraction: PyMuPDF
- Optional question generation and tutoring: Google Gemini

## Requirements

- Python 3.10 or later
- Node.js and npm
- A Gemini API key is optional; the application includes local fallback behavior

## Run locally

### Backend

In a terminal:

```powershell
cd backend
python -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
Copy-Item .env.example .env
```

Edit `backend/.env` and set a private, random `JWT_SECRET` with at least 32 characters. Add `GEMINI_API_KEY` if you want to enable Gemini-backed responses. On Render, set both values in the service's Environment settings; the backend will not start without a valid `JWT_SECRET`. Then start the API:

```powershell
python -m uvicorn app.main:app --host 127.0.0.1 --port 8000 --reload
```

The API documentation is available at [http://127.0.0.1:8000/docs](http://127.0.0.1:8000/docs).

### Frontend

In a second terminal:

```powershell
cd frontend
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

The local frontend uses Vite's proxy to reach `http://localhost:8000/api`. Production builds use the configured Render API URL. To use a different backend, set `VITE_API_BASE_URL` to its full API base URL, including `/api`, before building the frontend.

## Deploy the frontend to Vercel

1. Import the GitHub repository into Vercel.
2. Set the project root directory to `frontend`.
3. Use the Vite framework preset, build command `npm run build`, and output directory `dist`.
4. Deploy. The Vercel configuration includes a fallback for React Router routes such as `/login` and `/dashboard`.

The production frontend already connects to the Render API. Set `VITE_API_BASE_URL` in the Vercel project only if you want to use another backend.

## Demo account

- Email: `student@demo.com`
- Password: `demo123`

The demo account is created when the backend starts if it does not already exist. The bundled sample materials, topics, quiz results, gap report, and revision plan are added automatically when that account has no learning data. Existing demo learning data and all other student accounts are left unchanged.

To manually seed an empty demo account from `backend`, run:

```powershell
python -m app.seed_demo
```

## Checks

Run the frontend production build:

```powershell
cd frontend
npm run build
```

Run the backend API test script:

```powershell
cd backend
python test_api.py
```

## Local data and configuration

The backend stores the SQLite database, uploaded files, and vector data under `backend/storage/`. Local development data and a Render instance's temporary filesystem are not a durable backup. Configure persistent storage or a managed database and file store if student uploads and progress must survive service restarts. Keep this data and your `.env` file private; neither should be committed to source control.
