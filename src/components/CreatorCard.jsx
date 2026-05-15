import { motion } from 'framer-motion';

export default function CreatorCard({ creator, index }) {
  return (
    <motion.div
      className="card-lift border-4 border-black shadow-neo bg-white relative"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <div className={`absolute -top-4 -left-4 w-10 h-10 ${creator.rankBg} border-4 border-black flex items-center justify-center shadow-neo-sm ${creator.rankRotate} z-10`}>
        <span className="font-black text-sm">#{creator.rank}</span>
      </div>
      <div className="p-6 text-center">
        <div className="w-24 h-24 rounded-full border-4 border-black shadow-neo-sm mx-auto mb-4 overflow-hidden">
          {creator.avatar}
        </div>
        <h3 className="font-black text-lg uppercase tracking-tight mb-0.5">@{creator.handle}</h3>
        <p className="font-bold text-xs uppercase tracking-widest text-black/50 mb-4">{creator.role}</p>
        <div className="border-t-4 border-black pt-3 flex justify-between">
          <div>
            <div className="font-black text-xl">{creator.volume}</div>
            <div className="font-bold text-[10px] uppercase tracking-widest text-black/40">Volume</div>
          </div>
          <div>
            <div className="font-black text-xl">{creator.sales}</div>
            <div className="font-bold text-[10px] uppercase tracking-widest text-black/40">Sales</div>
          </div>
        </div>
      </div>
      <div className={`border-t-4 border-black ${creator.footerBg} p-3`}>
        <button className={`w-full font-bold text-sm uppercase tracking-wide ${creator.footerText} btn-push`}>
          Follow Artist
        </button>
      </div>
    </motion.div>
  );
}
