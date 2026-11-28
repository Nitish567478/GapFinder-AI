from fastapi import APIRouter, Depends, HTTPException, status, Request
from typing import Optional
from sqlalchemy.orm import Session
from ..database import get_db
from ..models.user import User
from ..schemas.auth import UserRegister, UserLogin, UserResponse, TokenResponse
from ..services.security import verify_password, get_password_hash, create_access_token, get_current_user

router = APIRouter(prefix="/auth", tags=["Authentication"])

@router.post("/register", response_model=TokenResponse)
async def register(
    user_in: Optional[UserRegister] = None,
    request: Request = None,
    db: Session = Depends(get_db)
):
    name = (user_in.name if user_in else "") or ""
    email = (user_in.email if user_in else "") or ""
    password = (user_in.password if user_in else "") or ""

    if (not name or not email or not password) and request is not None and hasattr(request, "headers"):
        try:
            content_type = request.headers.get("content-type", "")
            if "application/json" in content_type:
                data = await request.json()
            else:
                form = await request.form()
                data = dict(form)
            name = name or str(data.get("name") or "")
            email = email or str(data.get("email") or "")
            password = password or str(data.get("password") or "")
        except Exception:
            pass

    name = name.strip()
    email = email.strip().lower()
    password = str(password)

    if not name:
        raise HTTPException(status_code=400, detail="Please enter your full name")
    if not email or "@" not in email or "." not in email:
        raise HTTPException(status_code=400, detail="Please enter a valid email address")
    if not password or len(password) < 4:
        raise HTTPException(status_code=400, detail="Password must be at least 4 characters")

    existing = db.query(User).filter(User.email == email).first()
    if existing:
        raise HTTPException(status_code=400, detail="An account with this email already exists")

    hashed_pwd = get_password_hash(password)
    user = User(
        name=name,
        email=email,
        password_hash=hashed_pwd
    )
    db.add(user)
    db.commit()
    db.refresh(user)

    token = create_access_token(data={"sub": user.id, "email": user.email})
    return {
        "access_token": token,
        "token_type": "bearer",
        "user": user
    }

@router.post("/login", response_model=TokenResponse)
async def login(
    login_in: Optional[UserLogin] = None,
    request: Request = None,
    db: Session = Depends(get_db)
):
    email = (login_in.email if login_in else "") or (login_in.username if login_in else "") or ""
    password = (login_in.password if login_in else "") or ""

    if (not email or not password) and request is not None and hasattr(request, "headers"):
        try:
            content_type = request.headers.get("content-type", "")
            if "application/json" in content_type:
                data = await request.json()
            else:
                form = await request.form()
                data = dict(form)
            email = email or str(data.get("email") or data.get("username") or "")
            password = password or str(data.get("password") or "")
        except Exception:
            pass

    email = email.strip().lower()
    password = str(password)

    if not email or not password:
        raise HTTPException(status_code=400, detail="Please provide both email and password")

    user = db.query(User).filter(User.email == email).first()
    if not user or not verify_password(password, user.password_hash):
        raise HTTPException(status_code=401, detail="Invalid email or password")

    token = create_access_token(data={"sub": user.id, "email": user.email})
    return {
        "access_token": token,
        "token_type": "bearer",
        "user": user
    }

@router.get("/me", response_model=UserResponse)
def get_me(current_user: User = Depends(get_current_user)):
    return current_user

@router.post("/logout")
def logout(current_user: User = Depends(get_current_user)):
    return {"message": "Successfully logged out"}
