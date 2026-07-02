'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent } from '@/components/ui/card'
import { EmptyState } from '@/components/EmptyState'
import { formatCurrency } from '@/lib/budget'
import { type Project } from '@/types'

type FilterStatus = 'all' | 'active' | 'completed' | 'paused'

export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([])
  const [filteredProjects, setFilteredProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [filterStatus, setFilterStatus] = useState<FilterStatus>('all')

  useEffect(() => {
    fetchProjects()
  }, [])

  const fetchProjects = async () => {
    try {
      const response = await fetch('/api/projects')
      if (!response.ok) throw new Error('프로젝트 조회 실패')

      const data = await response.json()
      setProjects(data.data || [])
    } catch (error) {
      console.error('프로젝트 조회 오류:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    let filtered = projects

    if (filterStatus !== 'all') {
      filtered = filtered.filter(p => p.status === filterStatus)
    }

    if (searchQuery) {
      filtered = filtered.filter(
        p =>
          p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.clientName.toLowerCase().includes(searchQuery.toLowerCase())
      )
    }

    setFilteredProjects(filtered)
  }, [projects, filterStatus, searchQuery])

  const statusLabel = { active: '진행중', completed: '완료', paused: '보류' }
  const statusColor = {
    active: 'bg-blue-100 text-blue-700',
    completed: 'bg-green-100 text-green-700',
    paused: 'bg-gray-100 text-gray-700'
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

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-bold text-gray-900">프로젝트</h1>
          <Link href="/projects/new">
            <Button>새 프로젝트 생성</Button>
          </Link>
        </div>

        {/* Search and Filter */}
        <div className="space-y-4">
          <div>
            <Input
              placeholder="프로젝트명이나 클라이언트명으로 검색"
              value={searchQuery}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="flex gap-2">
            {(['all', 'active', 'completed', 'paused'] as const).map(status => (
              <Button
                key={status}
                variant={filterStatus === status ? 'default' : 'outline'}
                onClick={() => setFilterStatus(status)}
                size="sm"
              >
                {status === 'all' ? '전체' : statusLabel[status]}
              </Button>
            ))}
          </div>
        </div>

        {/* Projects List */}
        {filteredProjects.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-white border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                    프로젝트명
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                    클라이언트
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                    예산
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                    상태
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredProjects.map(project => (
                  <Link key={project.id} href={`/projects/${project.id}`}>
                    <tr className="bg-white hover:bg-gray-50 cursor-pointer transition-colors">
                      <td className="px-6 py-4 text-sm font-medium text-gray-900">
                        {project.name}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">{project.clientName}</td>
                      <td className="px-6 py-4 text-sm font-semibold text-gray-900">
                        {formatCurrency(project.budget)}
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 rounded text-xs font-medium ${statusColor[project.status]}`}>
                          {statusLabel[project.status]}
                        </span>
                      </td>
                    </tr>
                  </Link>
                ))}
              </tbody>
            </table>
          </div>
        ) : projects.length === 0 ? (
          <Card>
            <CardContent className="pt-6">
              <EmptyState
                icon="📭"
                title="프로젝트가 없습니다"
                description="새로운 프로젝트를 생성하여 시작하세요"
                actionLabel="새 프로젝트 생성"
                actionHref="/projects/new"
              />
            </CardContent>
          </Card>
        ) : (
          <Card>
            <CardContent className="pt-6">
              <EmptyState
                icon="🔍"
                title="검색 결과가 없습니다"
                description="다른 키워드로 검색해 보세요"
              />
            </CardContent>
          </Card>
        )}
      </div>
    </main>
  )
}
