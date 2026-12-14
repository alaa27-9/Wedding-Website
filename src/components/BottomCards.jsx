
const cards = [
  { title: 'Studio Poppy Lookbook', subtitle: 'FLORAL REFERENCE', text: 'Arch dimensions and bespoke ceramic vessel styling finalized for courtyard entrance.', image: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=800&q=80', footer: '3 SUBTASKS LINKED' },
  { title: 'Letterpress Ensembles', subtitle: 'STATIONERY MOCKUP', text: 'Envelope addressing in handwritten sepia ink scheduled for next week.', image: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=800&q=80', footer: 'PROOFS APPROVED' }
];

function BottomCards() {
  return (
    <section id="inspiration" className="grid gap-5 md:grid-cols-3">
      {cards.map((card) => <article key={card.title} className="overflow-hidden rounded-2xl bg-white shadow-sm">
        <img src={card.image} alt={card.title} className="h-40 w-full object-cover" />
        <div className="p-5"><p className="text-[10px] font-semibold tracking-widest text-wine">{card.subtitle}</p>
        <h3 className="mt-2 font-serif text-xl text-ink">{card.title}</h3>
        <p className="mt-2 text-xs leading-5 text-gray-500">{card.text}</p>
        <p className="mt-4 text-[10px] font-semibold tracking-widest text-wine">{card.footer}&#12288;→</p>
        </div></article>)}
      <article className="flex flex-col justify-between rounded-2xl bg-blush p-6"><div>
        <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-wine text-white">✦</span>
        <h3 className="mt-4 font-serif text-2xl text-ink">Atelier Concierge Note</h3>
        <p className="mt-3 text-sm leading-6 text-gray-600">Your Lake Como caterer requests guest dietary restrictions submissions 30 days prior. We recommend locking RSVP selections by August 10.</p>
        </div><button className="mt-6 rounded-full bg-white px-4 py-3 text-sm text-wine">Chat with Concierge</button></article>
    </section>
  );
}
export default BottomCards;
