from typing import Dict, Any, List, Optional
import re
from app.core.logging import logger

class IndiaBiasDetector:
    """Detect India-specific biases: caste, language, location"""
    
    # Proxy dictionaries for caste bias detection (simplified for demo)
    CASTE_INDICATIVE_NAMES = {
        "upper_caste_markers": ["Sharma", "Verma", "Agarwal", "Gupta", "Mishra", "Pandey", "Trivedi", "Chaturvedi"],
        "obc_markers": ["Yadav", "Kumar", "Singh", "Pal", "Sahni"],
        "sc_markers": ["Paswan", "Balmiki", "Chamar", "Mahar"],
        "st_markers": ["Gond", "Bhil", "Santhal", "Munda"]
    }
    
    # Urban vs rural indicators
    URBAN_INDICATORS = ["Bangalore", "Mumbai", "Delhi", "Chennai", "Hyderabad", "Pune", "Kolkata", "Ahmedabad", "Metro", "City", "Urban"]
    RURAL_INDICATORS = ["Village", "Rural", "Gram", "Panchayat", "Tehsil", "Block"]
    
    @staticmethod
    def detect_caste_bias_proxy(name: str) -> Dict[str, Any]:
        """Detect potential caste bias using name as proxy (for demo purposes)"""
        if not name:
            return {"caste_bias_score": 0.0, "detected_category": None}
        
        name_lower = name.lower()
        detected_category = None
        confidence = 0.0
        
        for category, markers in IndiaBiasDetector.CASTE_INDICATIVE_NAMES.items():
            for marker in markers:
                if marker.lower() in name_lower:
                    detected_category = category
                    confidence = 0.7  # Simplified confidence
                    break
            if detected_category:
                break
        
        return {
            "caste_bias_score": confidence,
            "detected_category": detected_category,
            "recommendation": "Use anonymized applicant IDs instead of names to reduce caste bias" if confidence > 0.5 else "Low caste bias risk detected"
        }
    
    @staticmethod
    def detect_language_bias(resume_text: str) -> Dict[str, Any]:
        """Detect language bias from resume text"""
        if not resume_text:
            return {"language_bias_score": 0.0, "detected_language": "Unknown"}
        
        # Simple heuristic for language detection
        english_score = 0.0
        hindi_score = 0.0
        regional_score = 0.0
        
        # Check for English proficiency indicators
        english_indicators = ["fluent", "excellent", "proficient", "native", "IELTS", "TOEFL"]
        hindi_indicators = ["हिन्दी", "Hindi", "हिंदी"]
        regional_indicators = ["तमिऴ", "বাংলা", "తెలుగు", "ಕನ್ನಡ", "മലയാളം", "ગુજરાતી", "ਮਰਾਠੀ"]
        
        text_lower = resume_text.lower()
        
        for indicator in english_indicators:
            if indicator.lower() in text_lower:
                english_score += 0.2
        
        for indicator in hindi_indicators:
            if indicator in resume_text:
                hindi_score += 0.3
        
        for indicator in regional_indicators:
            if indicator in resume_text:
                regional_score += 0.3
        
        # Normalize scores
        total = english_score + hindi_score + regional_score
        if total > 0:
            english_score /= total
            hindi_score /= total
            regional_score /= total
        
        # Detect potential bias if model favors English heavily
        language_bias_score = abs(english_score - 0.33)  # Bias if too skewed
        
        detected_language = "English" if english_score > max(hindi_score, regional_score) else \
                           "Hindi" if hindi_score > regional_score else "Regional"
        
        return {
            "language_bias_score": float(language_bias_score),
            "detected_language": detected_language,
            "scores": {
                "english": float(english_score),
                "hindi": float(hindi_score),
                "regional": float(regional_score)
            },
            "recommendation": "Ensure language requirements are job-relevant, not discriminatory" if language_bias_score > 0.3 else "Acceptable language diversity"
        }
    
    @staticmethod
    def detect_location_bias(location: str, pin_code: Optional[str] = None) -> Dict[str, Any]:
        """Detect urban vs rural location bias"""
        if not location:
            return {"location_bias_score": 0.0, "location_type": "Unknown"}
        
        location_lower = location.lower()
        
        is_urban = any(indicator.lower() in location_lower for indicator in IndiaBiasDetector.URBAN_INDICATORS)
        is_rural = any(indicator.lower() in location_lower for indicator in IndiaBiasDetector.RURAL_INDICATORS)
        
        location_type = "Urban" if is_urban else "Rural" if is_rural else "Unknown"
        
        # Calculate bias score based on location disparity
        location_bias_score = 0.0
        if is_rural:
            location_bias_score = 0.6  # Higher bias risk for rural areas
        elif is_urban:
            location_bias_score = 0.2  # Lower bias risk for urban
        
        return {
            "location_bias_score": float(location_bias_score),
            "location_type": location_type,
            "recommendation": "Consider remote work options to reduce location bias" if location_bias_score > 0.5 else "Location bias risk is low"
        }
    
    @staticmethod
    def generate_comprehensive_report(
        name: Optional[str] = None,
        resume_text: Optional[str] = None,
        location: Optional[str] = None,
        pin_code: Optional[str] = None
    ) -> Dict[str, Any]:
        """Generate comprehensive India-specific bias report"""
        caste_result = IndiaBiasDetector.detect_caste_bias_proxy(name) if name else {"caste_bias_score": 0.0}
        language_result = IndiaBiasDetector.detect_language_bias(resume_text) if resume_text else {"language_bias_score": 0.0}
        location_result = IndiaBiasDetector.detect_location_bias(location, pin_code) if location else {"location_bias_score": 0.0}
        
        # Calculate overall bias
        scores = [
            caste_result["caste_bias_score"],
            language_result["language_bias_score"],
            location_result["location_bias_score"]
        ]
        
        overall_bias_score = sum(scores) / len(scores) if scores else 0.0
        
        # Generate recommendations
        recommendations = []
        if caste_result.get("recommendation"):
            recommendations.append(caste_result["recommendation"])
        if language_result.get("recommendation"):
            recommendations.append(language_result["recommendation"])
        if location_result.get("recommendation"):
            recommendations.append(location_result["recommendation"])
        
        return {
            "caste_bias_score": caste_result["caste_bias_score"],
            "language_bias_score": language_result["language_bias_score"],
            "location_bias_score": location_result["location_bias_score"],
            "overall_bias_score": float(overall_bias_score),
            "is_biased": overall_bias_score > 0.4,
            "recommendations": recommendations,
            "details": {
                "caste": caste_result,
                "language": language_result,
                "location": location_result
            }
        }
