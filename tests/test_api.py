
from fastapi.testclient import TestClient

from app import app

client = TestClient(app)


def test_home_endpoint():
    response = client.get("/")

    assert response.status_code == 200
    assert response.json() == {
        "message": "Beep Job Feed API is running"
    }


def test_jobs_endpoint():
    response = client.get("/jobs")

    assert response.status_code == 200
    assert isinstance(response.json(), list)


def test_city_and_role_filter():
    response = client.get(
        "/jobs",
        params={
            "city": "Pune",
            "q": "analyst",
            "fresher_only": True
        }
    )

    assert response.status_code == 200

    jobs = response.json()

    assert len(jobs) == 1
    assert jobs[0]["title"] == "Data Analyst"
    assert jobs[0]["city"] == "Pune"


def test_experienced_jobs_are_included():
    response = client.get(
        "/jobs",
        params={
            "city": "Pune",
            "q": "analyst",
            "fresher_only": False
        }
    )

    assert response.status_code == 200

    jobs = response.json()

    assert len(jobs) == 3
    assert any(job["experience"] == "5+ years" for job in jobs)


def test_whitespace_search_is_ignored():
    response = client.get(
        "/jobs",
        params={"q": "   ", "fresher_only": True}
    )

    assert response.status_code == 200

    jobs = response.json()
    assert len(jobs) > 0