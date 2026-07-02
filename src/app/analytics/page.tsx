'use client'

import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { formatCurrency } from '@/lib/budget'
import { type Project, type Expense } from '@/types'

interface ProjectStats {
  project: Project
  totalExpenses: number
  profit: number
  profitRate: number
}

export default function AnalyticsPage() {
  const [projects, setProjects] = useState<Project[]>([])
  const [allExpenses, setAllExpenses] = useState<Expense[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [dateRange, setDateRange] = useState({
    start: new Date(new Date().getFullYear(), new Date().getMonth() - 5, 1).toISOString().split('T')[0],
    end: new Date().toISOString().split('T')[0]
  })

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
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

      setProjects(projectsData.data || [])
      setAllExpenses(expensesData.data || [])
      setError(null)
    } catch (err) {
      setError(err instanceof Error ? err.message : '오류가 발생했습니다')
    } finally {
      setLoading(false)
    }
  }

  const getProjectStats = (): ProjectStats[] => {
    return projects.map(p => {
      const totalExpenses = allExpenses
        .filter(e => e.projectId === p.id)
        .reduce((sum, e) => sum + e.amount, 0)

      const profit = p.budget - totalExpenses
      const profitRate = p.budget > 0 ? (profit / p.budget) * 100 : 0

      return {
        project: p,
        totalExpenses,
        profit,
        profitRate
      }
    })
  }

  const stats = getProjectStats()
  const totalBudget = projects.reduce((sum, p) => sum + p.budget, 0)
  const totalExpenses = stats.reduce((sum, s) => sum + s.totalExpenses, 0)
  const totalProfit = totalBudget - totalExpenses

  // 월별 비용 계산
  const monthlyExpenses: Record<string, number> = {}
  allExpenses.forEach(e => {
    const date = new Date(e.date)
    const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`
    monthlyExpenses[monthKey] = (monthlyExpenses[monthKey] || 0) + e.amount
  })

  const monthlyData = Object.entries(monthlyExpenses)
    .sort()
    .map(([month, amount]) => ({ month, amount }))

  const handleExportCSV = () => {
    const headers = ['프로젝트명', '클라이언트', '총 예산', '실제 비용', '이익', '이익률']
    const rows = stats.map(s => [
      s.project.name,
      s.project.clientName,
      s.project.budget,
      s.totalExpenses,
      s.profit,
      `${s.profitRate.toFixed(1)}%`
    ])

    const csvContent = [
      headers.map(h => `"${h}"`).join(','),
      ...rows.map(r => r.map(v => `"${v}"`).join(','))
    ].join('\n')

    const blob = new Blob(['﻿' + csvContent], { type: 'text/csv;charset=utf-8;' })
    const link = document.createElement('a')
    link.href = URL.createObjectURL(blob)
    link.download = `프로젝트통계_${new Date().toISOString().split('T')[0]}.csv`
    link.click()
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

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center space-y-4">
          <p className="text-red-600 font-semibold">오류</p>
          <p className="text-gray-600">{error}</p>
          <Button onClick={fetchData}>다시 시도</Button>
        </div>
      </div>
    )
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-bold text-gray-900">분석 & 리포트</h1>
          <Button onClick={handleExportCSV}>CSV 다운로드</Button>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">총 프로젝트</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-gray-900">{projects.length}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">총 예산</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-gray-900">{formatCurrency(totalBudget)}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">총 실비용</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-gray-900">{formatCurrency(totalExpenses)}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">총 이익</CardTitle>
            </CardHeader>
            <CardContent>
              <p className={`text-2xl font-bold ${totalProfit >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                {formatCurrency(totalProfit)}
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Monthly Trend */}
        {monthlyData.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle>월별 비용 추이</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {monthlyData.map((data, idx) => {
                  const maxAmount = Math.max(...monthlyData.map(d => d.amount), 1)
                  const percentage = (data.amount / maxAmount) * 100

                  return (
                    <div key={idx}>
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-sm font-medium text-gray-700">{data.month}</span>
                        <span className="text-sm font-semibold text-gray-900">
                          {formatCurrency(data.amount)}
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-blue-500 h-2 rounded-full transition-all"
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Project Stats Table */}
        <Card>
          <CardHeader>
            <CardTitle>프로젝트별 이익률</CardTitle>
          </CardHeader>
          <CardContent>
            {stats.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="border-b bg-gray-50">
                    <tr>
                      <th className="px-4 py-3 text-left">프로젝트명</th>
                      <th className="px-4 py-3 text-left">클라이언트</th>
                      <th className="px-4 py-3 text-right">총 예산</th>
                      <th className="px-4 py-3 text-right">실제 비용</th>
                      <th className="px-4 py-3 text-right">이익</th>
                      <th className="px-4 py-3 text-right">이익률</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {stats.map(s => (
                      <tr key={s.project.id} className="hover:bg-gray-50">
                        <td className="px-4 py-3 font-medium text-gray-900">{s.project.name}</td>
                        <td className="px-4 py-3 text-gray-600">{s.project.clientName}</td>
                        <td className="px-4 py-3 text-right font-semibold">
                          {formatCurrency(s.project.budget)}
                        </td>
                        <td className="px-4 py-3 text-right font-semibold">
                          {formatCurrency(s.totalExpenses)}
                        </td>
                        <td className={`px-4 py-3 text-right font-semibold ${s.profit >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                          {formatCurrency(s.profit)}
                        </td>
                        <td className={`px-4 py-3 text-right font-semibold ${s.profitRate >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                          {s.profitRate.toFixed(1)}%
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="text-center text-gray-500 py-8">데이터가 없습니다</p>
            )}
          </CardContent>
        </Card>
      </div>
    </main>
  )
}
