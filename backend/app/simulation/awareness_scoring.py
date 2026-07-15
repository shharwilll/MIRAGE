# app/simulation/awareness_scoring.py
from app.models import SimulationSubmitResponse
from app.data.dummy_scenarios import DUMMY_SCENARIOS

def grade_response(scenario_id: str, selected_action: str) -> SimulationSubmitResponse:
    """
    Grades user decision in the simulated phishing lab.
    If correct action is selected, returns a score of 100 with positive feedback.
    Otherwise, returns a score of 0, list of missed red flags, and learning tips.
    """
    # Locate the scenario
    target_scenario = None
    for sc in DUMMY_SCENARIOS:
        if sc["scenario_id"] == scenario_id:
            target_scenario = sc
            break

    if not target_scenario:
        raise ValueError("Invalid scenario identifier requested.")

    correct = target_scenario["correct_action"]
    learning_tip = target_scenario["learning_tip"]
    explanation = target_scenario["explanation"]

    # Simple normalization for comparison
    sel_norm = selected_action.strip().lower()
    corr_norm = correct.strip().lower()

    if sel_norm == corr_norm:
        score = 100
        feedback = (
            f"CORRECT DECISION! Excellent analysis. You correctly selected '{correct}'. "
            f"Reasoning: {explanation}"
        )
        red_flags_missed = []
    else:
        score = 0
        feedback = (
            f"INCORRECT DECISION. You selected '{selected_action}' but the correct action "
            f"was '{correct}'. Take a look at the red flags you missed in the message."
        )
        red_flags_missed = target_scenario["visible_red_flags"]

    return SimulationSubmitResponse(
        score=score,
        feedback=feedback,
        red_flags_missed=red_flags_missed,
        correct_action=correct,
        learning_tip=learning_tip
    )
