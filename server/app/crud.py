"""
CRUD (Create, Read, Update, Delete) 작업 함수들
"""
from sqlalchemy.orm import Session
from sqlalchemy import desc
from app import models, schemas
from typing import List, Optional


# ===== 메뉴 CRUD =====

def get_menus(db: Session) -> List[models.Menu]:
    """모든 메뉴 조회"""
    return db.query(models.Menu).all()


def get_menu(db: Session, menu_id: int) -> Optional[models.Menu]:
    """특정 메뉴 조회"""
    return db.query(models.Menu).filter(models.Menu.id == menu_id).first()


def get_menu_by_name(db: Session, name: str) -> Optional[models.Menu]:
    """이름으로 메뉴 조회"""
    return db.query(models.Menu).filter(models.Menu.name == name).first()


def create_menu(db: Session, menu: schemas.MenuCreate) -> models.Menu:
    """메뉴 생성"""
    db_menu = models.Menu(**menu.model_dump())
    db.add(db_menu)
    db.commit()
    db.refresh(db_menu)
    return db_menu


def update_menu_stock(db: Session, menu_id: int, increment: int) -> Optional[models.Menu]:
    """메뉴 재고 수정"""
    menu = get_menu(db, menu_id)
    if menu:
        new_stock = menu.stock + increment
        if new_stock < 0:
            return None  # 재고가 음수가 될 수 없음
        menu.stock = new_stock
        db.commit()
        db.refresh(menu)
    return menu


# ===== 옵션 CRUD =====

def get_options(db: Session) -> List[models.Option]:
    """모든 옵션 조회"""
    return db.query(models.Option).all()


def get_option(db: Session, option_id: int) -> Optional[models.Option]:
    """특정 옵션 조회"""
    return db.query(models.Option).filter(models.Option.id == option_id).first()


def create_option(db: Session, option: schemas.OptionCreate) -> models.Option:
    """옵션 생성"""
    db_option = models.Option(**option.model_dump())
    db.add(db_option)
    db.commit()
    db.refresh(db_option)
    return db_option


# ===== 주문 CRUD =====

def get_orders(
    db: Session,
    status: Optional[str] = None,
    limit: int = 50,
    offset: int = 0
) -> List[models.Order]:
    """주문 목록 조회 (필터링 및 페이지네이션)"""
    query = db.query(models.Order)
    
    if status:
        query = query.filter(models.Order.status == status)
    
    return query.order_by(desc(models.Order.created_at)).offset(offset).limit(limit).all()


def get_order(db: Session, order_id: int) -> Optional[models.Order]:
    """특정 주문 조회"""
    return db.query(models.Order).filter(models.Order.id == order_id).first()


def create_order(db: Session, order_data: schemas.OrderCreate) -> models.Order:
    """
    주문 생성 (트랜잭션 처리)
    
    1. 재고 확인
    2. 주문 생성
    3. 주문 항목 생성
    4. 주문 항목 옵션 생성
    5. 재고 감소
    """
    try:
        # 총 금액 계산 및 재고 확인
        total_amount = 0
        order_items_data = []
        
        for item_data in order_data.items:
            # 메뉴 조회
            menu = get_menu(db, item_data.menu_id)
            if not menu:
                raise ValueError(f"메뉴 ID {item_data.menu_id}를 찾을 수 없습니다")
            
            # 재고 확인
            if menu.stock < item_data.quantity:
                raise ValueError(f"{menu.name}의 재고가 부족합니다 (재고: {menu.stock}개)")
            
            # 옵션 가격 계산
            options_total = 0
            options_data = []
            for option_id in item_data.options:
                option = get_option(db, option_id)
                if not option:
                    raise ValueError(f"옵션 ID {option_id}를 찾을 수 없습니다")
                options_total += option.price
                options_data.append(option)
            
            # 소계 계산
            subtotal = (menu.price + options_total) * item_data.quantity
            total_amount += subtotal
            
            order_items_data.append({
                "menu": menu,
                "quantity": item_data.quantity,
                "price": menu.price,
                "subtotal": subtotal,
                "options": options_data
            })
        
        # 주문 생성
        db_order = models.Order(
            total_amount=total_amount,
            status=models.OrderStatus.PENDING
        )
        db.add(db_order)
        db.flush()  # ID 생성을 위해 flush
        
        # 주문 항목 생성
        for item_data in order_items_data:
            db_order_item = models.OrderItem(
                order_id=db_order.id,
                menu_id=item_data["menu"].id,
                quantity=item_data["quantity"],
                price=item_data["price"],
                subtotal=item_data["subtotal"]
            )
            db.add(db_order_item)
            db.flush()  # ID 생성을 위해 flush
            
            # 주문 항목 옵션 생성
            for option in item_data["options"]:
                db_option = models.OrderItemOption(
                    order_item_id=db_order_item.id,
                    option_id=option.id,
                    option_name=option.name,
                    option_price=option.price
                )
                db.add(db_option)
            
            # 재고 감소
            item_data["menu"].stock -= item_data["quantity"]
        
        db.commit()
        db.refresh(db_order)
        return db_order
        
    except Exception as e:
        db.rollback()
        raise e


def update_order_status(db: Session, order_id: int, status: str) -> Optional[models.Order]:
    """주문 상태 변경"""
    order = get_order(db, order_id)
    if order:
        # 상태 값 검증
        if status == "주문 접수":
            order.status = models.OrderStatus.PENDING
        elif status == "제조 중":
            order.status = models.OrderStatus.IN_PROGRESS
        elif status == "제조 완료":
            order.status = models.OrderStatus.COMPLETED
        else:
            return None
        
        db.commit()
        db.refresh(order)
    return order


# ===== 통계 CRUD =====

def get_order_statistics(db: Session) -> dict:
    """주문 통계 조회"""
    total = db.query(models.Order).count()
    pending = db.query(models.Order).filter(
        models.Order.status == models.OrderStatus.PENDING
    ).count()
    in_progress = db.query(models.Order).filter(
        models.Order.status == models.OrderStatus.IN_PROGRESS
    ).count()
    completed = db.query(models.Order).filter(
        models.Order.status == models.OrderStatus.COMPLETED
    ).count()
    
    return {
        "total_orders": total,
        "pending_orders": pending,
        "in_progress_orders": in_progress,
        "completed_orders": completed
    }

