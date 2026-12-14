function SummaryCardGuests({ label, value, note, icon }) {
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

 function SummaryCardsGuests({ guests }) {
  const total = guests.length;
  const confirmed = guests.filter((guest) => guest.status === "Confirmed").length;
  const pending = guests.filter((guest) => guest.status === "Pending").length;
  const declined = guests.filter((guest) => guest.status === "Declined").length;

  return (
    <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <SummaryCard label="Total invited" value={total} note="Guests on your list" icon="♧" />
      <SummaryCard label="Confirmed" value={confirmed} note="Looking forward to celebrating" icon="✓" />
      <SummaryCard label="Awaiting RSVP" value={pending} note="A gentle reminder may help" icon="◷" />
      <SummaryCard label="Declined" value={declined} note="Thank you for letting us know" icon="♡" />
    </section>
  );
}
export default SummaryCardsGuests;