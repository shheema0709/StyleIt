# StyleIt — AI-Powered Personal Fashion Stylist

StyleIt is a modern, responsive, editorial fashion-styling web application designed to feel like a private AI fashion atelier—helping users curate outfits tailored to their personal aesthetic, weather conditions, occasions, and evolving fashion trends.

## Features

1. **Home Page (`/`)** — Asymmetric editorial hero (`"Your Style. Your Identity. Your AI Stylist."`), curated lookbook highlights, and atelier overview.
2. **AI Style Recommendations (`/stylist`)** — Interactive styling consultation for wardrobe expression, preferred aesthetic, favorite colors, clothing preferences, and occasions (`College`, `Office`, `Party`, `Casual`, `Traditional`) with match scoring and personalized stylist notes.
3. **Weather-Based Outfits (`/weather`)** — Climate-adaptive wardrobe curation across `Hot`, `Cold`, `Rainy`, and `Pleasant` weather with simulated city forecasts, fabric guides, and layering tips.
4. **Explore Fashion (`/explore`)** — Curated editorial collections across `Casual`, `Formal`, `Streetwear`, `Traditional`, and `Partywear` with search, gender/fit filtering, and full look inspection modals.
5. **My Style Profile (`/profile`)** — Persistent personal Style DNA card, saved favorite outfits vault, chronological AI recommendation history, and editable style preferences synced to the AI Stylist.

## Tech Stack

- **Frontend:** React 19, Vite 6, Tailwind CSS 4, React Router 7, Framer Motion, Lucide React
- **Backend Scaffold:** Python FastAPI (`backend/main.py`) prepared for future ML/LLM styling integration

## Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.
