 function VendorContacts({ vendors }) {
  return (
    <section id="vendors" className="rounded-xl bg-white p-5 shadow-sm">
      <div className="mb-4 flex items-center justify-between"><div><h2 className="text-lg font-semibold">▣ Vendor Key Contacts</h2><p className="text-xs text-gray-500">Instant concierge connection</p></div><a href="/vendors" className="text-xs text-[#8c5b6e]">Directory (9)</a></div>
      <div className="space-y-3">
        {vendors.map((vendor) => <article key={vendor.id} className="flex items-center gap-3 rounded-lg bg-[#fff5f9] p-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#e7d2dc] text-xs font-semibold text-[#795564]">{vendor.initials}</div>
          <div className="min-w-0 flex-1"><h3 className="text-sm font-semibold">{vendor.name}</h3><p className="text-[10px] text-gray-500">{vendor.role}</p><p className="mt-1 text-[9px] uppercase tracking-wide text-[#8d6577]">{vendor.status}</p></div>
          <button aria-label={`Email ${vendor.name}`} className="rounded-full bg-white px-2 py-1 text-xs">✉</button><button aria-label={`Call ${vendor.name}`} className="rounded-full bg-white px-2 py-1 text-xs">☎</button>
        </article>)}
      </div>
      <div className="mt-5 flex justify-between gap-2 text-[10px] text-gray-500"><span>2 pending responses from floristry</span><button className="text-[#8c5b6e]">Message All (Team Thread)</button></div>
    </section>
  );
}
export default VendorContacts;
