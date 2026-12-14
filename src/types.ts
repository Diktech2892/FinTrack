export type TxType = 'income' | 'expense'
export type Theme = 'light' | 'dark' | 'system'
export type Transaction = { id: string; type: TxType; title: string; amount: number; category: string; date: string; paymentMethod: string; notes: string; reference?: string; createdAt: string; updatedAt: string }
export type Budget = { id: string; category: string; period: string; limitAmount: number; createdAt: string; updatedAt: string }
export type SavingsGoal = { id: string; name: string; targetAmount: number; savedAmount: number; targetDate: string; notes: string; createdAt: string; updatedAt: string }
export type AppSettings = { currency: string; dateFormat: string; theme: Theme; storageSchemaVersion: number }
export type AppData = { transactions: Transaction[]; budgets: Budget[]; goals: SavingsGoal[]; settings: AppSettings; demoMode: boolean }
export type RangeKey = 'month' | 'lastMonth' | 'last30' | 'year' | 'custom'
