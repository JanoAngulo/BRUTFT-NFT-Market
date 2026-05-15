import { motion } from 'framer-motion';

const stat = (val, label, bg, extra = '') => (
  <div className={`px-4 sm:px-5 py-4 ${extra} ${bg}`}>
    <div className="font-black text-xl sm:text-2xl md:text-3xl leading-none">{val}</div>
    <div className="font-bold text-[10px] sm:text-xs uppercase tracking-widest mt-1 text-black/60">{label}</div>
  </div>
);

export default function Hero() {
  return (
    <section className="bg-neo-bg bg-halftone relative overflow-hidden" aria-label="Hero">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-16 items-center">
          <motion.div
            className="lg:col-span-3 relative z-10"
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <div className="badge-bounce inline-flex items-center gap-2 bg-neo-secondary border-4 border-black px-4 py-2 shadow-neo-sm mb-6">
              <span className="block w-2.5 h-2.5 rounded-full bg-neo-accent border-2 border-black" />
              <span className="font-black text-xs uppercase tracking-[0.2em]">Season 03 — Live Now</span>
            </div>

            <h1 className="font-black uppercase leading-none mb-6">
              <span className="block text-[2.75rem] xs:text-5xl sm:text-7xl lg:text-8xl xl:text-9xl tracking-tighter text-stroke-black">OWN THE</span>
              <span className="block text-[2.75rem] xs:text-5xl sm:text-7xl lg:text-8xl xl:text-9xl tracking-tighter text-black">FUTURE</span>
              <span
                className="inline-block text-2xl xs:text-3xl sm:text-5xl lg:text-5xl xl:text-6xl tracking-tight bg-neo-accent border-4 border-black px-3 sm:px-4 py-1 shadow-neo -rotate-1 mt-2 text-white max-w-full break-words"
                style={{ textShadow: '3px 3px 0 #000' }}
              >
                BUY. SELL. COLLECT.
              </span>
            </h1>

            <p className="font-bold text-lg sm:text-xl leading-relaxed max-w-lg mb-8 bg-neo-bg/90 border-4 border-black p-4 shadow-neo-sm">
              The <strong>most punk</strong> NFT marketplace on the chain. No corporate polish. No smooth talk. Just raw digital art, bold creators, and real on-chain ownership.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <a
                href="#trending"
                className="btn-push inline-flex items-center justify-center gap-2 bg-neo-accent border-4 border-black px-8 py-4 font-black uppercase text-base tracking-wide shadow-neo text-white hover:bg-red-400 transition-colors duration-100 w-full sm:w-auto"
              >
                Explore Drops
                <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
                  <path strokeLinecap="square" d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </a>
              <button className="btn-push bg-white border-4 border-black px-8 py-4 font-black uppercase text-base tracking-wide shadow-neo hover:bg-neo-muted transition-colors duration-100 w-full sm:w-auto">
                Create &amp; Sell
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 border-4 border-black shadow-neo">
              {stat('12K+', 'Artists', 'bg-white', 'border-r-4 border-black')}
              {stat('$2.4M', 'Volume', 'bg-neo-secondary', 'sm:border-r-4 border-black')}
              {stat('50K+', 'NFTs', 'bg-white', 'border-r-4 border-t-4 sm:border-t-0 border-black')}
              {stat('8.9K', 'Collectors', 'bg-neo-muted', 'border-t-4 sm:border-t-0 border-black')}
            </div>
          </motion.div>

          <motion.div
            className="lg:col-span-2 relative h-[400px] md:h-[480px] flex items-center justify-center"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: 'easeOut' }}
            aria-hidden="true"
          >
            <div className="absolute z-0 w-56 sm:w-64 h-80 sm:h-96 border-4 border-black bg-neo-muted rotate-6 shadow-neo-lg left-1/2 top-1/2 -translate-x-[60%] -translate-y-[55%]" />

            <div className="absolute top-2 left-6 spin-slow">
              <svg className="w-14 h-14" viewBox="0 0 24 24" fill="#FFD93D" stroke="#000" strokeWidth="1.5">
                <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
              </svg>
            </div>

            <div className="absolute top-8 right-6 w-20 h-20 bg-neo-secondary border-4 border-black shadow-neo rotate-12" />
            <div className="absolute bottom-20 left-2 w-14 h-14 bg-neo-accent border-4 border-black shadow-neo-sm" style={{ transform: 'rotate(-8deg)' }} />

            <motion.div
              whileHover={{ y: -8, rotate: 0 }}
              className="relative border-4 border-black shadow-neo-xl bg-white w-56 sm:w-64 z-10 -rotate-2"
            >
              <div className="relative h-52 sm:h-60 border-b-4 border-black overflow-hidden">
                <svg className="w-full h-full" viewBox="0 0 256 240">
                  <rect width="256" height="240" fill="#FF6B6B" />
                  <circle cx="128" cy="95" r="62" fill="#FFD93D" stroke="#000" strokeWidth="6" />
                  <rect x="76" y="128" width="104" height="78" fill="#C4B5FD" stroke="#000" strokeWidth="6" />
                  <polygon points="128,33 164,80 92,80" fill="#000" />
                  <circle cx="128" cy="95" r="22" fill="#000" />
                  <circle cx="128" cy="95" r="11" fill="#FF6B6B" />
                  <rect x="0" y="174" width="256" height="4" fill="#000" />
                  <text x="128" y="218" textAnchor="middle" fontFamily="monospace" fontSize="15" fontWeight="900" fill="#000">#0001</text>
                </svg>
                <div className="absolute top-3 left-3 bg-neo-accent border-4 border-black px-2 py-0.5 shadow-neo-sm rotate-3">
                  <span className="font-black text-xs uppercase tracking-widest text-white">HOT</span>
                </div>
              </div>
              <div className="p-4">
                <div className="font-black text-base uppercase tracking-tight truncate">Void Architect #01</div>
                <div className="font-bold text-xs uppercase tracking-widest text-black/50 mb-3">by @DECKR</div>
                <div className="flex items-end justify-between">
                  <div>
                    <div className="font-bold text-[10px] uppercase tracking-widest text-black/50">Current Bid</div>
                    <div className="font-black text-xl">2.4 ETH</div>
                  </div>
                  <button className="btn-push bg-neo-secondary border-4 border-black px-3 py-1.5 font-bold uppercase text-xs tracking-wide shadow-neo-sm hover:bg-yellow-400 transition-colors duration-100">
                    Bid
                  </button>
                </div>
              </div>
            </motion.div>

            <div className="absolute bottom-10 right-2 lg:-right-2 bg-black border-4 border-black px-4 py-2 shadow-neo-wh-sm rotate-3 z-20">
              <span className="font-black text-xs uppercase tracking-widest text-neo-secondary">● LIVE AUCTION</span>
            </div>
          </motion.div>
        </div>
      </div>
      <div className="h-3 bg-black border-t-4 border-black" />
    </section>
  );
}
