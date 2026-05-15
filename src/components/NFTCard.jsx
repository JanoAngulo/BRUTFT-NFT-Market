import { motion } from 'framer-motion';

export default function NFTCard({ nft, index }) {
  const ctaClass =
    nft.ctaColor === 'secondary'
      ? 'bg-neo-secondary hover:bg-yellow-400'
      : 'bg-neo-accent text-white hover:bg-red-400';

  return (
    <motion.article
      className="card-lift border-4 border-black shadow-neo bg-white"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.1, ease: 'easeOut' }}
    >
      <div className="relative h-64 border-b-4 border-black overflow-hidden">
        {nft.art}
        {nft.badge && (
          <div
            className={`absolute ${nft.badge.pos} ${nft.badge.color} border-4 border-black px-3 py-1 shadow-neo-sm ${nft.badge.rotate}`}
          >
            <span className="font-black text-xs uppercase tracking-widest">{nft.badge.text}</span>
          </div>
        )}
      </div>
      <div className="p-5">
        <h3 className="font-black text-xl uppercase tracking-tight mb-0.5">{nft.name}</h3>
        <p className="font-bold text-xs uppercase tracking-widest text-black/50 mb-4">by @{nft.artist}</p>
        <div className="flex items-end justify-between border-t-4 border-black pt-4">
          <div>
            <div className="font-bold text-[10px] uppercase tracking-widest text-black/40">{nft.label}</div>
            <div className="font-black text-2xl">{nft.bid}</div>
          </div>
          <button
            className={`btn-push ${ctaClass} border-4 border-black px-4 py-2 font-bold uppercase text-xs tracking-wide shadow-neo-sm transition-colors duration-100`}
          >
            {nft.cta}
          </button>
        </div>
      </div>
    </motion.article>
  );
}
