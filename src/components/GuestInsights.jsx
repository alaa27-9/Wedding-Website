 function GuestInsights({ guests }) {
  const total = guests.length;
  const confirmed = guests.filter((guest) => guest.status === "Confirmed").length;
  const pending = guests.filter((guest) => guest.status === "Pending").length;
  const declined = guests.filter((guest) => guest.status === "Declined").length;
  const percent = total === 0 ? 0 : Math.round((confirmed / total) * 100);

  return (
    <aside className="rounded-2xl border border-rose-100 bg-white p-5 shadow-[0_5px_25px_rgba(120,70,90,0.04)]">
      <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-rose-500">At a glance</p>
      <h2 className="mt-2 font-serif text-2xl">RSVP overview</h2>

      <div className="mt-5 flex items-end justify-between">
        <div>
          <p className="font-serif text-4xl text-ink">{percent}%</p>
          <p className="text-xs text-stone-400">Confirmation rate</p>
        </div>
        <p className="text-xs text-stone-500">{confirmed} of {total} guests</p>
      </div>

      <div className="mt-3 h-2 overflow-hidden rounded-full bg-rose-100">
        <div className="h-full rounded-full bg-rose-600" style={{ width: `${percent}%` }}></div>
      </div>

      <div className="mt-6 space-y-3">
        <div className="flex justify-between text-sm"><span className="text-stone-500">Confirmed</span><strong>{confirmed}</strong></div>
        <div className="flex justify-between text-sm"><span className="text-stone-500">Awaiting reply</span><strong>{pending}</strong></div>
        <div className="flex justify-between text-sm"><span className="text-stone-500">Declined</span><strong>{declined}</strong></div>
      </div>

      <div className="mt-6 rounded-xl bg-rose-50 p-4">
        <p className="text-xs font-semibold text-rose-800">A little planning note</p>
        <p className="mt-1 text-xs leading-5 text-rose-700/80">
          Check in with guests marked as pending before you confirm the final seating plan.
        </p>
      </div>
    </aside>
  );
}
export default GuestInsights;
