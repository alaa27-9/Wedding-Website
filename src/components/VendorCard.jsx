function StatusBadge({ status }) {
  let style = "bg-amber-50 text-amber-700";
  if (status === "Confirmed") style = "bg-emerald-50 text-emerald-700";
  if (status === "Contacted") style = "bg-sky-50 text-sky-700";

  return <span className={`rounded-full px-3 py-1 text-[10px] font-semibold ${style}`}>{status}</span>;
}

 function VendorCard({ vendor, onEdit, onDelete }) {
  return (
    <article className="rounded-2xl border border-rose-100 bg-white p-5 shadow-[0_5px_25px_rgba(120,70,90,0.04)] transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-rose-50 font-serif text-xl text-rose-600">
            {vendor.category.charAt(0)}
          </div>
          <div>
            <h3 className="font-serif text-xl text-ink">{vendor.name}</h3>
            <p className="mt-1 text-xs text-stone-400">{vendor.category}</p>
          </div>
        </div>
        <StatusBadge status={vendor.status} />
      </div>

      <div className="mt-5 space-y-2 border-t border-rose-50 pt-4 text-xs text-stone-500">
        <p><span className="text-stone-400">Contact:</span> {vendor.contact || "Not added"}</p>
        <p><span className="text-stone-400">Email:</span> {vendor.email || "Not added"}</p>
        <p><span className="text-stone-400">Contract:</span> {vendor.contract}</p>
      </div>

      <div className="mt-5 flex items-end justify-between border-t border-rose-50 pt-4">
        <div>
          <p className="text-[10px] uppercase tracking-wider text-stone-400">Estimated price</p>
          <p className="mt-1 font-serif text-2xl text-ink">${Number(vendor.price).toLocaleString()}</p>
        </div>
        <div className="text-right">
          <p className="text-[10px] uppercase tracking-wider text-stone-400">Rating</p>
          <p className="mt-1 text-sm text-rose-600">{vendor.rating ? `★ ${vendor.rating}/5` : "Not rated"}</p>
        </div>
      </div>

      {vendor.notes && <p className="mt-4 rounded-xl bg-rose-50/70 p-3 text-xs leading-5 text-stone-500">{vendor.notes}</p>}

      <div className="mt-5 flex gap-2">
        <button onClick={() => onEdit(vendor)}
          className="flex-1 rounded-full border border-rose-200 px-4 py-2 text-xs font-semibold text-rose-700 hover:bg-rose-50">
          Edit details
        </button>
        <button onClick={() => onDelete(vendor.id)}
          className="rounded-full border border-stone-200 px-4 py-2 text-xs text-stone-500 hover:border-rose-200 hover:text-rose-600">
          Delete
        </button>
      </div>
    </article>
  );
}
export default VendorCard;