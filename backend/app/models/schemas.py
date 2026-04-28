from pydantic import BaseModel, Field
from typing import Optional, Dict, Any, List
from datetime import datetime

# Model Schemas
class ModelCreate(BaseModel):
    name: str
    model_type: str = "classifier"
    description: Optional[str] = None

class ModelResponse(BaseModel):
    id: str
    name: str
    model_type: str
    description: Optional[str]
    created_at: datetime

# Prediction Schemas
class PredictionRequest(BaseModel):
    model_id: str
    features: Dict[str, Any]
    protected_attributes: Optional[Dict[str, Any]] = None

class PredictionResponse(BaseModel):
    prediction: Any
    fairness_score: float
    is_fair: bool
    metrics: Dict[str, float]

# Fairness Schemas
class FairnessMetrics(BaseModel):
    demographic_parity: float
    equalized_odds: float
    disparate_impact: float
    statistical_parity: float
    overall_score: float
    is_fair: bool

class FairnessReport(BaseModel):
    model_id: str
    metrics: FairnessMetrics
    protected_attributes: List[str]
    recommendations: List[str]
    created_at: datetime

# Counterfactual Schemas
class CounterfactualRequest(BaseModel):
    model_id: str
    features: Dict[str, Any]
    protected_attributes: List[str]
    num_variations: int = Field(default=4, ge=2, le=10)

class CounterfactualResult(BaseModel):
    original_prediction: Any
    counterfactuals: List[Dict[str, Any]]
    bias_delta_score: float
    is_biased: bool
    variations: List[Dict[str, Any]]

# India-Specific Bias Schemas
class IndiaBiasRequest(BaseModel):
    name: Optional[str] = None
    resume_text: Optional[str] = None
    location: Optional[str] = None
    pin_code: Optional[str] = None

class IndiaBiasReport(BaseModel):
    caste_bias_score: float
    language_bias_score: float
    location_bias_score: float
    overall_bias_score: float
    is_biased: bool
    recommendations: List[str]

# Explainability Schemas
class ExplainRequest(BaseModel):
    model_id: str
    features: Dict[str, Any]
    method: str = "shap"  # shap or lime

class ExplainResponse(BaseModel):
    feature_importance: Dict[str, float]
    bias_attribution: Dict[str, float]
    explanation: str
    method: str

# FairHire Schemas
class FairHireRequest(BaseModel):
    model_id: str
    features: Dict[str, Any]
    enforcement_mode: str = "LENIENT"  # STRICT, LENIENT, CORRECT
    threshold: float = Field(default=0.7, ge=0.0, le=1.0)

class FairHireResponse(BaseModel):
    decision: str  # APPROVED, BLOCKED, MODIFIED
    original_prediction: Any
    corrected_prediction: Optional[Any]
    fairness_score: float
    reason: str
    timestamp: datetime
