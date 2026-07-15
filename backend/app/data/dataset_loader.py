# app/data/dataset_loader.py
import os
import csv
import json
from typing import List, Dict, Any

# Resolve absolute path to project datasets directory
CURRENT_FILE_DIR = os.path.dirname(os.path.abspath(__file__))
# Going up 3 levels from backend/app/data to backend, then up 1 level to project root
PROJECT_ROOT = os.path.abspath(os.path.join(CURRENT_FILE_DIR, "..", "..", ".."))
DATASETS_DIR = os.path.join(PROJECT_ROOT, "datasets")

def _parse_json_list(value: str) -> List[str]:
    """Helper to parse a JSON list string safely, falling back to basic split or empty list."""
    if not value:
        return []
    try:
        parsed = json.loads(value)
        if isinstance(parsed, list):
            return [str(item) for item in parsed]
        return [str(parsed)]
    except (json.JSONDecodeError, TypeError):
        # Fallback for simple comma separation if JSON parse fails
        clean_val = value.strip("[]\"' ")
        if not clean_val:
            return []
        return [item.strip() for item in clean_val.split(",") if item.strip()]

def load_email_samples() -> List[Dict[str, Any]]:
    """Reads email_samples.csv and returns a list of parsed email records."""
    file_path = os.path.join(DATASETS_DIR, "email_samples.csv")
    if not os.path.exists(file_path):
        return []
    
    samples = []
    try:
        with open(file_path, mode="r", encoding="utf-8") as f:
            reader = csv.DictReader(f)
            for row in reader:
                # Deserialize fields
                row["links"] = _parse_json_list(row.get("links", "[]"))
                row["attachments"] = _parse_json_list(row.get("attachments", "[]"))
                row["expected_red_flags"] = _parse_json_list(row.get("expected_red_flags", "[]"))
                # Clean up newlines in body if literal \n was used
                if "body" in row:
                    row["body"] = row["body"].replace("\\n", "\n")
                samples.append(row)
    except Exception as e:
        print(f"Error loading email samples from CSV: {e}")
        return []
    return samples

def load_url_samples() -> List[Dict[str, Any]]:
    """Reads url_samples.csv and returns a list of parsed URL records."""
    file_path = os.path.join(DATASETS_DIR, "url_samples.csv")
    if not os.path.exists(file_path):
        return []
        
    samples = []
    try:
        with open(file_path, mode="r", encoding="utf-8") as f:
            reader = csv.DictReader(f)
            for row in reader:
                row["expected_red_flags"] = _parse_json_list(row.get("expected_red_flags", "[]"))
                samples.append(row)
    except Exception as e:
        print(f"Error loading URL samples from CSV: {e}")
        return []
    return samples

def load_simulation_scenarios() -> List[Dict[str, Any]]:
    """Reads simulation_scenarios.csv and returns a list of parsed scenarios."""
    file_path = os.path.join(DATASETS_DIR, "simulation_scenarios.csv")
    if not os.path.exists(file_path):
        return []
        
    samples = []
    try:
        with open(file_path, mode="r", encoding="utf-8") as f:
            reader = csv.DictReader(f)
            for row in reader:
                row["action_options"] = _parse_json_list(row.get("action_options", "[]"))
                row["red_flags"] = _parse_json_list(row.get("red_flags", "[]"))
                # Clean up body newlines
                if "body" in row:
                    row["body"] = row["body"].replace("\\n", "\n")
                samples.append(row)
    except Exception as e:
        print(f"Error loading simulation scenarios from CSV: {e}")
        return []
    return samples

def get_dataset_summary() -> Dict[str, Any]:
    """Compiles statistics across the local datasets registry."""
    emails = load_email_samples()
    urls = load_url_samples()
    scenarios = load_simulation_scenarios()
    
    phishing_emails = sum(1 for e in emails if e.get("label") == "phishing_like")
    safe_emails = sum(1 for e in emails if e.get("label") == "safe")
    
    risky_urls = sum(1 for u in urls if u.get("label") == "risky_like")
    safe_urls = sum(1 for u in urls if u.get("label") == "safe")
    
    return {
        "total_email_samples": len(emails),
        "phishing_like_email_samples": phishing_emails,
        "safe_email_samples": safe_emails,
        "total_url_samples": len(urls),
        "risky_like_url_samples": risky_urls,
        "safe_url_samples": safe_urls,
        "total_simulation_scenarios": len(scenarios),
        "dataset_ethics_note": (
            "All datasets are fully sanitized, containing only dummy domains (e.g. .example, .test) "
            "and fictional records. No active phishing URLs, real passwords, or production feeds are collected or utilized."
        )
    }
