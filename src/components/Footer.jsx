const cols = [
  {
    title: 'Marketplace',
    hover: 'hover:bg-neo-accent',
    items: [
      ['Explore All', '#'],
      ['Live Auctions', '#'],
      ['Buy Now', '#'],
      ['New Drops', '#'],
      ['Trending', '#trending'],
    ],
  },
  {
    title: 'Creators',
    hover: 'hover:bg-neo-secondary',
    items: [
      ['Apply to Create', '#'],
      ['Mint Your NFT', '#'],
      ['Creator Docs', '#'],
      ['Royalties', '#'],
      ['Leaderboard', '#creators'],
    ],
  },
  {
    title: 'Company',
    hover: 'hover:bg-neo-muted',
    items: [
      ['About', '#'],
      ['Blog', '#'],
      ['Careers', '#'],
      ['FAQ', '#faq'],
      ['Terms & Privacy', '#'],
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-neo-bg border-t-8 border-black" aria-label="Site footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          <div>
            <a href="#" className="inline-flex items-center gap-2 mb-5" aria-label="BRUTFT home">
              <div className="bg-neo-accent border-4 border-black px-3 py-1 shadow-neo-sm btn-push">
                <span className="font-black text-xl uppercase tracking-tight">BRUT</span>
                <span className="font-black text-xl uppercase tracking-tight text-white" style={{ textShadow: '2px 2px 0 #000' }}>FT</span>
              </div>
            </a>
            <p className="font-bold text-base leading-relaxed mb-6">
              The only NFT marketplace built for punks, rebels, and true digital artists. Raw. Honest. Ours.
            </p>
            <div className="flex gap-3">
              <a href="#" className="btn-push border-4 border-black p-2 bg-white shadow-neo-sm hover:bg-neo-secondary transition-colors duration-100" aria-label="X / Twitter">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path d="M4 4l16 16M4 20L20 4" />
                </svg>
              </a>
              <a href="#" className="btn-push border-4 border-black p-2 bg-white shadow-neo-sm hover:bg-neo-muted transition-colors duration-100" aria-label="Instagram">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <rect x="2" y="2" width="20" height="20" rx="0" />
                  <circle cx="12" cy="12" r="5" />
                  <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" />
                </svg>
              </a>
              <a href="#" className="btn-push border-4 border-black p-2 bg-white shadow-neo-sm hover:bg-neo-accent hover:text-white transition-colors duration-100" aria-label="Discord">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
                </svg>
              </a>
            </div>
          </div>

          {cols.map((c) => (
            <nav key={c.title} aria-label={c.title}>
              <h3 className="font-black text-sm uppercase tracking-[0.2em] mb-5 border-b-4 border-black pb-2">{c.title}</h3>
              <ul className="space-y-3">
                {c.items.map(([label, href]) => (
                  <li key={label}>
                    <a href={href} className={`font-bold text-base uppercase ${c.hover} hover:px-2 transition-all duration-100`}>
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>

      <div className="border-t-4 border-black bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-bold text-xs uppercase tracking-[0.2em] text-neo-secondary">© 2026 BRUTFT — All Rights Reserved</p>
          <div className="flex items-center gap-3">
            <span className="font-bold text-xs uppercase tracking-widest text-white/50">Built on Ethereum</span>
            <div className="w-8 h-8 border-4 border-neo-secondary flex items-center justify-center" aria-label="Ethereum">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="#FFD93D">
                <path d="M12 2L4 12.5L12 16L20 12.5Z" />
                <path d="M12 17.5L4 13L12 22L20 13Z" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
