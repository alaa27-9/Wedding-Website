function ConciergeWisdom({ concierge }) {
  if (!concierge) return null;
  return (
    <aside className="rounded-xl bg-[#f8edf3] p-5 shadow-sm">
      <p className="text-[10px] font-semibold uppercase tracking-widest text-[#936d7d]">✧ Atelier Concierge Wisdom</p>
      <h2 className="mt-3 text-2xl leading-tight">{concierge.title}</h2>
      <p className="mt-3 text-sm leading-6 text-gray-600">{concierge.message}</p>
      <div className="mt-5 flex items-center gap-3"><div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#e4cbd7] text-sm">SV</div><div><p className="text-xs font-semibold">{concierge.author}</p><p className="text-[10px] text-gray-500">{concierge.role}</p></div></div>
      <button className="mt-5 w-full rounded-full bg-[#895b6d] px-4 py-3 text-xs text-white">Chat with Sophie</button>
    </aside>
  );
}
export default ConciergeWisdom;