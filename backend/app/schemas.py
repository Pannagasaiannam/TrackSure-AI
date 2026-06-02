from datetime import datetime
from typing import List, Literal

from pydantic import BaseModel, Field

Merchant = Literal["Amazon", "Flipkart", "Myntra", "Ajio"]
Device = Literal["Mobile", "Desktop"]
Browser = Literal["Chrome", "Safari", "Edge", "Firefox"]


class PredictionInput(BaseModel):
    merchant: Merchant
    device: Device
    browser: Browser
    ad_blocker: bool
    coupon_extension: bool
    multiple_tabs: bool
    visited_before_redirect: bool


class PredictionResult(BaseModel):
    probability: int = Field(ge=0, le=100)
    risk_level: str
    detected_issues: List[str]
    recommendations: List[str]


class PredictionResponse(PredictionResult):
    id: int
    merchant: str
    device: str
    browser: str
    ad_blocker: bool
    coupon_extension: bool
    multiple_tabs: bool
    visited_before_redirect: bool
    created_at: datetime

    class Config:
        from_attributes = True


class StatsResponse(BaseModel):
    total_predictions: int
    average_success_rate: float
    high_risk_predictions: int
