import { db } from './index'
import { categories } from './schema'

const now = Date.now()
const defaultCategories = [
  { id: 'cat-1', name: '인건비', color: '#3B82F6', isDefault: true as const, createdAt: now },
  { id: 'cat-2', name: '소프트웨어', color: '#8B5CF6', isDefault: true as const, createdAt: now },
  { id: 'cat-3', name: '외주비', color: '#EC4899', isDefault: true as const, createdAt: now },
  { id: 'cat-4', name: '호스팅', color: '#F59E0B', isDefault: true as const, createdAt: now },
  { id: 'cat-5', name: '기타', color: '#6B7280', isDefault: true as const, createdAt: now }
]

export function seedDatabase() {
  try {
    const existing = db.select().from(categories).all()
    if (existing.length === 0) {
      db.insert(categories).values(defaultCategories).run()
      console.log('✓ 기본 카테고리 생성됨')
    }
  } catch (error) {
    console.error('Seed 실패:', error)
  }
}
