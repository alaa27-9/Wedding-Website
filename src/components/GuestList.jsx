function StatusBadge({ status }) {
  let badgeStyle = "bg-amber-50 text-amber-700";

  if (status === "Confirmed") {
    badgeStyle = "bg-emerald-50 text-emerald-700";
  } else if (status === "Declined") {
    badgeStyle = "bg-stone-100 text-stone-500";
  }

  return (
    <span className={`rounded-full px-3 py-1 text-[10px] font-semibold ${badgeStyle}`}>
      {status}
    </span>
  );
}

 function GuestList({ guests, onStatusChange, onDelete }) {
  if (guests.length === 0) {
    return (
      <div className="rounded-2xl border border-rose-100 bg-white p-10 text-center">
        <p className="font-serif text-2xl text-ink">No guests found</p>
        <p className="mt-2 text-sm text-stone-500">Try changing your search or filters.</p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-rose-100 bg-white shadow-[0_5px_25px_rgba(120,70,90,0.04)]">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[760px] text-left">
          <thead className="bg-rose-50/70">
            <tr className="text-[10px] uppercase tracking-[0.12em] text-stone-500">
              <th className="px-5 py-4 font-semibold">Guest name</th>
              <th className="px-4 py-4 font-semibold">Group</th>
              <th className="px-4 py-4 font-semibold">Plus ones</th>
              <th className="px-4 py-4 font-semibold">RSVP status</th>
              <th className="px-4 py-4 font-semibold">Meal</th>
              <th className="px-4 py-4 font-semibold">Table</th>
              <th className="px-4 py-4 font-semibold">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-rose-50">
            {guests.map((guest) => (
              <tr key={guest.id} className="text-sm hover:bg-rose-50/30">
                <td className="px-5 py-4">
                  <p className="font-semibold text-stone-700">{guest.name}</p>
                  <p className="mt-1 text-xs text-stone-400">{guest.email || "No email added"}</p>
                </td>
                <td className="px-4 py-4 text-xs text-stone-500">{guest.group}</td>
                <td className="px-4 py-4 text-xs text-stone-500">{guest.plusOne}</td>
                <td className="px-4 py-4">
                  <select value={guest.status} onChange={(event) => onStatusChange(guest.id, event.target.value)}
                    className="rounded-full border-0 bg-transparent text-xs outline-none focus:ring-1 focus:ring-rose-300">
                    <option>Pending</option>
                    <option>Confirmed</option>
                    <option>Declined</option>
                  </select>
                  <div className="mt-2"><StatusBadge status={guest.status} /></div>
                </td>
                <td className="px-4 py-4 text-xs text-stone-500">{guest.meal}</td>
                <td className="px-4 py-4 text-xs text-stone-500">{guest.table}</td>
                <td className="px-4 py-4">
                  <button onClick={() => onDelete(guest.id)} className="rounded-full px-3 py-1 text-xs text-rose-600 hover:bg-rose-50">
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="border-t border-rose-50 px-5 py-3 text-xs text-stone-400">
        Showing {guests.length} guest(s)
      </div>
    </div>
  );
}
export default GuestList;
