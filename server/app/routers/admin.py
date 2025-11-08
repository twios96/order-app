"""
관리자 관련 API 라우터
"""
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app import crud, schemas
from app.dependencies import get_db

router = APIRouter()


@router.get("/dashboard", response_model=schemas.DashboardResponse)
async def get_dashboard(db: Session = Depends(get_db)):
    """
    관리자 대시보드 데이터 조회
    
    통계, 재고 현황, 최근 주문 목록을 포함합니다.
    
    Returns:
        DashboardResponse: 대시보드 데이터
    """
    # 통계 조회
    stats = crud.get_order_statistics(db)
    
    # 재고 현황 조회
    menus = crud.get_menus(db)
    menu_stocks = [
        schemas.MenuStockResponse(
            id=menu.id,
            name=menu.name,
            stock=menu.stock
        )
        for menu in menus
    ]
    
    # 최근 주문 목록 조회 (최근 10개)
    recent_orders = crud.get_orders(db, limit=10, offset=0)
    
    return schemas.DashboardResponse(
        statistics=schemas.DashboardStats(**stats),
        menus=menu_stocks,
        recent_orders=recent_orders
    )

