
from pathlib import Path

from fastapi import FastAPI
from jobfeed.feed import load, search

app = FastAPI(title="Beep Job Feed API")

DATA_PATH = Path(__file__).parent / "data" / "jobs.json"


@app.get("/")
def home():
    return {"message": "Beep Job Feed API is running"}


@app.get("/jobs")
def get_jobs(
    city: str | None = None,
    q: str | None = None,
    fresher_only: bool = True
):
    jobs = load(DATA_PATH)

    return search(
        jobs,
        city=city,
        role_contains=q,
        fresher_only=fresher_only
    )
