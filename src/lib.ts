import { endOfMonth, format, isValid, parseISO, startOfMonth, subMonths, subDays, startOfYear } from 'date-fns'
import type { AppData, RangeKey, Transaction } from './types'

export const STORAGE_KEY = 'fintrack:data:v1'
export const defaults: AppData = { transactions: [], budgets: [], goals: [], settings: { currency: 'INR', dateFormat: 'dd MMM yyyy', theme: 'light', storageSchemaVersion: 1 }, demoMode: false }
export const uid = () => crypto.randomUUID()
export const money = (value: number, currency = 'INR') => new Intl.NumberFormat('en-IN', { style: 'currency', currency, maximumFractionDigits: 0 }).format(Number.isFinite(value) ? value : 0)
export const dateLabel = (value: string, pattern = 'dd MMM yyyy') => { const d = parseISO(value); return isValid(d) ? format(d, pattern) : 'Invalid date' }
export const rangeBounds = (key: RangeKey, now = new Date()) => {
  const start = key === 'month' ? startOfMonth(now) : key === 'lastMonth' ? startOfMonth(subMonths(now, 1)) : key === 'last30' ? subDays(now, 29) : key === 'year' ? startOfYear(now) : startOfMonth(now)
  const end = key === 'month' ? endOfMonth(now) : key === 'lastMonth' ? endOfMonth(subMonths(now, 1)) : now
  return { start, end }
}
export const inRange = (t: Transaction, start: Date, end: Date) => { const d = parseISO(t.date); return isValid(d) && d >= start && d <= end }
export const totals = (rows: Transaction[]) => rows.reduce((a, t) => { if (t.type === 'income') a.income += t.amount; else a.expenses += t.amount; a.count++; return a }, { income: 0, expenses: 0, count: 0 })
export const isTransaction = (x: unknown): x is Transaction => { const t = x as Transaction; return !!t && typeof t.id === 'string' && (t.type === 'income' || t.type === 'expense') && typeof t.title === 'string' && t.title.trim().length > 0 && Number.isFinite(t.amount) && t.amount > 0 && typeof t.category === 'string' && !Number.isNaN(Date.parse(t.date)) && typeof t.paymentMethod === 'string' }
export const readData = (): AppData => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY); if (!raw) return defaults
    const x = JSON.parse(raw) as Partial<AppData>
    return { transactions: Array.isArray(x.transactions) ? x.transactions.filter(isTransaction) : [], budgets: Array.isArray(x.budgets) ? x.budgets.filter(b => b && typeof b.id === 'string' && typeof b.category === 'string' && typeof b.period === 'string' && Number.isFinite(b.limitAmount) && b.limitAmount > 0) : [], goals: Array.isArray(x.goals) ? x.goals.filter(g => g && typeof g.id === 'string' && typeof g.name === 'string' && Number.isFinite(g.targetAmount) && g.targetAmount > 0 && Number.isFinite(g.savedAmount) && g.savedAmount >= 0) : [], settings: { ...defaults.settings, ...(x.settings ?? {}) }, demoMode: x.demoMode === true }
  } catch { return defaults }
}
export const demoData = (): AppData => {
  const now = new Date(), today = format(now, 'yyyy-MM-dd'), month = format(now, 'yyyy-MM')
  const make = (type: 'income'|'expense', title: string, amount: number, category: string, days: number, method = 'UPI'): Transaction => { const date = format(subDays(now, days), 'yyyy-MM-dd'); return { id: uid(), type, title, amount, category, date, paymentMethod: method, notes: '', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() } }
  return { transactions: [make('income','Monthly salary',82000,'Salary',2,'Bank transfer'),make('expense','Apartment rent',22000,'Housing',3,'Bank transfer'),make('expense','Grocery run',3650,'Groceries',4),make('expense','Metro card',900,'Transport',6),make('expense','Dinner with friends',1850,'Dining',8),make('income','Freelance project',12500,'Freelance',11,'Bank transfer'),make('expense','Internet bill',999,'Utilities',13),make('expense','Streaming subscription',499,'Entertainment',16,'Card')], budgets: [{ id: uid(), category: 'Groceries', period: month, limitAmount: 10000, createdAt: today, updatedAt: today },{ id: uid(), category: 'Dining', period: month, limitAmount: 5000, createdAt: today, updatedAt: today },{ id: uid(), category: 'Transport', period: month, limitAmount: 3000, createdAt: today, updatedAt: today }], goals: [{ id: uid(), name: 'Weekend getaway', targetAmount: 50000, savedAmount: 18500, targetDate: format(new Date(now.getFullYear(), now.getMonth()+2, 1), 'yyyy-MM-dd'), notes: '', createdAt: today, updatedAt: today }], settings: { ...defaults.settings }, demoMode: true }
}
