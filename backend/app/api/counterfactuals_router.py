from fastapi import APIRouter
from app.models.schemas import CounterfactualRequest, CounterfactualResult
from app.services.counterfactual_engine import CounterfactualEngine
from app.services.sample_models import demo_model
from datetime import datetime

router = APIRouter(prefix="/api/counterfactuals", tags=["counterfactuals"])

@router.post("/generate", response_model=CounterfactualResult)
async def generate_counterfactuals(request: CounterfactualRequest):
    """Generate counterfactual analysis"""
    result = CounterfactualEngine.run_counterfactual_analysis(
        model_predict_fn=demo_model.predict,
        features=request.features,
        protected_attributes=request.protected_attributes,
        num_variations=request.num_variations
    )
    
    return CounterfactualResult(
        original_prediction=result["original_prediction"],
        counterfactuals=result["counterfactual_predictions"],
        bias_delta_score=result["bias_delta_score"],
        is_biased=result["is_biased"],
        variations=result["variations"]
    )
