import { NextRequest, NextResponse } from 'next/server'
import { categoryRepository } from '@/db/repository'

interface RouteContext {
  params: Promise<{ id: string }>
}

export async function DELETE(_req: NextRequest, { params }: RouteContext) {
  try {
    const { id } = await params
    categoryRepository.delete(id)

    return NextResponse.json({
      success: true,
      data: { id }
    })
  } catch (error) {
    console.error('카테고리 삭제 오류:', error)
    return NextResponse.json(
      { success: false, error: '카테고리를 삭제할 수 없습니다' },
      { status: 500 }
    )
  }
}
