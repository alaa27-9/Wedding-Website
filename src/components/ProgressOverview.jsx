
 function ProgressOverview({ tasks }) {
  const completed = tasks.filter((task) => task.completed).length;
  const total = tasks.length;
  const percent = total === 0 ? 0 : Math.round((completed / total) * 100);
  const remaining = total - completed;
  const urgent = tasks.filter((task) => task.priority === 'High' && !task.completed).length;

  return (
    <section className="grid gap-5 lg:grid-cols-5">
      <div className="rounded-2xl bg-white p-6 shadow-sm lg:col-span-3">
        <div className="flex items-center justify-between gap-3">
          <p className="text-xs font-semibold uppercase tracking-widest text-wine">Overall preparedness</p>
          <span className="rounded-full bg-blush px-3 py-1 text-xs text-wine">● {percent}% finalized</span>
        </div>
        <p className="mt-4 font-serif text-3xl text-ink"><strong>{completed}</strong><span className="text-gray-400"> of {total} tasks completed</span></p>
        <div className="mt-5 h-2 overflow-hidden rounded-full bg-rose-100">
          <div className="h-full rounded-full bg-wine" style={{ width: `${percent}%` }}> </div>
        </div>
        <div className="mt-2 flex justify-between text-xs text-gray-400"><span>Engagement Kickoff</span><span>Ceremony & Send-Off</span></div>
        <div className="mt-7 grid grid-cols-3 gap-2">
          <div className="rounded-lg bg-blush p-3"><p className="text-xs text-gray-500">Remaining</p><p className="font-semibold text-ink">{remaining} Tasks</p></div>
          <div className="rounded-lg bg-blush p-3"><p className="text-xs text-gray-500">High urgency</p><p className="font-semibold text-wine">{urgent} Actions</p></div>
          <div className="rounded-lg bg-blush p-3"><p className="text-xs text-gray-500">Assigned Clara</p><p className="font-semibold text-ink">24 Done</p></div>
        </div>
      </div>
      <div className="rounded-2xl bg-white p-6 shadow-sm lg:col-span-2">
        <div className="flex items-center justify-between"><p className="text-xs font-semibold uppercase tracking-widest text-wine">Ceremonial phases</p><span className="text-xs text-gray-400">Phase 3 active</span></div>
        <div className="mt-5 space-y-3 text-sm">
          {['9–12 Months', '6–9 Months', '4–6 Months', '2–3 Months', 'Week Of'].map((phase, index) => (
            <div key={phase} className={`flex items-center justify-between rounded-full px-3 py-2 ${index === 2 ? 'bg-blush text-wine' : 'bg-gray-50 text-gray-600'}`}>
              <span>{index < 2 ? '✓' : '◷'} &nbsp;{phase}</span><span className="text-xs">{index < 2 ? 'COMPLETE' : index === 2 ? 'IN PROGRESS · 75%' : 'UPCOMING'}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
export default ProgressOverview;