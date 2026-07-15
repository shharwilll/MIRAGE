# app/simulation/scenarios.py
from typing import List
from app.models import ScenarioResponse
from app.data.dummy_scenarios import DUMMY_SCENARIOS

def get_all_scenarios() -> List[ScenarioResponse]:
    """Retrieves all static mock educational simulation scenarios."""
    scenarios = []
    for sc in DUMMY_SCENARIOS:
        scenarios.append(ScenarioResponse(**sc))
    return scenarios
