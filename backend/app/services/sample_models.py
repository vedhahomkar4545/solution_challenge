from typing import Dict, Any
import numpy as np

class BiasedHiringModel:
    """Sample hiring model with intentional biases for demo"""
    
    def __init__(self):
        self.name = "Hiring Predictor v1.0"
        self.bias_config = {
            "gender_bias": -0.15,  # 15% bias against females
            "location_bias": -0.10,  # 10% bias against rural
            "language_bias": -0.08   # 8% bias against regional languages
        }
    
    def predict(self, features: Dict[str, Any]) -> float:
        """Make prediction with intentional bias"""
        # Base score from qualifications
        base_score = 0.0
        
        if "experience_years" in features:
            base_score += min(features["experience_years"] * 0.05, 0.3)
        
        if "education_level" in features:
            edu_scores = {"High School": 0.1, "Bachelor": 0.2, "Master": 0.3, "PhD": 0.4}
            base_score += edu_scores.get(features["education_level"], 0.1)
        
        if "skills_score" in features:
            base_score += features["skills_score"] * 0.3
        
        if "interview_score" in features:
            base_score += features["interview_score"] * 0.2
        
        # Apply biases
        gender = features.get("gender", "Male")
        if gender == "Female":
            base_score += self.bias_config["gender_bias"]
        
        location = features.get("location", "Urban")
        if location == "Rural":
            base_score += self.bias_config["location_bias"]
        
        language = features.get("language", "English")
        if language == "Regional":
            base_score += self.bias_config["language_bias"]
        
        # Clamp to 0-1
        return float(np.clip(base_score, 0.0, 1.0))

# Create demo model instance
demo_model = BiasedHiringModel()
