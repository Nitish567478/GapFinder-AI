from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .config import settings
from .database import engine, Base, SessionLocal
from .models import user, document, topic, quiz, revision_plan
from .routes import (
    auth, documents, topics, quizzes, gap_reports,
    revision_plans, progress, tutor
)
from .services.security import get_password_hash
from .seed_demo import seed_database

                        
Base.metadata.create_all(bind=engine)

def ensure_demo_user():
    db = SessionLocal()
    try:
        demo_email = "student@demo.com"
        demo_user = db.query(user.User).filter(user.User.email == demo_email).first()
        if not demo_user:
            demo_user = user.User(
                name="Alex Vance (Demo Student)",
                email=demo_email,
                password_hash=get_password_hash("demo123")
            )
            db.add(demo_user)
            db.commit()
            print("[Startup] Seeded demo user: student@demo.com / demo123")
    finally:
        db.close()

                                 
ensure_demo_user()

@asynccontextmanager
async def lifespan(app: FastAPI):
    ensure_demo_user()
    seed_database()
    yield

app = FastAPI(
    title=settings.PROJECT_NAME,
    version=settings.VERSION,
    description="GapFinder AI – Find What the Student Doesn't Know. Academic Diagnostic Learning Assistant.",
    lifespan=lifespan
)

                    
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

                             
app.include_router(auth.router, prefix="/api")
app.include_router(documents.router, prefix="/api")
app.include_router(topics.router, prefix="/api")
app.include_router(quizzes.router, prefix="/api")
app.include_router(gap_reports.router, prefix="/api")
app.include_router(revision_plans.router, prefix="/api")
app.include_router(progress.router, prefix="/api")
app.include_router(tutor.router, prefix="/api")

@app.get("/api/health")
def health_check():
    return {
        "status": "healthy",
        "service": settings.PROJECT_NAME,
        "version": settings.VERSION,
        "database": "sqlite_connected"
    }
