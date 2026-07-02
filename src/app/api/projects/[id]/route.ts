import { NextRequest, NextResponse } from 'next/server'
import { projectRepository } from '@/db/repository'
import { z } from 'zod'

const updateProjectSchema = z.object({
  name: z.string().min(1).optional(),
  clientName: z.string().min(1).optional(),
  budget: z.number().positive().optional(),
  dueDate: z.string().nullable().optional(),
  description: z.string().nullable().optional(),
  status: z.enum(['active', 'completed', 'paused']).optional()
})

interface RouteContext {
  params: Promise<{ id: string }>
}

export async function GET(_req: NextRequest, { params }: RouteContext) {
  try {
    const { id } = await params
    const project = projectRepository.getById(id)

    if (!project) {
      return NextResponse.json(
        { success: false, error: '프로젝트를 찾을 수 없습니다' },
        { status: 404 }
      )
    }

    return NextResponse.json({
      success: true,
      data: project
    })
  } catch (error) {
    console.error('프로젝트 조회 오류:', error)
    return NextResponse.json(
      { success: false, error: '프로젝트를 조회할 수 없습니다' },
      { status: 500 }
    )
  }
}

export async function PUT(req: NextRequest, { params }: RouteContext) {
  try {
    const { id } = await params
    const body = await req.json()
    const validated = updateProjectSchema.parse(body)

    const updateData: Record<string, unknown> = {}
    if (validated.name !== undefined) updateData.name = validated.name
    if (validated.clientName !== undefined) updateData.clientName = validated.clientName
    if (validated.budget !== undefined) updateData.budget = validated.budget
    if (validated.description !== undefined) updateData.description = validated.description
    if (validated.status !== undefined) updateData.status = validated.status
    if (validated.dueDate !== undefined) {
      updateData.dueDate = validated.dueDate ? new Date(validated.dueDate).getTime() : null
    }

    projectRepository.update(id, updateData as Parameters<typeof projectRepository.update>[1])

    return NextResponse.json({
      success: true,
      data: { id }
    })
  } catch (error) {
    if (error instanceof z.ZodError) {
      const firstError = error.issues[0]
      const message = firstError ? `${firstError.path.join('.')}: ${firstError.message}` : '유효하지 않은 입력'
      return NextResponse.json(
        { success: false, error: message },
        { status: 400 }
      )
    }
    console.error('프로젝트 수정 오류:', error)
    return NextResponse.json(
      { success: false, error: '프로젝트를 수정할 수 없습니다' },
      { status: 500 }
    )
  }
}

export async function DELETE(_req: NextRequest, { params }: RouteContext) {
  try {
    const { id } = await params
    projectRepository.delete(id)

    return NextResponse.json({
      success: true,
      data: { id }
    })
  } catch (error) {
    console.error('프로젝트 삭제 오류:', error)
    return NextResponse.json(
      { success: false, error: '프로젝트를 삭제할 수 없습니다' },
      { status: 500 }
    )
  }
}
