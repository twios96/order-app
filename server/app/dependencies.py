"""
의존성 주입 함수들
"""
from sqlalchemy.orm import Session
from app.database import SessionLocal


def get_db():
    """
    데이터베이스 세션 의존성
    
    FastAPI의 Depends와 함께 사용하여
    각 요청마다 새로운 데이터베이스 세션을 생성하고
    요청 종료 후 자동으로 세션을 닫습니다.
    
    Yields:
        Session: SQLAlchemy 데이터베이스 세션
    
    Example:
        @app.get("/items")
        def read_items(db: Session = Depends(get_db)):
            return db.query(Item).all()
    """
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

