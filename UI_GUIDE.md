# ProjectBudget - UI/UX 디자인 가이드

## 개요

ProjectBudget의 UI/UX는 다음 원칙을 따릅니다:
- **극단적 단순함:** 불필요한 요소 제거
- **명확한 시각화:** 예산 상태를 한눈에 파악
- **접근성:** WCAG 2.1 AA 레벨 준수
- **일관성:** 모든 페이지에서 동일한 패턴 사용

---

## 색상 팔레트 (비즈니스·금융 톤)

### Primary Colors (브랜드)
| 용도 | 색상 코드 | RGB | 사용 예시 |
|-----|---------|-----|----------|
| 주요 강조 (CTAs) | `#3B82F6` | 59, 130, 246 | 버튼, 링크, 선택 상태 |
| 성공 (안전) | `#10B981` | 16, 185, 129 | 완료 배지, 안전 진행률 |
| 경고 (85%) | `#FBBF24` | 251, 191, 36 | 진행률 바, 경고 아이콘 |
| 위험 (100~150%) | `#F97316` | 249, 115, 22 | 주황색 강조 |
| 심각 (150%+) | `#EF4444` | 239, 68, 68 | 빨강색 경고 |

### Neutral Colors (배경·텍스트)
| 용도 | 색상 코드 | RGB |
|-----|---------|-----|
| 배경 | `#FFFFFF` | 255, 255, 255 |
| 표면 (카드) | `#F9FAFB` | 249, 250, 251 |
| 테두리 | `#E5E7EB` | 229, 231, 235 |
| 텍스트 주 | `#111827` | 17, 24, 39 |
| 텍스트 보조 | `#6B7280` | 107, 114, 128 |
| 텍스트 약함 | `#9CA3AF` | 156, 163, 175 |

### Category Colors (비용 카테고리)
| 카테고리 | 색상 코드 | 용도 |
|---------|---------|------|
| 인건비 | `#3B82F6` | 원형 차트, 카테고리 배지 |
| 소프트웨어 | `#8B5CF6` | 원형 차트, 카테고리 배지 |
| 외주비 | `#EC4899` | 원형 차트, 카테고리 배지 |
| 호스팅 | `#F59E0B` | 원형 차트, 카테고리 배지 |
| 기타 | `#6B7280` | 원형 차트, 카테고리 배지 |

### Dark Mode (선택, v1.1+)
- 배경: `#0F172A` (Slate 900)
- 표면: `#1E293B` (Slate 800)
- 텍스트: `#F1F5F9` (Slate 100)

---

## 타이포그래피

### 폰트 스택
```css
font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
  'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif;
```

### 스케일
| 용도 | 크기 | 두께 | 라인높이 |
|-----|------|------|----------|
| H1 (페이지 제목) | 32px | 700 (bold) | 1.2 |
| H2 (섹션 제목) | 24px | 700 (bold) | 1.3 |
| H3 (서브섹션) | 20px | 600 (semibold) | 1.4 |
| Body (본문) | 16px | 400 (regular) | 1.5 |
| Small (부가정보) | 14px | 400 (regular) | 1.4 |
| Caption (작은 텍스트) | 12px | 500 (medium) | 1.3 |

### 예시 (Tailwind CSS)
```html
<h1 class="text-3xl font-bold">프로젝트명</h1>
<h2 class="text-2xl font-bold">섹션 제목</h2>
<p class="text-base leading-relaxed">일반 텍스트</p>
<p class="text-sm text-gray-500">부가 정보</p>
```

---

## 컴포넌트 목록 (shadcn/ui 기반)

### UI 기본 컴포넌트
| 컴포넌트 | 용도 | Shadcn 출처 |
|---------|------|-----------|
| Button | CTA, 액션 버튼 | `button` |
| Input | 텍스트/숫자 입력 | `input` |
| Select | 드롭다운 선택 | `select` |
| DatePicker | 날짜 입력 | `date-picker` |
| Card | 콘텐츠 컨테이너 | `card` |
| Dialog/Modal | 모달 폼 | `dialog` |
| Table | 데이터 테이블 | `table` |
| Tabs | 탭 네비게이션 | `tabs` |
| Form | 폼 래퍼 (React Hook Form) | `form` |
| Toast | 알림 메시지 | `toast` |
| Badge | 상태 배지 | `badge` |
| Progress | 진행률 바 | `progress` |

### Custom 컴포넌트
| 컴포넌트 | 설명 | 파일 위치 |
|---------|------|----------|
| ProjectCard | 프로젝트 카드 (대시보드) | `components/ProjectCard.tsx` |
| BudgetProgressBar | 진행률 바 (색상 강조) | `components/BudgetProgressBar.tsx` |
| CategoryPieChart | 카테고리별 비용 원형 차트 | `components/charts/CategoryPieChart.tsx` |
| BudgetBarChart | 예산 vs 실비용 막대 차트 | `components/charts/BudgetBarChart.tsx` |
| MonthlyLineChart | 월별 비용 추이 선 차트 | `components/charts/MonthlyLineChart.tsx` |
| EmptyState | 빈 상태 UI | `components/EmptyState.tsx` |
| LoadingSkeleton | 로딩 스켈레톤 | `components/LoadingSkeleton.tsx` |
| ErrorBoundary | 에러 처리 | `components/ErrorBoundary.tsx` |

---

## 레이아웃 구조

### 전체 페이지 레이아웃
```
┌─────────────────────────────────────┐
│         Header / Navigation         │ (고정, 60px)
├─────────────────────────────────────┤
│                                     │
│  Content Area (main + sidebar)     │
│                                     │
│  주요 콘텐츠  │ 선택사항: 사이드바   │
│              │ (태블릿+에서만)      │
│                                     │
└─────────────────────────────────────┘
```

### Header 구성
- 좌측: 로고 + 앱 제목 ("ProjectBudget")
- 우측: 새 프로젝트 버튼, 설정 아이콘, 사용자 메뉴 (향후)

### Main Content Area
- Padding: 20px (모바일) / 32px (데스크톱)
- Max Width: 1280px (센터 정렬)
- 배경: `#FFFFFF`

### Card 컴포넌트
```
┌─────────────────────────┐
│ [Icon] 카드 제목        │ (padding: 16px)
├─────────────────────────┤
│ 카드 콘텐츠             │ (padding: 16px)
│                         │
└─────────────────────────┘
```

- Border: 1px solid `#E5E7EB`
- Border Radius: 8px
- Background: `#F9FAFB`
- Shadow: `0 1px 3px rgba(0,0,0,0.1)` (hover에 강화)
- Padding: 16px

---

## 화면별 와이어프레임 & 디자인 상세

### 1. 대시보드 (Dashboard) - `src/app/page.tsx`

**레이아웃:**
```
┌──────────────────────────────────────────┐
│ 대시보드                 [새 프로젝트]    │
├──────────────────────────────────────────┤
│ [요약 카드들 - 3열 그리드]                 │
│ ┌────────────┬────────────┬────────────┐ │
│ │ 프로젝트   │ 총 예산     │ 총 비용    │ │
│ │ 5개        │ ₩5,000,000 │ ₩3,200,000 │ │
│ └────────────┴────────────┴────────────┘ │
├──────────────────────────────────────────┤
│ 프로젝트 목록 (그리드 뷰)                   │
│ ┌──────────────┐ ┌──────────────┐         │
│ │프로젝트명    │ │프로젝트명    │ ...    │
│ │클라이언트    │ │클라이언트    │         │
│ │예산 vs 실비  │ │예산 vs 실비  │         │
│ │진행률: 60%  │ │진행률: 95%  │ (경고) │
│ └──────────────┘ └──────────────┘         │
├──────────────────────────────────────────┤
│ 위험 프로젝트 (예산 초과 순)               │
│ 1. 프로젝트 A (150% 초과)               │
│ 2. 프로젝트 B (110% 초과)               │
└──────────────────────────────────────────┘
```

**상호작용:**
- 프로젝트 카드 클릭 → 프로젝트 상세 페이지로 이동
- "새 프로젝트" 버튼 → 모달 열기
- 위험 프로젝트 항목 클릭 → 프로젝트 상세 페이지로 이동

---

### 2. 프로젝트 목록 (Projects List) - `src/app/projects/page.tsx`

**레이아웃:**
```
┌──────────────────────────────────────────┐
│ 프로젝트                [새 프로젝트]     │
├──────────────────────────────────────────┤
│ [검색]  | 전체 | 진행중 | 완료 | 보류    │
│ <입력> |  ⚬   |   ⚪  | ⚪  |  ⚪      │
├──────────────────────────────────────────┤
│ 프로젝트 테이블:                          │
│ ┌─────────┬──────────┬─────────┬──────┐ │
│ │ 이름    │ 클라이언트│ 예산    │ 상태 │ │
│ ├─────────┼──────────┼─────────┼──────┤ │
│ │ 프로젝트A│ 고객사1  │₩2000k  │ 진행 │ │
│ │ 프로젝트B│ 고객사2  │₩3000k  │ 진행 │ │
│ └─────────┴──────────┴─────────┴──────┘ │
└──────────────────────────────────────────┘
```

**기능:**
- 검색: 프로젝트명으로 실시간 필터링
- 탭: 상태별 필터 (전체·진행중·완료·보류)
- 테이블: 행 클릭 → 프로젝트 상세 이동

---

### 3. 프로젝트 상세 (Project Detail) - `src/app/projects/[id]/page.tsx`

**레이아웃:**
```
┌──────────────────────────────────────────────┐
│ 프로젝트명         [편집] [삭제] [CSV]       │
│ 클라이언트: 고객사 | 기한: 2024-12-31      │
├──────────────────────────────────────────────┤
│ 예산 요약:                                    │
│ ┌────────────┬────────────┬────────────┐    │
│ │ 총 예산    │ 실제 비용  │ 남은 예산  │    │
│ │ ₩5,000,000│ ₩3,200,000│ ₩1,800,000│    │
│ └────────────┴────────────┴────────────┘    │
│                                              │
│ 진행률: 64% ████████░░░░░░░░░░░░           │
│          (녹색 - 안전)                       │
├──────────────────────────────────────────────┤
│ 차트 (2열 그리드):                           │
│ ┌─────────────────────┬─────────────────┐  │
│ │ 카테고리별 비용     │ 예산 vs 실비용  │  │
│ │ (원형 차트)        │ (막대 차트)     │  │
│ │ · 인건비 40%       │ 예산 ▓▓▓▓▓▓  │  │
│ │ · 외주비 35%       │ 실비 ▓▓▓▓    │  │
│ │ · 기타 25%         │                 │  │
│ └─────────────────────┴─────────────────┘  │
├──────────────────────────────────────────────┤
│ 비용 목록 ([+ 비용 입력] 버튼):             │
│ ┌──────────┬──────────┬──────────┐         │
│ │ 날짜     │ 카테고리 │ 비용    │         │
│ ├──────────┼──────────┼──────────┤         │
│ │ 24-01-10 │ 인건비   │ ₩800,000│         │
│ │ 24-01-12 │ 외주비   │ ₩600,000│         │
│ └──────────┴──────────┴──────────┘         │
└──────────────────────────────────────────────┘
```

**상호작용:**
- 진행률 바: 상태별 색상 변경 (녹색/노랑/주황/빨강)
- "+ 비용 입력" → 비용 입력 모달 열기
- 차트: 호버 시 데이터 표시

---

### 4. 비용 입력 (Expense Form) - `src/app/expenses/new/page.tsx`

**모달 레이아웃:**
```
┌──────────────────────────────┐
│ 비용 입력          [X]        │ (header: 40px)
├──────────────────────────────┤
│                              │ (body: padding 24px)
│ 프로젝트 선택                 │
│ [드롭다운 ▼]                 │
│                              │
│ 카테고리                      │
│ [드롭다운 ▼]                 │
│                              │
│ 비용                         │
│ [숫자 입력] (원)             │
│                              │
│ 날짜                         │
│ [날짜 선택 🗓]               │
│                              │
│ 메모 (선택)                  │
│ [텍스트 입력]                │
│                              │
├──────────────────────────────┤
│ [취소]  [저장]               │ (footer: 60px)
└──────────────────────────────┘
```

**검증:**
- 프로젝트: 필수
- 카테고리: 필수
- 비용: 필수, > 0
- 날짜: 필수, 미래 불가 (optional)

**에러 표시:**
- 입력 필드 아래 빨강 텍스트
- 예: "비용은 0보다 커야 합니다"

---

### 5. 카테고리 관리 (Categories) - `src/app/settings/categories/page.tsx`

**레이아웃:**
```
┌──────────────────────────────────────────┐
│ 카테고리 설정                            │
├──────────────────────────────────────────┤
│ 기본 카테고리 (수정 불가)                │
│ ┌──────────┬──────┬──────────────────┐ │
│ │ 이름     │ 색상 │ 비용            │ │
│ ├──────────┼──────┼──────────────────┤ │
│ │● 인건비  │ 파랑│ 3개 프로젝트 사용│ │
│ │● 소프트웨어│ 보라│ 2개 프로젝트 사용│ │
│ │● 외주비  │ 핑크│ 5개 프로젝트 사용│ │
│ │● 호스팅  │ 주황│ 1개 프로젝트 사용│ │
│ │● 기타    │ 회색│ 1개 프로젝트 사용│ │
│ └──────────┴──────┴──────────────────┘ │
├──────────────────────────────────────────┤
│ 커스텀 카테고리              [+ 추가]    │
│ ┌──────────┬──────┬──────────────────┐ │
│ │ 이름     │ 색상 │ 액션           │ │
│ ├──────────┼──────┼──────────────────┤ │
│ │ 마케팅   │ 초록│ [✎] [✕]        │ │
│ └──────────┴──────┴──────────────────┘ │
└──────────────────────────────────────────┘
```

**상호작용:**
- 색상 셀 클릭 → 색상 피커 열기
- [✕] 버튼 → 삭제 확인 → 삭제
- [+ 추가] → 모달 열기

---

### 6. 통계 & 리포트 (Analytics) - `src/app/analytics/page.tsx`

**레이아웃:**
```
┌──────────────────────────────────────────┐
│ 분석                                     │
├──────────────────────────────────────────┤
│ 날짜 범위: [2024-01-01] ~ [2024-12-31]  │
│ [필터]                                   │
├──────────────────────────────────────────┤
│ 월별 비용 추이 (선 차트)                  │
│ ┌──────────────────────────────────────┐│
│ │  비용                                ││
│ │  ▲                                   ││
│ │  │      ╱╲      ╱╲                   ││
│ │  │  ╱╲ ╱  ╲  ╱  ╲  ╱                 ││
│ │  └──┴──┴─────┴────┴──►                ││
│ │     1월 2월 3월 4월...12월             ││
│ └──────────────────────────────────────┘│
├──────────────────────────────────────────┤
│ 프로젝트별 이익률 (테이블)               │
│ ┌──────────┬────────┬────────┬─────┐   │
│ │ 프로젝트 │ 예산   │ 실비용 │이익률│   │
│ ├──────────┼────────┼────────┼─────┤   │
│ │ 프로젝트A│₩2000k │₩1200k │40%  │   │
│ │ 프로젝트B│₩3000k │₩3100k |-3%  │   │
│ └──────────┴────────┴────────┴─────┘   │
├──────────────────────────────────────────┤
│ [CSV 다운로드]                          │
└──────────────────────────────────────────┘
```

---

## 상태 디자인

### 빈 상태 (Empty State)

**프로젝트 없음:**
```
     📭
프로젝트가 없습니다
새로운 프로젝트를 생성하여 시작하세요

[새 프로젝트 생성]
```

- 중앙 정렬
- 큰 아이콘 (128px)
- 제목 + 설명 텍스트
- CTA 버튼

**비용 없음:**
```
     💸
아직 비용이 없습니다
첫 번째 비용을 입력해 보세요

[비용 입력]
```

---

### 로딩 상태 (Skeleton)

**카드 스켈레톤:**
```
┌──────────────────┐
│ ▓▓▓▓▓▓▓▓ (gray) │
├──────────────────┤
│ ▓▓▓▓▓▓▓▓▓▓▓     │
│ ▓▓▓▓▓▓▓         │
│ ▓▓▓▓▓           │
└──────────────────┘
```

- 애니메이션: 0.5초 주기로 opacit 0.5 ↔ 1 펄스

**테이블 스켈레톤:**
```
┌─────────┬─────────┬─────────┐
│ ▓▓▓▓ │ ▓▓▓▓ │ ▓▓▓▓ │
├─────────┼─────────┼─────────┤
│ ▓▓▓▓▓ │ ▓▓▓▓▓ │ ▓▓▓▓▓ │
│ ▓▓▓▓▓ │ ▓▓▓▓▓ │ ▓▓▓▓▓ │
└─────────┴─────────┴─────────┘
```

---

### 에러 상태 (Error State)

**API 에러:**
```
     ⚠️
오류가 발생했습니다
다시 시도해주세요

[다시 시도] [뒤로가기]
```

- 주황색 배경 (#FEF3C7)
- 주황색 텍스트 (#92400E)

**폼 검증 에러:**
```
프로젝트 선택
[드롭다운 ▼]
🔴 프로젝트를 선택해주세요 (에러 텍스트: 빨강)
```

---

## 진행률 바 (Budget Progress Bar)

### 상태별 스타일

| 진행률 | 상태 | 색상 | 배경 |
|------|------|------|------|
| 0~85% | Safe | `#10B981` (녹색) | `#E8F5E9` |
| 85~100% | Warning | `#FBBF24` (노랑) | `#FFF8E1` |
| 100~150% | Danger | `#F97316` (주황) | `#FFF3E0` |
| 150%+ | Critical | `#EF4444` (빨강) | `#FFEBEE` |

**마크업 예:**
```html
<div class="w-full bg-yellow-50 rounded-full p-1">
  <div class="bg-yellow-400 h-2 rounded-full" style="width: 92%"></div>
  <span class="text-sm font-medium text-yellow-700">92% 사용 중</span>
</div>
```

---

## 반응형 디자인 (Tailwind Breakpoints)

### 브레이크포인트
| 기기 | 너비 | Tailwind | 사용 예 |
|-----|------|---------|--------|
| 모바일 | < 640px | 기본 | 전체 너비 |
| 태블릿 | 640px ~ 1024px | `sm:`, `md:`, `lg:` | 2열 그리드 |
| 데스크톱 | 1024px+ | `xl:`, `2xl:` | 3열 그리드 |

### 반응형 컨테이너
```html
<!-- 대시보드 카드 그리드 -->
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
  <!-- 카드들 -->
</div>

<!-- 프로젝트 목록 테이블 (모바일에서는 카드) -->
<div class="hidden md:block">
  <table>...</table>
</div>
<div class="md:hidden">
  <div class="space-y-4"><!-- 카드 뷰 --></div>
</div>
```

### 패딩 & 마진
| 요소 | 모바일 | 태블릿 | 데스크톱 |
|-----|--------|--------|----------|
| 페이지 Padding | 16px | 24px | 32px |
| 카드 Padding | 12px | 16px | 20px |
| 간격 (gap) | 12px | 16px | 20px |

---

## 접근성 (WCAG 2.1 AA)

### 색상 대비
```css
/* 텍스트 콘트라스트 비율 >= 4.5:1 (일반 텍스트) */
color: #111827 (darkest) on #FFFFFF (lightest) = 16.4:1 ✓
color: #6B7280 (gray-500) on #FFFFFF = 7:1 ✓
color: #9CA3AF (gray-400) on #FFFFFF = 4.9:1 ✓
```

### 키보드 네비게이션
- Tab 키로 모든 대화형 요소 접근 가능
- Focus 상태: 파란색 테두리 (2px)
- Escape 키: 모달 닫기

### 아이콘 대체 텍스트
```html
<!-- 좋은 예 -->
<button aria-label="새 프로젝트 생성">
  <PlusIcon />
</button>

<!-- 나쁜 예 -->
<button>+</button> <!-- 스크린 리더 접근 불가 -->
```

### Form 레이블
```html
<!-- 좋은 예 -->
<label htmlFor="projectName">프로젝트명</label>
<input id="projectName" type="text" />

<!-- 나쁜 예 -->
<p>프로젝트명</p>
<input type="text" /> <!-- 레이블 연결 안 됨 -->
```

---

## 애니메이션 & 인터랙션

### Transitions
```css
/* 기본 transition (200ms) */
transition: all 200ms ease-in-out;

/* 버튼 호버 */
button:hover { 
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0,0,0,0.15);
}

/* 모달 fadeIn */
@keyframes fadeIn {
  from { opacity: 0; transform: scale(0.95); }
  to { opacity: 1; transform: scale(1); }
}
```

### Micro-interactions
- **버튼 클릭:** 200ms 스케일 축소 + 전개
- **입력 포커스:** 파란색 테두리 + 배경색 변경
- **토스트 나타남:** 페이드 인 (300ms) + 3초 후 페이드 아웃 (200ms)
- **차트 애니메이션:** 1초에 걸쳐 데이터 렌더링

---

## 다크 모드 (선택, v1.1+)

### 색상 매핑
| Light Mode | Dark Mode | 용도 |
|-----------|----------|------|
| `#FFFFFF` | `#0F172A` | 배경 |
| `#F9FAFB` | `#1E293B` | 표면 (카드) |
| `#111827` | `#F1F5F9` | 텍스트 주 |
| `#6B7280` | `#CBD5E1` | 텍스트 보조 |

### 구현 (next-themes)
```typescript
import { ThemeProvider } from 'next-themes'

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html suppressHydrationWarning>
      <body>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
```

---

## 패턴 & 베스트 프랙티스

### Card 패턴
```tsx
export function ProjectCard({ project }: { project: Project }) {
  return (
    <Card className="hover:shadow-md transition-shadow cursor-pointer">
      <CardHeader>
        <h3 className="font-bold text-lg">{project.name}</h3>
        <p className="text-sm text-gray-500">{project.clientName}</p>
      </CardHeader>
      <CardContent>
        <BudgetProgressBar {...} />
      </CardContent>
    </Card>
  )
}
```

### Form 패턴 (React Hook Form + Zod)
```tsx
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'

const projectSchema = z.object({
  name: z.string().min(1, '필수 항목'),
  budget: z.number().positive('0보다 커야 함')
})

export function ProjectForm() {
  const { register, formState: { errors } } = useForm({
    resolver: zodResolver(projectSchema)
  })
  
  return (
    <form>
      <Input {...register('name')} />
      {errors.name && <p className="text-red-500">{errors.name.message}</p>}
    </form>
  )
}
```

### Chart 패턴 (Recharts)
```tsx
import { PieChart, Pie, Tooltip } from 'recharts'

export function CategoryChart({ expenses }: { expenses: Expense[] }) {
  const data = groupByCategory(expenses)
  
  return (
    <ResponsiveContainer width="100%" height={300}>
      <PieChart>
        <Pie 
          data={data} 
          dataKey="value" 
          label 
          nameKey="name"
        />
        <Tooltip formatter={(value) => `₩${value.toLocaleString()}`} />
      </PieChart>
    </ResponsiveContainer>
  )
}
```

---

## 마크업 및 구현 가이드

### 파일 구조
```
src/
├── components/
│   ├── ui/ (shadcn 컴포넌트)
│   │   ├── button.tsx
│   │   ├── input.tsx
│   │   ├── card.tsx
│   │   └── ...
│   ├── ProjectCard.tsx
│   ├── BudgetProgressBar.tsx
│   ├── charts/
│   │   ├── CategoryPieChart.tsx
│   │   ├── BudgetBarChart.tsx
│   │   └── MonthlyLineChart.tsx
│   ├── EmptyState.tsx
│   ├── LoadingSkeleton.tsx
│   └── ErrorBoundary.tsx
├── app/
│   ├── page.tsx (대시보시)
│   ├── projects/
│   │   ├── page.tsx (목록)
│   │   ├── [id]/
│   │   │   └── page.tsx (상세)
│   │   └── new/
│   │       └── page.tsx (생성/수정)
│   ├── expenses/
│   │   └── new/
│   │       └── page.tsx (입력)
│   ├── settings/
│   │   └── categories/
│   │       └── page.tsx
│   ├── analytics/
│   │   └── page.tsx
│   └── layout.tsx
├── lib/
│   ├── utils.ts
│   ├── budget.ts (계산 함수)
│   └── export.ts (CSV 내보내기)
└── styles/
    └── globals.css (Tailwind v4)
```

### CSS 클래스 네이밍 (BEM + Tailwind 혼합)
```html
<!-- Tailwind 우선 사용 -->
<div class="flex items-center justify-between gap-4">
  <h1 class="text-2xl font-bold text-gray-900">제목</h1>
  <button class="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600">
    버튼
  </button>
</div>

<!-- 복잡한 상태는 CSS 모듈 사용 -->
<div className={styles.projectCard}>
  <div className={cx(styles.header, isHighlighted && styles.highlighted)}>
    ...
  </div>
</div>
```

---

## 품질 체크리스트

구현 시 확인사항:

- [ ] 모든 텍스트가 한국어
- [ ] 색상 대비 >= 4.5:1 (주요 텍스트)
- [ ] 모든 이미지에 alt 텍스트
- [ ] 모든 버튼에 aria-label (아이콘만 있을 경우)
- [ ] 폼 입력에 명확한 레이블
- [ ] 에러 메시지 빨간색 + 텍스트 설명
- [ ] 로딩 상태 스켈레톤
- [ ] 빈 상태 UI 제공
- [ ] 반응형 (375px, 768px, 1024px 테스트)
- [ ] 다크 모드 지원 (선택사항)

---

## 디자인 리소스

### 색상 도구
- Tailwind Color Palette: https://tailwindcss.com/docs/customizing-colors
- Contrast Checker: https://webaim.org/resources/contrastchecker/

### 아이콘
- Heroicons (shadcn과 호환): https://heroicons.com

### 폰트
- 시스템 폰트 스택 (기본): `-apple-system, BlinkMacSystemFont, 'Segoe UI', ...`
- 선택사항: Google Fonts (Pretendard, Noto Sans KR)

### 차트
- Recharts 문서: https://recharts.org
