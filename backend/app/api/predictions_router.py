from fastapi import APIRouter
from app.models.schemas import PredictionRequest, PredictionResponse
from app.services.fairness_engine import FairnessEngine
from app.services.sample_models import demo_model

router = APIRouter(prefix="/api/predictions", tags=["predictions"])

@router.post("/predict", response_model=PredictionResponse)
async def predict(request: PredictionRequest):
    """Run prediction with fairness check"""
    # Get prediction from model
    prediction = demo_model.predict(request.features)
    
    # Calculate fairness if protected attributes provided
    fairness_score = 1.0
    metrics = {}
    is_fair = True
    
    if request.protected_attributes:
        # For single prediction, calculate bias proxy
        fairness_report = FairnessEngine.calculate_fairness_report(
            predictions=[prediction],
            protected_attributes=request.protected_attributes
        )
        fairness_score = fairness_report["overall_score"]
        is_fair = fairness_report["is_fair"]
        metrics = {attr: data["demographic_parity"] 
                  for attr, data in fairness_report["metrics"].items()}
    
    return PredictionResponse(
        prediction=prediction,
        fairness_score=fairness_score,
        is_fair=is_fair,
        metrics=metrics
    )
