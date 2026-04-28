from typing import Dict, Any, List
import numpy as np
from app.core.logging import logger

class FairnessEngine:
    """Core fairness metrics calculation engine"""
    
    @staticmethod
    def calculate_demographic_parity(predictions: List[float], protected_attr: List[Any]) -> float:
        """Calculate demographic parity difference"""
        groups = {}
        for pred, attr in zip(predictions, protected_attr):
            if attr not in groups:
                groups[attr] = []
            groups[attr].append(pred)
        
        rates = {k: np.mean(v) for k, v in groups.items()}
        if len(rates) < 2:
            return 0.0
        
        return max(rates.values()) - min(rates.values())
    
    @staticmethod
    def calculate_disparate_impact(predictions: List[float], protected_attr: List[Any]) -> float:
        """Calculate disparate impact ratio"""
        groups = {}
        for pred, attr in zip(predictions, protected_attr):
            if attr not in groups:
                groups[attr] = []
            groups[attr].append(pred)
        
        rates = {k: np.mean(v) for k, v in groups.items()}
        if len(rates) < 2:
            return 1.0
        
        min_rate = min(rates.values())
        max_rate = max(rates.values())
        
        return min_rate / max_rate if max_rate > 0 else 1.0
    
    @staticmethod
    def calculate_equalized_odds(y_true: List[float], y_pred: List[float], protected_attr: List[Any]) -> float:
        """Calculate equalized odds difference"""
        groups = {}
        for true, pred, attr in zip(y_true, y_pred, protected_attr):
            if attr not in groups:
                groups[attr] = {"tp": 0, "fp": 0, "total": 0}
            
            groups[attr]["total"] += 1
            if true == 1 and pred == 1:
                groups[attr]["tp"] += 1
            elif true == 0 and pred == 1:
                groups[attr]["fp"] += 1
        
        tpr_diff = 0
        fpr_diff = 0
        
        for attr, stats in groups.items():
            tpr = stats["tp"] / stats["total"] if stats["total"] > 0 else 0
            fpr = stats["fp"] / stats["total"] if stats["total"] > 0 else 0
            tpr_diff = max(tpr_diff, tpr)
            fpr_diff = max(fpr_diff, fpr)
        
        return tpr_diff + fpr_diff
    
    @staticmethod
    def calculate_fairness_report(
        predictions: List[float],
        protected_attributes: Dict[str, List[Any]],
        threshold: float = 0.2
    ) -> Dict[str, Any]:
        """Generate comprehensive fairness report"""
        metrics = {}
        recommendations = []
        
        for attr_name, attr_values in protected_attributes.items():
            dp = FairnessEngine.calculate_demographic_parity(predictions, attr_values)
            di = FairnessEngine.calculate_disparate_impact(predictions, attr_values)
            
            metrics[attr_name] = {
                "demographic_parity": float(dp),
                "disparate_impact": float(di),
                "is_fair": dp < threshold and di > 0.8
            }
            
            if dp >= threshold:
                recommendations.append(
                    f"{attr_name} shows demographic parity difference of {dp:.2f}. "
                    f"Consider reweighting or resampling."
                )
            if di < 0.8:
                recommendations.append(
                    f"{attr_name} shows disparate impact of {di:.2f}. "
                    f"This may indicate adverse impact."
                )
        
        overall_score = np.mean([
            1.0 - m["demographic_parity"] for m in metrics.values()
        ])
        
        return {
            "metrics": metrics,
            "overall_score": float(overall_score),
            "is_fair": overall_score > (1.0 - threshold),
            "recommendations": recommendations
        }
