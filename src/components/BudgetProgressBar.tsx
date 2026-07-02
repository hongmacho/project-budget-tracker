import { type BudgetSummary } from '@/types'

interface BudgetProgressBarProps {
  summary: BudgetSummary
  showLabel?: boolean
}

const statusConfig = {
  safe: { bg: 'bg-green-500', bgLight: 'bg-green-50', text: 'text-green-700' },
  warning: { bg: 'bg-yellow-400', bgLight: 'bg-yellow-50', text: 'text-yellow-700' },
  danger: { bg: 'bg-orange-500', bgLight: 'bg-orange-50', text: 'text-orange-700' },
  critical: { bg: 'bg-red-500', bgLight: 'bg-red-50', text: 'text-red-700' }
}

export function BudgetProgressBar({ summary, showLabel = true }: BudgetProgressBarProps) {
  const config = statusConfig[summary.status]
  const percentage = Math.min(summary.progressPercent, 100)

  return (
    <div className="w-full space-y-2">
      <div className={`w-full h-3 rounded-full overflow-hidden ${config.bgLight} border border-gray-200`}>
        <div
          className={`h-full rounded-full transition-all duration-300 ${config.bg}`}
          style={{ width: `${percentage}%` }}
        />
      </div>
      {showLabel && (
        <div className={`text-sm font-medium ${config.text}`}>
          {summary.progressPercent}% 사용 중
        </div>
      )}
    </div>
  )
}
