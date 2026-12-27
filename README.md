# Campus Bite 🍽️

**A campus canteen and café ordering platform built to make food ordering, pickup, and counter management easier for students and staff.**

Campus Bite brings the canteen and café menu into one web application. Students can explore available food items, get menu suggestions, place orders, and follow pickup progress. Staff can manage incoming orders, update order stages, and maintain item stock.

> **Project status:** Deployment setup in progress. Add live frontend and backend URLs after deployment.

## ✨ Features

### Student experience
- Browse food items from the Canteen and Cafe.
- Filter menu items by category, food preference, and search.
- View prices, preparation estimates, availability, and descriptions.
- Get menu suggestions based on a text prompt and budget.
- Place orders with student details, items, pickup slot, and payment method.
- Follow order progress and pickup token.
- Request registration and login email notifications when SMTP is configured.

### Staff experience
- View orders by venue.
- Confirm orders and update preparation stages.
- Mark orders as completed.
- View and update item stock information.

### Backend
- FastAPI REST API.
- SQLite database for orders, stock, and notification records.
- Health endpoint and interactive API documentation.

## 🧰 Technology Stack

| Area | Technology |
|---|---|
| Frontend | React 19, Vite |
| Styling | CSS |
| Icons | Lucide React |
| Backend | Python, FastAPI |
| Data validation | Pydantic |
| Database | SQLite |
| API communication | Fetch API |
| Planned frontend hosting | Vercel |
| Planned backend hosting | Render |

## 📁 Project Structure

```text
campus-bite/
├── Backend/
│   ├── main.py
│   ├── requirements.txt
│   └── canteen.db
├── Campus Bite/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── Loginpage.jsx
│   │   ├── Loginpage.css
│   │   ├── Menu.jsx
│   │   ├── Carouselfile.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
└── README.md
```

## 🚀 Run Locally

### Prerequisites
- Node.js and npm
- Python 3.10 or later
- Git

### 1. Clone the repository

```bash
git clone https://github.com/divyadivi132008-hue/campus-bite.git
cd campus-bite
```

### 2. Start the backend

```bash
cd Backend
python -m venv venv
```

Activate the environment on Windows:

```powershell
.\venv\Scripts\Activate.ps1
```

Install dependencies and run FastAPI:

```bash
pip install -r requirements.txt
uvicorn main:app --reload
```

Backend URL: `http://127.0.0.1:8000`

- Health check: `http://127.0.0.1:8000/api/health`
- Interactive API docs: `http://127.0.0.1:8000/docs`

### 3. Start the frontend

Open a second terminal from the repository root:

```bash
cd "Campus Bite"
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

The frontend reads the backend address from `VITE_API_URL`. If unset, it falls back to `http://127.0.0.1:8000` for local development.

## ☁️ Deployment

### Frontend — Vercel

1. Import this GitHub repository into Vercel.
2. Set **Root Directory** to `Campus Bite`.
3. Select the Vite framework preset.
4. Set **Build Command** to `npm run build`.
5. Set **Output Directory** to `dist`.
6. Add the environment variable:

   | Name | Value |
   |---|---|
   | `VITE_API_URL` | Your deployed backend URL, without a trailing slash |

7. Deploy the project.

### Backend — Render

Create a Web Service connected to this repository:

| Setting | Value |
|---|---|
| Root Directory | `Backend` |
| Runtime | Python |
| Build Command | `pip install -r requirements.txt` |
| Start Command | `uvicorn main:app --host 0.0.0.0 --port $PORT` |

After deployment, test `/api/health` on the backend URL. Add that backend URL to Vercel as `VITE_API_URL`, then redeploy the frontend.

**Database note:** The backend currently uses SQLite at `Backend/canteen.db`. A hosted service's local filesystem may be temporary. Configure persistent storage for SQLite before relying on it for real orders, or migrate to a managed database. Do not assume the checked-in database file will retain live hosted orders.

### Optional email notifications

The backend supports SMTP environment variables:

- `SMTP_HOST` (defaults to `smtp.gmail.com`)
- `SMTP_PORT` (defaults to `587`)
- `SMTP_USER`
- `SMTP_PASS`

Set these in your hosting provider's environment settings. Never commit passwords or app passwords to GitHub.

## 🔌 API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/` | Backend service information |
| GET | `/api/health` | Health check |
| GET | `/api/menu` | Browse and filter menu |
| GET | `/api/ai-recommend` | Get menu suggestions |
| POST | `/api/auth/notify` | Registration/login notification |
| GET | `/api/orders` | List orders |
| POST | `/api/orders` | Create an order |
| PATCH | `/api/orders/{order_id}/confirm` | Confirm an order |
| PATCH | `/api/orders/{order_id}/stage` | Update order stage |
| PATCH | `/api/orders/{order_id}/complete` | Complete an order |
| GET | `/api/stock` | View stock |
| PUT | `/api/stock/{item_key}` | Update stock |

Interactive documentation is available at `/docs` while the backend is running.

## 🔐 Deployment and Security Notes

- Never commit SMTP credentials, API keys, or private environment files.
- The current backend CORS configuration allows all origins. Restrict it to your deployed frontend domain before production use.
- Add authentication and authorization checks to protect staff-only order and stock operations before public production use.
- Use persistent database storage or a managed database for hosted data.

## 🖼️ Screenshots

Add screenshots of the student menu, ordering flow, order tracking, and staff dashboard here when available.

## 👩‍💻 Author

**Divya J**

GitHub: [@divyadivi132008-hue](https://github.com/divyadivi132008-hue)

## 📄 License

No license has been specified yet. Add a license file if you intend to define reuse and distribution permissions.
