from sqlalchemy import Boolean, Column, DateTime, Integer, String
from sqlalchemy.sql import func

from .database import Base


class Prediction(Base):
    __tablename__ = "predictions"

    id = Column(Integer, primary_key=True, index=True)
    merchant = Column(String, nullable=False)
    device = Column(String, nullable=False)
    browser = Column(String, nullable=False)
    ad_blocker = Column(Boolean, nullable=False, default=False)
    coupon_extension = Column(Boolean, nullable=False, default=False)
    multiple_tabs = Column(Boolean, nullable=False, default=False)
    visited_before_redirect = Column(Boolean, nullable=False, default=False)
    probability = Column(Integer, nullable=False)
    risk_level = Column(String, nullable=False)
    detected_issues = Column(String, nullable=False, default="")
    recommendations = Column(String, nullable=False, default="")
    created_at = Column(DateTime(timezone=True), server_default=func.now(), nullable=False)
