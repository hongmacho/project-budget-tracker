'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ProjectCard } from '@/components/ProjectCard'
import { EmptyState } from '@/components/EmptyState'
import { formatCurrency } from '@/lib/budget'
import { type Project } from '@/types'

interface ProjectWithExpenses extends Project {
  totalExpenses: number
}

export default function Dashboard() {
  const [projects, setProjects] = useState<ProjectWithExpenses[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetchProjects()
  }, [])

  const fetchProjects = async () => {
    try {
      setLoading(true)
      const [projectsRes, expensesRes] = await Promise.all([
        fetch('/api/projects'),
        fetch('/api/expenses')
      ])

      if (!projectsRes.ok || !expensesRes.ok) {
        throw new Error('데이터를 가져올 수 없습니다')
      }

      const projectsData = await projectsRes.json()
      const expensesData = await expensesRes.json()

      const expensesByProject = new Map<string, number>()
      if (expensesData.data) {
        expensesData.data.forEach((expense: { projectId: string; amount: number }) => {
          expensesByProject.set(
            expense.projectId,
            (expensesByProject.get(expense.projectId) || 0) + expense.amount
          )
        })
      }

      const projectsWithExpenses: ProjectWithExpenses[] = (projectsData.data || []).map(
        (p: Project) => ({
          ...p,
          totalExpenses: expensesByProject.get(p.id) || 0
        })
      )

      setProjects(projectsWithExpenses)
      setError(null)
    } catch (err) {
      console.error('프로젝트 조회 오류:', err)
      setError(err instanceof Error ? err.message : '오류가 발생했습니다')
    } finally {
      setLoading(false)
    }
  }

  const totalBudget = projects.reduce((sum, p) => sum + p.budget, 0)
  const totalExpenses = projects.reduce((sum, p) => sum + p.totalExpenses, 0)
  const riskProjects = projects
    .filter(p => (p.totalExpenses / p.budget) * 100 > 85)
    .sort((a, b) => (b.totalExpenses / b.budget) - (a.totalExpenses / a.budget))
    .slice(0, 5)

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center space-y-4">
          <div className="animate-spin w-12 h-12 border-4 border-blue-200 border-t-blue-500 rounded-full mx-auto" />
          <p className="text-gray-600">로딩 중...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center space-y-4">
          <p className="text-red-600 font-semibold">오류가 발생했습니다</p>
          <p className="text-gray-600">{error}</p>
          <Button onClick={fetchProjects}>다시 시도</Button>
        </div>
      </div>
    )
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-4xl font-bold text-gray-900">대시보드</h1>
            <p className="text-gray-600 mt-2">프로젝트 예산 현황을 한눈에 확인하세요</p>
          </div>
          <Link href="/projects/new">
            <Button size="lg">새 프로젝트 생성</Button>
          </Link>
        </div>

        {/* Summary Cards */}
        {projects.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-gray-600">총 프로젝트</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold text-gray-900">{projects.length}</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-gray-600">총 예산</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold text-gray-900">{formatCurrency(totalBudget)}</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-gray-600">총 실비용</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold text-gray-900">{formatCurrency(totalExpenses)}</p>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Projects Grid */}
        {projects.length > 0 ? (
          <>
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">프로젝트</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {projects.map(project => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    totalExpenses={project.totalExpenses}
                  />
                ))}
              </div>
            </div>

            {/* Risk Projects */}
            {riskProjects.length > 0 && (
              <Card className="border-orange-200 bg-orange-50">
                <CardHeader>
                  <CardTitle className="text-orange-900">⚠️ 위험 프로젝트</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {riskProjects.map(project => (
                      <Link key={project.id} href={`/projects/${project.id}`}>
                        <div className="p-3 bg-white rounded hover:bg-gray-50 cursor-pointer transition-colors">
                          <div className="flex justify-between items-center">
                            <div>
                              <p className="font-semibold text-gray-900">{project.name}</p>
                              <p className="text-sm text-gray-600">{project.clientName}</p>
                            </div>
                            <div className="text-right">
                              <p className="font-semibold text-orange-600">
                                {Math.round((project.totalExpenses / project.budget) * 100)}%
                              </p>
                              <p className="text-xs text-gray-600">
                                {formatCurrency(project.totalExpenses)} / {formatCurrency(project.budget)}
                              </p>
                            </div>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </>
        ) : (
          <div className="bg-white rounded-lg">
            <EmptyState
              icon="📭"
              title="프로젝트가 없습니다"
              description="새로운 프로젝트를 생성하여 시작하세요"
              actionLabel="새 프로젝트 생성"
              actionHref="/projects/new"
            />
          </div>
        )}
      </div>
    </main>
  )
}
