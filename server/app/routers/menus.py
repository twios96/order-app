"""
메뉴 관련 API 라우터
"""
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
from app import crud, schemas
from app.dependencies import get_db

router = APIRouter()


@router.get("/menus", response_model=List[schemas.MenuResponse])
async def get_menus(db: Session = Depends(get_db)):
    """
    모든 메뉴 목록 조회
    
    Returns:
        List[MenuResponse]: 메뉴 목록
    """
    menus = crud.get_menus(db)
    return menus


@router.get("/menus/{menu_id}", response_model=schemas.MenuResponse)
async def get_menu(menu_id: int, db: Session = Depends(get_db)):
    """
    특정 메뉴 조회
    
    Args:
        menu_id: 메뉴 ID
        
    Returns:
        MenuResponse: 메뉴 정보
        
    Raises:
        404: 메뉴를 찾을 수 없음
    """
    menu = crud.get_menu(db, menu_id)
    if not menu:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="메뉴를 찾을 수 없습니다"
        )
    return menu


@router.patch("/menus/{menu_id}/stock")
async def update_menu_stock(
    menu_id: int,
    stock_update: schemas.StockUpdate,
    db: Session = Depends(get_db)
):
    """
    메뉴 재고 수정
    
    Args:
        menu_id: 메뉴 ID
        stock_update: 재고 증감량
        
    Returns:
        dict: 업데이트된 메뉴 정보
        
    Raises:
        404: 메뉴를 찾을 수 없음
        400: 재고가 음수가 되는 경우
    """
    menu = crud.update_menu_stock(db, menu_id, stock_update.increment)
    if not menu:
        # 메뉴가 없거나 재고가 음수가 되는 경우
        db_menu = crud.get_menu(db, menu_id)
        if not db_menu:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="메뉴를 찾을 수 없습니다"
            )
        else:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="재고가 음수가 될 수 없습니다"
            )
    
    return {
        "success": True,
        "data": {
            "id": menu.id,
            "name": menu.name,
            "stock": menu.stock
        }
    }

