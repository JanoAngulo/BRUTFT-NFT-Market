import { useState } from 'react';
import { motion } from 'framer-motion';
import { faqs } from '../data/faqs';
import FAQItem from './FAQItem';

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState(-1);

  return (
    <section id="faq" className="bg-neo-bg bg-grid py-20 md:py-28 border-b-4 border-black" aria-label="FAQ">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="font-black text-5xl sm:text-6xl md:text-7xl uppercase tracking-tighter leading-none">
            GOT<br />
            <span className="text-stroke-black">QUESTIONS?</span>
          </h2>
        </motion.div>

        <motion.div
          className="border-4 border-black shadow-neo-lg"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          {faqs.map((f, i) => (
            <FAQItem
              key={i}
              item={f}
              isOpen={openIdx === i}
              isLast={i === faqs.length - 1}
              onToggle={() => setOpenIdx(openIdx === i ? -1 : i)}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
