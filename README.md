# BRUTFT — React Port

React + Vite + Tailwind + Framer Motion port of `nft-landing.html`.

## Run

```bash
cd nft-react
npm install
npm run dev
```

## Structure

```
src/
  App.jsx              # composition
  main.jsx
  index.css            # tailwind + custom utilities/keyframes
  components/
    Navbar.jsx
    Hero.jsx
    Marquee.jsx
    Trending.jsx       # uses NFTCard
    NFTCard.jsx
    Stats.jsx
    HowItWorks.jsx
    Creators.jsx       # uses CreatorCard
    CreatorCard.jsx
    FAQ.jsx            # uses FAQItem
    FAQItem.jsx
    Newsletter.jsx
    Footer.jsx
  data/
    nfts.jsx
    creators.jsx
    faqs.js
```

Framer Motion animations: hero entrance, scroll-triggered fade/slide on each section, card stagger on grids, FAQ accordion height/opacity, mobile menu height/opacity.
