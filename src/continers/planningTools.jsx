
import { useState } from 'react'
import { useEffect } from 'react';

import PlanningTitle from '../components/PlanningHeader';
import ProgressOverview from '../components/ProgressOverview';
import TaskFilters from '../components/TaskFilter';
import TaskList from '../components/TaskLIst';
import AddNewTask from '../components/AddNewTask';
import BottomCards from '../components/BottomCards';

import { getTasks, addTask, updateTask, deleteTask } from '../taskApi';

 function PlanningTools() {
  const [tasks, setTasks] = useState([]);
  const [category, setCategory] = useState('All Tasks');
  const [status, setStatus] = useState('All');
  const [search, setSearch] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [retry, setRetry] = useState(0);

  useEffect(() => {
    async function loadTasks() {
      try {
        const data = await getTasks();
        setTasks(data);
        setError('');
      } catch {
        setError('Could not connect to the API. Make sure JSON Server is running.');
      } finally {
        setLoading(false);
      }
    }
    loadTasks();
  }, [retry]);

  async function handleAddTask(newTask) {
    try {
      const savedTask = await addTask(newTask);
      setTasks([...tasks, savedTask]);
      setShowForm(false);
    } catch {
      setError('The task could not be saved. Please try again.');
    }
  }

  async function handleToggleTask(task) {
    try {
      const updatedTask = await updateTask(task.id, { completed: !task.completed });
      const newTasks = tasks.map((item) => item.id === task.id ? updatedTask : item);
      setTasks(newTasks);
    } catch {
      setError('Could not update this task.');
    }
  }

  async function handleDeleteTask(id) {
    try {
      await deleteTask(id);
      const newTasks = tasks.filter((task) => task.id !== id);
      setTasks(newTasks);
    } catch {
      setError('Could not delete this task.');
    }
  }

  const filteredTasks = tasks.filter((task) => {
    const matchesCategory = category === 'All Tasks' || task.category === category;
    const matchesSearch = task.title.toLowerCase().includes(search.toLowerCase()) || task.category.toLowerCase().includes(search.toLowerCase());
    let matchesStatus = true;

    if (status === 'Pending') matchesStatus = !task.completed;
    if (status === 'Completed') matchesStatus = task.completed;
    if (status === 'High Priority') matchesStatus = task.priority === 'High';

    return matchesCategory && matchesSearch && matchesStatus;
  });

  return (
    <div className="planning-page bg-[#fff9fb] text-ink">

      <main id="planning" className="mx-auto max-w-7xl space-y-8 px-5 py-8">
        <PlanningTitle onAddClick={() => setShowForm(true)} />
        <ProgressOverview tasks={tasks} />
        {showForm && <AddNewTask onAdd={handleAddTask} onClose={() => setShowForm(false)} />}
        <TaskFilters category={category} setCategory={setCategory} status={status} setStatus={setStatus} search={search} setSearch={setSearch} />
        {error && <div className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{error} <button onClick={() => { setLoading(true); setRetry(retry + 1); }} className="ml-2 underline">Try again</button></div>}
        {loading ? <p className="rounded-xl bg-white p-8 text-center text-sm text-gray-500">Loading tasks...</p> : <TaskList tasks={filteredTasks} onToggle={handleToggleTask} onDelete={handleDeleteTask} />}
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-gray-500"><p>♧ Tip: Complete high-priority design approvals before reaching the 90-day countdown mark.</p><button onClick={() => setShowForm(true)} className="font-semibold text-wine">＋ Quick add task below</button></div>
        <BottomCards />
      </main>

    </div>
  );
}

export default PlanningTools;
