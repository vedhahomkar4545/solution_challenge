from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.core.config import settings
from app.api import models_router, predictions_router, counterfactuals_router, fairness_router, fairhire_router, explain_router

app = FastAPI(
    title="FairTrial AI API",
    description="AI Fairness and Bias Detection Platform",
    version="1.0.0"
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allow all origins for demo
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(models_router.router)
app.include_router(predictions_router.router)
app.include_router(counterfactuals_router.router)
app.include_router(fairness_router.router)
app.include_router(fairhire_router.router)
app.include_router(explain_router.router)

@app.get("/")
async def root():
    return {
        "name": "FairTrial AI",
        "description": "AI Fairness and Bias Detection Platform",
        "version": "1.0.0",
        "docs": "/docs"
    }

@app.get("/health")
async def health_check():
    return {"status": "healthy"}
