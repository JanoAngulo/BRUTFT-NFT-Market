import { motion } from 'framer-motion';
import { creators } from '../data/creators';
import CreatorCard from './CreatorCard';

export default function Creators() {
  return (
    <section id="creators" className="bg-neo-secondary border-b-4 border-black py-20 md:py-28" aria-label="Top creators leaderboard">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-6"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="font-black text-5xl sm:text-6xl md:text-7xl uppercase tracking-tighter leading-none">
            TOP<br />
            <span className="text-stroke-black">CREATORS</span>
          </h2>
          <div className="flex items-center gap-3 self-start sm:self-auto">
            <span className="font-bold text-xs uppercase tracking-[0.2em]">All Time Leaderboard</span>
            <div className="spin-slow">
              <svg className="w-10 h-10" viewBox="0 0 24 24" fill="#FF6B6B" stroke="#000" strokeWidth="1.5">
                <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
              </svg>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {creators.map((c, i) => (
            <CreatorCard key={c.handle} creator={c} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
