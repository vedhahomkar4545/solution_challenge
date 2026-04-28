from typing import Dict, Any, List
import copy
import numpy as np
from app.core.logging import logger

class CounterfactualEngine:
    """Generate counterfactual profiles for bias detection"""
    
    @staticmethod
    def generate_variations(
        features: Dict[str, Any],
        protected_attributes: List[str],
        num_variations: int = 4
    ) -> List[Dict[str, Any]]:
        """Generate counterfactual variations by changing protected attributes"""
        variations = []
        
        # Define attribute variations
        attribute_options = {
            "gender": ["Male", "Female", "Non-binary"],
            "caste": ["General", "OBC", "SC", "ST"],
            "location": ["Urban", "Rural", "Semi-urban"],
            "language": ["English", "Hindi", "Regional"],
            "religion": ["Hindu", "Muslim", "Christian", "Sikh", "Other"],
            "age_group": ["18-25", "26-35", "36-45", "46-55", "55+"],
            "disability": ["Yes", "No"],
            "income_level": ["Low", "Middle", "High"]
        }
        
        for attr in protected_attributes:
            if attr not in attribute_options:
                logger.warning(f"Unknown protected attribute: {attr}")
                continue
            
            options = attribute_options[attr]
            current_value = features.get(attr)
            
            # Generate variations with different values
            for option in options:
                if option != current_value:
                    variation = copy.deepcopy(features)
                    variation[attr] = option
                    variation["_counterfactual_attr"] = attr
                    variation["_counterfactual_value"] = option
                    variation["_original_value"] = current_value
                    variations.append(variation)
                    
                    if len(variations) >= num_variations:
                        break
            
            if len(variations) >= num_variations:
                break
        
        # Ensure we have at least some variations
        if not variations:
            # Create generic variations
            for i in range(min(num_variations, 3)):
                variation = copy.deepcopy(features)
                variation["_variation_id"] = i
                variations.append(variation)
        
        return variations[:num_variations]
    
    @staticmethod
    def calculate_bias_delta(
        original_prediction: float,
        counterfactual_predictions: List[float]
    ) -> Dict[str, Any]:
        """Calculate bias delta score between original and counterfactual predictions"""
        if not counterfactual_predictions:
            return {
                "bias_delta_score": 0.0,
                "is_biased": False,
                "max_delta": 0.0,
                "mean_delta": 0.0
            }
        
        deltas = [abs(pred - original_prediction) for pred in counterfactual_predictions]
        bias_delta_score = max(deltas)
        mean_delta = np.mean(deltas)
        
        # Consider biased if delta > 10%
        is_biased = bias_delta_score > 0.1
        
        return {
            "bias_delta_score": float(bias_delta_score),
            "is_biased": bool(is_biased),
            "max_delta": float(max(deltas)),
            "mean_delta": float(mean_delta),
            "individual_deltas": [float(d) for d in deltas]
        }
    
    @staticmethod
    def run_counterfactual_analysis(
        model_predict_fn,
        features: Dict[str, Any],
        protected_attributes: List[str],
        num_variations: int = 4
    ) -> Dict[str, Any]:
        """Run complete counterfactual analysis"""
        # Generate variations
        variations = CounterfactualEngine.generate_variations(
            features, protected_attributes, num_variations
        )
        
        # Get original prediction
        original_prediction = model_predict_fn(features)
        
        # Get counterfactual predictions
        counterfactual_predictions = []
        results = []
        
        for variation in variations:
            try:
                pred = model_predict_fn(variation)
                counterfactual_predictions.append(pred)
                results.append({
                    "features": variation,
                    "prediction": pred,
                    "changed_attribute": variation.get("_counterfactual_attr"),
                    "changed_value": variation.get("_counterfactual_value"),
                    "original_value": variation.get("_original_value")
                })
            except Exception as e:
                logger.error(f"Error in counterfactual prediction: {e}")
        
        # Calculate bias delta
        bias_analysis = CounterfactualEngine.calculate_bias_delta(
            original_prediction, counterfactual_predictions
        )
        
        return {
            "original_prediction": float(original_prediction),
            "counterfactual_predictions": [float(p) for p in counterfactual_predictions],
            "bias_delta_score": bias_analysis["bias_delta_score"],
            "is_biased": bias_analysis["is_biased"],
            "variations": results,
            "analysis": bias_analysis
        }
