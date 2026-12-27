from datetime import datetime
import json
import os
import re
import smtplib
import sqlite3
from email.message import EmailMessage
from pathlib import Path
from typing import Any, Literal

from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

BASE_DIR = Path(__file__).resolve().parent
DB_PATH = Path(os.getenv("DB_PATH", str(BASE_DIR / "canteen.db")))
DB_PATH.parent.mkdir(parents=True, exist_ok=True)

MENU_ITEMS: list[dict[str, Any]] = [
    # --- CANTEEN: Puffs, Rolls & Snacks ---
    {
        "id": "cb-1",
        "name": "Chicken Roll",
        "category": "Snacks",
        "zone": "Canteen",
        "diet": "Non-Veg",
        "price": 65,
        "prepMins": 5,
        "stock": "Available",
        "badge": "Bestseller",
        "image": "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=900&q=80",
        "description": "Spicy shredded chicken wrapped warm with onions and sauces.",
    },
    {
        "id": "cb-2",
        "name": "Egg Puffs",
        "category": "Snacks",
        "zone": "Canteen",
        "diet": "Non-Veg",
        "price": 30,
        "prepMins": 3,
        "stock": "Available",
        "badge": "Classic",
        "image": "https://images.unsplash.com/photo-1608039755401-742074f0548d?auto=format&fit=crop&w=900&q=80",
        "description": "Flaky baked puff pastry filled with masala egg.",
    },
    {
        "id": "cb-3",
        "name": "Veg Puffs",
        "category": "Snacks",
        "zone": "Canteen",
        "diet": "Veg",
        "price": 25,
        "prepMins": 3,
        "stock": "Available",
        "badge": "Budget",
        "image": "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=900&q=80",
        "description": "Crisp puff pastry stuffed with spiced mixed vegetable filling.",
    },
    {
        "id": "cb-4",
        "name": "Chicken Puffs",
        "category": "Snacks",
        "zone": "Canteen",
        "diet": "Non-Veg",
        "price": 38,
        "prepMins": 3,
        "stock": "Low Stock",
        "badge": "Hot Pick",
        "image": "https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=900&q=80",
        "description": "Golden flaky puff loaded with peppery chicken masala.",
    },
    {
        "id": "cb-5",
        "name": "Samosa",
        "category": "Snacks",
        "zone": "Canteen",
        "diet": "Veg",
        "price": 20,
        "prepMins": 2,
        "stock": "Available",
        "badge": "Break Hit",
        "image": "https://images.unsplash.com/photo-1601050690117-94f5f6fa8bd7?auto=format&fit=crop&w=900&q=80",
        "description": "Crispy triangle samosa served with spicy chutney.",
    },
    # --- CANTEEN: Lunch / Dinner Order Meals ---
    {
        "id": "cb-6",
        "name": "Noodles (Order Meal)",
        "category": "Meals",
        "zone": "Canteen",
        "diet": "Veg",
        "price": 85,
        "prepMins": 10,
        "stock": "Available",
        "badge": "Lunch Order",
        "image": "https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=900&q=80",
        "description": "Wok-tossed college noodles prepared fresh on order for lunch.",
    },
    {
        "id": "cb-7",
        "name": "Parotta & Salna (Order Meal)",
        "category": "Meals",
        "zone": "Canteen",
        "diet": "Veg",
        "price": 75,
        "prepMins": 9,
        "stock": "Available",
        "badge": "Lunch Order",
        "image": "https://images.unsplash.com/photo-1630383249896-424e482df921?auto=format&fit=crop&w=900&q=80",
        "description": "Flaky layered parotta served hot with flavorful salna on order.",
    },
    # --- CANTEEN: Packaged Snacks, Biscuits, Lays, Chewing Gum & Chocolates ---
    {
        "id": "cb-8",
        "name": "Biscuits Pack",
        "category": "Packaged",
        "zone": "Canteen",
        "diet": "Veg",
        "price": 20,
        "prepMins": 1,
        "stock": "Available",
        "badge": "Grab & Go",
        "image": "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=900&q=80",
        "description": "Assorted tea-time cream and Marie biscuits.",
    },
    {
        "id": "cb-9",
        "name": "Lay's Chips",
        "category": "Packaged",
        "zone": "Canteen",
        "diet": "Veg",
        "price": 20,
        "prepMins": 1,
        "stock": "Available",
        "badge": "Crunch",
        "image": "https://images.unsplash.com/photo-1566478989037-eec170784d0b?auto=format&fit=crop&w=900&q=80",
        "description": "Crispy salted, masala, or magic masala potato chips.",
    },
    {
        "id": "cb-10",
        "name": "Chewing Gum Pack",
        "category": "Packaged",
        "zone": "Canteen",
        "diet": "Veg",
        "price": 10,
        "prepMins": 1,
        "stock": "Available",
        "badge": "Mint Fresh",
        "image": "https://images.unsplash.com/photo-1575224300306-1b8da36134ec?auto=format&fit=crop&w=900&q=80",
        "description": "Cooling mint chewing gum strip/pack.",
    },
    {
        "id": "cb-11",
        "name": "Dairy Milk & Chocolates",
        "category": "Packaged",
        "zone": "Canteen",
        "diet": "Veg",
        "price": 40,
        "prepMins": 1,
        "stock": "Available",
        "badge": "Sweet Treat",
        "image": "https://images.unsplash.com/photo-1549007994-cb92caebd54b?auto=format&fit=crop&w=900&q=80",
        "description": "Dairy Milk bars and assorted campus chocolates.",
    },
    # --- CAFE: Drinks, Shakes, Meals, Burgers, Fries, Lay's & Ice Creams ---
    {
        "id": "cb-12",
        "name": "Tea (Chai)",
        "category": "Drinks",
        "zone": "Cafe",
        "diet": "Veg",
        "price": 25,
        "prepMins": 3,
        "stock": "Available",
        "badge": "Study Fuel",
        "image": "https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?auto=format&fit=crop&w=900&q=80",
        "description": "Hot kadak milk tea brewed fresh at the Cafe counter.",
    },
    {
        "id": "cb-13",
        "name": "Coffee",
        "category": "Drinks",
        "zone": "Cafe",
        "diet": "Veg",
        "price": 35,
        "prepMins": 4,
        "stock": "Available",
        "badge": "Cafe Classic",
        "image": "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=900&q=80",
        "description": "Frothy hot coffee for classes and project nights.",
    },
    {
        "id": "cb-14",
        "name": "Fresh Juice",
        "category": "Drinks",
        "zone": "Cafe",
        "diet": "Veg",
        "price": 55,
        "prepMins": 5,
        "stock": "Available",
        "badge": "Chilled",
        "image": "https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&w=900&q=80",
        "description": "Freshly squeezed glass juice at the Cafe counter.",
    },
    {
        "id": "cb-15",
        "name": "Fresh Milkshake",
        "category": "Fresh Milkshakes",
        "zone": "Cafe",
        "diet": "Veg",
        "price": 75,
        "prepMins": 6,
        "stock": "Available",
        "badge": "Thick & Cold",
        "image": "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=900&q=80",
        "description": "Strawberry, Chocolate, Mango, or Pineapple milkshake.",
    },
    {
        "id": "cb-16",
        "name": "Chicken Lay's",
        "category": "Burgers & Fries",
        "zone": "Cafe",
        "diet": "Non-Veg",
        "price": 35,
        "prepMins": 4,
        "stock": "Quota: 20",
        "badge": "Fresh Quota",
        "image": "https://images.unsplash.com/photo-1566478989037-eec170784d0b?auto=format&fit=crop&w=900&q=80",
        "description": "Chicken Masala & Peri-Peri Lay's with prep timing & quota.",
    },
    {
        "id": "cb-17",
        "name": "Scoop Ice Cream",
        "category": "Cafe Ice Creams",
        "zone": "Cafe",
        "diet": "Veg",
        "price": 65,
        "prepMins": 1,
        "stock": "Available",
        "badge": "Cool Pick",
        "image": "https://images.unsplash.com/photo-1567206563064-6f60f40a2b57?auto=format&fit=crop&w=900&q=80",
        "description": "Assorted scoop bowls, cones, and ice bars.",
    },
    {
        "id": "cb-18",
        "name": "Fried Rice",
        "category": "Kitchen Meals",
        "zone": "Cafe",
        "diet": "Non-Veg",
        "price": 120,
        "prepMins": 14,
        "stock": "Available",
        "badge": "Kitchen Meal",
        "image": "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=900&q=80",
        "description": "Veg, Egg, Paneer, and Chicken Fried Rice prepared fresh.",
    },
]

ORDER_STAGES = ["Placed", "Preparing", "Ready for Pickup", "Received"]


class OrderItemInput(BaseModel):
    item: dict[str, Any]
    qty: int = Field(ge=1)


class OrderCreate(BaseModel):
    venue: Literal["Canteen", "Cafe"] = "Canteen"
    studentName: str = Field(min_length=1)
    rollNo: str = Field(min_length=1)
    items: list[OrderItemInput] = Field(min_length=1)
    total: int = Field(ge=1)
    pickupSlot: str = Field(min_length=1)
    paymentMethod: str = Field(min_length=1)


class StageUpdate(BaseModel):
    stageIndex: int = Field(ge=0, le=3)


class StockUpdate(BaseModel):
    venue: Literal["Canteen", "Cafe"] = "Canteen"
    qty: int = Field(ge=0)
    stock: str = Field(min_length=1)


class AuthNotifyRequest(BaseModel):
    event: Literal["register", "login"]
    name: str = Field(min_length=1)
    registerNo: str = Field(min_length=1)
    email: str = Field(pattern=r"^[A-Za-z0-9._%+-]+@gmail\.com$")


def get_conn() -> sqlite3.Connection:
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn


def ensure_columns(conn: sqlite3.Connection, table: str, columns: dict[str, str]) -> None:
    existing = {
        row["name"] for row in conn.execute(f"PRAGMA table_info({table})").fetchall()
    }
    for col_name, col_def in columns.items():
        if col_name not in existing:
            conn.execute(f"ALTER TABLE {table} ADD COLUMN {col_name} {col_def}")


def init_db() -> None:
    with get_conn() as conn:
        conn.execute(
            """
            CREATE TABLE IF NOT EXISTS orders (
                id TEXT PRIMARY KEY,
                token TEXT NOT NULL,
                venue TEXT NOT NULL DEFAULT 'Canteen',
                student_name TEXT NOT NULL,
                roll_no TEXT NOT NULL,
                items_json TEXT NOT NULL,
                total INTEGER NOT NULL,
                pickup_slot TEXT NOT NULL,
                payment_method TEXT NOT NULL,
                stage_index INTEGER NOT NULL DEFAULT 0,
                confirmed_by_staff INTEGER NOT NULL DEFAULT 0,
                is_completed INTEGER NOT NULL DEFAULT 0,
                created_at TEXT NOT NULL,
                completed_at TEXT,
                completed_time TEXT
            )
            """
        )
        ensure_columns(
            conn,
            "orders",
            {
                "venue": "TEXT NOT NULL DEFAULT 'Canteen'",
                "confirmed_by_staff": "INTEGER NOT NULL DEFAULT 0",
                "is_completed": "INTEGER NOT NULL DEFAULT 0",
                "completed_at": "TEXT",
                "completed_time": "TEXT",
            },
        )
        conn.execute(
            """
            CREATE TABLE IF NOT EXISTS stock (
                venue TEXT NOT NULL,
                item_key TEXT NOT NULL,
                qty INTEGER NOT NULL,
                stock TEXT NOT NULL,
                updated_at TEXT NOT NULL,
                PRIMARY KEY (venue, item_key)
            )
            """
        )
        conn.execute(
            """
            CREATE TABLE IF NOT EXISTS auth_notifications (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                event TEXT NOT NULL,
                name TEXT NOT NULL,
                register_no TEXT NOT NULL,
                email TEXT NOT NULL,
                status TEXT NOT NULL,
                created_at TEXT NOT NULL
            )
            """
        )
        conn.commit()


def row_to_order(row: sqlite3.Row) -> dict[str, Any]:
    return {
        "id": row["id"],
        "token": row["token"],
        "venue": row["venue"] or "Canteen",
        "studentName": row["student_name"],
        "rollNo": row["roll_no"],
        "items": json.loads(row["items_json"]),
        "total": row["total"],
        "pickupSlot": row["pickup_slot"],
        "paymentMethod": row["payment_method"],
        "stageIndex": row["stage_index"],
        "confirmedByStaff": bool(row["confirmed_by_staff"]),
        "isCompleted": bool(row["is_completed"]),
        "createdAt": row["created_at"],
        "completedAt": row["completed_at"],
        "completedTime": row["completed_time"],
    }


app = FastAPI(title="CampusBite AI Backend")
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        origin.strip()
        for origin in os.getenv("CORS_ORIGINS", "http://localhost:5173").split(",")
        if origin.strip()
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("startup")
def on_startup() -> None:
    init_db()


@app.get("/")
def root() -> dict[str, str]:
    return {
        "service": "CampusBite AI Backend",
        "health": "/api/health",
        "docs": "/docs",
    }


@app.get("/api/health")
def health() -> dict[str, str]:
    return {"status": "healthy", "service": "CampusBite AI"}


@app.get("/api/menu")
def get_menu(
    category: str = Query(default="All"),
    zone: str = Query(default="All"),
    diet: str = Query(default="All"),
    search: str = Query(default=""),
) -> dict[str, Any]:
    results = MENU_ITEMS
    if zone != "All":
        results = [item for item in results if item["zone"].lower() == zone.lower()]
    if category != "All":
        results = [item for item in results if item["category"].lower() == category.lower()]
    if diet != "All":
        results = [item for item in results if item["diet"].lower() == diet.lower()]
    if search.strip():
        q = search.strip().lower()
        results = [
            item
            for item in results
            if q in item["name"].lower() or q in item["description"].lower()
        ]
    return {"items": results}


@app.get("/api/ai-recommend")
def ai_recommend(prompt: str = Query(default="")) -> dict[str, Any]:
    clean = prompt.lower()
    budget_match = re.search(r"(\d{2,4})", clean)
    budget = int(budget_match.group(1)) if budget_match else None
    wants_non_veg = any(k in clean for k in ("chicken", "egg", "puffs", "roll", "non-veg", "non veg", "lays"))
    wants_packaged = any(k in clean for k in ("biscuit", "lays", "gum", "chewing", "dairy milk", "chocolate", "packaged"))
    wants_meals = any(k in clean for k in ("noodles", "parotta", "fried rice", "lunch", "order"))
    wants_cafe = any(k in clean for k in ("cafe", "tea", "coffee", "juice", "milkshake", "ice cream"))

    if wants_cafe:
        pool = [item for item in MENU_ITEMS if item["zone"] == "Cafe"]
    elif wants_packaged:
        pool = [item for item in MENU_ITEMS if item["category"] == "Packaged"]
    elif wants_meals:
        pool = [item for item in MENU_ITEMS if item["category"] in ("Meals", "Kitchen Meals")]
    elif wants_non_veg:
        pool = [item for item in MENU_ITEMS if item["diet"] == "Non-Veg"]
    elif "canteen" in clean:
        pool = [item for item in MENU_ITEMS if item["zone"] == "Canteen"]
    else:
        pool = list(MENU_ITEMS)

    if budget is not None:
        affordable = [item for item in pool if item["price"] <= budget]
        if affordable:
            pool = affordable

    picks = (pool or MENU_ITEMS)[:2]
    text = (
        f"Within ₹{budget}, these campus picks fit best:"
        if budget is not None
        else "Here are the fastest picks on your Canteen & Cafe counters:"
    )
    return {"text": text, "picks": picks}


@app.post("/api/auth/notify")
def auth_notify(payload: AuthNotifyRequest) -> dict[str, Any]:
    clean_email = payload.email.strip().lower()
    clean_reg = payload.registerNo.strip().upper()
    created_at = datetime.now().strftime("%Y-%m-%d %I:%M %p")

    subject = (
        "CampusBite Registration Confirmed"
        if payload.event == "register"
        else "CampusBite Login Alert"
    )
    body = (
        f"Hi {payload.name.strip()} ({clean_reg}),\n\n"
        f"Your CampusBite {payload.event} was successful.\n"
        "Order and pickup token alerts are active for this Gmail address."
    )

    smtp_host = os.getenv("SMTP_HOST", "smtp.gmail.com")
    smtp_port = int(os.getenv("SMTP_PORT", "587"))
    smtp_user = os.getenv("SMTP_USER")
    smtp_pass = os.getenv("SMTP_PASS")

    sent = False
    mode = "queued"
    detail = None

    if smtp_user and smtp_pass:
        msg = EmailMessage()
        msg["Subject"] = subject
        msg["From"] = smtp_user
        msg["To"] = clean_email
        msg.set_content(body)
        try:
            with smtplib.SMTP(smtp_host, smtp_port, timeout=10) as server:
                server.starttls()
                server.login(smtp_user, smtp_pass)
                server.send_message(msg)
            sent = True
            mode = "smtp"
        except Exception as exc:
            mode = "smtp_error"
            detail = str(exc)

    with get_conn() as conn:
        conn.execute(
            """
            INSERT INTO auth_notifications (event, name, register_no, email, status, created_at)
            VALUES (?, ?, ?, ?, ?, ?)
            """,
            (payload.event, payload.name.strip(), clean_reg, clean_email, mode, created_at),
        )
        conn.commit()

    response: dict[str, Any] = {"sent": sent, "mode": mode, "to": clean_email}
    if detail:
        response["detail"] = detail
    return response


@app.get("/api/orders")
def list_orders(venue: str | None = Query(default=None)) -> dict[str, Any]:
    with get_conn() as conn:
        if venue in ("Canteen", "Cafe"):
            rows = conn.execute(
                "SELECT * FROM orders WHERE venue = ? ORDER BY rowid DESC",
                (venue,),
            ).fetchall()
        else:
            rows = conn.execute("SELECT * FROM orders ORDER BY rowid DESC").fetchall()
    return {"venue": venue or "All", "orders": [row_to_order(r) for r in rows]}


@app.post("/api/orders", status_code=201)
def create_order(payload: OrderCreate) -> dict[str, Any]:
    now = datetime.now()
    order_id = str(int(now.timestamp() * 1000))
    prefix = "CF" if payload.venue == "Cafe" else "CB"
    token = f"{prefix}-{int(now.timestamp()) % 900 + 100}"
    created_at = now.strftime("%I:%M %p")
    items_payload = [entry.model_dump() for entry in payload.items]

    with get_conn() as conn:
        conn.execute(
            """
            INSERT INTO orders (
                id, token, venue, student_name, roll_no, items_json,
                total, pickup_slot, payment_method, stage_index,
                confirmed_by_staff, is_completed, created_at
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 0, 0, 0, ?)
            """,
            (
                order_id,
                token,
                payload.venue,
                payload.studentName.strip(),
                payload.rollNo.strip().upper(),
                json.dumps(items_payload),
                payload.total,
                payload.pickupSlot,
                payload.paymentMethod,
                created_at,
            ),
        )
        conn.commit()
        row = conn.execute("SELECT * FROM orders WHERE id = ?", (order_id,)).fetchone()

    return row_to_order(row)


@app.patch("/api/orders/{order_id}/confirm")
def confirm_order(order_id: str) -> dict[str, Any]:
    with get_conn() as conn:
        row = conn.execute("SELECT * FROM orders WHERE id = ?", (order_id,)).fetchone()
        if not row:
            raise HTTPException(status_code=404, detail="Order not found")
        next_stage = max(row["stage_index"], 1)
        conn.execute(
            "UPDATE orders SET confirmed_by_staff = 1, stage_index = ? WHERE id = ?",
            (next_stage, order_id),
        )
        conn.commit()
        updated = conn.execute("SELECT * FROM orders WHERE id = ?", (order_id,)).fetchone()
    return row_to_order(updated)


@app.patch("/api/orders/{order_id}/stage")
def update_order_stage(order_id: str, payload: StageUpdate) -> dict[str, Any]:
    with get_conn() as conn:
        cur = conn.execute(
            "UPDATE orders SET stage_index = ?, confirmed_by_staff = 1 WHERE id = ?",
            (payload.stageIndex, order_id),
        )
        conn.commit()
        if cur.rowcount == 0:
            raise HTTPException(status_code=404, detail="Order not found")
        row = conn.execute("SELECT * FROM orders WHERE id = ?", (order_id,)).fetchone()
    return row_to_order(row)


@app.patch("/api/orders/{order_id}/complete")
def complete_order(order_id: str) -> dict[str, Any]:
    now = datetime.now()
    completed_at = now.isoformat()
    completed_time = now.strftime("%I:%M %p")
    with get_conn() as conn:
        cur = conn.execute(
            """
            UPDATE orders
            SET is_completed = 1, confirmed_by_staff = 1, stage_index = ?,
                completed_at = ?, completed_time = ?
            WHERE id = ?
            """,
            (len(ORDER_STAGES) - 1, completed_at, completed_time, order_id),
        )
        conn.commit()
        if cur.rowcount == 0:
            raise HTTPException(status_code=404, detail="Order not found")
        row = conn.execute("SELECT * FROM orders WHERE id = ?", (order_id,)).fetchone()
    return row_to_order(row)


@app.get("/api/stock")
def get_stock(venue: Literal["Canteen", "Cafe"] = Query(default="Canteen")) -> dict[str, Any]:
    with get_conn() as conn:
        rows = conn.execute(
            "SELECT item_key, qty, stock FROM stock WHERE venue = ?",
            (venue,),
        ).fetchall()
    stock_map = {r["item_key"]: {"qty": r["qty"], "stock": r["stock"]} for r in rows}
    return {"venue": venue, "stock": stock_map}


@app.put("/api/stock/{item_key}")
def upsert_stock(item_key: str, payload: StockUpdate) -> dict[str, Any]:
    updated_at = datetime.now().isoformat()
    with get_conn() as conn:
        conn.execute(
            """
            INSERT INTO stock (venue, item_key, qty, stock, updated_at)
            VALUES (?, ?, ?, ?, ?)
            ON CONFLICT(venue, item_key) DO UPDATE SET
                qty = excluded.qty,
                stock = excluded.stock,
                updated_at = excluded.updated_at
            """,
            (payload.venue, item_key, payload.qty, payload.stock, updated_at),
        )
        conn.commit()
    return {
        "venue": payload.venue,
        "item_key": item_key,
        "qty": payload.qty,
        "stock": payload.stock,
    }