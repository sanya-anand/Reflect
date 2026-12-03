from datetime import date, datetime

from utils.timeutils import to_local


def test_duplicate_signup_rejected(client):
    body = {"username": "dupuser", "email": "dup@test.com", "password": "pass1234"}
    client.post("/auth/signup", json=body)
    assert client.post("/auth/signup", json=body).status_code == 400


def test_me_requires_auth(client):
    assert client.get("/auth/me").status_code in (401, 403)


def test_create_journal_gets_emotion(client, auth):
    r = client.post("/api/journals/", json={"title": "t", "content": "Great day"}, headers=auth)
    assert r.status_code == 201
    assert r.json()["emotion"] == "joy"


def test_blank_content_rejected(client, auth):
    r = client.post("/api/journals/", json={"content": "   "}, headers=auth)
    assert r.status_code == 422


def test_users_cannot_read_each_others_journals(client, auth, auth_b):
    jid = client.post("/api/journals/", json={"content": "private"}, headers=auth).json()["id"]
    assert client.get(f"/api/journals/{jid}", headers=auth).status_code == 200
    assert client.get(f"/api/journals/{jid}", headers=auth_b).status_code == 404


def test_stats_endpoint(client, auth):
    client.post("/api/journals/", json={"content": "hello"}, headers=auth)
    r = client.get("/api/analytics/stats", headers=auth)
    assert r.status_code == 200
    assert r.json()["total_entries"] == 1


def test_pdf_export_handles_unicode(client, auth):
    text = "It\u2019s a \u201ctest\u201d \u2014 with an em dash"
    client.post("/api/journals/", json={"content": text}, headers=auth)
    r = client.get("/api/export/pdf", headers=auth)
    assert r.status_code == 200
    assert r.content.startswith(b"%PDF")


def test_local_time_crosses_midnight():
    # 19:30 UTC on Dec 4 is 1:00 AM IST on Dec 5
    local = to_local(datetime(2026, 12, 4, 19, 30))
    assert local.date() == date(2026, 12, 5)
    assert local.hour == 1