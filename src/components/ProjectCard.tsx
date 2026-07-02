'use client'

import Link from 'next/link'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { BudgetProgressBar } from '@/components/BudgetProgressBar'
import { calculateBudgetStatus, formatCurrency } from '@/lib/budget'
import { type Project } from '@/types'

interface ProjectCardProps {
  project: Project
  totalExpenses: number
}

export function ProjectCard({ project, totalExpenses }: ProjectCardProps) {
  const summary = calculateBudgetStatus(project.budget, totalExpenses)
  const statusLabel = {
    active: '진행중',
    completed: '완료',
    paused: '보류'
  }[project.status]

  return (
    <Link href={`/projects/${project.id}`}>
      <Card className="hover:shadow-lg transition-shadow cursor-pointer h-full">
        <CardHeader className="pb-3">
          <div className="flex justify-between items-start">
            <div className="flex-1">
              <CardTitle className="text-lg">{project.name}</CardTitle>
              <p className="text-sm text-gray-600 mt-1">{project.clientName}</p>
            </div>
            <span className="text-xs px-2 py-1 bg-blue-100 text-blue-700 rounded">
              {statusLabel}
            </span>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <BudgetProgressBar summary={summary} showLabel={true} />

          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-gray-600">총 예산</p>
              <p className="font-semibold text-base">{formatCurrency(project.budget)}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">실제 비용</p>
              <p className="font-semibold text-base">{formatCurrency(totalExpenses)}</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
