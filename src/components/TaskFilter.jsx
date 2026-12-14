
const categories = ['All Tasks', 'Venue & Ceremony', 'Photography & Video', 'Invitations & Paper', 'Floral & Decoration', 'Catering & Bar', 'Attire & Rings'];

 function TaskFilters({ category, setCategory, status, setStatus, search, setSearch }) {
  return (
    <section className="space-y-4">
      <div className="flex gap-2 overflow-x-auto pb-2">
        {categories.map((item) => (
          <button key={item} onClick={() => setCategory(item)} className={`whitespace-nowrap rounded-full px-4 py-2 text-xs ${category === item ? 'bg-wine text-white' : 'bg-white text-gray-600 hover:bg-blush'}`}>
            {item}{item === 'All Tasks' ? ' (62)' : ''}
          </button>
        ))}
      </div>
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div className="flex flex-wrap items-center gap-4 text-xs">
          <span className="font-semibold uppercase text-gray-400">Status:</span>
          {['All', 'Pending', 'Completed', 'High Priority'].map((item) => (
            <button key={item} onClick={() => setStatus(item)} className={status === item ? 'font-bold text-wine' : 'text-gray-500'}>{item}</button>
          ))}
        </div>
        <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="⌕  Search tasks or vendors..." className="w-full rounded-full border border-rose-100 bg-white px-4 py-2 text-sm outline-none focus:border-rose sm:w-72" />
      </div>
    </section>
  );
}
export default TaskFilters;
