import { type BudgetSummary } from '@/types'

export function calculateBudgetStatus(budget: number, expenses: number): BudgetSummary {
  const progressPercent = budget > 0 ? (expenses / budget) * 100 : 0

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

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('ko-KR', {
    style: 'currency',
    currency: 'KRW',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(value)
}

export function formatDate(timestamp: number): string {
  return new Date(timestamp).toLocaleDateString('ko-KR', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  })
}

export function formatDatetime(timestamp: number): string {
  return new Date(timestamp).toLocaleString('ko-KR', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit'
  })
}
