
from fastapi import APIRouter, HTTPException, Request
from pydantic import BaseModel, EmailStr, Field
from app.database.db import get_connection
from app.security import hash_password, verify_password

router = APIRouter(prefix="/api/auth", tags=["Authentication"])


class RegisterInput(BaseModel):
    name: str = Field(min_length=2, max_length=80)
    email: EmailStr
    password: str = Field(min_length=8, max_length=128)
    language: str = "en"


class LoginInput(BaseModel):
    email: EmailStr
    password: str


@router.post("/register")
def register(data: RegisterInput, request: Request):
    if data.language not in ["en", "hi", "kn", "bn"]:
        raise HTTPException(400, "Unsupported language")

    conn = get_connection()
    try:
        cursor = conn.execute(
            """INSERT INTO users
            (name, email, password_hash, preferred_language)
            VALUES (?, ?, ?, ?)""",
            (data.name.strip(), str(data.email).lower(),
             hash_password(data.password), data.language)
        )
        conn.commit()
        user_id = cursor.lastrowid
    except Exception:
        raise HTTPException(409, "Email already registered")
    finally:
        conn.close()

    request.session["user_id"] = user_id
    return {"message": "Account created", "user_id": user_id}


@router.post("/login")
def login(data: LoginInput, request: Request):
    conn = get_connection()
    user = conn.execute(
        "SELECT * FROM users WHERE email = ?",
        (str(data.email).lower(),)
    ).fetchone()
    conn.close()

    if not user or not verify_password(
        data.password, user["password_hash"]
    ):
        raise HTTPException(401, "Invalid email or password")

    request.session["user_id"] = user["id"]
    return {"message": "Login successful"}


@router.post("/logout")
def logout(request: Request):
    request.session.clear()
    return {"message": "Logged out"}


@router.get("/me")
def me(request: Request):
    user_id = request.session.get("user_id")
    if not user_id:
        raise HTTPException(401, "Please log in")

    conn = get_connection()
    user = conn.execute(
        "SELECT id, name, email, preferred_language FROM users WHERE id = ?",
        (user_id,)
    ).fetchone()
    conn.close()

    if not user:
        request.session.clear()
        raise HTTPException(401, "User not found")

    return dict(user)
