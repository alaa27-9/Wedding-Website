function GuestSeating({ seating }) {
  if (!seating) return null;
  const percentage = Math.round((seating.seated / seating.totalGuests) * 100);

  return (
    <section className="rounded-xl bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between"><div><h2 className="text-lg font-semibold">♧ Guest & Seating Atelier</h2><p className="text-xs text-gray-500">Dietary allocations & table arrangements</p></div><a href="/guests-list" className="text-xs text-[#8c5b6e]">Manage</a></div>
      <div className="mt-5 flex justify-between text-sm"><strong>{seating.tables} Banquet Tables</strong><span className="text-xs text-gray-500">{seating.seated} of {seating.totalGuests} Seated ({percentage}%)</span></div>
      <div className="mt-2 h-2 rounded-full bg-gray-200"><div className="h-2 rounded-full bg-[#895b6d]" style={{ width: `${percentage}%` }}></div></div>
      <p className="mt-2 rounded-lg bg-[#fff5f9] p-3 text-xs text-gray-500">Tables 1–8 fully coordinated with place cards. Tables 9–14 open.</p>
      <h3 className="mb-2 mt-5 text-[10px] font-semibold uppercase tracking-widest text-gray-500">Dietary & Special Considerations</h3>
      <div className="grid grid-cols-2 gap-2">
        {seating.dietary.map((item) => <div key={item.name} className="flex justify-between rounded-lg bg-[#fff7fa] p-3 text-xs"><span>{item.name}</span><strong>{item.count}</strong></div>)}
      </div>
      <button className="mt-5 w-full rounded-lg bg-[#f8edf2] px-3 py-3 text-[10px] font-semibold uppercase tracking-wide text-[#795564]">Open Interactive Floorplan Visualizer</button>
    </section>
  );
}
export default GuestSeating;
