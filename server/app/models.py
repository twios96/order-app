"""
SQLAlchemy 데이터베이스 모델 정의
"""
from sqlalchemy import Column, Integer, String, Text, TIMESTAMP, ForeignKey, Enum, CheckConstraint
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from app.database import Base
import enum


class OrderStatus(str, enum.Enum):
    """주문 상태 열거형"""
    PENDING = "주문 접수"
    IN_PROGRESS = "제조 중"
    COMPLETED = "제조 완료"


class Menu(Base):
    """메뉴 테이블"""
    __tablename__ = "menus"
    
    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    name = Column(String(100), nullable=False, unique=True, index=True)
    description = Column(Text, nullable=True)
    price = Column(Integer, nullable=False)
    image_url = Column(String(500), nullable=True)
    stock = Column(Integer, nullable=False, default=0)
    created_at = Column(TIMESTAMP, server_default=func.now(), nullable=False)
    updated_at = Column(
        TIMESTAMP,
        server_default=func.now(),
        onupdate=func.now(),
        nullable=False
    )
    
    __table_args__ = (
        CheckConstraint('price >= 0', name='check_price_positive'),
        CheckConstraint('stock >= 0', name='check_stock_positive'),
    )


class Option(Base):
    """옵션 테이블"""
    __tablename__ = "options"
    
    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    name = Column(String(50), nullable=False)
    price = Column(Integer, nullable=False, default=0)
    menu_id = Column(Integer, ForeignKey('menus.id', ondelete='SET NULL'), nullable=True)
    created_at = Column(TIMESTAMP, server_default=func.now(), nullable=False)


class Order(Base):
    """주문 테이블"""
    __tablename__ = "orders"
    
    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    total_amount = Column(Integer, nullable=False)
    status = Column(
        Enum(OrderStatus),
        nullable=False,
        default=OrderStatus.PENDING,
        index=True
    )
    created_at = Column(TIMESTAMP, server_default=func.now(), nullable=False, index=True)
    updated_at = Column(
        TIMESTAMP,
        server_default=func.now(),
        onupdate=func.now(),
        nullable=False
    )
    
    # Relationships
    items = relationship("OrderItem", back_populates="order", cascade="all, delete-orphan")
    
    __table_args__ = (
        CheckConstraint('total_amount >= 0', name='check_total_amount_positive'),
    )


class OrderItem(Base):
    """주문 항목 테이블"""
    __tablename__ = "order_items"
    
    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    order_id = Column(
        Integer,
        ForeignKey('orders.id', ondelete='CASCADE'),
        nullable=False,
        index=True
    )
    menu_id = Column(
        Integer,
        ForeignKey('menus.id', ondelete='RESTRICT'),
        nullable=False,
        index=True
    )
    quantity = Column(Integer, nullable=False)
    price = Column(Integer, nullable=False)
    subtotal = Column(Integer, nullable=False)
    
    # Relationships
    order = relationship("Order", back_populates="items")
    options = relationship("OrderItemOption", back_populates="order_item", cascade="all, delete-orphan")
    
    __table_args__ = (
        CheckConstraint('quantity > 0', name='check_quantity_positive'),
        CheckConstraint('price >= 0', name='check_item_price_positive'),
        CheckConstraint('subtotal >= 0', name='check_subtotal_positive'),
    )


class OrderItemOption(Base):
    """주문 항목 옵션 테이블"""
    __tablename__ = "order_item_options"
    
    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    order_item_id = Column(
        Integer,
        ForeignKey('order_items.id', ondelete='CASCADE'),
        nullable=False,
        index=True
    )
    option_id = Column(
        Integer,
        ForeignKey('options.id', ondelete='RESTRICT'),
        nullable=False
    )
    option_name = Column(String(50), nullable=False)
    option_price = Column(Integer, nullable=False)
    
    # Relationships
    order_item = relationship("OrderItem", back_populates="options")

