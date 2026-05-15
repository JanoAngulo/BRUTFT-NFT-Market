import { motion } from 'framer-motion';
import { nfts } from '../data/nfts';
import NFTCard from './NFTCard';

export default function Trending() {
  return (
    <section id="trending" className="bg-neo-bg bg-grid py-20 md:py-28" aria-label="Trending NFTs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-6"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div>
            <div className="inline-block bg-neo-muted border-4 border-black px-3 py-1 shadow-neo-sm mb-3 rotate-1">
              <span className="font-black text-xs uppercase tracking-[0.2em]">Featured</span>
            </div>
            <h2 className="font-black text-5xl sm:text-6xl md:text-7xl uppercase tracking-tighter leading-none">
              TRENDING<br />
              <span className="text-stroke-black">NOW</span>
            </h2>
          </div>
          <a
            href="#"
            className="btn-push inline-flex items-center gap-2 bg-white border-4 border-black px-6 py-3 font-bold uppercase text-sm tracking-wide shadow-neo hover:bg-neo-secondary transition-colors duration-100 self-start sm:self-auto"
          >
            View All
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
              <path strokeLinecap="square" d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {nfts.map((n, i) => (
            <NFTCard key={n.id} nft={n} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
