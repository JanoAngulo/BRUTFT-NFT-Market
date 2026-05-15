const items = [
  'Void Architect #01 — 2.4 ETH ↑',
  'Pixel Punk #888 — 1.8 ETH ↑',
  'Neon Glyph #042 — 0.9 ETH ↑',
  'Digital Rave #007 — 3.1 ETH ↑',
  'Brutalist Form #333 — 1.2 ETH ↑',
  'Ink Specter #099 — 4.7 ETH ↑',
  'Chrome Void #201 — 5.5 ETH ↑',
];

function Row() {
  return (
    <div className="flex items-center whitespace-nowrap">
      <span className="font-black uppercase tracking-[0.2em] px-10">★ SELLING NOW</span>
      {items.map((t, i) => (
        <span key={i} className="contents">
          <span className="font-bold uppercase px-8">{t}</span>
          <span className="font-black uppercase px-6">★</span>
        </span>
      ))}
    </div>
  );
}

export default function Marquee() {
  return (
    <section className="bg-neo-secondary border-b-4 border-black py-4 marquee-wrapper" aria-label="Live market ticker">
      <div className="marquee-track" aria-hidden="true">
        <Row />
        <Row />
      </div>
    </section>
  );
}
