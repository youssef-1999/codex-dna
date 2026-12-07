# CODEX — DNA Testing Website

React + Vite + Tailwind CSS + Framer Motion site built from the CODEX "What is DNA Testing?" brochure.

## Run
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in /dist
```

## Structure
- `src/data/content.js` — all brochure text and the full item lists for the 6 sectors (edit content here)
- `src/components/` — one component per section (Hero, About, HowItWorks, SampleCollection, TestTypes, Results, CallToAction, Ordering, Contact)
- `src/components/Motion.jsx` — reusable scroll-reveal helpers (Reveal, Stagger, StaggerItem)
- `src/assets/` — images cropped from the brochure
- Brand colors live in `tailwind.config.js` (`brand-*`)

Website designed by Youssef Ezz El Deen · +201123683549
