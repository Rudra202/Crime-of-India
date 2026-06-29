# India Crime Analytics

> Comprehensive crime data analysis across all Indian states. Data sourced from NCRB reports (2018–2025).

## Live Demo

**[https://crime-of-india.vercel.app/]**

---

## Features

- **Dashboard** — Key metrics, total crimes, avg crime rate, most affected state
- **Category Filter** — Filter all charts and stats by crime category (Theft, Assault, Homicide, Rape, Kidnapping, Robbery, Cybercrime, Human Trafficking)
- **Year Filter** — Select any year from 2018–2025 or view all years combined
- **Top Rankings** — Most dangerous and safest states ranked by crime rate per capita
- **Crime Map** — SVG choropleth map of India colored by crime rate
- **Crime Heatmap** — Category × State intensity matrix
- **State Comparison** — Compare two states side-by-side with bar, line, and radar charts
- **Yearly Trends** — Crime trends over time with per-category breakdown
- **State-wise Table** — Sortable, searchable table with crime totals, population, literacy rates
- **Correlation** — Scatter plot of literacy rate vs crime rate
- **State Detail Modal** — Click any state for detailed category breakdown and yearly trend
- **AI Chatbot** — Gemini-powered CrimeBot for natural language queries about crime data
- **Dark/Light Theme** — Smooth toggle with localStorage persistence
- **Data Export** — Download full dataset as CSV
- **Responsive** — Optimized for mobile, tablet, and desktop
- **Animated UI** — Scroll animations, gradient backgrounds, noise texture, card hover effects

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Charts:** Recharts
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **AI:** Google Gemini 2.0 Flash
- **Fonts:** Outfit (body), DM Mono (numbers)

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Environment Variables

Create a `.env.local` file in the root directory:

```env
NEXT_PUBLIC_GEMINI_API_KEY=your_gemini_api_key_here
```

The chatbot will work without this key but won't generate AI responses.

## Project Structure

```
src/
├── app/              # Next.js App Router pages and layout
│   ├── layout.tsx    # Root layout with theme, fonts, providers
│   ├── page.tsx      # Main page assembling all sections
│   ├── providers.tsx # Theme, Year, and Category providers
│   └── globals.css   # Global styles, animations, scrollbar
├── components/       # React components
│   ├── Navbar.tsx           # Navigation bar with mobile drawer
│   ├── Hero.tsx             # Hero section with animated counter
│   ├── YearSelector.tsx     # Year filter pill bar
│   ├── CategorySelector.tsx # Category filter pill bar
│   ├── DashboardStats.tsx   # 6 stat cards
│   ├── CategoryCharts.tsx   # Bar + doughnut charts
│   ├── YearlyTrends.tsx     # Line/bar chart with category pills
│   ├── StateTable.tsx       # Sortable data table + mobile cards
│   ├── StateCompare.tsx     # Two-state comparison charts
│   ├── TopLists.tsx         # Most dangerous & safest states
│   ├── IndiaMap.tsx         # SVG choropleth map
│   ├── Heatmap.tsx          # Category × State intensity matrix
│   ├── Correlation.tsx      # Literacy vs crime rate scatter plot
│   ├── StateModal.tsx       # State detail modal
│   ├── NewsFeed.tsx         # Crime news articles
│   ├── Helpline.tsx         # Emergency helpline numbers
│   ├── CrimeBot.tsx         # Floating Gemini AI chatbot
│   ├── DataExport.tsx       # CSV download button
│   ├── MobileNav.tsx         # Mobile floating navigation
│   ├── Footer.tsx           # Footer with GitHub link
│   ├── GitHubCTA.tsx        # Contribute on GitHub section
│   ├── SectionWrapper.tsx   # Scroll animation wrapper
│   ├── ThemeToggle.tsx      # Dark/light toggle
│   ├── AnimatedCounter.tsx  # Number counter animation
│   ├── AnimatedBackground.tsx # Canvas gradient orbs
│   └── ScrollProgress.tsx   # Scroll progress bar
├── data/             # Static data and filter utilities
│   ├── crimes.ts     # All embedded crime data (30 states, 8 categories, 8 years)
│   ├── filters.ts    # Year & category-aware filter functions
│   └── types.ts      # TypeScript interfaces
└── hooks/            # React context hooks
    ├── useTheme.tsx     # Dark/light theme context
    ├── useYear.tsx      # Year selection context
    └── useCategory.tsx  # Category selection context
```

## Data

All crime data is embedded statically in `src/data/crimes.ts`. No external API calls are needed for data — the site builds as a fully static site.

- 30 states and union territories
- 8 crime categories
- 8 years (2018–2025)
- 240 state-year combinations
- 240 state-category totals
- 64 trend entries

## Build

```bash
npm run build
npm start
```

The site is fully static and can be deployed to any static hosting provider (Vercel, Netlify, GitHub Pages, etc.).

## License

MIT
