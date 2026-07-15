# tests/test_simulation.py
import pytest
from app.simulation.awareness_scoring import grade_response
from app.simulation.scenarios import get_all_scenarios

def test_get_scenarios():
    scenarios = get_all_scenarios()
    assert len(scenarios) == 5
    assert scenarios[0].scenario_id == "sim_scholarship"

def test_correct_simulation_grading():
    # Submit correct response for scholarship scam
    result = grade_response(
        scenario_id="sim_scholarship",
        selected_action="Report as Phishing"
    )
    assert result.score == 100
    assert "CORRECT" in result.feedback
    assert len(result.red_flags_missed) == 0

def test_incorrect_simulation_grading():
    # Submit incorrect response for bank lock scam
    result = grade_response(
        scenario_id="sim_bank_verification",
        selected_action="Trust/Verify"
    )
    assert result.score == 0
    assert "INCORRECT" in result.feedback
    assert len(result.red_flags_missed) > 0
    assert result.correct_action == "Report as Phishing"

def test_invalid_scenario_id():
    with pytest.raises(ValueError):
        grade_response(
            scenario_id="invalid_id",
            selected_action="Report as Phishing"
        )
