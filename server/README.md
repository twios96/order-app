# 커피 주문 앱 - 백엔드 서버 (FastAPI)

FastAPI 기반의 커피 주문 및 관리 시스템 백엔드 API

## 📋 요구사항

- Python 3.8+
- PostgreSQL 12+
- pip (Python 패키지 관리자)

## 🚀 시작하기

### 1. 가상 환경 생성 및 활성화

```bash
# 가상 환경 생성
python -m venv venv

# Windows
.\venv\Scripts\activate

# macOS/Linux
source venv/bin/activate
```

### 2. 패키지 설치

```bash
pip install -r requirements.txt
```

### 3. 환경 변수 설정

`.env.example` 파일을 복사하여 `.env` 파일을 생성하고 설정을 입력합니다:

```bash
# Windows
copy .env.example .env

# macOS/Linux
cp .env.example .env
```

그런 다음 `.env` 파일을 열어 실제 값으로 수정합니다:

```env
DATABASE_URL=postgresql://postgres:YOUR_PASSWORD@localhost:5432/coffee_order_db
DB_PASSWORD=YOUR_PASSWORD
```

### 4. 데이터베이스 설정

```bash
# 데이터베이스 생성 및 초기 데이터 삽입
python setup_database.py
```

### 5. 서버 실행

```bash
# 개발 모드 (자동 재시작)
uvicorn main:app --reload

# 또는
python main.py

# 프로덕션 모드
gunicorn main:app -w 4 -k uvicorn.workers.UvicornWorker
```

서버가 실행되면 다음 주소로 접속할 수 있습니다:
- API: http://localhost:8000
- Swagger UI: http://localhost:8000/docs
- ReDoc: http://localhost:8000/redoc

## 📡 API 엔드포인트

### 기본

- `GET /` - API 정보
- `GET /health` - 헬스 체크
- `GET /docs` - Swagger UI (API 문서)
- `GET /redoc` - ReDoc (API 문서)

### 메뉴

- `GET /api/menus` - 메뉴 목록 조회
- `GET /api/menus/{id}` - 특정 메뉴 조회
- `PATCH /api/menus/{id}/stock` - 재고 수정

### 주문

- `GET /api/orders` - 주문 목록 조회
- `POST /api/orders` - 주문 생성
- `GET /api/orders/{id}` - 특정 주문 조회
- `PATCH /api/orders/{id}/status` - 주문 상태 변경

### 옵션

- `GET /api/options` - 옵션 목록 조회

### 관리자

- `GET /api/admin/dashboard` - 관리자 대시보드 통계

## 🗄️ 데이터베이스 구조

- **menus** - 커피 메뉴 정보
- **options** - 옵션 정보 (샷 추가, 시럽 추가 등)
- **orders** - 주문 정보
- **order_items** - 주문 항목 정보
- **order_item_options** - 주문 항목 옵션 정보

## 🧪 테스트

```bash
# 모든 테스트 실행
pytest

# 커버리지와 함께 실행
pytest --cov=app

# 특정 테스트 파일 실행
pytest tests/test_main.py
```

## 📦 프로젝트 구조

```
server/
├── app/
│   ├── __init__.py
│   ├── config.py           # 설정 관리
│   ├── database.py         # 데이터베이스 연결
│   ├── models.py           # SQLAlchemy 모델
│   ├── schemas.py          # Pydantic 스키마
│   ├── crud.py             # CRUD 연산
│   ├── dependencies.py     # 의존성 주입
│   └── routers/            # API 라우터
│       ├── menus.py
│       ├── options.py
│       ├── orders.py
│       └── admin.py
├── tests/                  # 테스트 파일
├── main.py                 # FastAPI 앱 진입점
├── requirements.txt        # Python 의존성
├── .env                    # 환경 변수 (gitignore)
└── .env.example            # 환경 변수 템플릿

```

## 🔒 보안 주의사항

**절대 깃허브에 올리면 안 되는 파일들:**
- `.env` - 데이터베이스 비밀번호 등 민감한 정보 포함
- `venv/` - 가상 환경 폴더
- `__pycache__/` - Python 캐시 파일
- `*.log` - 로그 파일

이미 `.gitignore` 파일에 설정되어 있으므로 자동으로 제외됩니다.

## 🛠️ 개발 팁

### API 문서 확인
- http://localhost:8000/docs 에서 모든 API를 테스트할 수 있습니다.

### 데이터베이스 마이그레이션
```bash
# Alembic 초기화 (최초 1회)
alembic init alembic

# 마이그레이션 파일 생성
alembic revision --autogenerate -m "설명"

# 마이그레이션 적용
alembic upgrade head
```

### curl로 API 테스트 (예시)
```bash
# 메뉴 목록 조회
curl http://localhost:8000/api/menus

# 주문 생성
curl -X POST http://localhost:8000/api/orders \
  -H "Content-Type: application/json" \
  -d '{"items":[{"menu_id":1,"quantity":2}]}'
```

## 📝 라이센스

이 프로젝트는 개인 학습 및 개발용입니다.
