import { NextRequest, NextResponse } from 'next/server'
import { projectRepository } from '@/db/repository'
import { v4 as uuid } from 'uuid'
import { z } from 'zod'

const createProjectSchema = z.object({
  name: z.string().min(1, '프로젝트명 필수'),
  clientName: z.string().min(1, '클라이언트명 필수'),
  budget: z.number().positive('예산은 0보다 커야 함'),
  dueDate: z.string().optional(),
  description: z.string().optional()
})

export async function GET() {
  try {
    const projects = projectRepository.getAll()
    return NextResponse.json({
      success: true,
      data: projects
    })
  } catch (error) {
    console.error('프로젝트 조회 오류:', error)
    return NextResponse.json(
      { success: false, error: '프로젝트를 조회할 수 없습니다' },
      { status: 500 }
    )
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const validated = createProjectSchema.parse(body)

    const now = Date.now()
    const project = {
      id: uuid(),
      name: validated.name,
      clientName: validated.clientName,
      budget: validated.budget,
      description: validated.description || null,
      dueDate: validated.dueDate ? new Date(validated.dueDate).getTime() : null,
      status: 'active' as const,
      createdAt: now,
      updatedAt: now
    }

    projectRepository.create(project)

    return NextResponse.json(
      { success: true, data: project },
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
    console.error('프로젝트 생성 오류:', error)
    return NextResponse.json(
      { success: false, error: '프로젝트를 생성할 수 없습니다' },
      { status: 500 }
    )
  }
}
