# TrackSure AI

TrackSure AI is a production-ready full-stack web application that predicts the probability of cashback tracking success for affiliate purchases. It highlights friction points before checkout so users can improve tracking reliability.

## Problem Statement

Affiliate cashback can fail due to user behavior and browser/device conditions (ad blockers, coupon plugins, tab switching, direct merchant visits, etc.). Users usually discover this only after purchase. TrackSure AI gives a pre-purchase risk score and recommendations to increase success probability.

## Architecture

### Frontend
- React + Vite
- Tailwind CSS (modern SaaS UI, responsive layout)
- React Router for page navigation
- Axios API service layer
- React Hot Toast for notifications

### Backend
- FastAPI (Python)
- SQLAlchemy ORM
- SQLite (`tracksure.db`) for persistence

### Core Modules
- `backend/app/services.py`: Prediction scoring and risk recommendation logic
- `backend/app/main.py`: API endpoints and orchestration
- `frontend/src/pages/*`: Landing, prediction form, result, history, dashboard UI
- `frontend/src/services/api.js`: API client abstraction

## Features Implemented

- Landing page with hero messaging and CTA
- Prediction form with all requested fields
- Rule-based risk engine
- Result page showing probability, risk level, detected issues, recommendations
- Prediction history page from SQLite
- Dashboard with:
  - Total predictions
  - Average success rate
  - High-risk predictions
- Toast notifications
- Loading states
- Purple/blue gradient responsive SaaS theme

## Prediction Logic

Base score starts at `100`.

Deductions:
- Ad blocker enabled: `-20`
- Coupon extension used: `-15`
- Multiple shopping tabs open: `-10`
- Visited merchant before redirect: `-15`
- Mobile device: `-5`

Risk mapping:
- `90-100`: Very High Success
- `70-89`: High Success
- `50-69`: Medium Risk
- `<50`: High Risk

## API Endpoints

- `POST /predict` - Run prediction and save record
- `GET /history` - List all predictions (newest first)
- `GET /stats` - Dashboard aggregates
- `GET /health` - Health check

## Setup Instructions

## 1) Backend Setup

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

Backend runs on: `http://localhost:8000`

## 2) Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on: `http://localhost:5173`

### Optional Frontend Environment

Create `frontend/.env`:

```env
VITE_API_BASE_URL=http://localhost:8000
```

## Screenshots

Add UI screenshots here after running locally:

- `screenshots/landing-page.png`
- `screenshots/prediction-form.png`
- `screenshots/result-page.png`
- `screenshots/history-page.png`
- `screenshots/dashboard-page.png`

## Future Improvements

- Add ML-based model with historical outcomes
- Add user authentication and multi-user accounts
- Export reports (CSV/PDF)
- Add merchant-specific rule tuning
- Introduce retry-safe background job processing
- Add unit/integration tests and CI pipeline

