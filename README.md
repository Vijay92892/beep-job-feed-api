# Beep Job Feed API

A Python-based job discovery application built with **FastAPI**, featuring a REST API and a responsive web frontend. It processes a dataset of 325 fictional job listings and supports searching and filtering by city, job title, and fresher eligibility.

**Selected Assignment Track:** Backend  
**Additional Implementation:** Frontend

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

Open the project in VS Code.

1. Install the Live Server extension if it is not already installed.
2. Open `frontend/index.html`.
3. Right-click and select **Open with Live Server**.

The frontend uses the local API at:

`http://127.0.0.1:8000`

Start the backend before opening the frontend.

## API Documentation

### Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | API health check |
| GET | `/jobs` | Retrieve and filter jobs |

### Query Parameters

| Parameter | Description | Default |
|---|---|---|
| `city` | Filter jobs by city | None |
| `q` | Search within job titles | None |
| `fresher_only` | Include only fresher-friendly jobs | `true` |

Input limits:
- `city`: maximum 80 characters.
- `q`: maximum 100 characters.

### Example Requests

Get all fresher-friendly jobs:

```http
GET /jobs
```

Filter by city:

```http
GET /jobs?city=Pune
```

Search for analyst jobs:

```http
GET /jobs?q=analyst
```

Combine city and role filters:

```http
GET /jobs?city=Pune&q=analyst
```

Include experienced jobs:

```http
GET /jobs?fresher_only=false
```

Results are returned as JSON and sorted by posting date in descending order.

## Run Tests

Execute the complete test suite:

```bash
python -m pytest -v
```

The test suite includes the original feed tests and additional API tests.

## Implementation Notes

See [`NOTES.md`](NOTES.md) for implementation decisions and changes.

The supplied fictional dataset and original test files have been retained.

## Repository

[Beep Job Feed API — GitHub](https://github.com/Vijay92892/beep-job-feed-api)
