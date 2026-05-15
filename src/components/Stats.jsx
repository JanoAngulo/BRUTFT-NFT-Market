import { motion } from 'framer-motion';

const stats = [
  { val: '12K+', label: 'Verified Artists', color: 'text-neo-secondary', labelColor: 'text-white' },
  { val: '$2.4M', label: 'Total Volume', color: 'text-neo-accent', labelColor: 'text-white' },
  { val: '50K+', label: 'NFTs Minted', color: 'text-neo-muted', labelColor: 'text-white' },
  { val: '8.9K', label: 'Collectors', color: 'text-white', labelColor: 'text-neo-secondary' },
];

export default function Stats() {
  return (
    <section className="bg-black border-y-8 border-black py-20 md:py-28 relative overflow-hidden" aria-label="Platform statistics">
      <div className="bg-halftone-white absolute inset-0 pointer-events-none" />
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none opacity-[0.04]">
        <span className="font-black text-[22vw] uppercase text-white leading-none tracking-tighter">NFT</span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="font-black text-5xl sm:text-6xl md:text-7xl uppercase tracking-tighter text-white leading-none">
            THE NUMBERS<br />
            <span className="text-stroke-yellow">DON'T LIE</span>
          </h2>
        </motion.div>
        <div className="grid grid-cols-2 lg:grid-cols-4 border-4 border-white shadow-neo-wh">
          {stats.map((s, i) => {
            const mobileRight = i % 2 === 0 ? 'border-r-4 border-white' : '';
            const mobileTop = i >= 2 ? 'border-t-4 border-white' : '';
            const lgRight = i < 3 ? 'lg:border-r-4 lg:border-white' : 'lg:border-r-0';
            const lgTop = 'lg:border-t-0';
            return (
            <motion.div
              key={i}
              className={`${mobileRight} ${mobileTop} ${lgRight} ${lgTop} p-6 sm:p-8 md:p-12 text-center`}
              initial={{ opacity: 0, scale: 0.85 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.1 }}
            >
              <div className={`font-black text-4xl sm:text-5xl md:text-6xl lg:text-7xl ${s.color} leading-none mb-2 break-words`}>{s.val}</div>
              <div className={`font-bold text-[10px] sm:text-xs uppercase tracking-widest ${s.labelColor}`}>{s.label}</div>
            </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
