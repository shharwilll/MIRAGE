# app/config.py

class Settings:
    PROJECT_NAME: str = "MIRAGE"
    VERSION: str = "1.0.0"
    ETHICAL_STATEMENT: str = (
        "MIRAGE: A Controlled Phishing Simulation and Digital Trust Risk Analysis System. "
        "Strictly defensive and awareness-focused. This application does not send real emails, "
        "does not harvest actual user credentials, and uses only sandboxed, educational mock datasets."
    )
    DEFAULT_PORT: int = 8000

settings = Settings()
