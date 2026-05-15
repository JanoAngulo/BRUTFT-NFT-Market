import { useState } from 'react';
import { motion } from 'framer-motion';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (e) => {
    e.preventDefault();
    if (!email || !/^\S+@\S+\.\S+$/.test(email)) return;
    setSubmitted(true);
    setEmail('');
    setTimeout(() => setSubmitted(false), 3500);
  };

  return (
    <section className="bg-black py-20 md:py-28 relative overflow-hidden" aria-label="Newsletter">
      <div className="bg-grid-white absolute inset-0 opacity-40 pointer-events-none" />

      <div className="absolute top-10 left-6 w-16 h-16 border-4 border-neo-secondary rotate-12 opacity-60" />
      <div className="absolute bottom-10 right-6 w-12 h-12 bg-neo-accent border-4 border-neo-accent -rotate-6 opacity-80" />
      <div className="absolute top-6 right-1/4 spin-slow opacity-70">
        <svg className="w-16 h-16" viewBox="0 0 24 24" fill="#FFD93D" stroke="#FFD93D" strokeWidth="0.5">
          <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
        </svg>
      </div>

      <motion.div
        className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="inline-block bg-neo-secondary border-4 border-neo-secondary px-4 py-2 shadow-neo-wh mb-6 rotate-1">
          <span className="font-black text-xs uppercase tracking-[0.2em]">Don't Miss A Drop</span>
        </div>

        <h2 className="font-black text-5xl sm:text-6xl md:text-7xl uppercase tracking-tighter leading-none mb-6">
          <span className="text-white">STAY IN</span>
          <br />
          <span className="text-stroke-yellow">THE LOOP</span>
        </h2>

        <p className="font-bold text-lg sm:text-xl text-white leading-relaxed max-w-xl mx-auto mb-10">
          Get notified when rare drops go live, top artists launch collections, and exclusive sales hit the floor. No spam. Just signal.
        </p>

        <form onSubmit={onSubmit} className="flex flex-col sm:flex-row max-w-xl mx-auto border-4 border-white shadow-neo-wh" noValidate>
          <label htmlFor="email-field" className="sr-only">Your email address</label>
          <input
            id="email-field"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="YOUR@EMAIL.COM"
            className="flex-1 bg-white border-0 px-6 py-4 font-bold text-base uppercase tracking-wide placeholder:text-black/40 focus:bg-neo-secondary focus:outline-none transition-colors duration-100 h-14 min-w-0"
            required
          />
          <button
            type="submit"
            disabled={submitted}
            className="btn-push border-t-4 sm:border-t-0 sm:border-l-4 border-white px-6 py-4 font-black uppercase text-sm tracking-wide transition-colors duration-100 h-14 whitespace-nowrap"
            style={{ background: submitted ? '#C4B5FD' : '#FFD93D' }}
          >
            {submitted ? "YOU'RE IN!" : 'Get Early Access'}
          </button>
        </form>

        <p className="font-bold text-xs uppercase tracking-widest text-white/50 mt-4">
          Join 8,900+ collectors already in the know
        </p>
      </motion.div>
    </section>
  );
}
