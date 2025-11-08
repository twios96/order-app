"""
애플리케이션 설정 관리
"""
from pydantic_settings import BaseSettings
from typing import List
import json


class Settings(BaseSettings):
    """애플리케이션 설정 클래스"""
    
    # 데이터베이스
    DATABASE_URL: str = "postgresql://postgres:han13579!@localhost:5432/coffee_order_db"
    DB_HOST: str = "localhost"
    DB_PORT: int = 5432
    DB_NAME: str = "coffee_order_db"
    DB_USER: str = "postgres"
    DB_PASSWORD: str = "han13579!"
    
    # 서버
    HOST: str = "0.0.0.0"
    PORT: int = 8000
    RELOAD: bool = True
    
    # 환경
    ENVIRONMENT: str = "development"
    
    # CORS
    CORS_ORIGINS: List[str] = ["http://localhost:5173", "http://localhost:5174"]
    
    # JWT (추후 사용)
    SECRET_KEY: str = "dev-secret-key-change-in-production"
    ALGORITHM: str = "HS256"
    
    class Config:
        env_file = ".env"
        case_sensitive = True
        
        @staticmethod
        def parse_env_var(field_name: str, raw_val: str):
            """환경 변수 파싱 (JSON 배열 처리)"""
            if field_name == 'CORS_ORIGINS':
                try:
                    return json.loads(raw_val)
                except json.JSONDecodeError:
                    return [raw_val]
            return raw_val


# 전역 설정 인스턴스
settings = Settings()

