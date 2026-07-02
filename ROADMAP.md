# ProjectBudget - 개발 로드맵 (Sprint 0~5)

## 개요
ProjectBudget은 6개 Sprint에 걸쳐 구현됩니다. 각 Sprint는 명확한 목표, 완료 기준, 기술적 주의사항을 포함합니다.

**전체 타임라인:** ~12주 (Sprint당 2주)

---

## Sprint 0: 프로젝트 초기 셋업 (2주)

### 목표
- Next.js 16.2 프로젝트 생성 및 기본 구성 완료
- Tailwind CSS v4, shadcn/ui, Drizzle ORM 초기화
- ESLint, TypeScript 설정
- Git 저장소 초기화

### 작업 목록

#### 1. Next.js 16 셋업
```bash
npx create-next-app@latest project-budget-tracker --yes
```
- TypeScript 활성화 (기본값)
- App Router 활성화 (기본값)
- Tailwind CSS v4 설치 (기본값)
- ESLint 자동 설정 (기본값)
- src/ 디렉토리 사용 추천

**완료 기준:**
- [ ] `npm run dev` 실행 시 localhost:3000 정상 접속
- [ ] `npm run build` 성공
- [ ] TypeScript 타입 체크 성공 (`tsc --noEmit`)

#### 2. shadcn/ui 초기화
```bash
npx shadcn@latest init -t next -d
```
- Radix 기반 컴포넌트 (기본값)
- Tailwind CSS v4 호환

**필요한 컴포넌트 설치:**
```bash
npx shadcn@latest add button input form card dialog table select date-picker tabs
```

**완료 기준:**
- [ ] `components/ui/` 디렉토리 생성됨
- [ ] 기본 컴포넌트 모두 설치됨
- [ ] 컴포넌트 임포트 테스트 성공

#### 3. Drizzle ORM + better-sqlite3 설정

**설치:**
```bash
npm install drizzle-orm better-sqlite3
npm install -D drizzle-kit @types/better-sqlite3
```

**drizzle.config.ts 생성:**
```typescript
import { defineConfig } from 'drizzle-kit'

export default defineConfig({
  dialect: 'sqlite',
  schema: './src/db/schema.ts',
  out: './drizzle',
  dbCredentials: {
    url: './sqlite.db'
  }
})
```

**src/db/index.ts 생성:**
```typescript
import Database from 'better-sqlite3'
import { drizzle } from 'drizzle-orm/better-sqlite3'
import * as schema from './schema'

const sqlite = new Database('./sqlite.db')
sqlite.pragma('journal_mode = WAL')

export const db = drizzle(sqlite, { schema })
export type Database = ReturnType<typeof drizzle>
```

**완료 기준:**
- [ ] `drizzle.config.ts` 생성됨
- [ ] `src/db/index.ts` 생성됨
- [ ] `npm run build` 성공

#### 4. ESLint 설정 (next lint 제거 — Next.js 16 변경사항)

**주의:** Next.js 16에서는 `next lint` 명령이 제거되고 `eslint` 직접 사용 권장

**eslint.config.mjs 직접 구성:**
```javascript
import eslint from '@eslint/js'
import tsPlugin from 'typescript-eslint'
import nextPlugin from '@next/eslint-plugin-next'

export default [
  eslint.configs.recommended,
  ...tsPlugin.configs.recommended,
  {
    plugins: {
      '@next/next': nextPlugin
    },
    rules: {
      ...nextPlugin.configs.recommended.rules,
      '@typescript-eslint/no-unused-vars': 'warn'
    }
  }
]
```

**package.json script 추가:**
```json
{
  "scripts": {
    "lint": "eslint . --ext .ts,.tsx"
  }
}
```

**완료 기준:**
- [ ] `eslint.config.mjs` 생성됨
- [ ] `npm run lint` 성공 (에러 없음)

#### 5. 프로젝트 구조 생성
```
src/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   └── api/
│       └── (placeholder)
├── components/
│   ├── ui/ (shadcn 컴포넌트)
│   └── (custom components)
├── db/
│   ├── index.ts
│   └── schema.ts
├── lib/
│   └── utils.ts
└── types/
    └── index.ts
```

**완료 기준:**
- [ ] 모든 디렉토리 생성됨
- [ ] `src/app/page.tsx` 정상 렌더링

#### 6. Git 초기화
```bash
git init
git add .
git commit -m "feat: initial Next.js 16 setup with Tailwind v4, shadcn/ui, Drizzle ORM"
```

**완료 기준:**
- [ ] `.gitignore` 포함 (node_modules, .env.local, sqlite.db, .next)
- [ ] 초기 커밋 완료

---

## Sprint 1: 데이터베이스 스키마 + Repository 레이어 (2주)

### 목표
- Drizzle ORM 스키마 설계 및 마이그레이션
- Repository 패턴 구현 (데이터 접근 계층 추상화)
- 기본 CRUD 작업 검증

### 작업 목록

#### 1. 스키마 정의 (src/db/schema.ts)

**Projects 테이블:**
```typescript
import { sqliteTable, text, integer, real, datetime } from 'drizzle-orm/sqlite-core'

export const projects = sqliteTable('projects', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  clientName: text('client_name').notNull(),
  description: text('description'),
  budget: real('budget').notNull(),
  status: text('status', { enum: ['active', 'completed', 'paused'] }).default('active').notNull(),
  dueDate: integer('due_date', { mode: 'timestamp_ms' }),
  createdAt: integer('created_at', { mode: 'timestamp_ms' }).notNull().default(Date.now()),
  updatedAt: integer('updated_at', { mode: 'timestamp_ms' }).notNull().default(Date.now())
})
```

**Categories 테이블:**
```typescript
export const categories = sqliteTable('categories', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  color: text('color').notNull(), // Hex color: #FF5733
  isDefault: integer('is_default', { mode: 'boolean' }).default(false).notNull(),
  createdAt: integer('created_at', { mode: 'timestamp_ms' }).notNull().default(Date.now())
})
```

**Expenses 테이블:**
```typescript
export const expenses = sqliteTable('expenses', {
  id: text('id').primaryKey(),
  projectId: text('project_id').notNull().references(() => projects.id, { onDelete: 'cascade' }),
  categoryId: text('category_id').notNull().references(() => categories.id),
  amount: real('amount').notNull(),
  date: integer('date', { mode: 'timestamp_ms' }).notNull(),
  description: text('description'),
  createdAt: integer('created_at', { mode: 'timestamp_ms' }).notNull().default(Date.now()),
  updatedAt: integer('updated_at', { mode: 'timestamp_ms' }).notNull().default(Date.now())
})
```

**기술 주의사항:**
- Drizzle 0.31.5에서 SQLite integer timestamp 사용: `integer('field', { mode: 'timestamp_ms' })`
- UUID는 text로 저장 (`text('id').primaryKey()`)
- Decimal 대신 `real` 사용 (금액 기본값 제공)

**완료 기준:**
- [ ] 모든 테이블 스키마 정의됨
- [ ] 관계 설정 완료 (FK)

#### 2. 데이터베이스 마이그레이션

```bash
npx drizzle-kit generate
npx drizzle-kit push
```

**완료 기준:**
- [ ] `drizzle/` 폴더에 migration 파일 생성됨
- [ ] `sqlite.db` 파일 생성됨
- [ ] 테이블 정상 생성 확인

#### 3. Repository 패턴 구현

**src/db/repository.ts 생성:**

```typescript
import { db } from './index'
import { projects, expenses, categories } from './schema'
import { eq, and } from 'drizzle-orm'

// Project Repository
export const projectRepository = {
  async create(data: typeof projects.$inferInsert) {
    return db.insert(projects).values(data).run()
  },
  
  async getAll() {
    return db.select().from(projects).all()
  },
  
  async getById(id: string) {
    return db.select().from(projects).where(eq(projects.id, id)).get()
  },
  
  async update(id: string, data: Partial<typeof projects.$inferInsert>) {
    return db.update(projects).set({ ...data, updatedAt: Date.now() }).where(eq(projects.id, id)).run()
  },
  
  async delete(id: string) {
    return db.delete(projects).where(eq(projects.id, id)).run()
  }
}

// Expense Repository
export const expenseRepository = {
  async create(data: typeof expenses.$inferInsert) {
    return db.insert(expenses).values(data).run()
  },
  
  async getByProjectId(projectId: string) {
    return db.select().from(expenses).where(eq(expenses.projectId, projectId)).all()
  },
  
  async update(id: string, data: Partial<typeof expenses.$inferInsert>) {
    return db.update(expenses).set({ ...data, updatedAt: Date.now() }).where(eq(expenses.id, id)).run()
  },
  
  async delete(id: string) {
    return db.delete(expenses).where(eq(expenses.id, id)).run()
  }
}

// Category Repository
export const categoryRepository = {
  async getAll() {
    return db.select().from(categories).all()
  },
  
  async getDefaults() {
    return db.select().from(categories).where(eq(categories.isDefault, true)).all()
  }
}
```

**기술 주의사항:**
- Drizzle ORM의 동기 API 사용 (better-sqlite3는 async 미지원)
- 모든 메서드는 동기 함수
- `.run()` 또는 `.get()` 또는 `.all()` 호출

**완료 기준:**
- [ ] Repository 모든 메서드 구현됨
- [ ] 단위 테스트 추가 (각 Repository 5개+ 테스트)

#### 4. Seed 데이터 (기본 카테고리)

**src/db/seed.ts 생성:**

```typescript
import { db } from './index'
import { categories } from './schema'

const defaultCategories = [
  { id: 'cat-1', name: '인건비', color: '#3B82F6', isDefault: true },
  { id: 'cat-2', name: '소프트웨어', color: '#8B5CF6', isDefault: true },
  { id: 'cat-3', name: '외주비', color: '#EC4899', isDefault: true },
  { id: 'cat-4', name: '호스팅', color: '#F59E0B', isDefault: true },
  { id: 'cat-5', name: '기타', color: '#6B7280', isDefault: true }
]

export function seedDatabase() {
  // 기존 데이터 확인
  const existing = db.select().from(categories).all()
  if (existing.length === 0) {
    db.insert(categories).values(defaultCategories).run()
    console.log('✓ 기본 카테고리 생성됨')
  }
}
```

**src/app/layout.tsx에서 호출:**
```typescript
import { seedDatabase } from '@/db/seed'

if (process.env.NODE_ENV === 'development') {
  seedDatabase()
}
```

**완료 기준:**
- [ ] seed 스크립트 생성됨
- [ ] 앱 시작 시 기본 카테고리 자동 생성

---

## Sprint 2: 프로젝트 관리 (CRUD + 대시보드) (2주)

### 목표
- 프로젝트 CRUD API 엔드포인트 구현
- 대시보드 UI 구현
- 프로젝트 목록 페이지

### 작업 목록

#### 1. API 엔드포인트 (src/app/api/projects/route.ts)

```typescript
import { NextRequest, NextResponse } from 'next/server'
import { projectRepository } from '@/db/repository'
import { v4 as uuid } from 'uuid'

// GET /api/projects
export async function GET() {
  try {
    const data = projectRepository.getAll()
    return NextResponse.json(data)
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch projects' }, { status: 500 })
  }
}

// POST /api/projects
export async function POST(req: NextRequest) {
  try {
    const { name, clientName, budget, dueDate } = await req.json()
    const id = uuid()
    
    projectRepository.create({
      id,
      name,
      clientName,
      budget,
      dueDate: new Date(dueDate).getTime(),
      status: 'active'
    })
    
    return NextResponse.json({ id }, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create project' }, { status: 500 })
  }
}
```

**[id] 엔드포인트 (src/app/api/projects/[id]/route.ts):**
- GET: 프로젝트 상세 조회
- PUT: 프로젝트 수정
- DELETE: 프로젝트 삭제

**완료 기준:**
- [ ] GET /api/projects 동작
- [ ] POST /api/projects 동작
- [ ] PUT/DELETE 동작
- [ ] 에러 처리 완료

#### 2. 대시보드 페이지 (src/app/page.tsx)

**기능:**
- 전체 프로젝트 개수
- 총 예산 vs 총 실비용
- 프로젝트 카드 그리드 (각 카드: 이름, 진행률%, 예산/실비용, 클라이언트)
- 위험 프로젝트 리스트 (예산 초과 순)

**구성 요소:**
- Header (제목, 새 프로젝트 버튼)
- Summary Cards (프로젝트 수, 총 예산, 총 비용)
- Projects Grid (CardComponent 사용)
- Risk Projects Section

**완료 기준:**
- [ ] 페이지 레이아웃 완료
- [ ] API 호출 성공
- [ ] 로딩/에러 상태 처리
- [ ] 빈 상태 메시지 표시

#### 3. 프로젝트 목록 페이지 (src/app/projects/page.tsx)

**기능:**
- 검색 바 (프로젝트명)
- 필터 탭 (전체·진행중·완료·보류)
- 프로젝트 리스트 (테이블 뷰)
- 새 프로젝트 생성 버튼

**UI 컴포넌트:**
- SearchInput
- Tabs (전체·진행중·완료·보류)
- Table (name, client, budget, status)

**완료 기준:**
- [ ] 검색 기능 동작
- [ ] 필터 탭 동작
- [ ] 테이블 렌더링
- [ ] 반응형 디자인 (모바일·태블릿·데스크톱)

#### 4. 프로젝트 생성/수정 모달

**Form 구성:**
- 프로젝트명 input
- 클라이언트 input
- 예산 input (number)
- 기한 input (date picker)
- 설명 textarea (선택)
- 저장 버튼

**검증:**
- 필수 필드 확인
- 예산 > 0
- 기한 미래 날짜 (선택사항)

**완료 기준:**
- [ ] Form 렌더링
- [ ] 유효성 검사
- [ ] API 연동
- [ ] 저장/취소 동작

---

## Sprint 3: 비용 입력 + 카테고리 관리 (2주)

### 목표
- 비용 CRUD API
- 비용 입력 폼 UI
- 카테고리 관리 페이지

### 작업 목록

#### 1. 비용 API (src/app/api/expenses/route.ts)

- GET /api/expenses?projectId=X (프로젝트별 비용 조회)
- POST /api/expenses (비용 생성)
- PUT /api/expenses/[id] (비용 수정)
- DELETE /api/expenses/[id] (비용 삭제)

**완료 기준:**
- [ ] 모든 엔드포인트 동작
- [ ] 에러 처리

#### 2. 비용 입력 페이지 (src/app/expenses/new/page.tsx)

**Form 구성:**
- 프로젝트 선택 (dropdown)
- 카테고리 선택 (dropdown)
- 비용 금액 (number input)
- 날짜 (date picker)
- 메모 (textarea)
- 저장 버튼

**기능:**
- 프로젝트별로 필터된 카테고리 표시
- 금액 실시간 유효성 검사 (> 0)
- 저장 시 projectId, categoryId, amount, date 전송

**완료 기준:**
- [ ] Form 렌더링
- [ ] 유효성 검사
- [ ] API 연동
- [ ] 성공/실패 메시지

#### 3. 카테고리 관리 페이지 (src/app/settings/categories/page.tsx)

**기능:**
- 기본 카테고리 5개 읽기 전용 표시
- 커스텀 카테고리 추가 폼
- 각 카테고리에 색상 피커
- 커스텀 카테고리만 삭제 가능

**UI:**
- 기본 카테고리 섹션 (수정 불가)
- 커스텀 카테고리 섹션
- 추가 버튼 + 모달 폼

**완료 기준:**
- [ ] 기본 카테고리 표시
- [ ] 커스텀 카테고리 추가/삭제
- [ ] 색상 피커 동작
- [ ] DB 반영

#### 4. 비용 목록 조회 (프로젝트 상세 페이지에 통합)

**기능:**
- 프로젝트별 비용 리스트 표시
- 카테고리별 색상 표시
- 삭제 버튼

**완료 기준:**
- [ ] 비용 리스트 렌더링
- [ ] 삭제 기능
- [ ] 금액 합계 표시

---

## Sprint 4: 초과 알림 + 차트 시각화 (2주)

### 목표
- 진행률 계산 로직
- 초과 알림 시스템 (85%/100%/150%)
- Recharts 기반 차트 (원형/막대/선 그래프)

### 작업 목록

#### 1. 예산 계산 유틸리티 (src/lib/budget.ts)

```typescript
export interface BudgetSummary {
  totalBudget: number
  totalExpenses: number
  remainingBudget: number
  progressPercent: number // 0~200+ (초과 포함)
  status: 'safe' | 'warning' | 'danger' | 'critical'
}

export function calculateBudgetStatus(budget: number, expenses: number): BudgetSummary {
  const progressPercent = (expenses / budget) * 100
  
  let status: 'safe' | 'warning' | 'danger' | 'critical'
  if (progressPercent < 85) {
    status = 'safe'
  } else if (progressPercent < 100) {
    status = 'warning'
  } else if (progressPercent < 150) {
    status = 'danger'
  } else {
    status = 'critical'
  }
  
  return {
    totalBudget: budget,
    totalExpenses: expenses,
    remainingBudget: Math.max(0, budget - expenses),
    progressPercent: Math.round(progressPercent * 100) / 100,
    status
  }
}
```

**완료 기준:**
- [ ] 함수 구현
- [ ] 단위 테스트 (모든 status 케이스)

#### 2. 프로젝트 상세 페이지 + 진행률 바 (src/app/projects/[id]/page.tsx)

**기능:**
- 프로젝트 정보 헤더
- 예산 요약 (총 예산 | 실비용 | 남은 예산 | 진행률%)
- 진행률 바 (색상 강조)
  - < 85%: 초록
  - 85~100%: 노랑
  - 100~150%: 주황
  - > 150%: 빨강
- 카테고리별 원형 차트
- 예산 vs 실비용 막대 차트
- 비용 리스트

**UI 컴포넌트:**
- ProgressBar (커스텀, 상태별 색상)
- PieChart (Recharts)
- BarChart (Recharts)
- Toast Notification (초과 시 경고)

**완료 기준:**
- [ ] 진행률 바 렌더링
- [ ] 색상 정확성 확인
- [ ] 차트 데이터 올바름
- [ ] 초과 알림 표시

#### 3. Recharts 차트 구현

**src/components/ProjectChart.tsx:**
```typescript
import { PieChart, Pie, BarChart, Bar, LineChart, Line, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from 'recharts'

// 원형 차트 (카테고리별 비용)
export function CategoryPieChart({ data }: { data: Array<{name: string, value: number, fill: string}> }) {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <PieChart>
        <Pie data={data} dataKey="value" label nameKey="name" />
        <Tooltip />
      </PieChart>
    </ResponsiveContainer>
  )
}

// 막대 차트 (예산 vs 실비용)
export function BudgetBarChart({ budget, expenses }: { budget: number, expenses: number }) {
  const data = [{ name: '예산', value: budget }, { name: '실비용', value: expenses }]
  
  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data}>
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <Bar dataKey="value" fill="#3B82F6" />
      </BarChart>
    </ResponsiveContainer>
  )
}
```

**완료 기준:**
- [ ] 모든 차트 렌더링
- [ ] 반응형 크기 조정
- [ ] 데이터 정확성

#### 4. 초과 알림 토스트

**기능:**
- 예산 85% 도달 시 토스트
- 예산 100% 초과 시 토스트 (더 강조)
- 프로젝트 저장/수정 시 자동 확인

**UI:**
- 노랑 배경 (85%)
- 주황 배경 (100%)
- 빨강 배경 (150%+)

**완료 기준:**
- [ ] 토스트 렌더링
- [ ] 상태별 색상 정확
- [ ] 자동 소멸 (5초)

---

## Sprint 5: 통계 & 리포트 + 마무리 (2주)

### 목표
- 통계 대시보드 페이지
- CSV 내보내기 기능
- UI 폴리시 (빈 상태, 로딩 상태, 에러 상태)
- 성능 최적화 및 테스트

### 작업 목록

#### 1. 통계 & 리포트 페이지 (src/app/analytics/page.tsx)

**기능:**
- 월별 비용 추이 선 차트
- 카테고리별 누적 비용 비교 (누적 막대 차트)
- 프로젝트별 이익률 테이블 (예산 - 실비용)
- 날짜 범위 필터
- CSV 내보내기 버튼

**차트:**
1. 월별 비용 선 그래프 (마지막 6개월)
2. 프로젝트별 카테고리 누적 막대
3. 이익률 테이블 (profit = budget - expenses)

**완료 기준:**
- [ ] 모든 차트 렌더링
- [ ] 날짜 필터 동작
- [ ] 데이터 정확성

#### 2. CSV 내보내기 기능

**src/lib/export.ts:**
```typescript
export function generateProjectCSV(project: Project, expenses: Expense[]) {
  const headers = ['날짜', '카테고리', '비용', '설명']
  const rows = expenses.map(e => [
    new Date(e.date).toLocaleDateString('ko-KR'),
    e.categoryName,
    e.amount,
    e.description || ''
  ])
  
  const summary = [
    ['', '', '', ''],
    ['총 예산', '', project.budget, ''],
    ['실제 비용', '', expenses.reduce((sum, e) => sum + e.amount, 0), ''],
    ['남은 예산', '', project.budget - expenses.reduce((sum, e) => sum + e.amount, 0), '']
  ]
  
  const allRows = [...rows, ...summary]
  const csvContent = [headers, ...allRows]
    .map(row => row.map(cell => `"${cell}"`).join(','))
    .join('\n')
  
  return csvContent
}

export function downloadCSV(filename: string, content: string) {
  const blob = new Blob([content], { type: 'text/csv;charset=utf-8;' })
  const link = document.createElement('a')
  link.href = URL.createObjectURL(blob)
  link.download = filename
  link.click()
}
```

**UI:**
- "CSV 다운로드" 버튼
- 파일명: `프로젝트명_YYYY-MM-DD.csv`

**완료 기준:**
- [ ] CSV 생성 함수 동작
- [ ] 다운로드 버튼 동작
- [ ] 한국어 인코딩 정확

#### 3. 빈 상태 UI 폴리시

**빈 프로젝트 상태 (src/components/EmptyStates.tsx):**
```typescript
export function EmptyProjects() {
  return (
    <div className="flex flex-col items-center justify-center py-12">
      <div className="text-6xl mb-4">📭</div>
      <h2 className="text-xl font-bold mb-2">프로젝트가 없습니다</h2>
      <p className="text-gray-500 mb-6">새로운 프로젝트를 생성하여 시작하세요</p>
      <Button>새 프로젝트 생성</Button>
    </div>
  )
}

// 빈 비용 상태
export function EmptyExpenses() {
  return (
    <div className="flex flex-col items-center justify-center py-12">
      <div className="text-6xl mb-4">💸</div>
      <h2 className="text-xl font-bold mb-2">아직 비용이 없습니다</h2>
      <p className="text-gray-500 mb-6">첫 번째 비용을 입력해 보세요</p>
      <Button>비용 입력</Button>
    </div>
  )
}
```

**완료 기준:**
- [ ] 모든 빈 상태 UI 구현
- [ ] 버튼 링크 동작

#### 4. 로딩 & 에러 상태

**로딩 Skeleton (src/components/Skeleton.tsx):**
- 카드 스켈레톤
- 테이블 스켈레톤
- 차트 스켈레톤

**에러 바운더리:**
```typescript
export function ErrorBoundary({ children, fallback }: Props) {
  const [hasError, setHasError] = useState(false)
  
  if (hasError) {
    return fallback || <div>오류가 발생했습니다. 다시 시도해주세요</div>
  }
  
  return children
}
```

**완료 기준:**
- [ ] 모든 페이지에 로딩 상태 추가
- [ ] 에러 바운더리 구현
- [ ] 에러 메시지 표시

#### 5. 성능 최적화

**최적화 항목:**
- Image 컴포넌트 (Next.js 기본 제공)
- 동적 임포트 (dynamic imports for charts)
- 캐싱 전략 (SWR or React Query)

```typescript
import dynamic from 'next/dynamic'

const ProjectChart = dynamic(() => import('@/components/ProjectChart'), {
  loading: () => <Skeleton />,
  ssr: false
})
```

**완료 기준:**
- [ ] Lighthouse 성능 > 85
- [ ] FCP (First Contentful Paint) < 1.5s
- [ ] LCP (Largest Contentful Paint) < 2.5s

#### 6. 테스트 작성

**단위 테스트:**
- Repository 함수 (모든 CRUD)
- Budget 계산 함수
- Export 함수

**통합 테스트:**
- 프로젝트 생성 → 비용 입력 → 진행률 계산
- 비용 삭제 → 진행률 업데이트

**E2E 테스트:**
- 신규 사용자 흐름 (프로젝트 생성 → 비용 입력 → CSV 내보내기)

**완료 기준:**
- [ ] 테스트 커버리지 > 80%
- [ ] 모든 테스트 통과

#### 7. 배포 및 마무리

- [ ] 환경변수 설정 (.env.example)
- [ ] README.md 작성 (설치, 사용법)
- [ ] 릴리스 노트 작성

---

## 기술 주의사항

### Next.js 16 변경사항
- **await params:** Dynamic routes에서 `const params = await params()` 사용
  ```typescript
  // src/app/projects/[id]/page.tsx
  export default async function ProjectPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params
    // ...
  }
  ```

### Drizzle ORM 패턴
- **Integer Timestamp:** SQLite에서 타임스탬프는 정수형
  ```typescript
  createdAt: integer('created_at', { mode: 'timestamp_ms' }).notNull().default(() => Date.now())
  ```

- **제네릭 타입:** Database 함수의 제네릭
  ```typescript
  import { drizzle, BetterSQLite3Database } from 'drizzle-orm/better-sqlite3'
  
  export const db: BetterSQLite3Database<typeof schema> = drizzle(sqlite, { schema })
  ```

- **SQL 캐스팅:** 복잡한 쿼리에서 타입 안정성
  ```typescript
  import { sql } from 'drizzle-orm'
  
  const totalExpenses = db.select({
    total: sql<number>`SUM(${expenses.amount})`
  }).from(expenses).get()
  ```

### better-sqlite3
- **Synchronous Only:** 모든 작업이 동기 (async/await 불필요)
- **WAL Mode:** 성능 향상
  ```typescript
  sqlite.pragma('journal_mode = WAL')
  ```

### Tailwind CSS v4
- **Zero Configuration:** `@import 'tailwindcss'`만 필요
- **No @tailwind Directives:** v3의 `@tailwind base;` 등 제거

---

## 완료 체크리스트 (최종)

- [ ] 모든 API 엔드포인트 동작
- [ ] UI 모든 페이지 구현
- [ ] 테스트 커버리지 > 80%
- [ ] Lighthouse 성능 > 85
- [ ] 모든 기술 주의사항 충족
- [ ] 배포 준비 완료
- [ ] README.md, CONTRIBUTING.md 작성
- [ ] 릴리스 v1.0.0
