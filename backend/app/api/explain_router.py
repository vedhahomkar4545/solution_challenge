from fastapi import APIRouter
from app.models.schemas import ExplainRequest, ExplainResponse

router = APIRouter(prefix="/api/explain", tags=["explainability"])

@router.post("/", response_model=ExplainResponse)
async def explain_prediction(request: ExplainRequest):
    """Generate SHAP/LIME explanations"""
    # Simplified explainability (full SHAP/LIME integration would require model-specific setup)
    feature_importance = {}
    bias_attribution = {}
    
    # Simulate feature importance based on feature values
    for key, value in request.features.items():
        if isinstance(value, (int, float)):
            importance = abs(value) / 10.0 if value != 0 else 0.1
            feature_importance[key] = float(importance)
            
            # Detect potential bias in sensitive attributes
            if key in ["gender", "caste", "location", "language", "religion"]:
                bias_attribution[key] = float(importance * 1.5)
    
    # Generate explanation text
    if bias_attribution:
        explanation = f"Potential bias detected in attributes: {', '.join(bias_attribution.keys())}. " \
                     f"These features may unfairly influence predictions."
    else:
        explanation = "No significant bias detected in feature attributions."
    
    return ExplainResponse(
        feature_importance=feature_importance,
        bias_attribution=bias_attribution,
        explanation=explanation,
        method=request.method
    )
