import { motion } from 'framer-motion';

const LockIcon = () => (
  <svg className="w-8 h-8" fill="none" stroke="#000" strokeWidth="3" strokeLinecap="square" viewBox="0 0 24 24">
    <rect x="3" y="11" width="18" height="11" />
    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
  </svg>
);
const SearchIcon = () => (
  <svg className="w-8 h-8" fill="none" stroke="#000" strokeWidth="3" strokeLinecap="square" viewBox="0 0 24 24">
    <circle cx="11" cy="11" r="8" />
    <path d="m21 21-4.35-4.35" />
  </svg>
);
const GiftIcon = () => (
  <svg className="w-8 h-8" fill="none" stroke="#000" strokeWidth="3" strokeLinecap="square" viewBox="0 0 24 24">
    <polyline points="20 12 20 22 4 22 4 12" />
    <rect x="2" y="7" width="20" height="5" />
    <path d="M12 22V7m0 0H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7zm0 0h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z" />
  </svg>
);

const steps = [
  { n: '01', bg: 'bg-neo-secondary', textColor: 'text-black', icon: <LockIcon />, title: 'Connect Your Wallet', body: 'Link MetaMask, Coinbase, or any Web3 wallet. Zero KYC. No sign-ups. Your keys, your art, your chain.', offset: '' },
  { n: '02', bg: 'bg-neo-accent', textColor: 'text-white', icon: <SearchIcon />, title: 'Browse & Bid', body: 'Discover drops from the most radical digital artists. Place bids, buy instantly, or make offers. Fast. Brutal. Transparent.', offset: 'md:mt-8' },
  { n: '03', bg: 'bg-neo-muted', textColor: 'text-black', icon: <GiftIcon />, title: 'Own & Trade', body: 'Your NFT, your rules. Display it, sell it, keep it forever. On-chain provenance. Unbreakable ownership. No exceptions.', offset: '' },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-neo-muted border-b-4 border-black py-20 md:py-28" aria-label="How it works">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="inline-block bg-neo-accent border-4 border-black px-4 py-2 shadow-neo-sm mb-4 -rotate-1">
            <span className="font-black text-xs uppercase tracking-[0.2em] text-white">Simple. Raw. Fast.</span>
          </div>
          <h2 className="font-black text-5xl sm:text-6xl md:text-7xl uppercase tracking-tighter leading-none">
            HOW IT<br />
            <span className="text-stroke-black">WORKS</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((s, i) => (
            <motion.div
              key={s.n}
              className={`card-lift border-4 border-black shadow-neo bg-white relative overflow-hidden ${s.offset}`}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
            >
              <div className={`${s.bg} border-b-4 border-black p-6 flex items-center gap-4`}>
                <span className={`font-black text-6xl leading-none ${s.textColor}`}>{s.n}</span>
                <div className="border-4 border-black bg-white p-3 shadow-neo-sm shrink-0">{s.icon}</div>
              </div>
              <div className="p-6">
                <h3 className="font-black text-2xl uppercase tracking-tight mb-3">{s.title}</h3>
                <p className="font-bold text-base leading-relaxed">{s.body}</p>
              </div>
              <div className="absolute bottom-3 right-4 font-black text-9xl text-black/[0.04] leading-none pointer-events-none select-none">
                {i + 1}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="btn-push bg-black border-4 border-black px-10 py-4 font-black uppercase text-base tracking-wide shadow-neo-wh text-neo-secondary hover:bg-gray-900 transition-colors duration-100">
            <span className="flex items-center gap-3">
              Start Now — It's Free
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
                <path strokeLinecap="square" d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
