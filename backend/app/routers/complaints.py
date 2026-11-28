
import secrets
from fastapi import APIRouter, HTTPException, Request
from pydantic import BaseModel, Field
from app.database.db import get_connection

router = APIRouter(prefix="/api/complaints", tags=["Complaints"])


class ComplaintInput(BaseModel):
    category: str
    description: str = Field(min_length=10, max_length=3000)
    location: str = Field(min_length=3, max_length=300)
    latitude: float | None = None
    longitude: float | None = None


def current_user(request: Request):
    user_id = request.session.get("user_id")
    if not user_id:
        raise HTTPException(401, "Please log in")
    return user_id


@router.post("/")
def create_complaint(data: ComplaintInput, request: Request):
    user_id = current_user(request)

    if data.category not in ["pothole", "damaged_road"]:
        raise HTTPException(400, "Unsupported complaint category")

    reference = "SS-" + secrets.token_hex(4).upper()

    conn = get_connection()
    cursor = conn.execute(
        """INSERT INTO complaints
        (reference_id, user_id, category, description, location,
         latitude, longitude)
        VALUES (?, ?, ?, ?, ?, ?, ?)""",
        (reference, user_id, data.category, data.description,
         data.location, data.latitude, data.longitude)
    )
    complaint_id = cursor.lastrowid

    conn.execute(
        """INSERT INTO complaint_history
        (complaint_id, status, note)
        VALUES (?, 'ongoing', 'Complaint received by SunoSeva')""",
        (complaint_id,)
    )
    conn.commit()
    conn.close()

    return {
        "message": "Complaint recorded",
        "reference_id": reference,
        "complaint_id": complaint_id,
        "status": "ongoing"
    }


@router.get("/mine")
def my_complaints(request: Request):
    user_id = current_user(request)
    conn = get_connection()

    rows = conn.execute(
        """SELECT * FROM complaints
        WHERE user_id = ? ORDER BY created_at DESC""",
        (user_id,)
    ).fetchall()

    conn.close()
    return [dict(row) for row in rows]


@router.get("/track/{reference_id}")
def track_complaint(reference_id: str, request: Request):
    user_id = current_user(request)
    conn = get_connection()

    row = conn.execute(
        """SELECT * FROM complaints
        WHERE reference_id = ? AND user_id = ?""",
        (reference_id, user_id)
    ).fetchone()

    if not row:
        conn.close()
        raise HTTPException(404, "Complaint not found")

    history = conn.execute(
        """SELECT status, note, created_at
        FROM complaint_history WHERE complaint_id = ?
        ORDER BY created_at ASC""",
        (row["id"],)
    ).fetchall()

    conn.close()
    return {
        "complaint": dict(row),
        "history": [dict(item) for item in history]
    }


@router.get("/dashboard")
def dashboard(request: Request):
    user_id = current_user(request)
    conn = get_connection()

    rows = conn.execute(
        """SELECT status, COUNT(*) AS total
        FROM complaints WHERE user_id = ? GROUP BY status""",
        (user_id,)
    ).fetchall()
    conn.close()

    counts = {
        "ongoing": 0,
        "completed": 0,
        "paused": 0
    }
    for row in rows:
        if row["status"] in counts:
            counts[row["status"]] = row["total"]

    return {
        "total": sum(counts.values()),
        **counts
    }
