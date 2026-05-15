import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import Trending from './components/Trending';
import Stats from './components/Stats';
import HowItWorks from './components/HowItWorks';
import Creators from './components/Creators';
import FAQ from './components/FAQ';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';

export default function App() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:top-4 focus:left-4 bg-neo-secondary border-4 border-black px-4 py-2 font-bold uppercase text-sm tracking-wide"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <Marquee />
        <Trending />
        <Stats />
        <HowItWorks />
        <Creators />
        <FAQ />
        <Newsletter />
      </main>
      <Footer />
    </>
  );
}
