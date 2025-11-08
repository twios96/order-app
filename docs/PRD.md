# 커피 주문 앱

## 1. 프로젝트 개요

###1.1 프로젝트명
커피 주문 앱

### 1.2 프로젝트 목적

사용자가 커피 메뉴를 주문하고, 관리자가 주문을 관리할 수 있는 간단한 풀스택 웹 앱

###1.3 개발 범위

- 주문하기 화면 (메뉴 선택 및 장바구니 기능)
- 관리자 화면 (재고 관리 및 주문 상태 관리)
- 테이터를 생성/조회/수정/삭제할 수 있는 기능

##2. 기술 스택

- 프런트엔드 : HTML, CSS, 리액트, 자바스크립트
- 백엔드 : Python, FastAPI
- 데이터베이스 : PostgreSQL

### 2.1 백엔드 상세 기술 스택

**FastAPI 생태계:**

- **FastAPI**: 고성능 Python 웹 프레임워크
- **SQLAlchemy**: ORM (Object-Relational Mapping)
- **Alembic**: 데이터베이스 마이그레이션 도구
- **Pydantic**: 데이터 검증 및 시리얼라이제이션
- **psycopg2** 또는 **asyncpg**: PostgreSQL 데이터베이스 드라이버
- **Uvicorn**: ASGI 서버
- **python-dotenv**: 환경 변수 관리

**주요 특징:**

- 자동 API 문서 생성 (Swagger UI, ReDoc)
- 타입 힌트 기반 자동 데이터 검증
- 비동기 처리 기본 지원 (async/await)
- 높은 성능 (Node.js와 동등 또는 우수)
- 의존성 주입 (Dependency Injection) 지원

## 3. 기본 사항

- 프론트엔드와 백엔드를 따로 개발
- 기존적인 웹 기술만 사용
- 학습 목적이므로 사용자 인증이나 결제 기능은 제외
- 메뉴는 커피 메뉴만 있음

## 4. UI/UX 요구사항

### 4.1 주문하기 화면

#### 4.1.1 화면 구성

**헤더 영역**

- 좌측: 브랜드 로고 "COZY" 표시
- 우측: "주문하기"와 "관리자" 탭 버튼 배치
- 현재 활성화된 탭은 시각적으로 구분 (하이라이트 또는 테두리)

**메뉴 목록 영역**

- 3열 그리드 레이아웃으로 메뉴 카드 배치 (반응형 디자인 고려)
- 각 메뉴 카드는 다음 정보를 포함:
  - 메뉴 이미지 (placeholder 이미지)
  - 메뉴명 (예: "아메리카노(ICE)", "아메리카노(HOT)", "카페라떼")
  - 기본 가격 (원화 단위)
  - 간단한 설명 텍스트
  - 옵션 선택 체크박스
    - 샷 추가 (+500원)
    - 시럽 추가 (+0원)
  - "담기" 버튼

**장바구니 영역**

- 제목: "장바구니"
- 선택한 메뉴 목록 표시
  - 각 항목: 메뉴명 (옵션 포함), 수량, 가격
- 총 금액 표시 (강조 스타일)
- "주문하기" 버튼

#### 4.1.2 주요 기능

**메뉴 선택 기능**

- 사용자가 옵션(샷 추가, 시럽 추가)을 체크박스로 선택 가능
- 옵션 선택 시 추가 금액이 표시됨
- "담기" 버튼 클릭 시 장바구니에 메뉴 추가

**장바구니 기능**

- 선택한 메뉴가 실시간으로 장바구니에 추가됨
- 동일한 메뉴(옵션 포함)는 수량이 증가
- 각 항목의 개별 가격과 총 금액 자동 계산
- 총 금액 실시간 업데이트

**주문하기 기능**

- "주문하기" 버튼 클릭 시 장바구니 내용을 서버로 전송
- 주문 완료 후 장바구니 초기화
- 주문 성공/실패에 대한 피드백 제공

#### 4.1.3 사용자 인터랙션

**메뉴 카드 인터랙션**

- 옵션 체크박스 선택 시 즉시 가격 업데이트 (선택사항)
- "담기" 버튼 호버 시 시각적 피드백
- 버튼 클릭 시 장바구니 애니메이션 효과 (선택사항)

**장바구니 인터랙션**

- 장바구니가 비어있을 때 "주문하기" 버튼 비활성화 또는 숨김
- 항목 추가 시 부드러운 전환 효과
- "주문하기" 버튼 클릭 시 로딩 상태 표시

#### 4.1.4 데이터 요구사항

**메뉴 데이터**

- 메뉴 ID
- 메뉴명
- 기본 가격
- 설명
- 이미지 URL (placeholder)
- 재고 여부 (품절 시 "담기" 버튼 비활성화)

**옵션 데이터**

- 옵션명 (샷 추가, 시럽 추가)
- 추가 금액

**주문 데이터**

- 주문 항목 배열
  - 메뉴 ID
  - 메뉴명
  - 선택한 옵션 목록
  - 수량
  - 항목 총 가격
- 주문 총 금액
- 주문 시간 (자동 생성)

#### 4.1.5 디자인 가이드

**레이아웃**

- 전체 너비: 최대 1200px, 중앙 정렬
- 여백: 적절한 패딩과 마진으로 가독성 확보
- 메뉴 카드 간격: 균등 분배

**컬러**

- 주요 색상: 커피/카페 테마에 어울리는 따뜻한 톤
- 버튼: 명확한 CTA(Call-to-Action) 색상
- 배경: 깔끔한 흰색 또는 연한 베이지
- 강조 텍스트: 가격, 총 금액 등 중요 정보

**타이포그래피**

- 브랜드 로고: 굵고 명확한 폰트
- 메뉴명: 중간 크기, 가독성 높은 폰트
- 가격: 강조 폰트 또는 색상
- 설명: 작고 부드러운 폰트

**반응형 디자인**

- 모바일: 1열 그리드
- 태블릿: 2열 그리드
- 데스크톱: 3열 그리드
- 장바구니는 모바일에서 하단 고정 또는 별도 섹션

#### 4.1.6 예외 상황 처리

- 메뉴 데이터 로딩 실패 시 에러 메시지 표시
- 재고 없는 메뉴는 "품절" 표시 및 담기 버튼 비활성화
- 주문 전송 실패 시 사용자에게 알림 및 재시도 옵션 제공
- 빈 장바구니에서 주문 시도 시 경고 메시지

### 4.2 관리자 화면

#### 4.2.1 화면 구성

**헤더 영역**

- 좌측: 브랜드 로고 "COZY" 표시
- 우측: "주문하기"와 "관리자" 탭 버튼 배치
- 현재 활성화된 탭("관리자")은 시각적으로 구분

**관리자 대시보드 영역**

- 제목: "관리자 대시보드"
- 주문 상태별 통계 표시 (한 줄로 나열)
  - 총 주문: 전체 주문 건수
  - 주문 접수: 접수된 주문 건수
  - 제조 중: 현재 제조 중인 주문 건수
  - 제조 완료: 완료된 주문 건수
- 각 통계는 "총 주문 1 / 주문 접수 1 / 제조 중 0 / 제조 완료 0" 형식으로 표시
- 배경 또는 테두리로 섹션 구분

**재고 현황 영역**

- 제목: "재고 현황"
- 3열 그리드 레이아웃으로 메뉴별 재고 카드 배치
- 각 재고 카드는 다음 정보를 포함:
  - 메뉴명 (예: "아메리카노 (ICE)", "아메리카노 (HOT)", "카페라떼")
  - 현재 재고 수량 (예: "10개")
  - 재고 조정 버튼
    - "+" 버튼: 재고 증가
    - "-" 버튼: 재고 감소
- 배경 또는 테두리로 섹션 구분

**주문 현황 영역**

- 제목: "주문 현황"
- 접수된 주문 목록을 테이블 또는 카드 형태로 표시
- 각 주문 항목은 다음 정보를 포함:
  - 주문 시간 (예: "7월 31일 13:00")
  - 주문 내역 (메뉴명 x 수량, 예: "아메리카노(ICE) x 1")
  - 주문 금액 (예: "4,000원")
  - 상태 변경 버튼 (예: "주문 접수")
- 주문은 최신순으로 정렬
- 빈 공간은 주문이 추가될 때 자동으로 채워짐
- 배경 또는 테두리로 섹션 구분

#### 4.2.2 주요 기능

**대시보드 통계 기능**

- 전체 주문 데이터를 기반으로 실시간 통계 계산
- 주문 상태가 변경될 때마다 자동 업데이트
- 각 상태별 카운트 표시

**재고 관리 기능**

- "+" 버튼 클릭 시 해당 메뉴의 재고 1개 증가
- "-" 버튼 클릭 시 해당 메뉴의 재고 1개 감소
- 재고 변경 시 즉시 서버에 업데이트
- 재고가 0개일 때 "-" 버튼 비활성화
- 재고 변경 성공/실패 피드백

**주문 상태 관리 기능**

- 주문 상태 변경 버튼 클릭 시 주문 상태 업데이트
- 상태 변경 흐름:
  - "주문 접수" 클릭 → "제조 중"으로 변경
  - "제조 중" 클릭 → "제조 완료"로 변경
  - "제조 완료" 주문은 일정 시간 후 목록에서 제거 또는 보관
- 상태 변경 시 대시보드 통계 자동 업데이트
- 주문 목록 실시간 갱신

**주문 목록 조회 기능**

- 서버에서 주문 목록을 실시간으로 가져옴
- 폴링(Polling) 또는 WebSocket을 통한 실시간 업데이트 (선택사항)
- 주문 시간 기준 최신순 정렬

#### 4.2.3 사용자 인터랙션

**재고 조정 인터랙션**

- "+", "-" 버튼 호버 시 시각적 피드백
- 버튼 클릭 시 즉시 재고 수량 변경
- 재고 업데이트 중 로딩 상태 표시 (선택사항)
- 재고 변경 애니메이션 효과 (선택사항)

**주문 상태 변경 인터랙션**

- 상태 변경 버튼 호버 시 시각적 피드백
- 버튼 클릭 시 상태 즉시 변경
- 상태별로 다른 버튼 색상 또는 텍스트 표시
  - 주문 접수: 기본 색상
  - 제조 중: 진행 중을 나타내는 색상 (예: 주황색)
  - 제조 완료: 완료를 나타내는 색상 (예: 초록색)
- 상태 변경 중 로딩 상태 표시

**대시보드 업데이트 인터랙션**

- 통계 변경 시 부드러운 전환 애니메이션 (선택사항)
- 새로운 주문이 들어오면 알림 표시 (선택사항)

#### 4.2.4 데이터 요구사항

**대시보드 통계 데이터**

- 총 주문 수
- 주문 접수 상태 주문 수
- 제조 중 상태 주문 수
- 제조 완료 상태 주문 수

**재고 데이터**

- 메뉴 ID
- 메뉴명
- 현재 재고 수량
- 최소 재고 수량 (0)
- 최대 재고 수량 (제한 있을 경우)

**주문 목록 데이터**

- 주문 ID
- 주문 시간
- 주문 항목 목록
  - 메뉴명
  - 수량
  - 옵션 정보
- 주문 총 금액
- 주문 상태 (주문 접수, 제조 중, 제조 완료)

#### 4.2.5 디자인 가이드

**레이아웃**

- 전체 너비: 최대 1200px, 중앙 정렬
- 섹션별 명확한 구분 (배경색, 테두리, 여백)
- 각 섹션 간 적절한 간격 유지

**컬러**

- 대시보드: 정보 전달을 위한 차분한 색상
- 재고 카드: 깔끔한 배경과 명확한 버튼
- 주문 상태별 색상 구분
  - 주문 접수: 기본 색상 또는 파란색
  - 제조 중: 주황색 또는 노란색
  - 제조 완료: 초록색
- 버튼: 명확한 액션을 나타내는 색상

**타이포그래피**

- 섹션 제목: 굵고 명확한 폰트
- 통계 숫자: 강조 폰트 또는 크기
- 주문 정보: 가독성 높은 폰트
- 버튼 텍스트: 명확하고 읽기 쉬운 폰트

**반응형 디자인**

- 모바일: 섹션을 세로로 배치, 재고 카드 1-2열
- 태블릿: 섹션 배치 최적화, 재고 카드 2-3열
- 데스크톱: 섹션을 효율적으로 배치, 재고 카드 3열
- 주문 목록은 스크롤 가능한 영역으로 처리

#### 4.2.6 예외 상황 처리

**재고 관리 예외**

- 재고가 0일 때 "-" 버튼 비활성화
- 재고 업데이트 실패 시 이전 값으로 롤백 및 에러 메시지 표시
- 음수 재고 방지

**주문 관리 예외**

- 주문 데이터 로딩 실패 시 에러 메시지 표시
- 주문 상태 변경 실패 시 이전 상태 유지 및 재시도 옵션 제공
- 동시에 여러 관리자가 같은 주문을 처리하는 경우 충돌 방지 (선택사항)

**데이터 동기화 예외**

- 네트워크 오류 시 재연결 시도
- 데이터 갱신 실패 시 수동 새로고침 버튼 제공
- 서버 응답 지연 시 로딩 상태 표시

#### 4.2.7 권한 및 보안 (선택사항)

- 관리자 화면 접근 제한 (향후 인증 기능 추가 시)
- 재고 및 주문 데이터 변경 로그 기록
- 잘못된 데이터 입력 방지

---

## 5. 백엔드 요구사항

### 5.1 데이터 모델

#### 5.1.1 Menus (메뉴 테이블)

메뉴 정보를 저장하는 테이블

**필드:**

| 필드명      | 타입         | 제약조건                                              | 설명                              |
| ----------- | ------------ | ----------------------------------------------------- | --------------------------------- |
| id          | INTEGER      | PRIMARY KEY, AUTO_INCREMENT                           | 메뉴 고유 ID                      |
| name        | VARCHAR(100) | NOT NULL, UNIQUE                                      | 메뉴 이름 (예: "아메리카노(ICE)") |
| description | TEXT         | NULL                                                  | 메뉴 설명                         |
| price       | INTEGER      | NOT NULL, CHECK (price >= 0)                          | 기본 가격 (원 단위)               |
| image_url   | VARCHAR(500) | NULL                                                  | 메뉴 이미지 URL                   |
| stock       | INTEGER      | NOT NULL, DEFAULT 0, CHECK (stock >= 0)               | 재고 수량                         |
| created_at  | TIMESTAMP    | DEFAULT CURRENT_TIMESTAMP                             | 생성 일시                         |
| updated_at  | TIMESTAMP    | DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP | 수정 일시                         |

**예시 데이터:**

```sql
INSERT INTO menus (name, description, price, image_url, stock) VALUES
('아메리카노(ICE)', '깔끔한 아이스 아메리카노', 4000, 'https://example.com/americano-ice.jpg', 10),
('아메리카노(HOT)', '따뜻한 아메리카노', 4000, 'https://example.com/americano-hot.jpg', 10),
('카페라떼', '부드러운 우유와 에스프레소의 조화', 5000, 'https://example.com/latte.jpg', 8);
```

#### 5.1.2 Options (옵션 테이블)

메뉴에 추가할 수 있는 옵션 정보를 저장하는 테이블

**필드:**

| 필드명     | 타입        | 제약조건                     | 설명                                                            |
| ---------- | ----------- | ---------------------------- | --------------------------------------------------------------- |
| id         | INTEGER     | PRIMARY KEY, AUTO_INCREMENT  | 옵션 고유 ID                                                    |
| name       | VARCHAR(50) | NOT NULL                     | 옵션 이름 (예: "샷 추가", "시럽 추가")                          |
| price      | INTEGER     | NOT NULL, DEFAULT 0          | 옵션 추가 가격 (원 단위)                                        |
| menu_id    | INTEGER     | FOREIGN KEY (menus.id), NULL | 특정 메뉴에만 적용되는 경우 메뉴 ID (NULL이면 모든 메뉴에 적용) |
| created_at | TIMESTAMP   | DEFAULT CURRENT_TIMESTAMP    | 생성 일시                                                       |

**예시 데이터:**

```sql
INSERT INTO options (name, price, menu_id) VALUES
('샷 추가', 500, NULL),  -- 모든 메뉴에 적용
('시럽 추가', 0, NULL);  -- 모든 메뉴에 적용
```

#### 5.1.3 Orders (주문 테이블)

주문 정보를 저장하는 메인 테이블

**필드:**

| 필드명       | 타입      | 제약조건                                              | 설명                                            |
| ------------ | --------- | ----------------------------------------------------- | ----------------------------------------------- |
| id           | INTEGER   | PRIMARY KEY, AUTO_INCREMENT                           | 주문 고유 ID                                    |
| total_amount | INTEGER   | NOT NULL, CHECK (total_amount >= 0)                   | 주문 총 금액 (원 단위)                          |
| status       | ENUM      | NOT NULL, DEFAULT '주문 접수'                         | 주문 상태 ('주문 접수', '제조 중', '제조 완료') |
| created_at   | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP                             | 주문 일시                                       |
| updated_at   | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP | 수정 일시                                       |

**예시 데이터:**

```sql
INSERT INTO orders (total_amount, status) VALUES
(4500, '주문 접수');
```

#### 5.1.4 Order_Items (주문 항목 테이블)

각 주문에 포함된 메뉴 항목을 저장하는 테이블

**필드:**

| 필드명   | 타입    | 제약조건                                             | 설명                                 |
| -------- | ------- | ---------------------------------------------------- | ------------------------------------ |
| id       | INTEGER | PRIMARY KEY, AUTO_INCREMENT                          | 주문 항목 고유 ID                    |
| order_id | INTEGER | FOREIGN KEY (orders.id), ON DELETE CASCADE, NOT NULL | 주문 ID                              |
| menu_id  | INTEGER | FOREIGN KEY (menus.id), NOT NULL                     | 메뉴 ID                              |
| quantity | INTEGER | NOT NULL, CHECK (quantity > 0)                       | 수량                                 |
| price    | INTEGER | NOT NULL, CHECK (price >= 0)                         | 주문 당시 메뉴 가격 (가격 변동 대비) |
| subtotal | INTEGER | NOT NULL, CHECK (subtotal >= 0)                      | 소계 (price \* quantity + 옵션 가격) |

**예시 데이터:**

```sql
INSERT INTO order_items (order_id, menu_id, quantity, price, subtotal) VALUES
(1, 1, 1, 4000, 4500);  -- 아메리카노(ICE) 1개, 옵션 포함 4500원
```

#### 5.1.5 Order_Item_Options (주문 항목 옵션 테이블)

각 주문 항목에 추가된 옵션을 저장하는 테이블

**필드:**

| 필드명        | 타입        | 제약조건                                                  | 설명                              |
| ------------- | ----------- | --------------------------------------------------------- | --------------------------------- |
| id            | INTEGER     | PRIMARY KEY, AUTO_INCREMENT                               | 고유 ID                           |
| order_item_id | INTEGER     | FOREIGN KEY (order_items.id), ON DELETE CASCADE, NOT NULL | 주문 항목 ID                      |
| option_id     | INTEGER     | FOREIGN KEY (options.id), NOT NULL                        | 옵션 ID                           |
| option_name   | VARCHAR(50) | NOT NULL                                                  | 주문 당시 옵션 이름 (데이터 보존) |
| option_price  | INTEGER     | NOT NULL                                                  | 주문 당시 옵션 가격 (데이터 보존) |

**예시 데이터:**

```sql
INSERT INTO order_item_options (order_item_id, option_id, option_name, option_price) VALUES
(1, 1, '샷 추가', 500);
```

#### 5.1.6 ERD (Entity Relationship Diagram)

```
┌─────────────────┐
│     Menus       │
├─────────────────┤
│ id (PK)         │
│ name            │
│ description     │
│ price           │
│ image_url       │
│ stock           │
│ created_at      │
│ updated_at      │
└─────────────────┘
        │
        │ 1:N
        │
┌─────────────────┐         ┌─────────────────────┐
│    Options      │         │      Orders         │
├─────────────────┤         ├─────────────────────┤
│ id (PK)         │         │ id (PK)             │
│ name            │         │ total_amount        │
│ price           │         │ status              │
│ menu_id (FK)    │         │ created_at          │
│ created_at      │         │ updated_at          │
└─────────────────┘         └─────────────────────┘
        │                            │
        │                            │ 1:N
        │                            │
        │                   ┌─────────────────────┐
        │                   │   Order_Items       │
        │                   ├─────────────────────┤
        │                   │ id (PK)             │
        │    N:M            │ order_id (FK)       │
        └───────────────────│ menu_id (FK)        │
                            │ quantity            │
                            │ price               │
                            │ subtotal            │
                            └─────────────────────┘
                                     │
                                     │ 1:N
                                     │
                            ┌──────────────────────────┐
                            │  Order_Item_Options      │
                            ├──────────────────────────┤
                            │ id (PK)                  │
                            │ order_item_id (FK)       │
                            │ option_id (FK)           │
                            │ option_name              │
                            │ option_price             │
                            └──────────────────────────┘
```

---

### 5.2 데이터 흐름 (Data Flow)

#### 5.2.1 메뉴 조회 흐름

```
[사용자] → [프론트엔드: 주문하기 페이지]
              ↓
         GET /api/menus
              ↓
      [백엔드: Express Server]
              ↓
     SELECT * FROM menus
              ↓
      [데이터베이스: PostgreSQL]
              ↓
    메뉴 목록 반환 (JSON)
              ↓
      [프론트엔드: 메뉴 카드 렌더링]
```

**세부 프로세스:**

1. 사용자가 "주문하기" 탭 클릭
2. 프론트엔드가 `GET /api/menus` 요청
3. 백엔드가 `menus` 테이블에서 모든 메뉴 조회
4. 메뉴 데이터를 JSON 형식으로 반환
5. 프론트엔드가 메뉴 카드로 렌더링
6. 재고 수량(`stock`)이 0인 메뉴는 "품절" 표시

#### 5.2.2 주문 생성 흐름

```
[사용자: 장바구니에서 '주문하기' 클릭]
              ↓
    POST /api/orders (주문 데이터)
              ↓
      [백엔드: 트랜잭션 시작]
              ↓
    1. orders 테이블에 주문 생성
              ↓
    2. order_items 테이블에 주문 항목 생성
              ↓
    3. order_item_options 테이블에 옵션 저장
              ↓
    4. menus 테이블의 재고(stock) 감소
              ↓
      [트랜잭션 커밋]
              ↓
    주문 완료 응답 (JSON)
              ↓
      [프론트엔드: 성공 메시지 표시]
```

**세부 프로세스:**

1. 사용자가 장바구니에서 "주문하기" 클릭
2. 프론트엔드가 장바구니 데이터를 `POST /api/orders`로 전송
3. 백엔드가 데이터베이스 트랜잭션 시작
4. `orders` 테이블에 새 주문 생성 (상태: '주문 접수')
5. 각 메뉴 항목을 `order_items`에 저장
6. 각 옵션을 `order_item_options`에 저장
7. 각 메뉴의 `stock` 감소 (`UPDATE menus SET stock = stock - quantity`)
8. 재고 부족 시 트랜잭션 롤백 및 에러 반환
9. 트랜잭션 커밋
10. 생성된 주문 정보 반환
11. 프론트엔드가 장바구니 초기화 및 성공 메시지 표시

#### 5.2.3 관리자 대시보드 조회 흐름

```
[관리자] → [프론트엔드: 관리자 페이지]
              ↓
    GET /api/admin/dashboard
              ↓
      [백엔드: 통계 계산]
              ↓
    1. 총 주문 수 조회
    2. 상태별 주문 수 조회
    3. 메뉴별 재고 조회
    4. 주문 목록 조회 (최신순)
              ↓
    대시보드 데이터 반환 (JSON)
              ↓
      [프론트엔드: 대시보드 렌더링]
```

**세부 프로세스:**

1. 관리자가 "관리자" 탭 클릭
2. 프론트엔드가 `GET /api/admin/dashboard` 요청
3. 백엔드가 주문 통계 계산:
   - 총 주문: `SELECT COUNT(*) FROM orders`
   - 주문 접수: `SELECT COUNT(*) FROM orders WHERE status = '주문 접수'`
   - 제조 중: `SELECT COUNT(*) FROM orders WHERE status = '제조 중'`
   - 제조 완료: `SELECT COUNT(*) FROM orders WHERE status = '제조 완료'`
4. 메뉴 재고 조회: `SELECT id, name, stock FROM menus`
5. 주문 목록 조회: `SELECT * FROM orders ORDER BY created_at DESC`
6. 각 주문의 상세 항목 조회 (JOIN 사용)
7. 모든 데이터를 JSON으로 반환
8. 프론트엔드가 대시보드, 재고 현황, 주문 현황 렌더링

#### 5.2.4 재고 수정 흐름

```
[관리자: +/- 버튼 클릭]
              ↓
    PATCH /api/menus/:id/stock
              ↓
      [백엔드: 재고 업데이트]
              ↓
    UPDATE menus
    SET stock = stock + increment
    WHERE id = :id
              ↓
    업데이트된 재고 정보 반환
              ↓
      [프론트엔드: 재고 표시 갱신]
```

#### 5.2.5 주문 상태 변경 흐름

```
[관리자: 상태 변경 버튼 클릭]
              ↓
    PATCH /api/orders/:id/status
              ↓
      [백엔드: 상태 업데이트]
              ↓
    UPDATE orders
    SET status = :newStatus
    WHERE id = :id
              ↓
    업데이트된 주문 정보 반환
              ↓
      [프론트엔드: 주문 상태 및 대시보드 갱신]
```

---

### 5.3 API 설계

#### 5.3.1 API 기본 정보

**Base URL:** `http://localhost:3000/api`

**응답 형식:** JSON

**에러 응답 구조:**

```json
{
  "success": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "에러 메시지"
  }
}
```

**성공 응답 구조:**

```json
{
  "success": true,
  "data": { ... }
}
```

---

#### 5.3.2 메뉴 API

##### GET /api/menus

**설명:** 모든 메뉴 목록 조회

**요청:**

```
GET /api/menus
```

**응답 (200 OK):**

```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "아메리카노(ICE)",
      "description": "깔끔한 아이스 아메리카노",
      "price": 4000,
      "image_url": "https://example.com/americano-ice.jpg",
      "stock": 10,
      "created_at": "2025-01-01T00:00:00.000Z",
      "updated_at": "2025-01-01T00:00:00.000Z"
    },
    {
      "id": 2,
      "name": "아메리카노(HOT)",
      "description": "따뜻한 아메리카노",
      "price": 4000,
      "image_url": "https://example.com/americano-hot.jpg",
      "stock": 10,
      "created_at": "2025-01-01T00:00:00.000Z",
      "updated_at": "2025-01-01T00:00:00.000Z"
    }
  ]
}
```

**에러 응답:**

- `500 Internal Server Error`: 서버 오류

---

##### GET /api/menus/:id

**설명:** 특정 메뉴 상세 조회

**요청:**

```
GET /api/menus/1
```

**응답 (200 OK):**

```json
{
  "success": true,
  "data": {
    "id": 1,
    "name": "아메리카노(ICE)",
    "description": "깔끔한 아이스 아메리카노",
    "price": 4000,
    "image_url": "https://example.com/americano-ice.jpg",
    "stock": 10,
    "created_at": "2025-01-01T00:00:00.000Z",
    "updated_at": "2025-01-01T00:00:00.000Z"
  }
}
```

**에러 응답:**

- `404 Not Found`: 메뉴를 찾을 수 없음

---

##### PATCH /api/menus/:id/stock

**설명:** 메뉴 재고 수정 (관리자 전용)

**요청:**

```
PATCH /api/menus/1/stock
Content-Type: application/json

{
  "increment": 1  // 양수: 증가, 음수: 감소
}
```

**응답 (200 OK):**

```json
{
  "success": true,
  "data": {
    "id": 1,
    "name": "아메리카노(ICE)",
    "stock": 11
  }
}
```

**에러 응답:**

- `400 Bad Request`: 재고가 음수가 되는 경우
- `404 Not Found`: 메뉴를 찾을 수 없음

---

#### 5.3.3 옵션 API

##### GET /api/options

**설명:** 모든 옵션 목록 조회

**요청:**

```
GET /api/options
```

**응답 (200 OK):**

```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "샷 추가",
      "price": 500,
      "menu_id": null
    },
    {
      "id": 2,
      "name": "시럽 추가",
      "price": 0,
      "menu_id": null
    }
  ]
}
```

---

#### 5.3.4 주문 API

##### POST /api/orders

**설명:** 새 주문 생성

**요청:**

```
POST /api/orders
Content-Type: application/json

{
  "items": [
    {
      "menu_id": 1,
      "quantity": 2,
      "options": [1]  // 옵션 ID 배열
    },
    {
      "menu_id": 3,
      "quantity": 1,
      "options": [1, 2]
    }
  ]
}
```

**응답 (201 Created):**

```json
{
  "success": true,
  "data": {
    "id": 15,
    "total_amount": 14000,
    "status": "주문 접수",
    "created_at": "2025-11-08T10:30:00.000Z",
    "items": [
      {
        "id": 30,
        "menu_id": 1,
        "menu_name": "아메리카노(ICE)",
        "quantity": 2,
        "price": 4000,
        "subtotal": 9000,
        "options": [
          {
            "id": 1,
            "name": "샷 추가",
            "price": 500
          }
        ]
      },
      {
        "id": 31,
        "menu_id": 3,
        "menu_name": "카페라떼",
        "quantity": 1,
        "price": 5000,
        "subtotal": 5500,
        "options": [
          {
            "id": 1,
            "name": "샷 추가",
            "price": 500
          },
          {
            "id": 2,
            "name": "시럽 추가",
            "price": 0
          }
        ]
      }
    ]
  }
}
```

**에러 응답:**

- `400 Bad Request`: 잘못된 요청 데이터
- `409 Conflict`: 재고 부족

---

##### GET /api/orders

**설명:** 전체 주문 목록 조회 (관리자 전용)

**요청:**

```
GET /api/orders?status=주문 접수&limit=10&offset=0
```

**쿼리 파라미터:**

- `status` (optional): 주문 상태 필터 ('주문 접수', '제조 중', '제조 완료')
- `limit` (optional): 조회 개수 (기본값: 50)
- `offset` (optional): 페이지네이션 오프셋 (기본값: 0)

**응답 (200 OK):**

```json
{
  "success": true,
  "data": {
    "total": 25,
    "orders": [
      {
        "id": 15,
        "total_amount": 14000,
        "status": "주문 접수",
        "created_at": "2025-11-08T10:30:00.000Z",
        "items": [
          {
            "menu_name": "아메리카노(ICE)",
            "quantity": 2,
            "options": ["샷 추가"]
          }
        ]
      }
    ]
  }
}
```

---

##### GET /api/orders/:id

**설명:** 특정 주문 상세 조회

**요청:**

```
GET /api/orders/15
```

**응답 (200 OK):**

```json
{
  "success": true,
  "data": {
    "id": 15,
    "total_amount": 14000,
    "status": "주문 접수",
    "created_at": "2025-11-08T10:30:00.000Z",
    "updated_at": "2025-11-08T10:30:00.000Z",
    "items": [
      {
        "id": 30,
        "menu_id": 1,
        "menu_name": "아메리카노(ICE)",
        "quantity": 2,
        "price": 4000,
        "subtotal": 9000,
        "options": [
          {
            "name": "샷 추가",
            "price": 500
          }
        ]
      }
    ]
  }
}
```

**에러 응답:**

- `404 Not Found`: 주문을 찾을 수 없음

---

##### PATCH /api/orders/:id/status

**설명:** 주문 상태 변경 (관리자 전용)

**요청:**

```
PATCH /api/orders/15/status
Content-Type: application/json

{
  "status": "제조 중"  // '주문 접수', '제조 중', '제조 완료'
}
```

**응답 (200 OK):**

```json
{
  "success": true,
  "data": {
    "id": 15,
    "status": "제조 중",
    "updated_at": "2025-11-08T10:35:00.000Z"
  }
}
```

**에러 응답:**

- `400 Bad Request`: 잘못된 상태 값
- `404 Not Found`: 주문을 찾을 수 없음

---

#### 5.3.5 관리자 대시보드 API

##### GET /api/admin/dashboard

**설명:** 관리자 대시보드 데이터 조회 (통계 + 재고 + 주문 목록)

**요청:**

```
GET /api/admin/dashboard
```

**응답 (200 OK):**

```json
{
  "success": true,
  "data": {
    "statistics": {
      "total_orders": 25,
      "pending_orders": 5,
      "in_progress_orders": 3,
      "completed_orders": 17
    },
    "menus": [
      {
        "id": 1,
        "name": "아메리카노(ICE)",
        "stock": 10
      },
      {
        "id": 2,
        "name": "아메리카노(HOT)",
        "stock": 8
      }
    ],
    "recent_orders": [
      {
        "id": 15,
        "total_amount": 14000,
        "status": "주문 접수",
        "created_at": "2025-11-08T10:30:00.000Z",
        "items": [
          {
            "menu_name": "아메리카노(ICE)",
            "quantity": 2,
            "options": ["샷 추가"]
          }
        ]
      }
    ]
  }
}
```

---

### 5.4 보안 및 검증

#### 5.4.1 입력 데이터 검증

**메뉴 생성/수정:**

- `name`: 필수, 문자열, 최대 100자
- `price`: 필수, 0 이상의 정수
- `stock`: 필수, 0 이상의 정수

**주문 생성:**

- `items`: 필수, 배열, 최소 1개
- `items[].menu_id`: 필수, 양의 정수, 존재하는 메뉴
- `items[].quantity`: 필수, 1 이상의 정수
- `items[].options`: 선택, 배열, 존재하는 옵션 ID

**주문 상태 변경:**

- `status`: 필수, ENUM('주문 접수', '제조 중', '제조 완료')

#### 5.4.2 트랜잭션 처리

**주문 생성 시 트랜잭션:**

1. 트랜잭션 시작
2. 재고 확인
3. 주문 생성
4. 주문 항목 생성
5. 재고 감소
6. 커밋 (에러 시 롤백)

#### 5.4.3 동시성 제어

**재고 관리:**

- 비관적 락(Pessimistic Lock) 사용
- `SELECT ... FOR UPDATE`로 재고 조회 및 수정

**주문 상태 변경:**

- 낙관적 락(Optimistic Lock) 사용
- `updated_at` 필드로 충돌 감지

#### 5.4.4 에러 처리

**HTTP 상태 코드:**

- `200 OK`: 성공
- `201 Created`: 리소스 생성 성공
- `400 Bad Request`: 잘못된 요청
- `404 Not Found`: 리소스를 찾을 수 없음
- `409 Conflict`: 충돌 (재고 부족 등)
- `500 Internal Server Error`: 서버 오류

---

### 5.5 성능 최적화

#### 5.5.1 데이터베이스 인덱스

**Menus 테이블:**

```sql
CREATE INDEX idx_menus_name ON menus(name);
CREATE INDEX idx_menus_stock ON menus(stock);
```

**Orders 테이블:**

```sql
CREATE INDEX idx_orders_status ON orders(status);
CREATE INDEX idx_orders_created_at ON orders(created_at DESC);
```

**Order_Items 테이블:**

```sql
CREATE INDEX idx_order_items_order_id ON order_items(order_id);
CREATE INDEX idx_order_items_menu_id ON order_items(menu_id);
```

#### 5.5.2 캐싱 전략

**메뉴 목록:**

- Redis 캐싱 (TTL: 5분)
- 메뉴 수정 시 캐시 무효화

**주문 통계:**

- 실시간 계산 (캐싱 없음)

#### 5.5.3 페이지네이션

**주문 목록:**

- 기본 50개씩 조회
- `limit` 및 `offset` 파라미터 지원

---

### 5.6 배포 및 환경 설정

#### 5.6.1 환경 변수

```env
# 데이터베이스
DATABASE_URL=postgresql://postgres:your_password@localhost:5432/coffee_order_db
DB_HOST=localhost
DB_PORT=5432
DB_NAME=coffee_order_db
DB_USER=postgres
DB_PASSWORD=your_password

# 서버
PORT=8000
HOST=0.0.0.0
RELOAD=true

# 환경
ENVIRONMENT=development

# CORS
CORS_ORIGINS=["http://localhost:5173","http://localhost:5174"]

# JWT (추후 인증 기능 추가 시)
SECRET_KEY=your-secret-key-here
ALGORITHM=HS256
```

#### 5.6.1.1 FastAPI 실행 명령어

**개발 모드:**

```bash
# Uvicorn으로 실행 (자동 리로드)
uvicorn main:app --reload --host 0.0.0.0 --port 8000

# 또는 Python으로 직접 실행
python main.py
```

**프로덕션 모드:**

```bash
# Gunicorn + Uvicorn worker
gunicorn main:app -w 4 -k uvicorn.workers.UvicornWorker --bind 0.0.0.0:8000
```

#### 5.6.2 데이터베이스 초기화

**테이블 생성 스크립트:**

```sql
-- schema.sql 파일 참조
CREATE TABLE menus (...);
CREATE TABLE options (...);
CREATE TABLE orders (...);
CREATE TABLE order_items (...);
CREATE TABLE order_item_options (...);
```

**초기 데이터 삽입:**

```sql
-- seed.sql 파일 참조
INSERT INTO menus VALUES (...);
INSERT INTO options VALUES (...);
```

---

### 5.7 FastAPI 프로젝트 구조

```
backend/
├── main.py                 # FastAPI 애플리케이션 진입점
├── requirements.txt        # Python 의존성 목록
├── .env                    # 환경 변수
├── alembic.ini            # Alembic 마이그레이션 설정
├── alembic/               # 데이터베이스 마이그레이션
│   └── versions/
├── app/
│   ├── __init__.py
│   ├── database.py        # 데이터베이스 연결 설정
│   ├── models.py          # SQLAlchemy 모델 (테이블 정의)
│   ├── schemas.py         # Pydantic 스키마 (데이터 검증)
│   ├── crud.py            # CRUD 작업 함수
│   ├── dependencies.py    # 의존성 주입
│   └── routers/           # API 라우터
│       ├── __init__.py
│       ├── menus.py       # 메뉴 API
│       ├── orders.py      # 주문 API
│       ├── options.py     # 옵션 API
│       └── admin.py       # 관리자 API
└── tests/                 # 테스트 코드
    ├── __init__.py
    ├── test_menus.py
    └── test_orders.py
```

---

### 5.8 FastAPI 의존성 (requirements.txt)

```txt
# FastAPI 핵심
fastapi==0.109.0
uvicorn[standard]==0.27.0
python-multipart==0.0.6

# 데이터베이스
sqlalchemy==2.0.25
psycopg2-binary==2.9.9
alembic==1.13.1

# 데이터 검증
pydantic==2.5.3
pydantic-settings==2.1.0

# CORS
python-cors==1.0.0

# 환경 변수
python-dotenv==1.0.0

# 유틸리티
python-dateutil==2.8.2

# 선택사항 (프로덕션)
gunicorn==21.2.0

# 선택사항 (개발)
pytest==7.4.4
pytest-asyncio==0.23.3
httpx==0.26.0
```

**설치 명령어:**

```bash
pip install -r requirements.txt
```

---

### 5.9 FastAPI 주요 코드 예시

#### 5.9.1 main.py (진입점)

```python
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.database import engine
from app import models
from app.routers import menus, orders, options, admin

# 데이터베이스 테이블 생성
models.Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="커피 주문 앱 API",
    description="커피 주문 및 관리 시스템",
    version="1.0.0"
)

# CORS 설정
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# 라우터 등록
app.include_router(menus.router, prefix="/api", tags=["메뉴"])
app.include_router(orders.router, prefix="/api", tags=["주문"])
app.include_router(options.router, prefix="/api", tags=["옵션"])
app.include_router(admin.router, prefix="/api/admin", tags=["관리자"])

@app.get("/")
async def root():
    return {"message": "커피 주문 앱 API"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000, reload=True)
```

#### 5.9.2 models.py (SQLAlchemy 모델)

```python
from sqlalchemy import Column, Integer, String, Text, TIMESTAMP, ForeignKey, Enum, CheckConstraint
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from app.database import Base
import enum

class OrderStatus(enum.Enum):
    PENDING = "주문 접수"
    IN_PROGRESS = "제조 중"
    COMPLETED = "제조 완료"

class Menu(Base):
    __tablename__ = "menus"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100), nullable=False, unique=True)
    description = Column(Text)
    price = Column(Integer, nullable=False)
    image_url = Column(String(500))
    stock = Column(Integer, nullable=False, default=0)
    created_at = Column(TIMESTAMP, server_default=func.now())
    updated_at = Column(TIMESTAMP, server_default=func.now(), onupdate=func.now())

    __table_args__ = (
        CheckConstraint('price >= 0', name='check_price_positive'),
        CheckConstraint('stock >= 0', name='check_stock_positive'),
    )

class Order(Base):
    __tablename__ = "orders"

    id = Column(Integer, primary_key=True, index=True)
    total_amount = Column(Integer, nullable=False)
    status = Column(Enum(OrderStatus), nullable=False, default=OrderStatus.PENDING)
    created_at = Column(TIMESTAMP, server_default=func.now())
    updated_at = Column(TIMESTAMP, server_default=func.now(), onupdate=func.now())

    items = relationship("OrderItem", back_populates="order", cascade="all, delete-orphan")
```

#### 5.9.3 schemas.py (Pydantic 스키마)

```python
from pydantic import BaseModel, Field
from typing import List, Optional
from datetime import datetime

class MenuBase(BaseModel):
    name: str = Field(..., max_length=100)
    description: Optional[str] = None
    price: int = Field(..., ge=0)
    image_url: Optional[str] = None
    stock: int = Field(..., ge=0)

class MenuCreate(MenuBase):
    pass

class MenuResponse(MenuBase):
    id: int
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True

class OrderItemCreate(BaseModel):
    menu_id: int = Field(..., gt=0)
    quantity: int = Field(..., gt=0)
    options: List[int] = []

class OrderCreate(BaseModel):
    items: List[OrderItemCreate] = Field(..., min_length=1)

class OrderResponse(BaseModel):
    id: int
    total_amount: int
    status: str
    created_at: datetime

    class Config:
        from_attributes = True
```

#### 5.9.4 routers/menus.py (메뉴 API 라우터)

```python
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
from app import models, schemas, crud
from app.dependencies import get_db

router = APIRouter()

@router.get("/menus", response_model=List[schemas.MenuResponse])
async def get_menus(db: Session = Depends(get_db)):
    """모든 메뉴 목록 조회"""
    menus = crud.get_menus(db)
    return menus

@router.get("/menus/{menu_id}", response_model=schemas.MenuResponse)
async def get_menu(menu_id: int, db: Session = Depends(get_db)):
    """특정 메뉴 조회"""
    menu = crud.get_menu(db, menu_id)
    if not menu:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="메뉴를 찾을 수 없습니다"
        )
    return menu

@router.patch("/menus/{menu_id}/stock")
async def update_stock(
    menu_id: int,
    increment: int,
    db: Session = Depends(get_db)
):
    """메뉴 재고 수정"""
    menu = crud.update_menu_stock(db, menu_id, increment)
    if not menu:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="메뉴를 찾을 수 없습니다"
        )
    return {"id": menu.id, "name": menu.name, "stock": menu.stock}
```

#### 5.9.5 dependencies.py (의존성 주입)

```python
from app.database import SessionLocal

def get_db():
    """데이터베이스 세션 의존성"""
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
```

---

### 5.10 FastAPI 자동 문서화

FastAPI는 자동으로 대화형 API 문서를 생성합니다:

**Swagger UI:**

- URL: `http://localhost:8000/docs`
- 모든 API 엔드포인트 테스트 가능
- 요청/응답 스키마 자동 표시

**ReDoc:**

- URL: `http://localhost:8000/redoc`
- 보기 좋은 문서 형식

**OpenAPI JSON:**

- URL: `http://localhost:8000/openapi.json`
- 프론트엔드 코드 생성에 사용 가능

---

### 5.11 데이터베이스 마이그레이션 (Alembic)

#### 5.11.1 Alembic 초기화

```bash
# Alembic 초기화
alembic init alembic

# alembic/env.py에서 SQLAlchemy 모델 import
# target_metadata = Base.metadata
```

#### 5.11.2 마이그레이션 생성 및 적용

```bash
# 마이그레이션 파일 자동 생성
alembic revision --autogenerate -m "Create initial tables"

# 마이그레이션 적용
alembic upgrade head

# 마이그레이션 롤백
alembic downgrade -1
```

---

### 5.12 FastAPI 테스트

```python
# tests/test_menus.py
from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)

def test_get_menus():
    response = client.get("/api/menus")
    assert response.status_code == 200
    assert isinstance(response.json()["data"], list)

def test_get_menu_by_id():
    response = client.get("/api/menus/1")
    assert response.status_code == 200
    assert response.json()["data"]["id"] == 1
```

**테스트 실행:**

```bash
pytest
pytest -v  # 상세 출력
pytest --cov=app  # 코드 커버리지
```
