 function TaskList({ tasks, onToggle, onDelete }) {
  if (tasks.length === 0) {
    return <div className="rounded-xl bg-white p-10 text-center text-sm text-gray-500">No tasks found. Try another filter or add a new task.</div>;
  }

  return (
    <div className="overflow-x-auto rounded-xl bg-white shadow-sm">
      <table className="w-full min-w-[850px] border-collapse text-left">
        <thead className="bg-gray-50 text-xs uppercase tracking-wide text-gray-500">
          <tr><th className="px-5 py-4">Task & Specification</th><th className="px-4 py-4">Category</th><th className="px-4 py-4">Timeline / Due date</th><th className="px-4 py-4">Assigned</th><th className="px-4 py-4">Actions</th></tr>
        </thead>
        <tbody>
          {tasks.map((task) => (
            <tr key={task.id} className="border-t border-gray-100 hover:bg-rose-50/30">
              <td className="px-5 py-4">
                <div className="flex items-start gap-3">
                  <button onClick={() => onToggle(task)} aria-label="Toggle task completion" className={`mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border text-xs ${task.completed ? 'border-wine bg-wine text-white' : 'border-gray-200 text-transparent'}`}>✓</button>
                  <div><p className={`text-sm font-medium text-ink ${task.completed ? 'line-through opacity-50' : ''}`}>{task.title}</p><p className="mt-1 max-w-md text-xs text-gray-400">{task.description}</p><span className={`mt-2 inline-block rounded-full px-2 py-1 text-[10px] uppercase ${task.priority === 'High' ? 'bg-rose-100 text-wine' : 'bg-gray-100 text-gray-500'}`}>{task.priority}</span></div>
                </div>
              </td>
              <td className="px-4 py-4"><span className="rounded-full bg-blush px-3 py-1 text-xs text-wine">{task.category}</span></td>
              <td className="px-4 py-4"><p className={`text-xs ${task.dueText.includes('Overdue') ? 'font-semibold text-red-600' : 'text-gray-600'}`}>{task.completed ? '✓ ' : '◷ '}{task.dueText}</p><p className="mt-1 text-[11px] text-gray-400">{task.timeline}</p></td>
              <td className="px-4 py-4"><span className="flex h-7 w-7 items-center justify-center rounded-full bg-rose-100 text-xs text-wine">{task.assigned}</span></td>
              <td className="px-4 py-4"><div className="flex items-center gap-3 text-gray-500"><button title="Mark complete" onClick={() => onToggle(task)}>✓</button><button title="Delete task" onClick={() => onDelete(task.id)} className="hover:text-red-600">▤</button></div></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
export default TaskList;