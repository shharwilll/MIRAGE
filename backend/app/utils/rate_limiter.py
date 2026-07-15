# app/utils/rate_limiter.py
import time
from typing import Dict, List
from fastapi import HTTPException, status

class InMemoryRateLimiter:
    """
    Lightweight, self-contained, in-memory rate limiter using a sliding window.
    Designed for local educational mock runs without database dependencies.
    """
    def __init__(self, requests_limit: int, window_seconds: int, resource_name: str):
        self.requests_limit = requests_limit
        self.window_seconds = window_seconds
        self.resource_name = resource_name
        self.history: Dict[str, List[float]] = {}

    def check_limit(self, client_ip: str):
        """
        Validates requests count for a client IP.
        Raises HTTP 429 Too Many Requests if the limit is exceeded.
        """
        now = time.time()
        
        # Initialize client IP history if missing
        if client_ip not in self.history:
            self.history[client_ip] = []
            
        # Filter timestamps: keep only those within the sliding window
        self.history[client_ip] = [
            t for t in self.history[client_ip] 
            if now - t < self.window_seconds
        ]
        
        # Check limit threshold
        if len(self.history[client_ip]) >= self.requests_limit:
            raise HTTPException(
                status_code=status.HTTP_429_TOO_MANY_REQUESTS,
                detail=(
                    f"Rate limit exceeded for {self.resource_name}. "
                    f"Maximum {self.requests_limit} requests allowed per {self.window_seconds} seconds. "
                    "Please try again shortly."
                )
            )
            
        # Append current request timestamp
        self.history[client_ip].append(now)

# Initialize standard limiters for the platform
login_limiter = InMemoryRateLimiter(requests_limit=5, window_seconds=60, resource_name="authentication attempts")
analyzer_limiter = InMemoryRateLimiter(requests_limit=15, window_seconds=60, resource_name="heuristic scanner")
simulation_limiter = InMemoryRateLimiter(requests_limit=15, window_seconds=60, resource_name="simulation submissions")
