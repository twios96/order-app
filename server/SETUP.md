# FastAPI 백엔드 설치 및 설정 가이드

## 📋 필수 요구사항

- **Python 3.9 이상**
- **PostgreSQL 12 이상**
- **pip** (Python 패키지 관리자)

---

## 🚀 빠른 시작 (Windows)

### 1단계: Python 가상 환경 생성

```powershell
# server 디렉토리로 이동
cd server

# 가상 환경 생성
python -m venv venv

# 가상 환경 활성화
.\venv\Scripts\activate

# 성공 시 프롬프트 앞에 (venv) 표시됨
```

### 2단계: 의존성 설치

```powershell
# requirements.txt의 모든 패키지 설치
pip install -r requirements.txt

# 설치 확인
pip list
```

### 3단계: 환경 변수 설정

`.env` 파일을 생성하고 다음 내용을 입력:

```env
# 데이터베이스
DATABASE_URL=postgresql://postgres:password@localhost:5432/coffee_order_db
DB_HOST=localhost
DB_PORT=5432
DB_NAME=coffee_order_db
DB_USER=postgres
DB_PASSWORD=password

# 서버
PORT=8000
HOST=0.0.0.0
RELOAD=true

# 환경
ENVIRONMENT=development

# CORS
CORS_ORIGINS=["http://localhost:5173","http://localhost:5174"]

# JWT (추후 사용)
SECRET_KEY=dev-secret-key-change-in-production
ALGORITHM=HS256
```

**주의:** PostgreSQL 비밀번호를 본인의 설정에 맞게 변경하세요!

### 4단계: PostgreSQL 데이터베이스 생성

PostgreSQL에 접속하여 데이터베이스를 생성:

```sql
-- psql 또는 pgAdmin에서 실행
CREATE DATABASE coffee_order_db;
```

또는 명령줄에서:

```powershell
# PostgreSQL이 설치된 경로에서
psql -U postgres -c "CREATE DATABASE coffee_order_db"
```

### 5단계: 데이터베이스 테이블 생성

```powershell
# main.py가 자동으로 테이블을 생성하지만,
# Alembic으로 마이그레이션을 관리할 수도 있습니다

# 서버를 실행하면 자동으로 테이블이 생성됩니다
python main.py
```

### 6단계: 서버 실행

```powershell
# 방법 1: uvicorn으로 실행 (권장)
uvicorn main:app --reload --host 0.0.0.0 --port 8000

# 방법 2: Python으로 직접 실행
python main.py
```

### 7단계: API 문서 확인

브라우저에서 다음 URL을 열어보세요:

- **Swagger UI**: http://localhost:8000/docs
- **ReDoc**: http://localhost:8000/redoc
- **헬스 체크**: http://localhost:8000/health

---

## 🔧 추가 설정

### 초기 데이터 삽입 (시드 데이터)

데이터베이스에 테스트용 메뉴와 옵션을 추가:

```sql
-- 메뉴 추가
INSERT INTO menus (name, description, price, image_url, stock) VALUES
('아메리카노(ICE)', '깔끔한 아이스 아메리카노', 4000, 'https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=400', 10),
('아메리카노(HOT)', '따뜻한 아메리카노', 4000, 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=400', 10),
('카페라떼', '부드러운 우유와 에스프레소', 5000, 'https://images.unsplash.com/photo-1561047029-3000c68339ca?w=400', 8),
('카푸치노', '우유 거품이 특징', 5000, 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400', 8),
('바닐라라떼', '달콤한 바닐라 향', 5500, 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400', 5),
('카라멜 마키아또', '카라멜 시럽과 우유', 5500, 'https://images.unsplash.com/photo-1599639957043-f3aa5c986398?w=400', 7);

-- 옵션 추가
INSERT INTO options (name, price, menu_id) VALUES
('샷 추가', 500, NULL),
('시럽 추가', 0, NULL);
```

### Alembic 마이그레이션 설정 (선택사항)

더 체계적인 데이터베이스 관리를 위해:

```powershell
# Alembic 초기화
alembic init alembic

# alembic/env.py 파일 수정 후
# 마이그레이션 생성
alembic revision --autogenerate -m "Initial migration"

# 마이그레이션 적용
alembic upgrade head
```

---

## 🧪 테스트 실행

```powershell
# 모든 테스트 실행
pytest

# 상세 출력
pytest -v

# 특정 테스트 파일만 실행
pytest tests/test_main.py

# 코드 커버리지
pytest --cov=app
```

---

## 🐛 문제 해결

### 문제 1: 가상 환경 활성화 안 됨

**증상:** `.\venv\Scripts\activate` 실행 시 에러

**해결:**
```powershell
# PowerShell 실행 정책 변경
Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned

# 다시 시도
.\venv\Scripts\activate
```

### 문제 2: PostgreSQL 연결 실패

**증상:** `could not connect to server`

**해결:**
1. PostgreSQL 서비스가 실행 중인지 확인
2. `.env` 파일의 데이터베이스 설정 확인
3. 방화벽 설정 확인

### 문제 3: 패키지 설치 오류

**증상:** `pip install` 실패

**해결:**
```powershell
# pip 업그레이드
python -m pip install --upgrade pip

# 다시 설치
pip install -r requirements.txt
```

### 문제 4: 포트 충돌

**증상:** `Address already in use`

**해결:**
```powershell
# 다른 포트 사용
uvicorn main:app --reload --port 8001

# 또는 .env 파일에서 PORT 변경
```

---

## 📚 다음 단계

1. ✅ 서버 설치 및 실행
2. 📖 API 문서 확인 (http://localhost:8000/docs)
3. 🧪 Swagger UI에서 API 테스트
4. 🔗 프론트엔드와 연동
5. 📊 데이터베이스 모니터링

---

## 💡 유용한 명령어

```powershell
# 가상 환경 활성화 확인
where python
# 출력: C:\...\server\venv\Scripts\python.exe

# 설치된 패키지 목록
pip list

# 패키지 버전 확인
pip show fastapi

# 서버 로그 파일로 저장
python main.py > server.log 2>&1

# 백그라운드 실행 (Windows에서는 start 사용)
start /B python main.py
```

---

## 🎉 완료!

이제 FastAPI 백엔드 서버가 실행되었습니다!

- API 문서: http://localhost:8000/docs
- 프론트엔드 연동: `http://localhost:8000/api/menus` 등의 엔드포인트 사용

