import os
import uuid

# These must be set BEFORE the app is imported, because config.py reads them at import time.
os.environ.setdefault("SECRET_KEY", "test-secret-key")
os.environ["DATABASE_URL"] = "sqlite:///./test_reflect.db"
os.environ["APP_TIMEZONE"] = "Asia/Kolkata"

# Start every run with a fresh test database.
if os.path.exists("test_reflect.db"):
    os.remove("test_reflect.db")

import pytest
from fastapi.testclient import TestClient


@pytest.fixture(scope="session")
def client():
    from main import app
    from database import engine

    with TestClient(app) as c:
        yield c

    engine.dispose()
    try:
        os.remove("test_reflect.db")
    except OSError:
        pass


@pytest.fixture(autouse=True)
def fake_emotion(monkeypatch):
    """Replace the real ML model with a stub so tests are fast and need no download."""
    stub = lambda text: {
        "primary_emotion": "joy",
        "confidence": 0.9,
        "secondary_emotion": "neutral",
        "secondary_confidence": 0.05,
        "all_emotions": {"joy": 0.9, "neutral": 0.05},
        "recommendation": "",
    }
    monkeypatch.setattr("routes.journal_routes.analyze_emotion", stub)


def _signup(client):
    name = uuid.uuid4().hex[:8]
    r = client.post(
        "/auth/signup",
        json={"username": name, "email": f"{name}@test.com", "password": "pass1234"},
    )
    assert r.status_code == 201
    return {"Authorization": f"Bearer {r.json()['access_token']}"}


@pytest.fixture
def auth(client):
    return _signup(client)


@pytest.fixture
def auth_b(client):
    return _signup(client)