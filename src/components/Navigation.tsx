import Link from 'next/link'
import { Button } from '@/components/ui/button'

export function Navigation() {
  return (
    <nav className="bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center gap-2">
            <div className="text-2xl">💰</div>
            <span className="font-bold text-lg text-gray-900">ProjectBudget</span>
          </Link>

          <div className="flex gap-1 sm:gap-2">
            <Link href="/">
              <Button variant="ghost" size="sm">
                대시보드
              </Button>
            </Link>
            <Link href="/projects">
              <Button variant="ghost" size="sm">
                프로젝트
              </Button>
            </Link>
            <Link href="/expenses/new">
              <Button variant="ghost" size="sm">
                비용 입력
              </Button>
            </Link>
            <Link href="/analytics">
              <Button variant="ghost" size="sm">
                분석
              </Button>
            </Link>
            <Link href="/settings/categories">
              <Button variant="ghost" size="sm">
                카테고리
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}
