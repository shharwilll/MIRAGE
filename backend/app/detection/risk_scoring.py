# app/detection/risk_scoring.py
from typing import List, Dict

def calculate_risk_level(score: int) -> str:
    """Maps a risk score (0-100) to a risk level category."""
    if score < 25:
        return "Low"
    elif score < 50:
        return "Medium"
    elif score < 75:
        return "High"
    else:
        return "Critical"

def compile_score(red_flags: List[Dict[str, int]], trust_signals: List[Dict[str, int]]) -> tuple:
    """
    Compiles a weighted risk score by summing red flag weights and subtracting trust signals.
    Caps the final score between 0 and 100.
    Returns: (score, red_flag_descriptions, trust_signal_descriptions)
    """
    score = 0
    flag_descs = []
    signal_descs = []

    # Accumulate red flags
    for flag in red_flags:
        score += flag["weight"]
        flag_descs.append(flag["description"])

    # Subtract trust signals (mitigations)
    for signal in trust_signals:
        score -= signal["weight"]
        signal_descs.append(signal["description"])

    # Bound the score
    score = max(0, min(100, score))
    return score, flag_descs, signal_descs
