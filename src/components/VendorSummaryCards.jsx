function SummaryCard({ label, value, note, icon }) {
  return (
    <div className="rounded-2xl border border-rose-100 bg-white p-5 shadow-[0_5px_25px_rgba(120,70,90,0.04)]">
      <div className="flex items-center justify-between">
        <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-stone-400">{label}</p>
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-rose-50 text-rose-600">{icon}</span>
      </div>
      <p className="mt-4 font-serif text-3xl text-ink">{value}</p>
      <p className="mt-1 text-xs text-stone-500">{note}</p>
    </div>
  );
}

 function VendorSummaryCards({ vendors }) {
  const total = vendors.length;
  const confirmed = vendors.filter((vendor) => vendor.status === "Confirmed").length;
  const reviewing = vendors.filter((vendor) => vendor.status === "Reviewing").length;
  const signed = vendors.filter((vendor) => vendor.contract === "Signed").length;

  return (
    <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <SummaryCard label="Total vendors" value={total} note="Across all service categories" icon="♧" />
      <SummaryCard label="Confirmed" value={confirmed} note="Ready to make magic" icon="✓" />
      <SummaryCard label="In review" value={reviewing} note="Awaiting your decision" icon="◷" />
      <SummaryCard label="Contracts signed" value={signed} note="Officially secured partners" icon="♡" />
    </section>
  );
}
export default VendorSummaryCards;