import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const links = [
  { href: '#trending', label: 'Trending' },
  { href: '#how-it-works', label: 'How It Works' },
  { href: '#creators', label: 'Creators' },
  { href: '#faq', label: 'FAQ' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-neo-bg border-b-4 border-black">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" aria-label="Primary navigation">
        <div className="flex items-center justify-between h-16 lg:h-20">
          <a href="#" className="flex items-center gap-2 group shrink-0" aria-label="BRUTFT — go home">
            <div className="bg-neo-accent border-4 border-black px-3 py-1 shadow-neo-sm btn-push">
              <span className="font-black text-xl uppercase tracking-tight">BRUT</span>
              <span className="font-black text-xl uppercase tracking-tight text-white" style={{ textShadow: '2px 2px 0 #000' }}>
                FT
              </span>
            </div>
            <span className="hidden sm:block font-black text-xs uppercase tracking-[0.2em]">NFT MARKET</span>
          </a>

          <ul className="hidden lg:flex items-center gap-6">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="font-bold uppercase text-sm tracking-wide hover:bg-neo-accent hover:px-2 hover:shadow-neo-sm border-b-4 border-transparent hover:border-black transition-all duration-100 py-1"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden lg:flex items-center gap-3">
            <button className="btn-push bg-white border-4 border-black px-4 py-2 font-bold uppercase text-sm tracking-wide shadow-neo-sm hover:bg-neo-muted transition-colors duration-100">
              Sign In
            </button>
            <button className="btn-push bg-neo-accent border-4 border-black px-4 py-2 font-bold uppercase text-sm tracking-wide shadow-neo-sm text-white hover:bg-red-400 transition-colors duration-100">
              Connect Wallet
            </button>
          </div>

          <button
            className="lg:hidden btn-push border-4 border-black p-2 bg-neo-secondary shadow-neo-sm"
            aria-label="Open menu"
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
              {open ? (
                <path strokeLinecap="square" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="square" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="lg:hidden absolute left-0 right-0 top-full flex flex-col border-t-4 border-b-4 border-black bg-neo-bg pb-4 overflow-hidden shadow-neo-sm z-40"
            >
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block font-bold uppercase text-base tracking-wide border-b-4 border-black px-4 py-4 hover:bg-neo-accent transition-colors duration-100"
                >
                  {l.label}
                </a>
              ))}
              <div className="flex flex-col gap-3 px-4 pt-4">
                <button className="btn-push bg-white border-4 border-black py-3 font-bold uppercase text-sm tracking-wide shadow-neo-sm hover:bg-neo-muted transition-colors duration-100 w-full">
                  Sign In
                </button>
                <button className="btn-push bg-neo-accent border-4 border-black py-3 font-bold uppercase text-sm tracking-wide shadow-neo-sm text-white hover:bg-red-400 transition-colors duration-100 w-full">
                  Connect Wallet
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
