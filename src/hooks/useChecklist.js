import { useEffect, useRef, useState } from 'react'
import { getSavedUser, hasSavedSession } from '../authStorage.js'

const endpoint = 'http://localhost:3001/checklists'

function checklistOwner() {
  const uid = hasSavedSession() && getSavedUser()?.uid
  if (uid) return 'user-' + uid
  const key = 'checklist-visitor'
  const visitor = localStorage.getItem(key) || crypto.randomUUID()
  localStorage.setItem(key, visitor)
  return 'visitor-' + visitor
}

async function findChecklist(owner) {
  const response = await fetch(endpoint + '?owner=' + encodeURIComponent(owner), { cache: 'no-store' })
  if (!response.ok) throw new Error('Checklist unavailable')
  const rows = await response.json()
  return rows.find(row => row.owner === owner)
}

export default function useChecklist(startingTasks) {
  const [owner] = useState(checklistOwner)
  const key = 'checklist-draft:' + owner
  const [data, setData] = useState(null)
  const [error, setError] = useState(false)
  const [retry, setRetry] = useState(0)
  const store = useRef({ id: null, saving: false, loaded: false })

  useEffect(() => {
    let active = true
    async function load() {
      try {
        const draft = JSON.parse(localStorage.getItem(key))
        const row = await findChecklist(owner)
        if (!active) return
        store.current.id = row?.id
        store.current.loaded = true
        setError(false)
        setData(draft || { tasks: row?.tasks ?? startingTasks, weddingDate: row?.weddingDate ?? '' })
      } catch {
        if (active) setError(true)
      }
    }
    if (!store.current.loaded) load()
    return () => { active = false }
  }, [key, owner, retry, startingTasks])

  useEffect(() => {
    if (!data || !localStorage.getItem(key)) return
    // Serialize writes and pick up edits made while a request was in flight.
    async function save() {
      if (store.current.saving) return
      store.current.saving = true
      try {
        if (!store.current.id) store.current.id = (await findChecklist(owner))?.id
        let draft
        while ((draft = localStorage.getItem(key))) {
          const response = await fetch(store.current.id ? endpoint + '/' + store.current.id : endpoint, {
            method: store.current.id ? 'PATCH' : 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ owner, ...JSON.parse(draft) }),
          })
          if (!response.ok) throw new Error('Checklist save failed')
          store.current.id = (await response.json()).id
          if (localStorage.getItem(key) === draft) localStorage.removeItem(key)
        }
        setError(false)
      } catch {
        setError(true)
      } finally {
        store.current.saving = false
      }
    }
    const timer = setTimeout(save, 300)
    return () => clearTimeout(timer)
  }, [data, key, owner, retry])

  function change(next) {
    localStorage.setItem(key, JSON.stringify(next))
    setData(next)
  }

  return { data, change, error, retry: () => setRetry(value => value + 1) }
}
