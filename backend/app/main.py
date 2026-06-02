from typing import List

from fastapi import Depends, FastAPI, HTTPException, Response
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy import func
from sqlalchemy.orm import Session

from .database import Base, engine, get_db
from .models import Prediction
from .schemas import PredictionInput, PredictionResponse, StatsResponse
from .services import calculate_prediction

Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="TrackSure AI API",
    description="Predict cashback tracking success risk for affiliate purchases.",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health")
def health_check():
    return {"status": "ok"}


@app.get("/")
def root():
    return {
        "name": "TrackSure AI API",
        "status": "running",
        "docs": "/docs",
        "endpoints": ["/predict", "/history", "/stats", "/health"],
    }


@app.get("/favicon.ico", include_in_schema=False)
@app.get("/apple-touch-icon.png", include_in_schema=False)
@app.get("/apple-touch-icon-precomposed.png", include_in_schema=False)
def icon_fallback():
    # Return no-content for browser icon probes to keep logs clean.
    return Response(status_code=204)


@app.post("/predict", response_model=PredictionResponse)
def predict(payload: PredictionInput, db: Session = Depends(get_db)):
    result = calculate_prediction(payload)

    prediction = Prediction(
        merchant=payload.merchant,
        device=payload.device,
        browser=payload.browser,
        ad_blocker=payload.ad_blocker,
        coupon_extension=payload.coupon_extension,
        multiple_tabs=payload.multiple_tabs,
        visited_before_redirect=payload.visited_before_redirect,
        probability=result.probability,
        risk_level=result.risk_level,
        detected_issues="|".join(result.detected_issues),
        recommendations="|".join(result.recommendations),
    )
    db.add(prediction)
    db.commit()
    db.refresh(prediction)

    return PredictionResponse(
        id=prediction.id,
        merchant=prediction.merchant,
        device=prediction.device,
        browser=prediction.browser,
        ad_blocker=prediction.ad_blocker,
        coupon_extension=prediction.coupon_extension,
        multiple_tabs=prediction.multiple_tabs,
        visited_before_redirect=prediction.visited_before_redirect,
        probability=prediction.probability,
        risk_level=prediction.risk_level,
        detected_issues=prediction.detected_issues.split("|")
        if prediction.detected_issues
        else [],
        recommendations=prediction.recommendations.split("|")
        if prediction.recommendations
        else [],
        created_at=prediction.created_at,
    )


@app.get("/history", response_model=List[PredictionResponse])
def history(db: Session = Depends(get_db)):
    rows = db.query(Prediction).order_by(Prediction.created_at.desc()).all()
    return [
        PredictionResponse(
            id=row.id,
            merchant=row.merchant,
            device=row.device,
            browser=row.browser,
            ad_blocker=row.ad_blocker,
            coupon_extension=row.coupon_extension,
            multiple_tabs=row.multiple_tabs,
            visited_before_redirect=row.visited_before_redirect,
            probability=row.probability,
            risk_level=row.risk_level,
            detected_issues=row.detected_issues.split("|") if row.detected_issues else [],
            recommendations=row.recommendations.split("|") if row.recommendations else [],
            created_at=row.created_at,
        )
        for row in rows
    ]


@app.get("/stats", response_model=StatsResponse)
def stats(db: Session = Depends(get_db)):
    total_predictions = db.query(func.count(Prediction.id)).scalar() or 0
    avg_probability = db.query(func.avg(Prediction.probability)).scalar()
    high_risk_predictions = (
        db.query(func.count(Prediction.id)).filter(Prediction.probability < 50).scalar() or 0
    )

    return StatsResponse(
        total_predictions=total_predictions,
        average_success_rate=round(float(avg_probability or 0), 2),
        high_risk_predictions=high_risk_predictions,
    )


@app.get("/history/{prediction_id}", response_model=PredictionResponse)
def prediction_by_id(prediction_id: int, db: Session = Depends(get_db)):
    row = db.query(Prediction).filter(Prediction.id == prediction_id).first()
    if not row:
        raise HTTPException(status_code=404, detail="Prediction not found")
    return PredictionResponse(
        id=row.id,
        merchant=row.merchant,
        device=row.device,
        browser=row.browser,
        ad_blocker=row.ad_blocker,
        coupon_extension=row.coupon_extension,
        multiple_tabs=row.multiple_tabs,
        visited_before_redirect=row.visited_before_redirect,
        probability=row.probability,
        risk_level=row.risk_level,
        detected_issues=row.detected_issues.split("|") if row.detected_issues else [],
        recommendations=row.recommendations.split("|") if row.recommendations else [],
        created_at=row.created_at,
    )
