# S.K. Group Builders & Developers – Website

React (Vite) + Tailwind CSS + Framer Motion + React Router.

## Run
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in /dist
```

## Pages
Home `/`, Plots `/plots`, Location `/location`, Why Choose Us `/why-choose-us`, FAQ `/faq`, Contact `/contact`.

## Edit content
- Company, contact, both projects, hero slides, plot cards, stats: `src/data/projectData.js`
- FAQ: `src/data/faqData.js`
- Images: `src/assets/images/` (registry in `index.js`) – replace files with the same name.
- Logo: `src/assets/logo/sk-group-logo.webp`

## Notes
- Only the official number (+91 8400616462) and email are used.
- Plot images are crops of the project advertisement (illustrations). Replace them with real site photos when available.
- Plot cards show only supplied facts (sizes, advertised ₹850/sq. ft.); no plot numbers or individual prices are invented.
- The map is a Google Maps search for "Shelu Railway Station, Shelu, Maharashtra". Replace with the exact embed link in `src/pages/LocationPage.jsx` when available.

## Gallery (Why Choose Us page)
Put photos (.jpg .png .webp) and videos (.mp4 .webm) in `public/images/` (sub-folders allowed). They appear in the gallery automatically; restart `npm run dev` if you add files while it is running. Compress large phone photos/videos first for faster loading on mobile.

## Hosting
`public/_redirects` makes page refreshes work on Netlify/Cloudflare Pages. For Vercel add a rewrite of `/(.*)` to `/index.html`.

## Design notes
Premium refresh: full-bleed hero with grain overlay, rotating "New Project" badge, 3D-tilt price card, project-details spec sheet, brand tagline band, desktop contact strip, mobile tap-to-call. Colours are defined in `tailwind.config.js`.

## Projects
1. **Shelu** – just beside Shelu Railway Station, 13 Guntha, residential, ₹850/sq. ft.
2. **Badlapur–Karjat Road** – 27 Guntha, residential & commercial; commercial (shops) ₹1,600, residential (home) ₹1,150 per sq. ft.
Add or edit a project in `projects`, its hero slide in `heroSlides` and its cards in `plots` (all in `src/data/projectData.js`).

## Autoplay & map pin
Hero and the home plot carousel auto-slide every 4 seconds (`AUTOPLAY` in `Hero.jsx`, `AUTOPLAY_MS` in `FeaturedPlots.jsx`). The Badlapur–Karjat Road map uses the exact pin from the shared Google Maps link (`mapLink` / `mapEmbed` in `projectData.js`).
