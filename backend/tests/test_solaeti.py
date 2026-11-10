# Solaeti Properties tenant: admin auth, properties content CRUD, upload, contact form + inbox, tenant isolation
import io
import os
import uuid
import pytest
import requests

BASE_URL = os.environ.get('REACT_APP_BACKEND_URL').rstrip('/')
SP = {"email": "admin@solaeti.com", "password": "solaeti123"}


def login(creds):
    s = requests.Session()
    r = s.post(f"{BASE_URL}/api/site-admin/login", json=creds)
    if r.status_code != 200:
        pytest.skip(f"login failed {r.status_code}")
    return s


@pytest.fixture(scope="module")
def sp():
    s = login(SP)
    original = requests.get(f"{BASE_URL}/api/public/content/solaeti").json()
    yield s
    # restore original content
    s.put(f"{BASE_URL}/api/site-admin/content", json=original)


# Auth
class TestAuth:
    def test_login_and_me(self, sp):
        me = sp.get(f"{BASE_URL}/api/site-admin/me")
        assert me.status_code == 200
        assert me.json()["admin"]["site_id"] == "site_solaeti"

    def test_wrong_password(self):
        r = requests.post(f"{BASE_URL}/api/site-admin/login", json={"email": SP["email"], "password": "bad"})
        assert r.status_code in (400, 401)


# Public site record + content
class TestContent:
    def test_public_content(self):
        r = requests.get(f"{BASE_URL}/api/public/content/solaeti")
        assert r.status_code == 200
        assert isinstance(r.json(), dict)

    def test_put_unauth(self):
        assert requests.put(f"{BASE_URL}/api/site-admin/content", json={"properties": []}).status_code == 401

    def test_put_non_dict(self, sp):
        assert sp.put(f"{BASE_URL}/api/site-admin/content", json=[1]).status_code == 400

    def test_property_add_get_delete(self, sp):
        orig = requests.get(f"{BASE_URL}/api/public/content/solaeti").json()
        prop = {"id": f"pTEST{uuid.uuid4().hex[:6]}", "ref": "TEST-1", "title": "TEST_Villa API", "type": "villa",
                "town": "Altea", "price": 500000, "bedrooms": 3, "bathrooms": 2, "built": 150, "plot": 600,
                "status": "sale", "featured": True, "visible": True, "description": "x", "photos": []}
        body = {**orig, "properties": [prop] + orig.get("properties", [])}
        r = sp.put(f"{BASE_URL}/api/site-admin/content", json=body)
        assert r.status_code == 200 and r.json()["success"] is True
        got = requests.get(f"{BASE_URL}/api/public/content/solaeti").json()
        assert got["properties"][0]["title"] == "TEST_Villa API"
        assert got["properties"][0]["price"] == 500000
        # delete
        r = sp.put(f"{BASE_URL}/api/site-admin/content", json=orig)
        assert r.status_code == 200
        got = requests.get(f"{BASE_URL}/api/public/content/solaeti").json()
        assert all(p["id"] != prop["id"] for p in got.get("properties", []))

    def test_other_tenant_isolated(self):
        cr = requests.get(f"{BASE_URL}/api/public/content/chocoroute").json()
        assert not any(str(p.get("title", "")).startswith("TEST_Villa") for p in cr.get("properties", []) or [])


# Upload
class TestUpload:
    def test_upload_property_photo(self, sp):
        from PIL import Image
        buf = io.BytesIO()
        Image.new("RGB", (60, 40), (20, 100, 120)).save(buf, "JPEG")
        buf.seek(0)
        r = sp.post(f"{BASE_URL}/api/site-admin/upload?folder=properties",
                    files={"file": ("TEST_prop.jpg", buf, "image/jpeg")})
        assert r.status_code == 200, r.text
        path = r.json()["path"]
        assert path.startswith("/images/solaeti/properties/")
        img = requests.get(f"{BASE_URL}/api/img/{path[8:]}")
        assert img.status_code == 200 and img.headers.get("content-type", "").startswith("image/")
        sp.delete(f"{BASE_URL}/api/site-admin/upload", json={"path": path})


# Contact + inbox
class TestContact:
    def test_contact_saved_and_listed(self, sp):
        name = f"TEST_API_{uuid.uuid4().hex[:6]}"
        r = requests.post(f"{BASE_URL}/api/public/contact", json={
            "site": "solaeti", "name": name, "email": "test@example.com", "phone": "+32000", "message": "TEST msg"})
        assert r.status_code == 200, r.text
        items = sp.get(f"{BASE_URL}/api/site-admin/submissions").json()
        assert isinstance(items, list)
        assert any(m.get("name") == name for m in items)
        assert all(m.get("site") == "solaeti" and "_id" not in m for m in items)

    def test_submissions_unauth(self):
        assert requests.get(f"{BASE_URL}/api/site-admin/submissions").status_code == 401
