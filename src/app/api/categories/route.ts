import { NextRequest, NextResponse } from 'next/server'
import { categoryRepository } from '@/db/repository'
import { v4 as uuid } from 'uuid'

export async function GET() {
  try {
    const categories = categoryRepository.getAll()
    return NextResponse.json({
      success: true,
      data: categories
    })
  } catch (error) {
    console.error('카테고리 조회 오류:', error)
    return NextResponse.json(
      { success: false, error: '카테고리를 조회할 수 없습니다' },
      { status: 500 }
    )
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { name, color } = body

    if (!name || !color) {
      return NextResponse.json(
        { success: false, error: '카테고리명과 색상은 필수입니다' },
        { status: 400 }
      )
    }

    const now = Date.now()
    const category = {
      id: uuid(),
      name,
      color,
      isDefault: false,
      createdAt: now
    }

    categoryRepository.create(category)

    return NextResponse.json(
      { success: true, data: category },
      { status: 201 }
    )
  } catch (error) {
    console.error('카테고리 생성 오류:', error)
    return NextResponse.json(
      { success: false, error: '카테고리를 생성할 수 없습니다' },
      { status: 500 }
    )
  }
}
