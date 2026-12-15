function money(value) {
  return '$' + value.toLocaleString('en-US');
}

 function BudgetPortfolio({ items }) {
  return (
    <section className="rounded-xl bg-white p-5 shadow-sm">
      <div className="mb-5 flex items-center justify-between"><div><h2 className="text-lg font-semibold">▥ Budget Expenditure Portfolio</h2><p className="text-xs text-gray-500">Allocated categories vs committed deposits</p></div><a href="/budget-tracker" className="text-xs text-[#8c5b6e]">Open Ledger</a></div>
      <div className="space-y-4">
        {items.map((item) => {
          const percent = Math.min((item.spent / item.total) * 100, 100);
          return <div key={item.name}>
            <div className="flex flex-wrap justify-between gap-1 text-xs"><span>{item.name}</span><strong>{money(item.spent)} / {money(item.total)}</strong></div>
            <div className="mt-2 h-2 rounded-full bg-gray-200"><div className="h-2 rounded-full bg-[#9b7182]" style={{ width: `${percent}%` }}></div></div>
            <p className="mt-1 text-[10px] text-gray-500">{item.note}</p>
          </div>;
        })}
      </div>
      <div className="mt-5 rounded-lg bg-[#fff3f8] p-3 text-xs">▣ Contingency Reserve: <strong>$5,000</strong><span className="float-right text-gray-500">Safe buffer intact (+9.1%)</span></div>
    </section>
  );
}
export default BudgetPortfolio;
