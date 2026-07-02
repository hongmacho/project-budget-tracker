'use client'

import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { BudgetProgressBar } from '@/components/BudgetProgressBar'
import { calculateBudgetStatus, formatCurrency, formatDate } from '@/lib/budget'
import { type Project, type Expense } from '@/types'

interface ProjectDetail extends Project {
  expenses: Expense[]
}

export default function ProjectDetailPage() {
  const params = useParams()
  const router = useRouter()
  const projectId = params.id as string

  const [project, setProject] = useState<ProjectDetail | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetchProject()
  }, [projectId])

  const fetchProject = async () => {
    try {
      setLoading(true)
      const [projectRes, expensesRes] = await Promise.all([
        fetch(`/api/projects/${projectId}`),
        fetch(`/api/expenses?projectId=${projectId}`)
      ])

      if (!projectRes.ok) throw new Error('프로젝트를 찾을 수 없습니다')

      const projectData = await projectRes.json()
      const expensesData = await expensesRes.json()

      setProject({
        ...projectData.data,
        expenses: expensesData.data || []
      })
      setError(null)
    } catch (err) {
      setError(err instanceof Error ? err.message : '오류가 발생했습니다')
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin w-12 h-12 border-4 border-blue-200 border-t-blue-500 rounded-full mx-auto" />
          <p className="text-gray-600 mt-4">로딩 중...</p>
        </div>
      </div>
    )
  }

  if (error || !project) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center space-y-4">
          <p className="text-red-600 font-semibold">{error || '프로젝트를 찾을 수 없습니다'}</p>
          <Button onClick={() => router.push('/')}>홈으로 돌아가기</Button>
        </div>
      </div>
    )
  }

  const totalExpenses = project.expenses.reduce((sum: number, e) => sum + e.amount, 0)
  const summary = calculateBudgetStatus(project.budget, totalExpenses)
  const statusLabel = { active: '진행중', completed: '완료', paused: '보류' }[project.status]

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Header */}
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-4xl font-bold text-gray-900">{project.name}</h1>
            <div className="flex gap-4 mt-2">
              <span className="text-gray-600">{project.clientName}</span>
              <span className={`px-3 py-1 rounded text-sm font-medium ${
                project.status === 'active' ? 'bg-blue-100 text-blue-700' :
                project.status === 'completed' ? 'bg-green-100 text-green-700' :
                'bg-gray-100 text-gray-700'
              }`}>
                {statusLabel}
              </span>
            </div>
          </div>
          <div className="flex gap-2">
            <Link href={`/projects/${project.id}/edit`}>
              <Button variant="outline">편집</Button>
            </Link>
            <Button variant="destructive">삭제</Button>
          </div>
        </div>

        {/* Budget Summary */}
        <Card>
          <CardHeader>
            <CardTitle>예산 현황</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <BudgetProgressBar summary={summary} showLabel={true} />
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center p-3 bg-gray-50 rounded">
                <p className="text-sm text-gray-600">총 예산</p>
                <p className="text-xl font-bold text-gray-900">{formatCurrency(project.budget)}</p>
              </div>
              <div className="text-center p-3 bg-gray-50 rounded">
                <p className="text-sm text-gray-600">실제 비용</p>
                <p className="text-xl font-bold text-gray-900">{formatCurrency(totalExpenses)}</p>
              </div>
              <div className="text-center p-3 bg-gray-50 rounded">
                <p className="text-sm text-gray-600">남은 예산</p>
                <p className={`text-xl font-bold ${summary.remainingBudget >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {formatCurrency(summary.remainingBudget)}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Description */}
        {project.description && (
          <Card>
            <CardHeader>
              <CardTitle>설명</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700">{project.description}</p>
            </CardContent>
          </Card>
        )}

        {/* Project Info */}
        <Card>
          <CardHeader>
            <CardTitle>프로젝트 정보</CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-2 gap-4">
            {project.dueDate && (
              <div>
                <p className="text-sm text-gray-600">기한</p>
                <p className="font-semibold">{formatDate(project.dueDate)}</p>
              </div>
            )}
            <div>
              <p className="text-sm text-gray-600">생성일</p>
              <p className="font-semibold">{formatDate(project.createdAt)}</p>
            </div>
          </CardContent>
        </Card>

        {/* Expenses */}
        <Card>
          <CardHeader className="flex justify-between items-center">
            <CardTitle>비용 기록</CardTitle>
            <Link href={`/expenses/new?projectId=${project.id}`}>
              <Button size="sm">비용 입력</Button>
            </Link>
          </CardHeader>
          <CardContent>
            {project.expenses.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="border-b">
                    <tr>
                      <th className="px-4 py-2 text-left">날짜</th>
                      <th className="px-4 py-2 text-left">카테고리</th>
                      <th className="px-4 py-2 text-left">설명</th>
                      <th className="px-4 py-2 text-right">비용</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {project.expenses.map((expense: Expense) => (
                      <tr key={expense.id} className="hover:bg-gray-50">
                        <td className="px-4 py-3">{formatDate(expense.date)}</td>
                        <td className="px-4 py-3">
                          <span className="px-2 py-1 rounded text-xs font-medium"
                            style={{ backgroundColor: expense.categoryColor + '20', color: expense.categoryColor }}>
                            {expense.categoryName}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-gray-600">{expense.description || '-'}</td>
                        <td className="px-4 py-3 text-right font-semibold">{formatCurrency(expense.amount)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="text-center py-8 text-gray-600">
                <p>아직 비용이 없습니다</p>
                <Link href={`/expenses/new?projectId=${project.id}`}>
                  <Button className="mt-4" size="sm">첫 번째 비용 입력</Button>
                </Link>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </main>
  )
}
