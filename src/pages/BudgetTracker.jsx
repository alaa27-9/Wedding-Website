
import { useEffect, useMemo, useState } from 'react'
import {
  ArrowDown, ArrowDownLeft, ArrowRight, ArrowUpRight, Bell, CalendarDays, Check,
  ChevronDown, ChevronLeft, ChevronRight, CircleHelp, Clock3, CreditCard, FileDown,
  Flower2, Heart, Home, MoreHorizontal, Plus, Search, Settings2, SlidersHorizontal,
  Sparkles, Trash2, Wallet, X
} from 'lucide-react'

const API_URL = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '')
const initialExpenses = [
  { id: 'e1', title: 'Venue & garden', vendor: 'Villa Ephrussi de Rothschild', category: 'Venue', date: 'Oct 18, 2025', amount: 18500, status: 'Paid', color: 'bg-rose' },
  { id: 'e2', title: 'Catering & fine wine', vendor: 'Maison Luc Gauthier', category: 'Catering', date: 'Sep 28, 2025', amount: 11200, status: 'Deposit paid', color: 'bg-[#d9b8a7]' },
  { id: 'e3', title: 'Photography & cinema', vendor: 'Hannah Choi Studio', category: 'Photography', date: 'Oct 02, 2025', amount: 4800, status: 'Deposit paid', color: 'bg-sage' },
  { id: 'e4', title: 'Floral styling', vendor: 'Studio Poppy', category: 'Decoration', date: 'Oct 08, 2025', amount: 2450, status: 'Pending', color: 'bg-[#dfcfae]' },
  { id: 'e5', title: 'Bridal couture', vendor: 'Maison Beaumont', category: 'Clothing', date: 'Oct 12, 2025', amount: 1500, status: 'Deposit paid', color: 'bg-[#c4a9b1]' },
]

const categorySeed = [
  { name: 'Venue', planned: 18500, spent: 18500, color: '#c58f9e', icon: Home },
  { name: 'Catering', planned: 16000, spent: 11200, color: '#d9b8a7', icon: Flower2 },
  { name: 'Photography', planned: 6500, spent: 4800, color: '#a4b1a1', icon: Sparkles },
  { name: 'Decoration', planned: 8000, spent: 2450, color: '#dfcfae', icon: Heart },
  { name: 'Clothing', planned: 6000, spent: 1500, color: '#c4a9b1', icon: Flower2 },
]
const budget = 55000
const currency = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })
const money = (value) => currency.format(Number(value) || 0)

function Brand() {
  return <a href="#home" className="flex shrink-0 items-center gap-3" aria-label="Vow and Bloom home">
    <span className="grid size-10 place-items-center rounded-full border border-rose/30 text-rose"><Flower2 size={20} strokeWidth={1.35} /></span>
    <span className="leading-tight"><span className="block font-display text-[19px] tracking-[.02em]">Vow &amp; Bloom</span><span className="mt-0.5 block text-[9px] font-semibold tracking-[.25em] text-muted">THE WEDDING ATELIER</span></span>
  </a>
}

function Topbar() {
  const [menu, setMenu] = useState('')
  const [mobileOpen, setMobileOpen] = useState(false)
  const links = ['Home', 'Planning Tools', 'Inspiration', 'Wedding Website']
  return <header className="sticky top-0 z-30 border-b border-line/80 bg-ivory/95 backdrop-blur">
    <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between px-5 lg:px-10">
      <Brand />
      <nav className="hidden items-center gap-8 lg:flex" aria-label="Main navigation">
        {links.map((link) => link === 'Planning Tools' || link === 'Inspiration' ? <div className="relative" key={link}>
          <button onClick={() => setMenu(menu === link ? '' : link)} className={`flex items-center gap-1.5 text-[13px] ${menu === link ? 'text-charcoal' : 'text-muted'} hover:text-charcoal`} aria-expanded={menu === link}>{link}<ChevronDown size={14} /></button>
          {menu === link && <div className="absolute left-0 top-8 w-48 rounded-2xl border border-line bg-white p-2 shadow-soft">
            {(link === 'Planning Tools' ? ['Dashboard', 'Wedding Checklist', 'Guest List', 'Budget Tracker', 'Vendors'] : ['Real Weddings', 'Wedding Shop']).map((item) => <a key={item} href="#budget" onClick={() => setMenu('')} className={`block rounded-xl px-3 py-2.5 text-sm hover:bg-blush ${item === 'Budget Tracker' ? 'font-semibold text-rose' : 'text-charcoal'}`}>{item}</a>)}
          </div>}
        </div> : <a key={link} href="#home" className="text-[13px] text-muted transition hover:text-charcoal">{link}</a>)}
      </nav>
      <div className="hidden items-center gap-4 lg:flex">
        <button aria-label="Notifications" className="relative grid size-10 place-items-center rounded-full text-charcoal hover:bg-blush"><Bell size={18} strokeWidth={1.6} /><span className="absolute right-[9px] top-[8px] size-1.5 rounded-full bg-rose" /></button>
        <span className="h-7 w-px bg-line" />
        <div className="flex items-center gap-2.5"><div className="grid size-9 place-items-center rounded-full bg-[#ead8cf] font-display text-sm text-[#674c46]">C<span className="-ml-1">J</span></div><span className="text-xs font-medium">Clara &amp; Julian</span><ChevronDown size={14} className="text-muted" /></div>
        <button onClick={() => window.dispatchEvent(new Event('open-expense'))} className="flex items-center gap-2 rounded-full bg-charcoal px-4 py-2.5 text-xs font-medium text-white transition hover:bg-[#51474e]"><Plus size={15} />Quick add</button>
      </div>
      <button className="grid size-10 place-items-center rounded-full hover:bg-blush lg:hidden" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu">{mobileOpen ? <X size={20} /> : <MoreHorizontal size={20} />}</button>
    </div>
    {mobileOpen && <nav className="border-t border-line bg-ivory px-6 py-3 lg:hidden">{['Home', 'Planning Tools', 'Wedding Checklist', 'Guest List', 'Budget Tracker', 'Vendors', 'Inspiration'].map((item) => <a key={item} onClick={() => setMobileOpen(false)} href="#budget" className="block py-2 text-sm text-charcoal">{item}</a>)}</nav>}
  </header>
}

function SummaryCard({ title, value, note, icon: Icon, tone = 'rose', badge }) {
  const tones = { rose: 'bg-blush text-[#9e6575]', sage: 'bg-[#edf1ec] text-[#718474]', gold: 'bg-[#f5efe5] text-[#9f8052]', lilac: 'bg-[#f0ebef] text-[#8d7180]' }
  return <article className="rounded-3xl border border-line/90 bg-white p-5 shadow-soft sm:p-6">
    <div className="flex items-start justify-between"><div className={`grid size-10 place-items-center rounded-2xl ${tones[tone]}`}><Icon size={19} strokeWidth={1.65} /></div>{badge && <span className="rounded-full bg-[#edf1ec] px-2.5 py-1 text-[10px] font-semibold text-[#718474]">{badge}</span>}</div>
    <p className="mt-5 text-[11px] font-medium uppercase tracking-[.14em] text-muted">{title}</p>
    <p className="mt-1 font-display text-[29px] leading-tight tracking-[-.025em] sm:text-[32px]">{value}</p>
    <p className="mt-2 text-xs text-muted">{note}</p>
  </article>
}

function BudgetOverview({ spent, remaining }) {
  const percent = Math.min(100, (spent / budget) * 100)
  return <section className="rounded-3xl border border-line/90 bg-white p-6 shadow-soft sm:p-8">
    <div className="flex flex-wrap items-start justify-between gap-4"><div><p className="text-[11px] font-semibold uppercase tracking-[.17em] text-rose">Your celebration, in balance</p><h2 className="mt-2 font-display text-2xl sm:text-[28px]">A clear view of every little detail</h2><p className="mt-1.5 text-sm text-muted">Your budget is thoughtfully on track for the day.</p></div><button className="flex items-center gap-2 rounded-full border border-line px-4 py-2.5 text-xs font-medium text-charcoal hover:bg-[#faf7f4]"><CalendarDays size={15} />October 2025<ChevronDown size={13} /></button></div>
    <div className="mt-8 grid gap-8 lg:grid-cols-[1.1fr_.9fr]">
      <div className="rounded-3xl bg-[#fcf8f5] p-5 sm:p-7"><div className="flex flex-wrap items-end justify-between gap-4"><div><p className="text-xs text-muted">Total wedding budget</p><p className="mt-1 font-display text-4xl">{money(budget)}</p></div><div className="text-right"><p className="text-xs text-muted">{percent.toFixed(1)}% committed</p><p className="mt-1 text-sm font-medium text-sage">Looking lovely</p></div></div>
        <div className="mt-7 h-3 overflow-hidden rounded-full bg-[#eee5e2]"><div className="h-full rounded-full bg-rose transition-all" style={{ width: `${percent}%` }} /></div>
        <div className="mt-3 flex justify-between text-xs"><span className="text-muted">Spent <strong className="ml-1 font-semibold text-charcoal">{money(spent)}</strong></span><span className="text-muted">Remaining <strong className="ml-1 font-semibold text-charcoal">{money(remaining)}</strong></span></div>
        <div className="mt-7 flex items-center gap-3 border-t border-[#eee5e2] pt-5"><span className="grid size-9 shrink-0 place-items-center rounded-full bg-white text-rose"><Sparkles size={16} /></span><p className="text-xs leading-5 text-muted">A little breathing room goes a long way. Your <strong className="font-semibold text-charcoal">{money(Math.max(0, remaining - 5000))}</strong> is still yours to shape.</p></div>
      </div>
      <div className="flex flex-col justify-center rounded-3xl border border-line/80 px-5 py-6 sm:px-7"><div className="flex items-center justify-between"><div><p className="text-xs text-muted">Where it’s going</p><p className="mt-1 font-display text-xl">Spend by category</p></div><button aria-label="Chart options" className="grid size-9 place-items-center rounded-full hover:bg-blush"><SlidersHorizontal size={16} /></button></div>
        <div className="mt-6 flex items-center gap-5"><div className="ring-chart relative grid size-32 shrink-0 place-items-center rounded-full sm:size-36"><div className="grid size-[76px] place-items-center rounded-full bg-white sm:size-[88px]"><span className="text-center"><strong className="block font-display text-xl">{Math.round(percent)}%</strong><span className="text-[9px] text-muted">allocated</span></span></div></div><div className="min-w-0 flex-1 space-y-3">{categorySeed.slice(0, 4).map((item) => <div className="flex items-center justify-between gap-3" key={item.name}><span className="flex min-w-0 items-center gap-2 text-xs text-muted"><i className="size-2 shrink-0 rounded-full" style={{ background: item.color }} />{item.name}</span><strong className="shrink-0 text-xs font-semibold">{money(item.spent)}</strong></div>)}</div></div>
      </div>
    </div>
  </section>
}

function CategoryAllocation({ expenses }) {
  const totals = useMemo(() => expenses.reduce((acc, item) => ({ ...acc, [item.category]: (acc[item.category] || 0) + Number(item.amount) }), {}), [expenses])
  return <section className="rounded-3xl border border-line/90 bg-white p-6 shadow-soft sm:p-7">
    <div className="flex items-start justify-between"><div><p className="text-[11px] font-semibold uppercase tracking-[.15em] text-rose">Made for the moments</p><h2 className="mt-2 font-display text-xl">Category allocations</h2></div><button className="grid size-9 place-items-center rounded-full hover:bg-blush" aria-label="More category options"><MoreHorizontal size={19} /></button></div>
    <div className="mt-6 space-y-5">{categorySeed.map(({ name, planned, color, icon: Icon }) => { const spent = totals[name] ?? 0; const percent = Math.min(100, (spent / planned) * 100); return <div key={name}>
      <div className="mb-2 flex items-center justify-between gap-3"><div className="flex items-center gap-2.5"><span className="grid size-8 place-items-center rounded-xl bg-[#faf6f3] text-muted"><Icon size={15} /></span><div><p className="text-xs font-medium">{name}</p><p className="text-[10px] text-muted">{money(spent)} of {money(planned)}</p></div></div><span className="text-xs font-semibold">{percent.toFixed(0)}%</span></div>
      <div className="ml-[42px] h-1.5 overflow-hidden rounded-full bg-[#f2eeec]"><div className="h-full rounded-full transition-all" style={{ width: `${percent}%`, backgroundColor: color }} /></div>
    </div> })}</div>
    <button className="mt-6 flex w-full items-center justify-center gap-2 rounded-full border border-line py-3 text-xs font-semibold text-charcoal transition hover:border-rose/50 hover:bg-[#fdf9f7]" onClick={() => window.dispatchEvent(new Event('open-expense'))}><Plus size={15} />Add a category</button>
  </section>
}

function ExpenseLedger({ expenses, onDelete }) {
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('All expenses')
  const visible = expenses.filter((expense) => `${expense.title} ${expense.vendor} ${expense.category}`.toLowerCase().includes(query.toLowerCase()) && (filter === 'All expenses' || expense.status === filter))
  const statusStyle = { Paid: 'bg-[#edf1ec] text-[#718474]', 'Deposit paid': 'bg-[#f7f1e8] text-[#9a7c4c]', Pending: 'bg-blush text-[#a16e7b]' }
  return <section className="overflow-hidden rounded-3xl border border-line/90 bg-white shadow-soft">
    <div className="flex flex-wrap items-end justify-between gap-4 p-6 sm:p-7"><div><p className="text-[11px] font-semibold uppercase tracking-[.15em] text-rose">The details, beautifully handled</p><h2 className="mt-2 font-display text-xl">Recent expenses</h2><p className="mt-1 text-xs text-muted">A little ledger of what’s been taken care of.</p></div><div className="flex w-full gap-2 sm:w-auto"><label className="flex min-w-0 flex-1 items-center gap-2 rounded-full border border-line px-3.5 py-2.5 sm:w-48"><Search size={15} className="shrink-0 text-muted"/><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Find an expense" className="w-full bg-transparent text-xs outline-none placeholder:text-muted/70" aria-label="Find an expense" /></label><div className="relative"><select value={filter} onChange={(e) => setFilter(e.target.value)} className="h-full appearance-none rounded-full border border-line bg-white py-2.5 pl-3.5 pr-8 text-xs outline-none" aria-label="Filter expenses"><option>All expenses</option><option>Paid</option><option>Deposit paid</option><option>Pending</option></select><ChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-muted" size={13}/></div></div></div>
    <div className="overflow-x-auto"><table className="w-full min-w-[700px] border-collapse text-left"><thead><tr className="border-y border-line bg-[#fcfaf8] text-[10px] font-semibold uppercase tracking-[.12em] text-muted"><th className="px-7 py-3.5">Expense</th><th className="px-4 py-3.5">Category</th><th className="px-4 py-3.5">Date</th><th className="px-4 py-3.5">Status</th><th className="px-4 py-3.5 text-right">Amount</th><th className="px-5 py-3.5"><span className="sr-only">Actions</span></th></tr></thead>
      <tbody>{visible.map((expense) => <tr key={expense.id} className="border-b border-line/70 last:border-0 hover:bg-[#fdfbf9]"><td className="px-7 py-4"><div className="flex items-center gap-3"><span className={`size-2.5 rounded-full ${expense.color || 'bg-rose'}`} /><div><p className="text-xs font-semibold">{expense.title}</p><p className="mt-1 text-[10px] text-muted">{expense.vendor}</p></div></div></td><td className="px-4 py-4 text-xs text-muted">{expense.category}</td><td className="px-4 py-4 text-xs text-muted">{expense.date}</td><td className="px-4 py-4"><span className={`rounded-full px-2.5 py-1.5 text-[10px] font-medium ${statusStyle[expense.status] || statusStyle.Pending}`}>{expense.status}</span></td><td className="px-4 py-4 text-right text-xs font-semibold">{money(expense.amount)}</td><td className="px-5 py-4"><button onClick={() => onDelete(expense)} className="grid size-8 place-items-center rounded-full text-muted hover:bg-blush hover:text-rose" aria-label={`Remove ${expense.title}`}><Trash2 size={14}/></button></td></tr>)}
      {!visible.length && <tr><td colSpan="6" className="px-7 py-12 text-center text-sm text-muted">Nothing here just yet. Try another search or add an expense.</td></tr>}</tbody></table></div>
    <div className="flex items-center justify-between border-t border-line px-6 py-4 sm:px-7"><p className="text-[11px] text-muted">Showing <strong className="text-charcoal">{visible.length}</strong> of {expenses.length} expenses</p><div className="flex items-center gap-1"><button aria-label="Previous page" className="grid size-8 place-items-center rounded-full hover:bg-blush"><ChevronLeft size={15}/></button><span className="grid size-8 place-items-center rounded-full bg-blush text-xs font-semibold text-[#9e6575]">1</span><button aria-label="Next page" className="grid size-8 place-items-center rounded-full hover:bg-blush"><ChevronRight size={15}/></button></div></div>
  </section>
}

function AddExpenseModal({ open, onClose, onSave }) {
  const [form, setForm] = useState({ title: '', vendor: '', category: 'Venue', amount: '', date: new Date().toISOString().slice(0, 10), status: 'Pending' })
  useEffect(() => { if (open) setForm({ title: '', vendor: '', category: 'Venue', amount: '', date: new Date().toISOString().slice(0, 10), status: 'Pending' }) }, [open])
  if (!open) return null
  const update = (event) => setForm((previous) => ({ ...previous, [event.target.name]: event.target.value }))
  const submit = (event) => { event.preventDefault(); if (!form.title.trim() || Number(form.amount) <= 0) return; onSave({ ...form, amount: Number(form.amount), date: new Date(`${form.date}T12:00:00`).toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }), id: `e${Date.now()}`, color: 'bg-rose' }); onClose() }
  return <div className="fixed inset-0 z-50 grid place-items-center bg-charcoal/35 p-4 backdrop-blur-[2px]" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}><div role="dialog" aria-modal="true" aria-labelledby="modal-title" className="fade-in w-full max-w-[480px] rounded-3xl bg-ivory p-6 shadow-2xl sm:p-8"><div className="flex items-start justify-between"><div><p className="text-[10px] font-semibold uppercase tracking-[.18em] text-rose">A new little detail</p><h2 id="modal-title" className="mt-2 font-display text-2xl">Add an expense</h2><p className="mt-1 text-xs text-muted">Keep every piece of your celebration in view.</p></div><button onClick={onClose} aria-label="Close dialog" className="grid size-9 place-items-center rounded-full hover:bg-blush"><X size={18}/></button></div>
    <form onSubmit={submit} className="mt-6 space-y-4"><label className="block text-xs font-medium">Expense name<input required name="title" value={form.title} onChange={update} placeholder="e.g. Ceremony flowers" className="mt-2 w-full rounded-2xl border border-line bg-white px-4 py-3 text-sm outline-none focus:border-rose" /></label><label className="block text-xs font-medium">Vendor<input name="vendor" value={form.vendor} onChange={update} placeholder="Who is it with?" className="mt-2 w-full rounded-2xl border border-line bg-white px-4 py-3 text-sm outline-none focus:border-rose" /></label>
    <div className="grid grid-cols-2 gap-3"><label className="block text-xs font-medium">Category<select name="category" value={form.category} onChange={update} className="mt-2 w-full rounded-2xl border border-line bg-white px-3 py-3 text-sm outline-none focus:border-rose">{categorySeed.map(({ name }) => <option key={name}>{name}</option>)}</select></label><label className="block text-xs font-medium">Amount (USD)<input required min="1" step="0.01" type="number" name="amount" value={form.amount} onChange={update} placeholder="0.00" className="mt-2 w-full rounded-2xl border border-line bg-white px-4 py-3 text-sm outline-none focus:border-rose" /></label></div>
    <div className="grid grid-cols-2 gap-3"><label className="block text-xs font-medium">Date<input type="date" name="date" value={form.date} onChange={update} className="mt-2 w-full rounded-2xl border border-line bg-white px-3 py-3 text-sm outline-none focus:border-rose" /></label><label className="block text-xs font-medium">Payment status<select name="status" value={form.status} onChange={update} className="mt-2 w-full rounded-2xl border border-line bg-white px-3 py-3 text-sm outline-none focus:border-rose"><option>Pending</option><option>Deposit paid</option><option>Paid</option></select></label></div>
    <div className="flex gap-3 pt-2"><button type="button" onClick={onClose} className="flex-1 rounded-full border border-line py-3 text-xs font-semibold hover:bg-white">Cancel</button><button type="submit" className="flex-1 rounded-full bg-charcoal py-3 text-xs font-semibold text-white hover:bg-[#51474e]">Save expense</button></div></form></div></div>
}

function BudgetTracker() {
  const [expenses, setExpenses] = useState(initialExpenses)
  const [modalOpen, setModalOpen] = useState(false)
  const [notice, setNotice] = useState('')
  const spent = useMemo(() => expenses.reduce((sum, expense) => sum + Number(expense.amount), 0), [expenses])
  const remaining = Math.max(0, budget - spent)

  useEffect(() => {
    if (!API_URL) return
    let active = true
    async function loadExpenses() {
      try {
        const response = await fetch(`${API_URL}/expenses`)
        if (!response.ok) throw new Error(`Could not load expenses (${response.status})`)
        const data = await response.json()
        if (active && Array.isArray(data)) setExpenses(data)
      } catch { if (active) setNotice('Showing your sample ledger. The expense API could not be reached.') }
    }
    loadExpenses()
    return () => { active = false }
  }, [])

  useEffect(() => { const open = () => setModalOpen(true); window.addEventListener('open-expense', open); return () => window.removeEventListener('open-expense', open) }, [])

  async function handleAdd(expense) {
    setExpenses((previous) => [expense, ...previous])
    setNotice('Expense added to your ledger.')
    if (API_URL) {
      try {
        const response = await fetch(`${API_URL}/expenses`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(expense) })
        if (!response.ok) throw new Error('Save failed')
        const saved = await response.json()
        if (saved?.id) setExpenses((previous) => previous.map((item) => item.id === expense.id ? { ...expense, ...saved } : item))
      } catch { setNotice('Added on this screen. The API could not save it yet.') }
    }
  }

  async function handleDelete(expense) {
    setExpenses((previous) => previous.filter((item) => item.id !== expense.id))
    setNotice('Expense removed from this ledger.')
    if (API_URL) {
      try { const response = await fetch(`${API_URL}/expenses/${encodeURIComponent(expense.id)}`, { method: 'DELETE' }); if (!response.ok) throw new Error('Delete failed') }
      catch { setNotice('Removed on this screen. The API could not sync that change.') }
    }
  }

  return <div id="home" className="min-h-screen bg-ivory text-charcoal">
    <Topbar />
    <main id="budget" className="mx-auto max-w-[1440px] px-5 pb-12 pt-8 sm:px-8 sm:pt-10 lg:px-10">
      <div className="mb-7 flex flex-wrap items-end justify-between gap-5"><div><div className="mb-3 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[.19em] text-muted"><span>Planning tools</span><ChevronRight size={12}/><span className="text-rose">Budget tracker</span></div><h1 className="font-display text-[34px] leading-tight tracking-[-.025em] sm:text-[42px]">Budget, with a little more <em className="text-rose">ease.</em></h1><p className="mt-2 text-sm text-muted">A thoughtful overview for Clara &amp; Julian’s October celebration.</p></div><div className="flex w-full gap-2 sm:w-auto"><button className="flex flex-1 items-center justify-center gap-2 rounded-full border border-line bg-white px-4 py-3 text-xs font-medium hover:bg-[#faf7f4] sm:flex-none"><FileDown size={15}/>Export report</button><button onClick={() => setModalOpen(true)} className="flex flex-1 items-center justify-center gap-2 rounded-full bg-charcoal px-5 py-3 text-xs font-semibold text-white transition hover:bg-[#51474e] sm:flex-none"><Plus size={16}/>Add expense</button></div></div>
      {notice && <div role="status" className="mb-5 flex items-center justify-between gap-3 rounded-2xl border border-rose/20 bg-blush/60 px-4 py-3 text-xs text-[#76545d]"><span>{notice}</span><button aria-label="Dismiss notice" onClick={() => setNotice('')}><X size={15}/></button></div>}
      <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4"><SummaryCard title="Total wedding budget" value={money(budget)} note="Your lovely celebration fund" icon={Wallet} tone="rose" /><SummaryCard title="Total spent" value={money(spent)} note="Across all your arrangements" icon={ArrowDownLeft} tone="lilac" badge={`${((spent / budget) * 100).toFixed(0)}%`} /><SummaryCard title="Still to spend" value={money(remaining)} note="A little room for the unexpected" icon={ArrowUpRight} tone="sage" /><SummaryCard title="Coming up next" value={money(850)} note="Floral deposit · due in 6 days" icon={Clock3} tone="gold" badge="Jun 12" /></div>
      <BudgetOverview spent={spent} remaining={remaining} />
      <div className="mt-6 grid items-start gap-6 xl:grid-cols-[.78fr_1.22fr]"><CategoryAllocation expenses={expenses} /><aside className="rounded-3xl border border-[#eddfd8] bg-[#f8f1ec] p-6 sm:p-7"><div className="flex items-center gap-2 text-rose"><Sparkles size={16}/><p className="text-[10px] font-semibold uppercase tracking-[.17em]">A note from your concierge</p></div><p className="mt-3 font-display text-[21px] leading-snug">The loveliest plans leave room for a little magic.</p><p className="mt-2 text-xs leading-5 text-muted">You’ve set aside <strong className="font-semibold text-charcoal">{money(5000)}</strong> as a safety cushion — just in case the flowers have other ideas.</p><a href="#expenses" className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#956575] hover:text-charcoal">See your expense ledger<ArrowRight size={14}/></a></aside></div>
      <div id="expenses" className="mt-6"><ExpenseLedger expenses={expenses} onDelete={handleDelete} /></div>
      <footer className="mt-9 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5 text-[10px] text-muted"><div className="flex items-center gap-2"><Flower2 size={14} className="text-rose"/>A little more ease, for your most beautiful day.</div><div className="flex items-center gap-4"><button className="flex items-center gap-1.5 hover:text-charcoal"><CircleHelp size={13}/>Need a hand?</button><button className="flex items-center gap-1.5 hover:text-charcoal"><Settings2 size={13}/>Preferences</button><span>© 2025 Vow &amp; Bloom Atelier</span></div></footer>
    </main>
    <AddExpenseModal open={modalOpen} onClose={() => setModalOpen(false)} onSave={handleAdd} />
  </div>
}

export default BudgetTracker;
