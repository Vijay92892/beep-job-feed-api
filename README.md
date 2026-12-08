# Beep Job Feed API

A Python-based job feed backend built using **FastAPI**. It processes a dataset of 325 fictional job listings and provides APIs to search and filter jobs by city, job title, and fresher eligibility.

## Features

- City normalization and alias handling.
- Minimum experience extraction from experience ranges.
- Case-insensitive duplicate detection.
- Search jobs by city.
- Search jobs using partial job-title matching.
- Filter fresher-friendly opportunities.
- Include experienced jobs when requested.
- Sort results by posting date (newest first).
- REST API with JSON responses.

## Tech Stack

- Python
- FastAPI
- Uvicorn
- Pytest

## Project Structure

```text
job-feed-starter/
├── data/
│   └── jobs.json
├── jobfeed/
│   ├── __init__.py
│   └── feed.py
├── tests/
│   ├── test_feed.py
│   └── test_api.py
├── app.py
├── requirements.txt
├── notes.md
└── README.md
```

## Installation

Clone the repository:

```bash
git clone <YOUR_GITHUB_REPOSITORY_URL>
cd job-feed-starter
```

Create and activate a virtual environment:

```bash
python -m venv .venv
```

Windows PowerShell:

```powershell
.venv\Scripts\Activate.ps1
```

Install dependencies:

```bash
pip install -r requirements.txt
```

## Run the API

Start the development server:

```bash
uvicorn app:app --reload
```

The API will be available at:

`http://127.0.0.1:8000`

Interactive API documentation:

`http://127.0.0.1:8000/docs`

## API Endpoints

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

### Example Requests

Get all fresher-friendly jobs:

```http
GET /jobs
```

Filter jobs by city:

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

## Notes

Implementation decisions and changes are documented in `notes.md`.

The supplied fictional dataset and original test files are retained.