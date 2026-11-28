
import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from starlette.middleware.sessions import SessionMiddleware

from app.database.db import initialize_database
from app.routers import auth, complaints

app = FastAPI(
    title="SunoSeva API",
    description="Voice-first civic complaint platform",
    version="1.0.0"
)

app.add_middleware(
    SessionMiddleware,
    secret_key=os.getenv("SESSION_SECRET", "dev-only-change-this"),
    same_site="lax",
    https_only=os.getenv("COOKIE_SECURE", "false").lower() == "true"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "http://localhost:5174",
        "http://127.0.0.1:5174"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)

@app.on_event("startup")
def startup():
    initialize_database()

app.include_router(auth.router)
app.include_router(complaints.router)


@app.get("/api/health")
def health():
    return {"status": "healthy", "app": "SunoSeva"}


@app.get("/")
def root():
    return {"message": "Welcome to SunoSeva API"}
