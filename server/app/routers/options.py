"""
옵션 관련 API 라우터
"""
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from typing import List
from app import crud, schemas
from app.dependencies import get_db

router = APIRouter()


@router.get("/options", response_model=List[schemas.OptionResponse])
async def get_options(db: Session = Depends(get_db)):
    """
    모든 옵션 목록 조회
    
    Returns:
        List[OptionResponse]: 옵션 목록
    """
    options = crud.get_options(db)
    return options

