import type { Transaction } from "../types/transaction.types"

export const transactionsData: Transaction[] = [
  { id: 1, date: '2024-06-15', amount: 150, category: 'Food', type: 'expense', description: 'Grocery shopping' },
  { id: 2, date: '2024-06-14', amount: 2000, category: 'Salary', type: 'income', description: 'Monthly salary' },
  { id: 3, date: '2024-06-13', amount: 50, category: 'Transport', type: 'expense', description: 'Taxi fare' },
  { id: 4, date: '2024-06-12', amount: 300, category: 'Entertainment', type: 'expense', description: 'Movie tickets' },
  { id: 5, date: '2024-06-11', amount: 200, category: 'Shopping', type: 'expense', description: 'Clothes' },
  { id: 6, date: '2024-06-10', amount: 500, category: 'Freelance', type: 'income', description: 'Project payment' },
  { id: 7, date: '2024-06-09', amount: 75, category: 'Food', type: 'expense', description: 'Restaurant' },
  { id: 8, date: '2024-06-08', amount: 100, category: 'Utilities', type: 'expense', description: 'Electric bill' },
  { id: 9, date: '2024-06-07', amount: 250, category: 'Shopping', type: 'expense', description: 'Books' },
  { id: 10, date: '2024-06-06', amount: 1500, category: 'Freelance', type: 'income', description: 'Freelance work' },
  { id: 11, date: '2024-06-05', amount: 80, category: 'Transport', type: 'expense', description: 'Bus pass' },
  { id: 12, date: '2024-06-04', amount: 120, category: 'Entertainment', type: 'expense', description: 'Concert tickets' },
]

export const categories = ['All', 'Food', 'Transport', 'Entertainment', 'Shopping', 'Salary', 'Freelance', 'Utilities']
export const ITEMS_PER_PAGE = 5