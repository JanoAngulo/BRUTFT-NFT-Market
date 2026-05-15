import { AnimatePresence, motion } from 'framer-motion';

export default function FAQItem({ item, isOpen, onToggle, isLast }) {
  return (
    <div className={`${isLast ? '' : 'border-b-4'} border-black`}>
      <button
        onClick={onToggle}
        aria-expanded={isOpen}
        className="w-full flex items-center justify-between p-6 bg-white hover:bg-neo-secondary transition-colors duration-100 text-left"
      >
        <span className="font-black text-xl uppercase tracking-tight pr-4">{item.q}</span>
        <motion.span
          className="font-black text-2xl shrink-0"
          animate={{ rotate: isOpen ? 45 : 0 }}
          transition={{ duration: 0.2 }}
        >
          +
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: 'easeOut' }}
            className="overflow-hidden"
          >
            <div className="p-6 bg-neo-muted border-t-4 border-black">
              <p className="font-bold text-base leading-relaxed">{item.a}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
