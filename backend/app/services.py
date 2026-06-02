from typing import List

from .schemas import PredictionInput, PredictionResult


def _risk_level_from_probability(probability: int) -> str:
    if probability >= 90:
        return "Very High Success"
    if probability >= 70:
        return "High Success"
    if probability >= 50:
        return "Medium Risk"
    return "High Risk"


def _build_recommendations(issues: List[str], payload: PredictionInput) -> List[str]:
    recommendations = []
    if payload.ad_blocker:
        recommendations.append("Disable ad blocker during cashback redirection.")
    if payload.coupon_extension:
        recommendations.append("Avoid coupon extensions that may overwrite affiliate tracking.")
    if payload.multiple_tabs:
        recommendations.append("Use a single checkout tab to reduce attribution conflicts.")
    if payload.visited_before_redirect:
        recommendations.append("Start from the cashback redirect and avoid direct merchant visits first.")
    if payload.device == "Mobile":
        recommendations.append("Desktop checkout often provides more consistent tracking.")

    if not issues:
        recommendations.append("Looks great. Complete purchase in one uninterrupted session.")
    return recommendations


def calculate_prediction(payload: PredictionInput) -> PredictionResult:
    score = 100
    detected_issues: List[str] = []

    if payload.ad_blocker:
        score -= 20
        detected_issues.append("Ad blocker enabled")
    if payload.coupon_extension:
        score -= 15
        detected_issues.append("Coupon extension enabled")
    if payload.multiple_tabs:
        score -= 10
        detected_issues.append("Multiple shopping tabs open")
    if payload.visited_before_redirect:
        score -= 15
        detected_issues.append("Visited merchant before cashback redirect")
    if payload.device == "Mobile":
        score -= 5
        detected_issues.append("Mobile device may lower tracking reliability")

    probability = max(0, min(100, score))
    risk_level = _risk_level_from_probability(probability)
    recommendations = _build_recommendations(detected_issues, payload)

    return PredictionResult(
        probability=probability,
        risk_level=risk_level,
        detected_issues=detected_issues,
        recommendations=recommendations,
    )
