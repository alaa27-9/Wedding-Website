 function WelcomeSection({ dashboard }) {
  if (!dashboard) return null;

  return (
    <section className="rounded-2xl bg-gradient-to-r from-[#fff1f7] to-[#faedf3] p-6 md:p-9">
      <p className="mb-3 text-[10px] font-semibold uppercase tracking-widest text-[#96717f]">✦ Atelier Dashboard & Private Registry</p>
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
        <div>
          <h1 className="text-3xl text-[#342b30] md:text-4xl">Welcome back, {dashboard.bride} & {dashboard.groom}</h1>
          <p className="mt-2 text-sm text-gray-600">{dashboard.daysUntilWedding} Days Until Your Big Day · {dashboard.weddingDate}</p>
          <p className="mt-2 text-sm italic text-[#8b6876]">{dashboard.venue}</p>
        </div>
        <div className="flex flex-wrap gap-2 text-xs">
          <button className="rounded-full bg-white px-4 py-2">◉ View Website</button>
          <button className="rounded-full bg-white px-4 py-2">↓ Itinerary PDF</button>
          <button className="rounded-full bg-[#875768] px-4 py-2 text-white">↗ Share with Planner</button>
        </div>
      </div>
      <div className="mt-6 rounded-xl bg-white p-4 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-sm font-semibold">▣ Curated Planning Completion</span>
          <span className="text-sm"><strong className="text-xl text-[#8b596d]">{dashboard.completion}%</strong> <span className="text-xs text-gray-500">{dashboard.completedMilestones} of {dashboard.totalMilestones} Key Milestones Accomplished</span></span>
        </div>
        <div className="mt-3 h-2 overflow-hidden rounded-full bg-gray-200">
          <div className="h-full rounded-full bg-[#895b6d]" style={{ width: `${dashboard.completion}%` }}></div>
        </div>
        <div className="mt-3 flex flex-wrap justify-between gap-2 text-[10px] uppercase tracking-wide text-gray-500">
          <span>✓ Vision & Venue Secured</span><span>✓ Core Atelier Vendors</span><span>◉ Tasting & Floristry Run</span><span>○ Seating & Final Rehearsal</span>
        </div>
      </div>
    </section>
  );
}
export default WelcomeSection;