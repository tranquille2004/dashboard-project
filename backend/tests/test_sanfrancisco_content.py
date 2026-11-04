# San Francisco Hacienda: site-admin content editor (photos, contact, prices) API tests
import io
import os
import pytest
import requests
from PIL import Image

BASE_URL = os.environ.get('REACT_APP_BACKEND_URL').rstrip('/')
EMAIL = "admin@sanfrancisco-haciendaturistica.com"
PASSWORD = "sanfrancisco123"


@pytest.fixture(scope="module")
def sf_session():
    s = requests.Session()
    r = s.post(f"{BASE_URL}/api/site-admin/login", json={"email": EMAIL, "password": PASSWORD})
    if r.status_code != 200:
        pytest.skip(f"SF login failed {r.status_code}")
    yield s
    # Restore defaults
    s.put(f"{BASE_URL}/api/site-admin/content", json={})


def _jpg():
    buf = io.BytesIO()
    Image.new("RGB", (64, 48), (200, 30, 30)).save(buf, "JPEG")
    return buf.getvalue()


# Auth
def test_login_and_me(sf_session):
    r = sf_session.get(f"{BASE_URL}/api/site-admin/me")
    assert r.status_code == 200
    assert r.json().get("site_id") == "site_sanfrancisco" or "sanfrancisco" in str(r.json())


def test_bad_login():
    r = requests.post(f"{BASE_URL}/api/site-admin/login", json={"email": EMAIL, "password": "wrong"})
    assert r.status_code in (400, 401)


# Content endpoints
def test_put_content_requires_auth():
    r = requests.put(f"{BASE_URL}/api/site-admin/content", json={"prices": {"escapada": "$1"}})
    assert r.status_code == 401


def test_put_content_rejects_non_dict(sf_session):
    r = sf_session.put(f"{BASE_URL}/api/site-admin/content", json=[1, 2])
    assert r.status_code == 400


def test_put_and_get_content(sf_session):
    body = {"prices": {"escapada": "$120", "familiar": "$50 / $35"}, "contact": {"phone": "TEST_+593 1"}}
    r = sf_session.put(f"{BASE_URL}/api/site-admin/content", json=body)
    assert r.status_code == 200 and r.json()["success"] is True
    g = requests.get(f"{BASE_URL}/api/public/content/sanfrancisco").json()
    assert g["prices"]["escapada"] == "$120"
    assert g["contact"]["phone"] == "TEST_+593 1"
    assert "_id" not in g


def test_reset_content(sf_session):
    r = sf_session.put(f"{BASE_URL}/api/site-admin/content", json={})
    assert r.status_code == 200
    assert requests.get(f"{BASE_URL}/api/public/content/sanfrancisco").json() == {}


def test_public_content_unknown_slug():
    r = requests.get(f"{BASE_URL}/api/public/content/doesnotexist_xyz")
    assert r.status_code == 200 and r.json() == {}


# Upload -> webp served via /api/img
def test_upload_converts_to_webp_and_serves(sf_session):
    files = {"file": ("TEST_sf.jpg", _jpg(), "image/jpeg")}
    r = sf_session.post(f"{BASE_URL}/api/site-admin/upload", files=files)
    assert r.status_code == 200, r.text
    path = r.json()["path"]
    assert path.startswith("/images/sanfrancisco/gallery/") and path.endswith(".webp")
    img = requests.get(f"{BASE_URL}/api/img/{path[len('/images/'):]}")
    assert img.status_code == 200
    assert img.headers["content-type"].startswith("image/webp")


def test_upload_rejects_non_image(sf_session):
    files = {"file": ("TEST.txt", b"hello", "text/plain")}
    r = sf_session.post(f"{BASE_URL}/api/site-admin/upload", files=files)
    assert r.status_code == 400


# Default images exist
@pytest.mark.parametrize("name", [
    "caballos-portada-sm.jpg", "hospedaje-portada-sm.jpg", "animales-portada-sm.jpg",
    "actividades-portada-sm.jpg", "restaurante-portada-sm.jpg", "quienes-somos-sm.jpg",
    "animales-8-sm.jpg", "restaurante-1-sm.jpg", "restaurante-7-sm.jpg", "gallery-01.jpg", "gallery-94.jpg",
])
def test_default_images_served(name):
    r = requests.get(f"{BASE_URL}/api/img/sanfrancisco/gallery/{name}")
    assert r.status_code == 200
    assert r.headers["content-type"].startswith("image/")
