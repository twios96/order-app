"""
Pydantic 스키마 정의 (데이터 검증 및 직렬화)
"""
from pydantic import BaseModel, Field, ConfigDict
from typing import List, Optional
from datetime import datetime


# ===== 메뉴 스키마 =====

class MenuBase(BaseModel):
    """메뉴 기본 스키마"""
    name: str = Field(..., max_length=100, description="메뉴 이름")
    description: Optional[str] = Field(None, description="메뉴 설명")
    price: int = Field(..., ge=0, description="기본 가격 (원)")
    image_url: Optional[str] = Field(None, max_length=500, description="이미지 URL")
    stock: int = Field(..., ge=0, description="재고 수량")


class MenuCreate(MenuBase):
    """메뉴 생성 스키마"""
    pass


class MenuUpdate(BaseModel):
    """메뉴 수정 스키마"""
    name: Optional[str] = Field(None, max_length=100)
    description: Optional[str] = None
    price: Optional[int] = Field(None, ge=0)
    image_url: Optional[str] = Field(None, max_length=500)
    stock: Optional[int] = Field(None, ge=0)


class MenuResponse(MenuBase):
    """메뉴 응답 스키마"""
    id: int
    created_at: datetime
    updated_at: datetime
    
    model_config = ConfigDict(from_attributes=True)


class StockUpdate(BaseModel):
    """재고 수정 스키마"""
    increment: int = Field(..., description="재고 증감량 (양수: 증가, 음수: 감소)")


# ===== 옵션 스키마 =====

class OptionBase(BaseModel):
    """옵션 기본 스키마"""
    name: str = Field(..., max_length=50, description="옵션 이름")
    price: int = Field(default=0, ge=0, description="옵션 가격 (원)")
    menu_id: Optional[int] = Field(None, description="특정 메뉴 ID (NULL이면 모든 메뉴에 적용)")


class OptionCreate(OptionBase):
    """옵션 생성 스키마"""
    pass


class OptionResponse(OptionBase):
    """옵션 응답 스키마"""
    id: int
    created_at: datetime
    
    model_config = ConfigDict(from_attributes=True)


# ===== 주문 스키마 =====

class OrderItemOptionCreate(BaseModel):
    """주문 항목 옵션 생성 스키마"""
    option_id: int = Field(..., gt=0, description="옵션 ID")


class OrderItemCreate(BaseModel):
    """주문 항목 생성 스키마"""
    menu_id: int = Field(..., gt=0, description="메뉴 ID")
    quantity: int = Field(..., gt=0, description="수량")
    options: List[int] = Field(default=[], description="옵션 ID 목록")


class OrderCreate(BaseModel):
    """주문 생성 스키마"""
    items: List[OrderItemCreate] = Field(..., min_length=1, description="주문 항목 목록")


class OrderItemOptionResponse(BaseModel):
    """주문 항목 옵션 응답 스키마"""
    id: int
    option_name: str
    option_price: int
    
    model_config = ConfigDict(from_attributes=True)


class OrderItemResponse(BaseModel):
    """주문 항목 응답 스키마"""
    id: int
    menu_id: int
    quantity: int
    price: int
    subtotal: int
    options: List[OrderItemOptionResponse] = []
    
    model_config = ConfigDict(from_attributes=True)


class OrderResponse(BaseModel):
    """주문 응답 스키마"""
    id: int
    total_amount: int
    status: str
    created_at: datetime
    updated_at: datetime
    items: List[OrderItemResponse] = []
    
    model_config = ConfigDict(from_attributes=True)


class OrderStatusUpdate(BaseModel):
    """주문 상태 수정 스키마"""
    status: str = Field(..., pattern="^(주문 접수|제조 중|제조 완료)$", description="주문 상태")


# ===== 통계 스키마 =====

class DashboardStats(BaseModel):
    """대시보드 통계 스키마"""
    total_orders: int = Field(..., description="총 주문 수")
    pending_orders: int = Field(..., description="주문 접수 수")
    in_progress_orders: int = Field(..., description="제조 중 수")
    completed_orders: int = Field(..., description="제조 완료 수")


class MenuStockResponse(BaseModel):
    """메뉴 재고 응답 스키마"""
    id: int
    name: str
    stock: int
    
    model_config = ConfigDict(from_attributes=True)


class DashboardResponse(BaseModel):
    """대시보드 응답 스키마"""
    statistics: DashboardStats
    menus: List[MenuStockResponse]
    recent_orders: List[OrderResponse]


# ===== 공통 응답 스키마 =====

class SuccessResponse(BaseModel):
    """성공 응답 스키마"""
    success: bool = True
    data: Optional[dict] = None
    message: Optional[str] = None


class ErrorResponse(BaseModel):
    """에러 응답 스키마"""
    success: bool = False
    error: dict

