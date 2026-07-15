# backend/app/auth/routes.py
from fastapi import APIRouter, Depends, HTTPException, status, Request
from fastapi.security import OAuth2PasswordBearer
from app.auth.security import verify_password, create_access_token, decode_access_token
from app.auth.demo_user import DEMO_USER
from app.utils.rate_limiter import login_limiter
from pydantic import BaseModel

router = APIRouter(prefix="/auth", tags=["Authentication"])

# Setup OAuth2 password bearer flow to extract authorization tokens.
# We set auto_error=False to customize our unauthorized responses.
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="auth/login", auto_error=False)

class LoginRequest(BaseModel):
    email: str
    password: str

class UserProfile(BaseModel):
    name: str
    email: str
    academic_detail: str
    institution: str

class LoginResponse(BaseModel):
    access_token: str
    token_type: str
    user: UserProfile

@router.post("/login", response_model=LoginResponse, status_code=status.HTTP_200_OK)
def login(payload: LoginRequest, request: Request):
    """Authenticates the demo user and issues a JWT access token."""
    client_ip = request.client.host if request.client else "unknown"
    login_limiter.check_limit(client_ip)

    email_clean = payload.email.strip().lower()
    
    if email_clean != DEMO_USER["email"].lower():
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid credentials. Verify your email or password."
        )
        
    if not verify_password(payload.password, DEMO_USER["password_hash"]):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid credentials. Verify your email or password."
        )
        
    # Generate access token containing demo user identifier
    token = create_access_token(data={"sub": DEMO_USER["email"]})
    
    return LoginResponse(
        access_token=token,
        token_type="bearer",
        user=UserProfile(
            name=DEMO_USER["name"],
            email=DEMO_USER["email"],
            academic_detail=DEMO_USER["academic_detail"],
            institution=DEMO_USER["institution"]
        )
    )

@router.get("/me", response_model=UserProfile, status_code=status.HTTP_200_OK)
def get_me(token: str = Depends(oauth2_scheme)):
    """Validates the session JWT token and returns the current user profile."""
    if not token:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Not authenticated. Missing authentication token."
        )
        
    payload = decode_access_token(token)
    if not payload or payload.get("sub") != DEMO_USER["email"]:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Not authenticated. Invalid or expired session token."
        )
        
    return UserProfile(
        name=DEMO_USER["name"],
        email=DEMO_USER["email"],
        academic_detail=DEMO_USER["academic_detail"],
        institution=DEMO_USER["institution"]
    )

@router.post("/logout", status_code=status.HTTP_200_OK)
def logout():
    """Performs logout operation. Token invalidation is handled client-side."""
    return {"message": "Successfully logged out from session."}
