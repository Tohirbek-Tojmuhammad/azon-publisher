"""Tokenlarni repoda shifrlangan holda saqlash (tokens/<nom>.enc).

Kalit GitHub Secrets'dagi META_APP_SECRET'dan olinadi, shuning uchun fayl
o'zi hech kimga yaroqsiz. GitHub Secrets'ga to'g'ridan-to'g'ri qo'yilgan
token bo'lsa, o'shanisi ishlatiladi.
"""
import base64
import hashlib
import os

from cryptography.fernet import Fernet

ROOT = os.path.dirname(os.path.abspath(__file__))
DIR = os.path.join(ROOT, "tokens")


def _fernet():
    secret = (os.environ.get("META_APP_SECRET") or "").strip()
    if not secret:
        raise RuntimeError("Secret topilmadi: META_APP_SECRET")
    key = base64.urlsafe_b64encode(hashlib.sha256(("azon-publisher:" + secret).encode()).digest())
    return Fernet(key)


def save(name, token):
    os.makedirs(DIR, exist_ok=True)
    with open(os.path.join(DIR, f"{name}.enc"), "wb") as f:
        f.write(_fernet().encrypt(token.encode()))


def load(name):
    val = os.environ.get(name)
    if val:
        return val
    path = os.path.join(DIR, f"{name}.enc")
    if os.path.exists(path):
        with open(path, "rb") as f:
            return _fernet().decrypt(f.read()).decode()
    raise RuntimeError(f"Token topilmadi: {name} (na secret, na tokens/{name}.enc)")
