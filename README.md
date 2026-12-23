# Diamond Hues website

## Structure
src/components (Layout, ui) · src/pages · src/data (config, content) · src/assets (logo) · src/styles · public

## Run (Node 18 or 20+)
    npm install
    npm run dev       # http://localhost:5173
    npm run build     # output in dist/
    npm run preview

## Customise
- Phone, WhatsApp, email, Instagram, address, form endpoint: `src/data/config.js`
- Images, services, projects: `src/data/content.js` (own photos go in `public/`, use `/photo.jpg`; compress to under 300 KB)
- Logo: replace `src/assets/logo.svg`
- Reviews, before/after: `src/pages/Home.jsx`. Project details: `Detail` in `src/pages/Pages.jsx`

## Deploy
- Netlify: import the Git repo; build `npm run build`, publish `dist`.
- Vercel: import the repo; choose the Vite preset.
- Add your domain in the host's settings. Other hosts must serve index.html for all routes.

## Before launch
Replace stock photos and every [placeholder]. Stock images are not your work or specifically Indian homes; check each loads and suits the room.
