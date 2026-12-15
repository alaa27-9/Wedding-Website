import { useState } from 'react';

 function PriorityTasks({ tasks, onToggleTask, onAddTask }) {
  const [newTitle, setNewTitle] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (newTitle.trim() === '') return;
    await onAddTask(newTitle);
    setNewTitle('');
  };

  return (
    <section id="tasks" className="rounded-xl bg-white p-5 shadow-sm">
      <div className="mb-4 flex items-center justify-between gap-2">
        <div><h2 className="text-lg font-semibold">☷ Priority Atelier Tasks</h2><p className="text-xs text-gray-500">High-importance items for Clara & Julian this week</p></div>
        <a href="/planning-tools" className="text-xs text-[#8c5b6e]">View All ({tasks.length}) →</a>
      </div>
      <div className="space-y-3">
        {tasks.map((task) => (
          <div key={task.id} className="flex gap-3 rounded-lg bg-[#fff5f9] p-3">
            <input type="checkbox" checked={task.done} onChange={() => onToggleTask(task)} className="mt-1 h-4 w-4 accent-[#895b6d]" />
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap justify-between gap-2">
                <p className={`text-sm font-semibold ${task.done ? 'text-gray-400 line-through' : ''}`}>{task.title}</p>
                <span className="rounded-full bg-rose-100 px-2 py-1 text-[9px] uppercase text-[#8a586b]">{task.due}</span>
              </div>
              <p className="mt-1 text-xs text-gray-500">{task.description}</p>
              <p className="mt-2 text-[10px] text-gray-500">♙ {task.assigned}</p>
            </div>
          </div>
        ))}
      </div>
      <form onSubmit={handleSubmit} className="mt-4 flex flex-col gap-2 sm:flex-row">
        <input value={newTitle} onChange={(event) => setNewTitle(event.target.value)} placeholder="Write a new planning task..." className="min-w-0 flex-1 rounded-lg border border-rose-100 px-3 py-2 text-sm outline-none focus:border-rose-300" />
        <button type="submit" className="rounded-lg bg-[#895b6d] px-4 py-2 text-xs text-white">＋ Add Task</button>
      </form>
    </section>
  );
}
export default PriorityTasks;
