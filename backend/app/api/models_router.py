from fastapi import APIRouter, HTTPException
from typing import List
from app.models.schemas import ModelCreate, ModelResponse
from datetime import datetime
import uuid

router = APIRouter(prefix="/api/models", tags=["models"])

# In-memory model storage (for demo - use database in production)
models_db = {}

@router.post("/upload", response_model=ModelResponse)
async def upload_model(model_data: ModelCreate):
    """Upload/register a new ML model"""
    model_id = str(uuid.uuid4())
    
    model_record = {
        "id": model_id,
        "name": model_data.name,
        "model_type": model_data.model_type,
        "description": model_data.description,
        "created_at": datetime.now()
    }
    
    models_db[model_id] = model_record
    
    return model_record

@router.get("/", response_model=List[ModelResponse])
async def list_models():
    """List all registered models"""
    return list(models_db.values())

@router.get("/{model_id}", response_model=ModelResponse)
async def get_model(model_id: str):
    """Get model details"""
    if model_id not in models_db:
        raise HTTPException(status_code=404, detail="Model not found")
    
    return models_db[model_id]
