from fastapi.middleware.cors import CORSMiddleware
from pathlib import Path

from fastapi import FastAPI, Query
from jobfeed.feed import load, search

app = FastAPI(title="Beep Job Feed API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://127.0.0.1:5500",
        "http://localhost:5500",
        "https://beep-job-feed-api-frontend.vercel.app"
    ],
    allow_credentials=False,
    allow_methods=["GET"],
    allow_headers=["Accept"],
)

DATA_PATH = Path(__file__).parent / "data" / "jobs.json"


@app.get("/")
def home():
    return {"message": "Beep Job Feed API is running"}


@app.get("/jobs")
def get_jobs(
    city: str | None = Query(default=None, max_length=80),
    q: str | None = Query(default=None, max_length=100),
    fresher_only: bool = True
):
    jobs = load(DATA_PATH)

    return search(
        jobs,
        city=city,
        role_contains=q,
        fresher_only=fresher_only
    )
