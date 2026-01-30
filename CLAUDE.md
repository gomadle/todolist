# Todo Dashboard - 프로젝트 가이드

## 1. 프로젝트 개요 (Project Overview)

**목적**: 안티그래비티(Backend/Automation)와 클로드 코드(Frontend/UI)의 협업을 통한 지능형 할 일 관리 시스템.

### 핵심 파일

| 파일 | 역할 |
|------|------|
| `tasks.json` | 안티그래비티가 생성하고 클로드 코드가 읽는 메인 데이터 저장소 |
| `src/app/page.tsx` | 할 일 목록을 보여주는 메인 대시보드 화면 |
| `src/app/api/tasks/route.ts` | tasks.json CRUD API 엔드포인트 |
| `src/types/task.ts` | Task 타입 정의 |

### 협업 흐름

```
안티그래비티 (Backend)          클로드 코드 (Frontend)
       │                              │
       │  tasks.json 생성/수정         │
       ├─────────────────────────────►│
       │                              │ 3초 Polling으로 감지
       │                              │ UI 자동 업데이트
       │                              │
       │◄─────────────────────────────┤
       │  사용자 입력 반영              │
```

---

## 2. 데이터 규격 (Data Schema)

### tasks.json 구조

**반드시 아래 구조를 엄격하게 준수할 것:**

```json
{
  "tasks": [
    {
      "id": "uuid-또는-timestamp",
      "title": "할 일 내용",
      "description": "상세 설명 (선택)",
      "priority": "높음" | "중간" | "낮음",
      "category": "업무" | "개인" | "공부",
      "status": "todo" | "done",
      "createdAt": "2024-01-30T09:00:00.000Z"
    }
  ]
}
```

### 필드 설명

| 필드 | 타입 | 필수 | 설명 |
|------|------|------|------|
| `id` | string | O | 고유 식별자 (UUID 또는 타임스탬프) |
| `title` | string | O | 할 일 제목 |
| `description` | string | X | 상세 설명 |
| `priority` | enum | O | `"높음"`, `"중간"`, `"낮음"` 중 하나 |
| `category` | enum | O | `"업무"`, `"개인"`, `"공부"` 중 하나 |
| `status` | enum | O | `"todo"` (미완료), `"done"` (완료) |
| `createdAt` | string | O | ISO 8601 형식의 생성 일시 |

### 예시 데이터

```json
{
  "tasks": [
    {
      "id": "1706601600000",
      "title": "API 문서 작성",
      "description": "REST API 엔드포인트 문서화",
      "priority": "높음",
      "category": "업무",
      "status": "todo",
      "createdAt": "2024-01-30T09:00:00.000Z"
    },
    {
      "id": "1706605200000",
      "title": "TypeScript 공부",
      "description": "제네릭과 유틸리티 타입 학습",
      "priority": "중간",
      "category": "공부",
      "status": "done",
      "createdAt": "2024-01-30T10:00:00.000Z"
    }
  ]
}
```

---

## 3. 코딩 가이드라인 (Coding Guidelines)

### 상태 관리

- **실시간 업데이트**: tasks.json 파일의 변경 사항을 3초 간격 Polling으로 감지
- 화면 새로고침 없이 자동 업데이트
- 드래그앤드롭 순서 변경 시 즉시 파일에 반영

```typescript
// Polling 예시
useEffect(() => {
  fetchTasks();
  const interval = setInterval(fetchTasks, 3000);
  return () => clearInterval(interval);
}, [fetchTasks]);
```

### 디자인 시스템

- **프레임워크**: Tailwind CSS
- **테마**: 보라색 톤의 다크모드
- **배경색**: `bg-gray-950` (메인), `bg-gray-900` (카드)
- **강조색**: `from-purple-400 to-violet-500` (그라디언트)
- **아이콘**: Lucide React

### 우선순위별 색상

| 우선순위 | 배경색 | 텍스트색 | 테두리색 |
|---------|--------|---------|---------|
| 높음 | `bg-red-500/20` | `text-red-400` | `border-red-500/30` |
| 중간 | `bg-yellow-500/20` | `text-yellow-400` | `border-yellow-500/30` |
| 낮음 | `bg-green-500/20` | `text-green-400` | `border-green-500/30` |

### 카테고리별 색상

| 카테고리 | 배경색 | 텍스트색 |
|---------|--------|---------|
| 업무 | `bg-blue-500/20` | `text-blue-400` |
| 개인 | `bg-purple-500/20` | `text-purple-400` |
| 공부 | `bg-emerald-500/20` | `text-emerald-400` |

### 컴포넌트 구조

```
src/
├── app/
│   ├── page.tsx          # 메인 대시보드
│   ├── layout.tsx        # 레이아웃
│   ├── globals.css       # 전역 스타일
│   └── api/
│       └── tasks/
│           └── route.ts  # API 라우트
├── types/
│   └── task.ts           # 타입 정의
└── components/           # 재사용 컴포넌트 (필요시)
```

---

## 4. API 엔드포인트

| 메서드 | 엔드포인트 | 설명 |
|--------|-----------|------|
| GET | `/api/tasks` | 모든 할 일 조회 |
| POST | `/api/tasks` | 새 할 일 추가 |
| PATCH | `/api/tasks` | 할 일 수정 (body에 id 포함) |
| DELETE | `/api/tasks?id={id}` | 할 일 삭제 |
| PUT | `/api/tasks` | 전체 목록 교체 (순서 변경용) |

---

## 5. 자주 사용하는 터미널 명령어

```bash
# 개발 서버 실행
npm run dev

# 프로덕션 빌드
npm run build

# 타입 체크
npx tsc --noEmit

# 린트 검사
npm run lint
```

---

## 6. 주의사항

1. **데이터 무결성**: tasks.json 수정 시 반드시 위 스키마 준수
2. **실시간 동기화**: 안티그래비티가 파일 수정 시 3초 내 UI 반영
3. **한글 사용**: priority, category는 한글 값 사용 (`"높음"`, `"업무"` 등)
4. **ID 충돌 방지**: 새 작업 생성 시 `Date.now()` 또는 UUID 사용
5. **ISO 8601**: createdAt은 반드시 ISO 8601 형식 (`toISOString()`)

---

## 7. 안티그래비티 연동 가이드

안티그래비티가 tasks.json을 수정할 때:

```python
# Python 예시
import json
from datetime import datetime

new_task = {
    "id": str(int(datetime.now().timestamp() * 1000)),
    "title": "새로운 할 일",
    "description": "",
    "priority": "중간",
    "category": "업무",
    "status": "todo",
    "createdAt": datetime.now().isoformat() + "Z"
}

with open('tasks.json', 'r+', encoding='utf-8') as f:
    data = json.load(f)
    data['tasks'].append(new_task)
    f.seek(0)
    json.dump(data, f, ensure_ascii=False, indent=2)
    f.truncate()
```

클로드 코드 대시보드는 3초 내로 변경 사항을 자동 감지하여 화면에 반영합니다.

---

## 8. GitHub Pages 배포 가이드

### 배포 모드 vs 로컬 모드

| 모드 | 데이터 저장 | 특징 |
|------|------------|------|
| **로컬 개발** (`npm run dev`) | `tasks.json` 파일 | 안티그래비티 연동 가능 |
| **GitHub Pages 배포** | 브라우저 `localStorage` | 정적 호스팅, 개인 데이터 |

> **참고**: GitHub Pages는 정적 호스팅이므로 서버 API가 작동하지 않습니다. 배포 버전은 localStorage를 사용합니다.

### 배포 방법

#### 1단계: GitHub 리포지토리 생성

```bash
# Git 초기화 (처음인 경우)
git init

# 리모트 추가
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git

# 커밋 및 푸시
git add .
git commit -m "Initial commit"
git branch -M main
git push -u origin main
```

#### 2단계: GitHub Pages 설정

1. GitHub 리포지토리 페이지로 이동
2. **Settings** → **Pages** 클릭
3. **Source**를 **GitHub Actions**로 변경
4. 저장

#### 3단계: 자동 배포 확인

- `main` 또는 `master` 브랜치에 푸시하면 자동으로 배포됩니다
- **Actions** 탭에서 배포 진행 상황 확인 가능
- 배포 완료 후 `https://YOUR_USERNAME.github.io/YOUR_REPO_NAME/` 에서 접속

### 배포 파일 구조

```
.github/
└── workflows/
    └── deploy.yml    # GitHub Actions 자동 배포 설정
next.config.ts        # 정적 내보내기 설정 (output: 'export')
```

### 주요 설정 파일

**next.config.ts**
```typescript
const nextConfig: NextConfig = {
  output: 'export',  // 정적 HTML로 내보내기
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || '',  // GitHub Pages 경로
  images: { unoptimized: true },  // 정적 이미지 최적화 비활성화
};
```

### 문제 해결

| 문제 | 해결 방법 |
|------|----------|
| 404 에러 | GitHub Pages 설정에서 Source를 **GitHub Actions**로 변경 |
| CSS/JS 로드 실패 | `basePath`가 리포지토리 이름과 일치하는지 확인 |
| Actions 실패 | Actions 탭에서 로그 확인, `npm ci` 오류 시 `package-lock.json` 커밋 확인 |

### 수동 빌드 테스트

```bash
# 로컬에서 정적 빌드 테스트
NEXT_PUBLIC_BASE_PATH=/YOUR_REPO_NAME npm run build

# out 폴더에 정적 파일 생성 확인
ls out/
```
