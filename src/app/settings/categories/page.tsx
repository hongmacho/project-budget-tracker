'use client'

import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { type Category } from '@/types'

export default function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({ name: '', color: '#3B82F6' })
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    fetchCategories()
  }, [])

  const fetchCategories = async () => {
    try {
      const response = await fetch('/api/categories')
      if (!response.ok) throw new Error('카테고리를 가져올 수 없습니다')

      const data = await response.json()
      setCategories(data.data || [])
      setError(null)
    } catch (err) {
      setError(err instanceof Error ? err.message : '오류가 발생했습니다')
    } finally {
      setLoading(false)
    }
  }

  const handleAddCategory = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.name.trim()) return

    try {
      setSubmitting(true)
      const response = await fetch('/api/categories', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      })

      if (!response.ok) throw new Error('카테고리 추가 실패')

      const data = await response.json()
      setCategories([...categories, data.data])
      setFormData({ name: '', color: '#3B82F6' })
      setShowForm(false)
    } catch (err) {
      alert(err instanceof Error ? err.message : '오류가 발생했습니다')
    } finally {
      setSubmitting(false)
    }
  }

  const handleDeleteCategory = async (id: string) => {
    if (!confirm('카테고리를 삭제하시겠습니까?')) return

    try {
      const response = await fetch(`/api/categories/${id}`, {
        method: 'DELETE'
      })

      if (!response.ok) throw new Error('카테고리 삭제 실패')

      setCategories(categories.filter(c => c.id !== id))
    } catch (err) {
      alert(err instanceof Error ? err.message : '오류가 발생했습니다')
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin w-12 h-12 border-4 border-blue-200 border-t-blue-500 rounded-full mx-auto" />
          <p className="text-gray-600 mt-4">로딩 중...</p>
        </div>
      </div>
    )
  }

  const defaultCategories = categories.filter(c => c.isDefault)
  const customCategories = categories.filter(c => !c.isDefault)

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <h1 className="text-3xl font-bold text-gray-900">카테고리 설정</h1>

        {/* Default Categories */}
        <Card>
          <CardHeader>
            <CardTitle>기본 카테고리</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="border-b">
                  <tr>
                    <th className="px-4 py-3 text-left">카테고리명</th>
                    <th className="px-4 py-3 text-left">색상</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {defaultCategories.map(cat => (
                    <tr key={cat.id}>
                      <td className="px-4 py-3">{cat.name}</td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <div
                            className="w-6 h-6 rounded border border-gray-300"
                            style={{ backgroundColor: cat.color }}
                          />
                          <span className="text-gray-600 text-xs">{cat.color}</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-gray-500 mt-4">기본 카테고리는 수정 또는 삭제할 수 없습니다</p>
          </CardContent>
        </Card>

        {/* Custom Categories */}
        <Card>
          <CardHeader className="flex justify-between items-center">
            <CardTitle>커스텀 카테고리</CardTitle>
            <Button
              size="sm"
              onClick={() => setShowForm(!showForm)}
            >
              {showForm ? '취소' : '카테고리 추가'}
            </Button>
          </CardHeader>
          <CardContent className="space-y-6">
            {showForm && (
              <form onSubmit={handleAddCategory} className="p-4 bg-gray-50 rounded-lg space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    카테고리명 *
                  </label>
                  <Input
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="새 카테고리명"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    색상
                  </label>
                  <div className="flex gap-2 items-center">
                    <input
                      type="color"
                      value={formData.color}
                      onChange={(e) => setFormData({ ...formData, color: e.target.value })}
                      className="w-12 h-10 rounded border border-gray-300 cursor-pointer"
                    />
                    <span className="text-sm text-gray-600">{formData.color}</span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button type="submit" disabled={submitting} size="sm">
                    {submitting ? '추가 중...' : '추가'}
                  </Button>
                </div>
              </form>
            )}

            {customCategories.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="border-b">
                    <tr>
                      <th className="px-4 py-3 text-left">카테고리명</th>
                      <th className="px-4 py-3 text-left">색상</th>
                      <th className="px-4 py-3 text-right">액션</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {customCategories.map(cat => (
                      <tr key={cat.id}>
                        <td className="px-4 py-3">{cat.name}</td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">
                            <div
                              className="w-6 h-6 rounded border border-gray-300"
                              style={{ backgroundColor: cat.color }}
                            />
                            <span className="text-gray-600 text-xs">{cat.color}</span>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-right">
                          <button
                            onClick={() => handleDeleteCategory(cat.id)}
                            className="text-red-600 hover:text-red-700 text-sm font-medium"
                          >
                            삭제
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="text-center text-gray-500 py-8">커스텀 카테고리가 없습니다</p>
            )}
          </CardContent>
        </Card>
      </div>
    </main>
  )
}
