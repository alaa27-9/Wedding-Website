import { getSavedUser } from './authStorage.js'

const baseUrl = (import.meta.env.VITE_API_URL || 'http://localhost:3001').replace(/\/$/, '')
export const expensesUrl = baseUrl + '/expenses'

export async function loadExpenses() {
  const uid = getSavedUser()?.uid
  const response = await fetch(expensesUrl, { cache: 'no-store' })
  if (!response.ok) throw new Error('Could not load expenses')
  const rows = await response.json()
  return rows.filter(row => !row.owner || row.owner === uid)
}

export async function addShopExpense(product) {
  const owner = getSavedUser()?.uid
  if (!owner) throw new Error('Sign in to add products')
  const rows = await loadExpenses()
  const existing = rows.find(row => row.owner === owner &&
    row.productId === product.id && row.status === 'Pending')
  const quantity = (existing?.quantity ?? 0) + 1
  const expense = {
    owner,
    productId: product.id,
    title: product.title,
    vendor: 'Wedding Shop',
    category: product.category === 'Wedding Invitations' ? 'Decoration' : 'Clothing',
    date: new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }),
    status: 'Pending',
    quantity,
    amount: product.price * quantity,
  }
  const url = existing ? expensesUrl + '/' + encodeURIComponent(existing.id) : expensesUrl
  const response = await fetch(url, {
    method: existing ? 'PATCH' : 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(expense),
  })
  if (!response.ok) throw new Error('Could not save expense')
  return response.json()
}
