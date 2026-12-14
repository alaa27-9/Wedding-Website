function ContractOverview({ vendors }) {
  const signed = vendors.filter((vendor) => vendor.contract === "Signed").length;
  const pending = vendors.filter((vendor) => vendor.contract === "Pending").length;
  const totalValue = vendors.reduce((sum, vendor) => sum + Number(vendor.price || 0), 0);

  return (
    <section className="rounded-2xl border border-rose-100 bg-white p-6 shadow-[0_5px_25px_rgba(120,70,90,0.04)]">
      <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-rose-500">The details that matter</p>
      <h2 className="mt-2 font-serif text-2xl">Contract & Budget Overview</h2>

      <div className="mt-5 grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl bg-rose-50/70 p-4">
          <p className="text-xs text-stone-500">Signed contracts</p>
          <p className="mt-2 font-serif text-3xl text-ink">{signed}</p>
        </div>
        <div className="rounded-xl bg-rose-50/70 p-4">
          <p className="text-xs text-stone-500">Awaiting signature</p>
          <p className="mt-2 font-serif text-3xl text-ink">{pending}</p>
        </div>
        <div className="rounded-xl bg-rose-50/70 p-4">
          <p className="text-xs text-stone-500">Total estimated value</p>
          <p className="mt-2 font-serif text-3xl text-ink">${totalValue.toLocaleString()}</p>
        </div>
      </div>
      <p className="mt-4 text-xs leading-5 text-stone-400">
        Figures are calculated from the vendors currently listed. Keep contract details updated as you confirm each partner.
      </p>
    </section>
  );
}
export default ContractOverview;