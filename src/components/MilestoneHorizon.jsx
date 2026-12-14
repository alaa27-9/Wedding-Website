function MilestoneHorizon({ milestones }) {
  return (
    <section className="rounded-xl bg-white p-5 shadow-sm">
      <div className="mb-5 flex items-center justify-between"><div><h2 className="text-lg font-semibold">▤ 30-Day Chronological Milestone Horizon</h2><p className="text-xs text-gray-500">Your upcoming planning milestones mapped to October 18</p></div><button className="text-xs text-[#8c5b6e]">＋ Add Event</button></div>
      <div className="space-y-4 border-l-2 border-rose-100 pl-4">
        {milestones.map((item) => <article key={item.id} className="relative rounded-lg bg-[#fff5f9] p-3">
          <span className="absolute -left-[22px] top-4 h-3 w-3 rounded-full border-2 border-white bg-[#895b6d]"></span>
          <div className="flex flex-wrap justify-between gap-2"><h3 className="text-sm font-semibold">{item.title}</h3><span className="text-[10px] uppercase text-[#8b5d70]">{item.date}</span></div>
          <p className="mt-2 text-xs text-gray-600">{item.description}</p>
          <p className="mt-2 text-[10px] text-gray-500">◷ {item.time}&#12288;⌖ {item.place}</p>
        </article>)}
      </div>
    </section>
  );
}
export default MilestoneHorizon;
