 function GuestsHeading({ onAddGuest, onExport }) {
  return (
    <section className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
      <div>
        <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-rose-600">
          Atelier orchestration suite · Clara & Julian wedding
        </p>
        <h1 className="font-serif text-4xl text-ink sm:text-5xl">Guest List & RSVP</h1>
        <p className="mt-2 max-w-xl text-sm text-stone-500">
          Every guest, every response, and every little detail in one beautiful place.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          onClick={onExport}
          className="rounded-full border border-rose-200 bg-white px-4 py-2 text-xs font-semibold text-rose-700 hover:bg-rose-50"
        >
          ↓ Export Guest List
        </button>
        <button
          onClick={onAddGuest}
          className="rounded-full bg-rose-600 px-5 py-2.5 text-xs font-semibold text-white shadow-sm hover:bg-rose-700"
        >
          + Add New Guest
        </button>
      </div>
    </section>
  );
}
export default GuestsHeading;