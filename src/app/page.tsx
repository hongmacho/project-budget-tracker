export default function Home() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-b from-slate-50 to-slate-100">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-gray-900">ProjectBudget</h1>
        <p className="text-lg text-gray-600">프로젝트 예산 추적 대시보드</p>
        <div className="animate-pulse text-gray-500">로딩 중...</div>
      </div>
    </div>
  )
}
