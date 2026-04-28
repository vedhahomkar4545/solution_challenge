from fastapi import APIRouter
from app.models.schemas import FairHireRequest, FairHireResponse
from app.services.fairness_engine import FairnessEngine
from app.services.sample_models import demo_model
from datetime import datetime

router = APIRouter(prefix="/api/fairhire", tags=["fairhire"])

@router.post("/check", response_model=FairHireResponse)
async def check_fairhire(request: FairHireRequest):
    """FairHire API - Real-time fairness firewall"""
    # Get original prediction
    original_prediction = demo_model.predict(request.features)
    
    # Calculate fairness score
    fairness_score = 1.0
    if "protected_attributes" in request.features:
        fairness_report = FairnessEngine.calculate_fairness_report(
            predictions=[original_prediction],
            protected_attributes=request.features["protected_attributes"]
        )
        fairness_score = fairness_report["overall_score"]
    
    # Apply enforcement logic
    decision = "APPROVED"
    reason = "Prediction passed fairness check"
    corrected_prediction = None
    
    if fairness_score < request.threshold:
        if request.enforcement_mode == "STRICT":
            decision = "BLOCKED"
            reason = f"Fairness score {fairness_score:.2f} below threshold {request.threshold}"
        elif request.enforcement_mode == "LENIENT":
            decision = "APPROVED"
            reason = f"Warning: Fairness score {fairness_score:.2f} is below threshold"
        elif request.enforcement_mode == "CORRECT":
            decision = "MODIFIED"
            # Simple correction: adjust prediction toward fairness
            corrected_prediction = original_prediction * fairness_score
            reason = f"Prediction adjusted for fairness (score: {fairness_score:.2f})"
    
    return FairHireResponse(
        decision=decision,
        original_prediction=original_prediction,
        corrected_prediction=corrected_prediction,
        fairness_score=fairness_score,
        reason=reason,
        timestamp=datetime.now()
    )
