function formatMoney(value) {
  return '$' + value.toLocaleString('en-US');
}

 function SummaryCards({ summary }) {
  if (!summary) return null;
  const cards = [
    { label: 'Allocated Budget', value: formatMoney(summary.budgetSpent), detail: `of ${formatMoney(summary.budgetTotal)}`, extra: '69.9% Committed' },
    { label: 'Guest Attendance', value: summary.guestConfirmed, detail: `/ ${summary.guestTotal} Guests`, extra: '81% attendance rate recorded' },
    { label: 'Artisan Partners', value: `${summary.vendorsConfirmed} of ${summary.vendorsTotal}`, detail: 'Confirmed', extra: '2 Contracts in active review' },
    { label: 'Next Milestone', value: `${summary.nextMilestoneDays} Days`, detail: 'Remaining', extra: summary.nextMilestoneName },
  ];

  return (
    <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => (
        <article key={card.label} className="rounded-xl border border-rose-50 bg-white p-5 shadow-sm">
          <p className="text-[10px] font-semibold uppercase tracking-widest text-gray-500">{card.label}</p>
          <div className="mt-3 flex items-baseline gap-2">
            <h2 className="text-2xl text-[#47383f]">{card.value}</h2>
            <span className="text-xs text-gray-500">{card.detail}</span>
          </div>
          <p className="mt-3 text-xs text-[#916d7b]">{card.extra}</p>
        </article>
      ))}
    </section>
  );
}
export default SummaryCards;