import { NextRequest, NextResponse } from 'next/server'
import { expenseRepository } from '@/db/repository'
import { v4 as uuid } from 'uuid'
import { z } from 'zod'

const createExpenseSchema = z.object({
  projectId: z.string().min(1, '프로젝트 필수'),
  categoryId: z.string().min(1, '카테고리 필수'),
  amount: z.number().positive('비용은 0보다 커야 함'),
  date: z.string(),
  description: z.string().optional()
})

export async function GET(req: NextRequest) {
  try {
    const projectId = req.nextUrl.searchParams.get('projectId')

    if (projectId) {
      const expenses = expenseRepository.getByProjectId(projectId)
      return NextResponse.json({
        success: true,
        data: expenses
      })
    }

    const allExpenses = expenseRepository.getAll()
    return NextResponse.json({
      success: true,
      data: allExpenses
    })
  } catch (error) {
    console.error('경비 조회 오류:', error)
    return NextResponse.json(
      { success: false, error: '경비를 조회할 수 없습니다' },
      { status: 500 }
    )
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const validated = createExpenseSchema.parse(body)

    const now = Date.now()
    const expense = {
      id: uuid(),
      projectId: validated.projectId,
      categoryId: validated.categoryId,
      amount: validated.amount,
      date: new Date(validated.date).getTime(),
      description: validated.description || null,
      createdAt: now,
      updatedAt: now
    }

    expenseRepository.create(expense)

    return NextResponse.json(
      { success: true, data: expense },
      { status: 201 }
    )
  } catch (error) {
    if (error instanceof z.ZodError) {
      const firstError = error.issues[0]
      const message = firstError ? `${firstError.path.join('.')}: ${firstError.message}` : '유효하지 않은 입력'
      return NextResponse.json(
        {
          success: false,
          error: message
        },
        { status: 400 }
      )
    }
    console.error('경비 생성 오류:', error)
    return NextResponse.json(
      { success: false, error: '경비를 생성할 수 없습니다' },
      { status: 500 }
    )
  }
}
