"""
주문 관련 API 라우터
"""
from fastapi import APIRouter, Depends, HTTPException, status, Query
from sqlalchemy.orm import Session
from typing import List, Optional
from app import crud, schemas
from app.dependencies import get_db

router = APIRouter()


@router.post("/orders", response_model=schemas.OrderResponse, status_code=status.HTTP_201_CREATED)
async def create_order(
    order: schemas.OrderCreate,
    db: Session = Depends(get_db)
):
    """
    새 주문 생성
    
    Args:
        order: 주문 생성 데이터
        
    Returns:
        OrderResponse: 생성된 주문 정보
        
    Raises:
        400: 잘못된 요청 데이터
        409: 재고 부족
    """
    try:
        db_order = crud.create_order(db, order)
        return db_order
    except ValueError as e:
        if "재고" in str(e):
            raise HTTPException(
                status_code=status.HTTP_409_CONFLICT,
                detail=str(e)
            )
        else:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail=str(e)
            )


@router.get("/orders", response_model=List[schemas.OrderResponse])
async def get_orders(
    status_filter: Optional[str] = Query(None, alias="status", description="주문 상태 필터"),
    limit: int = Query(50, ge=1, le=100, description="조회 개수"),
    offset: int = Query(0, ge=0, description="페이지네이션 오프셋"),
    db: Session = Depends(get_db)
):
    """
    주문 목록 조회 (필터링 및 페이지네이션)
    
    Args:
        status_filter: 주문 상태 필터 ('주문 접수', '제조 중', '제조 완료')
        limit: 조회 개수 (기본값: 50, 최대: 100)
        offset: 페이지네이션 오프셋 (기본값: 0)
        
    Returns:
        List[OrderResponse]: 주문 목록
    """
    orders = crud.get_orders(db, status=status_filter, limit=limit, offset=offset)
    return orders


@router.get("/orders/{order_id}", response_model=schemas.OrderResponse)
async def get_order(order_id: int, db: Session = Depends(get_db)):
    """
    특정 주문 조회
    
    Args:
        order_id: 주문 ID
        
    Returns:
        OrderResponse: 주문 정보
        
    Raises:
        404: 주문을 찾을 수 없음
    """
    order = crud.get_order(db, order_id)
    if not order:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="주문을 찾을 수 없습니다"
        )
    return order


@router.patch("/orders/{order_id}/status")
async def update_order_status(
    order_id: int,
    status_update: schemas.OrderStatusUpdate,
    db: Session = Depends(get_db)
):
    """
    주문 상태 변경
    
    Args:
        order_id: 주문 ID
        status_update: 새로운 주문 상태
        
    Returns:
        dict: 업데이트된 주문 정보
        
    Raises:
        400: 잘못된 상태 값
        404: 주문을 찾을 수 없음
    """
    order = crud.update_order_status(db, order_id, status_update.status)
    if not order:
        # 주문이 없거나 잘못된 상태 값
        db_order = crud.get_order(db, order_id)
        if not db_order:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="주문을 찾을 수 없습니다"
            )
        else:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="잘못된 주문 상태입니다"
            )
    
    return {
        "success": True,
        "data": {
            "id": order.id,
            "status": order.status.value,
            "updated_at": order.updated_at
        }
    }

