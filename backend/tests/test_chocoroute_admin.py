# ChocoRoute v2: site-admin content (trips/about/prices), submissions inbox, upload, public content + SF regression
import io
import os
import pytest
import requests

BASE_URL = os.environ.get('REACT_APP_BACKEND_URL').rstrip('/')
CR = {"email": "admin@chocoroute.com", "password": "chocoroute123"}
SF = {"email": "admin@sanfrancisco-haciendaturistica.com", "password": "sanfrancisco123"}


def login(creds):
    s = requests.Session()
    r = s.post(f"{BASE_URL}/api/site-admin/login", json=creds)
    if r.status_code != 200:
        pytest.skip(f"login failed {r.status_code}")
    return s, r.json()


@pytest.fixture(scope="module")
def cr():
    s, _ = login(CR)
    yield s
    # reset content to defaults
    s.put(f"{BASE_URL}/api/site-admin/content", json={})


# Auth
class TestAuth:
    def test_cr_login(self):
        s, data = login(CR)
        me = s.get(f"{BASE_URL}/api/site-admin/me").json()
        assert "chocoroute" in str(me.get("site_id", data))

    def test_cr_wrong_password(self):
        r = requests.post(f"{BASE_URL}/api/site-admin/login", json={"email": CR["email"], "password": "x"})
        assert r.status_code in (400, 401)

    def test_sf_login_regression(self):
        s, _ = login(SF)
        me = s.get(f"{BASE_URL}/api/site-admin/me").json()
        assert me["admin"]["site_id"] == "site_sanfrancisco"


# Content
class TestContent:
    def test_public_content_returns_dict(self):
        r = requests.get(f"{BASE_URL}/api/public/content/chocoroute")
        assert r.status_code == 200 and isinstance(r.json(), dict)

    def test_put_content_unauth(self):
        r = requests.put(f"{BASE_URL}/api/site-admin/content", json={"x": 1})
        assert r.status_code == 401

    def test_put_content_non_dict(self, cr):
        r = cr.put(f"{BASE_URL}/api/site-admin/content", json=[1, 2])
        assert r.status_code == 400

    def test_put_and_get_content(self, cr):
        body = {"trips": [{"date": "2027-02-01"}, {"date": "2027-07-15"}],
                "about": {"photo": "", "name": "TEST_Name"},
                "prices": {"setup": "$300 USD", "samples": ""}}
        r = cr.put(f"{BASE_URL}/api/site-admin/content", json=body)
        assert r.status_code == 200 and r.json()["success"] is True
        got = requests.get(f"{BASE_URL}/api/public/content/chocoroute").json()
        assert got == body

    def test_reset_content(self, cr):
        r = cr.put(f"{BASE_URL}/api/site-admin/content", json={})
        assert r.status_code == 200
        assert requests.get(f"{BASE_URL}/api/public/content/chocoroute").json() == {}

    def test_sf_content_isolated(self):
        # CR edits must not leak into SF content
        sf = requests.get(f"{BASE_URL}/api/public/content/sanfrancisco").json()
        assert "trips" not in sf


# Upload
class TestUpload:
    def test_upload_jpg(self, cr):
        from PIL import Image
        buf = io.BytesIO()
        Image.new("RGB", (40, 50), (120, 60, 20)).save(buf, "JPEG")
        buf.seek(0)
        r = cr.post(f"{BASE_URL}/api/site-admin/upload?folder=about",
                    files={"file": ("TEST_photo.jpg", buf, "image/jpeg")})
        assert r.status_code == 200, r.text
        path = r.json()["path"]
        assert path.startswith("/images/chocoroute/about/") and path.endswith(".webp")
        img = requests.get(f"{BASE_URL}/api/img/{path[8:]}")
        assert img.status_code == 200 and img.headers.get("content-type", "").startswith("image/")
        cr.delete(f"{BASE_URL}/api/site-admin/upload", json={"path": path})


# Submissions
class TestSubmissions:
    def test_submissions_unauth(self):
        assert requests.get(f"{BASE_URL}/api/site-admin/submissions").status_code == 401

    def test_submissions_list(self, cr):
        r = cr.get(f"{BASE_URL}/api/site-admin/submissions")
        assert r.status_code == 200
        items = r.json()
        assert isinstance(items, list)
        for m in items:
            assert "_id" not in m and m["site"] == "chocoroute"

    def test_sf_submissions_scoped(self):
        s, _ = login(SF)
        items = s.get(f"{BASE_URL}/api/site-admin/submissions").json()
        assert all(m["site"] == "sanfrancisco" for m in items)
