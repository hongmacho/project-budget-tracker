export type ProjectStatus = 'active' | 'completed' | 'paused'

export interface BudgetSummary {
  totalBudget: number
  totalExpenses: number
  remainingBudget: number
  progressPercent: number
  status: 'safe' | 'warning' | 'danger' | 'critical'
}

export interface Project {
  id: string
  name: string
  clientName: string
  description?: string | null
  budget: number
  status: ProjectStatus
  dueDate?: number | null
  createdAt: number
  updatedAt: number
}

export interface Expense {
  id: string
  projectId: string
  categoryId: string
  categoryName: string
  categoryColor: string
  amount: number
  date: number
  description?: string
  createdAt: number
  updatedAt: number
}

export interface Category {
  id: string
  name: string
  color: string
  isDefault: boolean
  createdAt: number
}

export interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: string
  meta?: {
    total?: number
    page?: number
    limit?: number
  }
}
