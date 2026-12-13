import { useState } from 'react';

 function AddTaskForm({ onAdd, onClose }) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Venue & Ceremony');
  const [priority, setPriority] = useState('Medium');

  function handleSubmit(event) {
    event.preventDefault();
    if (title.trim() === '') return;
    onAdd({
      title: title,
      description: 'New wedding planning task.',
      category: category,
      timeline: 'To be decided',
      dueText: 'Upcoming',
      assigned: 'C',
      priority: priority,
      completed: false
    });
    setTitle('');
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl border border-rose-100 bg-white p-5 shadow-sm">
      <div className="mb-4 flex items-center justify-between"><h2 className="font-serif text-xl text-ink">Add a new task</h2><button type="button" onClick={onClose} className="text-gray-400">✕</button></div>
      <div className="grid gap-3 md:grid-cols-3">
        <input value={title} onChange={(event) => setTitle(event.target.value)} placeholder="Task name" className="rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none focus:border-rose md:col-span-1" />
        <select value={category} onChange={(event) => setCategory(event.target.value)} className="rounded-lg border border-gray-200 px-3 py-2 text-sm"><option>Venue & Ceremony</option><option>Photography & Video</option><option>Invitations & Paper</option><option>Floral & Decoration</option><option>Catering & Bar</option><option>Attire & Rings</option></select>
        <select value={priority} onChange={(event) => setPriority(event.target.value)} className="rounded-lg border border-gray-200 px-3 py-2 text-sm"><option>Low</option><option>Medium</option><option>High</option></select>
      </div>
      <div className="mt-4 flex gap-2"><button type="submit" className="rounded-full bg-wine px-5 py-2 text-sm text-white">Save task</button><button type="button" onClick={onClose} className="rounded-full bg-gray-100 px-5 py-2 text-sm text-gray-600">Cancel</button></div>
    </form>
  );
}
export default AddTaskForm;
