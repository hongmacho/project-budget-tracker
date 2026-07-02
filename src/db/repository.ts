import { db } from './index'
import { projects, expenses, categories, type NewProject, type NewExpense, type NewCategory } from './schema'
import { eq, and, sql } from 'drizzle-orm'

// Project Repository
export const projectRepository = {
  create(data: NewProject) {
    return db.insert(projects).values(data).run()
  },

  getAll() {
    return db.select().from(projects).all()
  },

  getById(id: string) {
    return db.select().from(projects).where(eq(projects.id, id)).get()
  },

  update(id: string, data: Partial<NewProject>) {
    const now = Date.now()
    return db
      .update(projects)
      .set({ ...data, updatedAt: now } as Partial<NewProject>)
      .where(eq(projects.id, id))
      .run()
  },

  delete(id: string) {
    return db.delete(projects).where(eq(projects.id, id)).run()
  }
}

// Expense Repository
export const expenseRepository = {
  create(data: NewExpense) {
    return db.insert(expenses).values(data).run()
  },

  getByProjectId(projectId: string) {
    return db.select().from(expenses).where(eq(expenses.projectId, projectId)).all()
  },

  getAll() {
    return db.select().from(expenses).all()
  },

  getById(id: string) {
    return db.select().from(expenses).where(eq(expenses.id, id)).get()
  },

  update(id: string, data: Partial<NewExpense>) {
    const now = Date.now()
    return db
      .update(expenses)
      .set({ ...data, updatedAt: now } as Partial<NewExpense>)
      .where(eq(expenses.id, id))
      .run()
  },

  delete(id: string) {
    return db.delete(expenses).where(eq(expenses.id, id)).run()
  },

  getTotalByProjectId(projectId: string) {
    const result = db
      .select({
        total: sql<number>`SUM(${expenses.amount})`
      })
      .from(expenses)
      .where(eq(expenses.projectId, projectId))
      .get()

    return result?.total ? Number(result.total) : 0
  }
}

// Category Repository
export const categoryRepository = {
  getAll() {
    return db.select().from(categories).all()
  },

  getDefaults() {
    return db.select().from(categories).where(eq(categories.isDefault, true)).all()
  },

  create(data: NewCategory) {
    return db.insert(categories).values(data).run()
  },

  delete(id: string) {
    return db.delete(categories).where(eq(categories.id, id)).run()
  }
}
