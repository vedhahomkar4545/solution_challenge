from fastapi import APIRouter
from app.models.schemas import IndiaBiasRequest, IndiaBiasReport
from app.services.india_bias_detector import IndiaBiasDetector

router = APIRouter(prefix="/api/fairness", tags=["fairness"])

@router.post("/india-specific", response_model=IndiaBiasReport)
async def detect_india_bias(request: IndiaBiasRequest):
    """Detect India-specific biases"""
    result = IndiaBiasDetector.generate_comprehensive_report(
        name=request.name,
        resume_text=request.resume_text,
        location=request.location,
        pin_code=request.pin_code
    )
    
    return IndiaBiasReport(**result)
