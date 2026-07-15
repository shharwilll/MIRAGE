# app/utils/text_utils.py
import re
from urllib.parse import urlparse

def contains_any_keyword(text: str, keywords: list) -> bool:
    """Checks case-insensitively if any keyword in the list is present in the text."""
    if not text:
        return False
    text_lower = text.lower()
    return any(kw.lower() in text_lower for kw in keywords)

def get_domain_from_url(url: str) -> str:
    """Parses URL and extracts the hostname/domain."""
    if not url:
        return ""
    # Ensure scheme is present for urlparse
    if not re.match(r'^[a-zA-Z]+://', url):
        url = "http://" + url
    try:
        parsed = urlparse(url)
        return parsed.netloc.split(':')[0] if parsed.netloc else ""
    except Exception:
        return ""

def has_non_ascii_characters(text: str) -> bool:
    """Returns True if the string contains any non-ASCII/unicode characters (potential homograph)."""
    if not text:
        return False
    return any(ord(char) > 127 for char in text)

def check_homograph_spoof(domain: str) -> bool:
    """
    Checks if a domain is a homograph spoof (contains punycode pattern or non-ASCII characters
    mixed with Latin-looking scripts).
    """
    if not domain:
        return False
    domain_lower = domain.lower()
    if domain_lower.startswith("xn--"):
        return True
    return has_non_ascii_characters(domain_lower)

def extract_brand_keywords(url: str) -> list:
    """Extracts keywords matching popular corporate brands to check for impersonations."""
    brands = ["paypal", "google", "microsoft", "apple", "netflix", "chase", "amazon", "office365", "facebook"]
    found = []
    url_lower = url.lower()
    for brand in brands:
        if brand in url_lower:
            found.append(brand)
    return found
