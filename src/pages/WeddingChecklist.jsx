import { useState } from 'react'
import useChecklist from '../hooks/useChecklist.js'
import { CalendarDays } from 'lucide-react'
import weddingImage from '../assets/weddings/hero.jpg'

const startingTasks = [
  { id: 1, title: 'Choose a wedding date', category: 'Getting started', monthsBefore: 12, assignedTo: 'You', note: '' },
  { id: 2, title: 'Set your wedding budget', category: 'Getting started', monthsBefore: 12, assignedTo: 'You', note: '' },
  { id: 3, title: 'Create your guest list', category: 'Getting started', monthsBefore: 11, assignedTo: 'You', note: '' },
  { id: 4, title: 'Book your ceremony and reception venue', category: 'Big decisions', monthsBefore: 10, assignedTo: 'You', note: '' },
  { id: 5, title: 'Choose your photographer', category: 'Big decisions', monthsBefore: 8, assignedTo: 'You', note: '' },
  { id: 6, title: 'Choose your wedding outfits', category: 'Big decisions', monthsBefore: 7, assignedTo: 'You', note: '' },
  { id: 7, title: 'Send invitations and collect RSVPs', category: 'The details', monthsBefore: 3, assignedTo: 'You', note: '' },
  { id: 8, title: 'Plan flowers and decorations', category: 'The details', monthsBefore: 4, assignedTo: 'You', note: '' },
  { id: 9, title: 'Confirm the menu with your venue', category: 'The details', monthsBefore: 2, assignedTo: 'You', note: '' },
]

const filters = ['All tasks', 'To do', 'Completed']

function WeddingChecklist() {
  const { data, change, error, retry } = useChecklist(startingTasks)
  const [activeFilter, setActiveFilter] = useState('All tasks')
  const [newTask, setNewTask] = useState('')
  const [showAddTask, setShowAddTask] = useState(false)
  const [openNoteId, setOpenNoteId] = useState(null)

  const warning = error && (
    <p role="alert" className="p-4 text-center text-sm text-red-700">
      {data ? 'Changes saved locally. Could not sync your checklist.' : 'Could not load your checklist. Start the planning server.'}
      <button type="button" onClick={retry} className="ml-2 underline">Try again</button>
    </p>
  )
  if (!data) return warning || <p className="p-4 text-center">Loading checklist...</p>
  const { tasks, weddingDate } = data
  const completedCount = tasks.filter((task) => task.completed).length
  const progress = tasks.length ? Math.round((completedCount / tasks.length) * 100) : 0
  const visibleTasks = tasks.filter((task) => {
    if (activeFilter === 'To do') return !task.completed
    if (activeFilter === 'Completed') return task.completed
    return true
  })

  function toggleTask(taskId) {
    updateTask(taskId, 'completed', !tasks.find(task => task.id === taskId).completed)
  }

  function addTask(event) {
    event.preventDefault()
    const title = newTask.trim()
    if (!title) return

    change({ ...data, tasks: [
      ...tasks,
      { id: Date.now(), title, category: 'My tasks', monthsBefore: 0, assignedTo: 'You', note: '' },
    ] })
    setNewTask('')
    setShowAddTask(false)
    setActiveFilter('All tasks')
  }

  function updateTask(taskId, key, value, date = weddingDate) {
    change({
      weddingDate: date,
      tasks: tasks.map((task) =>
        task.id === taskId ? { ...task, [key]: value } : task,
      ),
    })
  }

  function getTaskTiming(monthsBefore) {
    if (!weddingDate) return monthsBefore ? `${monthsBefore} months before` : 'Anytime'
    const dueDate = new Date(`${weddingDate}T12:00:00`)
    dueDate.setMonth(dueDate.getMonth() - monthsBefore, 1)
    return dueDate.toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
  }

  const categories = [...new Set(visibleTasks.map((task) => task.category))]

  return (
    <main className="min-h-screen bg-[#fffdf9] text-[#343034]">
      {warning}
      <section className="bg-[#f7e9ec] px-5 py-10 md:px-8 md:py-14">
        <div className="mx-auto max-w-7xl">
          <div className="grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
            <div>
              <p className="text-xs font-semibold tracking-[0.22em] text-[#8b5868]">
                YOUR WEDDING, STEP BY STEP
              </p>
              <h1 className="max-w-3xl font-serif text-4xl leading-tight md:text-6xl">
                A little planning goes a <span className="italic text-[#b77d8d]">long way.</span>
              </h1>
              <p className="mt-4 max-w-2xl leading-7 text-[#655e60]">
                Keep track of the details, check off each task, and enjoy every step toward your day.
              </p>
              <button
                type="button"
                onClick={() => setShowAddTask((isOpen) => !isOpen)}
                className="mt-7 w-fit rounded-full bg-[#343034] px-6 py-3.5 text-sm text-white transition hover:bg-[#8b5868]"
              >
                {showAddTask ? 'Cancel' : '+ Add a task'}
              </button>
            </div>

            <div className="relative h-56 overflow-hidden rounded-xl md:h-72 lg:h-80">
              <img
                src={weddingImage}
                alt="Wedding table decorated with flowers"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#241c20]/35 to-transparent" />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-12 md:px-8 md:py-16">
        {showAddTask && (
          <form onSubmit={addTask} className="mb-8 flex flex-col gap-3 rounded-xl border border-[#eee5e2] bg-white p-4 sm:flex-row">
            <label htmlFor="new-task" className="sr-only">New task</label>
            <input
              id="new-task"
              type="text"
              value={newTask}
              onChange={(event) => setNewTask(event.target.value)}
              placeholder="Write a wedding task..."
              className="min-w-0 flex-1 rounded-lg border border-[#e8ddda] px-4 py-3 text-sm outline-none focus:border-[#b77d8d]"
              autoFocus
            />
            <button
              type="submit"
              className="rounded-lg bg-[#8b5868] px-5 py-3 text-sm text-white transition hover:bg-[#704653]"
            >
              Add task
            </button>
          </form>
        )}

        <div className="grid gap-8 lg:grid-cols-[0.72fr_1.6fr]">
          <aside className="h-fit rounded-xl border border-[#eee5e2] bg-white p-6 md:p-8">
            <p className="text-xs font-semibold tracking-[0.18em] text-[#8b5868]">YOUR PROGRESS</p>
            <p className="mt-5 font-serif text-4xl">{completedCount} <span className="text-2xl text-[#a69b9d]">/ {tasks.length}</span></p>
            <p className="mt-2 text-sm text-[#777073]">tasks completed</p>
            <div
              className="mt-6 h-2 overflow-hidden rounded-full bg-[#f1e8e8]"
              role="progressbar"
              aria-label="Checklist progress"
              aria-valuenow={progress}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div className="h-full rounded-full bg-[#c58f9e] transition-all" style={{ width: `${progress}%` }} />
            </div>
            <p className="mt-3 text-sm text-[#8b5868]">{progress}% complete</p>
            <label htmlFor="wedding-date" className="mt-7 block border-t border-[#eee5e2] pt-5 text-sm font-medium">
              Wedding date
            </label>
            <div lang="en-US" dir="ltr" className="relative mt-2">
              <input
                id="wedding-date"
                type="date"
                value={weddingDate}
                onChange={(event) => {
                  const date = event.target.value
                  updateTask(1, 'completed', Boolean(date), date)
                }}
                onClick={event => event.currentTarget.showPicker?.()}
                className="peer absolute inset-0 h-full w-full cursor-pointer rounded-lg border border-[#e8ddda] bg-white px-3 text-sm opacity-0"
              />
              <div aria-hidden="true" className="pointer-events-none flex items-center justify-between rounded-lg border border-[#e8ddda] bg-white px-3 py-2.5 text-sm peer-focus-visible:ring-2 peer-focus-visible:ring-[#b77d8d]">
                <span>{weddingDate
                  ? new Date(weddingDate + 'T12:00:00').toLocaleDateString('en-US', { dateStyle: 'long' })
                  : 'Select wedding date'}</span>
                <CalendarDays size={16} />
              </div>
            </div>
            <p className="mt-2 text-xs leading-5 text-[#777073]">
              Add your date to see when each task is recommended.
            </p>
            <p className="mt-6 border-t border-[#eee5e2] pt-5 font-serif text-lg italic text-[#8b5868]">
              One lovely step at a time.
            </p>
          </aside>

          <div>
            <div className="mb-6 flex flex-wrap gap-2" aria-label="Filter checklist tasks">
              {filters.map((filter) => (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  aria-pressed={activeFilter === filter}
                  className={`rounded-full px-4 py-2 text-sm transition ${
                    activeFilter === filter
                      ? 'bg-[#343034] text-white'
                      : 'border border-[#eee5e2] bg-white text-[#655e60] hover:border-[#c58f9e]'
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>

            <div className="space-y-7">
              {categories.map((category) => (
                <section key={category}>
                  <h2 className="mb-3 font-serif text-xl">{category}</h2>
                  <div className="divide-y divide-[#eee5e2] rounded-xl border border-[#eee5e2] bg-white px-5">
                    {visibleTasks
                      .filter((task) => task.category === category)
                      .map((task) => (
                        <article key={task.id} className="flex gap-4 py-4">
                          <input
                            type="checkbox"
                            checked={Boolean(task.completed)}
                            onChange={() => toggleTask(task.id)}
                            aria-label={`Mark ${task.title} complete`}
                            className="mt-1 h-5 w-5 shrink-0 accent-[#8b5868]"
                          />
                          <div className="min-w-0 flex-1">
                            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                              <div>
                                <p className={`text-sm md:text-base ${task.completed ? 'text-[#a69b9d] line-through' : 'text-[#343034]'}`}>
                                  {task.title}
                                </p>
                                <p className="mt-1 text-xs text-[#9a6574]">
                                  Suggested: {getTaskTiming(task.monthsBefore)}
                                </p>
                              </div>
                              <label className="flex items-center gap-2 text-xs text-[#777073]">
                                For
                                <select
                                  value={task.assignedTo}
                                  onChange={(event) => updateTask(task.id, 'assignedTo', event.target.value)}
                                  className="rounded-md border border-[#eee5e2] bg-[#fffdf9] px-2 py-1.5 text-xs text-[#655e60] outline-none focus:border-[#b77d8d]"
                                >
                                  <option>You</option>
                                  <option>Partner</option>
                                  <option>Family</option>
                                </select>
                              </label>
                            </div>
                            <button
                              type="button"
                              onClick={() => setOpenNoteId(openNoteId === task.id ? null : task.id)}
                              className="mt-2 text-xs text-[#8b5868] hover:underline"
                            >
                              {task.note ? 'Edit note' : 'Add a note'}
                            </button>
                            {openNoteId === task.id && (
                              <textarea
                                value={task.note}
                                onChange={(event) => updateTask(task.id, 'note', event.target.value)}
                                placeholder="Add a detail or reminder..."
                                rows={2}
                                className="mt-2 w-full rounded-lg border border-[#eee5e2] bg-[#fffdf9] px-3 py-2 text-sm outline-none focus:border-[#b77d8d]"
                              />
                            )}
                          </div>
                        </article>
                      ))}
                  </div>
                </section>
              ))}
              {visibleTasks.length === 0 && (
                <p className="rounded-xl border border-[#eee5e2] bg-white p-8 text-center text-sm text-[#777073]">
                  No tasks in this section yet.
                </p>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

export default WeddingChecklist
