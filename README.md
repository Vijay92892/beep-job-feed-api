# Beep Job Feed API

A Python-based job discovery application built with **FastAPI**, featuring a REST API and a responsive web frontend. It processes a dataset of 325 fictional job listings and supports searching and filtering by city, job title, and fresher eligibility.

**Selected Assignment Track:** Backend  
**Additional Implementation:** Frontend

## Live Demo

- **Frontend:** https://beep-job-feed-api-frontend.vercel.app/
- **Backend API:** https://beep-job-feed-api-coral.vercel.app/
- **API Documentation:** https://beep-job-feed-api-coral.vercel.app/docs
- **GitHub Repository:** https://github.com/Vijay92892/beep-job-feed-api

> **Note:** This project uses fictional job listings for demonstration and testing. It is not a live job marketplace.

## Features

### Backend
- City normalization and alias handling.
- Minimum experience extraction from experience ranges.
- Case-insensitive duplicate detection.
- Search jobs by city and partial job title.
- Filter fresher-friendly opportunities.
- Include experienced jobs when requested.
- Sort results by posting date (newest first).
- REST API with JSON responses.
- Query parameter validation and length limits.

### Frontend
- Responsive job discovery interface.
- Search by job title.
- Filter opportunities by city.
- Dynamic job listings from the FastAPI backend.
- Debounced search input.
- Request cancellation to avoid unnecessary overlapping requests.
- Safe rendering of API-provided text.

## Tech Stack

- **Backend:** Python, FastAPI, Uvicorn
- **Frontend:** HTML, CSS, JavaScript
- **Testing:** Pytest, FastAPI TestClient
- **Data:** JSON
- **Deployment:** Vercel

## Project Structure

```text
beep-job-feed-api/
├── data/
│   └── jobs.json
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
├── jobfeed/
│   ├── __init__.py
│   └── feed.py
├── tests/
│   ├── test_feed.py
│   └── test_api.py
├── app.py
├── ISSUE.md
├── NOTES.md
├── requirements.txt
├── requirements-dev.txt
├── .gitignore
└── README.md
```

## Installation

Clone the repository:

```bash
git clone https://github.com/Vijay92892/beep-job-feed-api.git
cd beep-job-feed-api
```

Create and activate a virtual environment:

```bash
python -m venv .venv
```

Windows PowerShell:

```powershell
.venv\Scripts\Activate.ps1
```

Install development dependencies:

```bash
pip install -r requirements-dev.txt
```

## Run the Backend

Start the FastAPI development server:

```bash
uvicorn app:app --reload
```

The API will be available at:

`http://127.0.0.1:8000`

Interactive API documentation:

`http://127.0.0.1:8000/docs`

## Run the Frontend

1. Open the project in VS Code.
2. Install the Live Server extension if it is not already installed.
3. Open `frontend/index.html`.
4. Right-click and select **Open with Live Server**.

The frontend uses the local API at:

`http://127.0.0.1:8000`

Start the backend before opening the frontend.

## API Documentation

### Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | API health check |
| GET | `/jobs` | Retrieve and filter job listings |

### Query Parameters

| Parameter | Type | Default | Description |
|---|---|---|---|
| `city` | String | None | Filter jobs by city |
| `q` | String | None | Search by partial job title |
| `fresher_only` | Boolean | `true` | Include only fresher-friendly jobs when enabled |

**Example requests:**

```text
GET /jobs
GET /jobs?city=Pune
GET /jobs?q=Data%20Analyst
GET /jobs?city=Bengaluru&fresher_only=true
GET /jobs?fresher_only=false
```

## Run Tests

Run the automated test suite:

```bash
python -m pytest -v
```

The tests cover job filtering, city normalization, experience parsing, duplicate detection, and API endpoints.

## Implementation Notes

See [NOTES.md](NOTES.md) for a summary of implementation decisions and fixes.

