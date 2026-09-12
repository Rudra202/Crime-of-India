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
│   ├── Footer.tsx           # Footer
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

## 🏗️ Architecture & Data Flow

Crime of India follows a **static-data analytics architecture with a client-side AI integration**. The core crime dataset is embedded directly into the application, while React contexts manage global filters and the Gemini-powered CrimeBot handles natural-language questions.

<br />

### 🔄 High-Level Architecture

```mermaid
flowchart TB

    USER["👤 User"]

    subgraph VERCEL["☁️ Vercel"]
        APP["⚛️ Next.js 16<br/>App Router"]

        subgraph UI["🖥️ Presentation Layer"]
            COMPONENTS["React Components<br/>Dashboard • Charts • Maps • Tables"]
            CONTEXT["⚡ React Context<br/>Year • Category • Theme"]
        end

        subgraph DATA["📊 Data Layer"]
            CRIMES["crimes.ts<br/>Static Crime Dataset"]
            FILTERS["filters.ts<br/>Filtering & Aggregation"]
            TYPES["types.ts<br/>TypeScript Interfaces"]
        end

        subgraph FEATURES["🧩 Client Features"]
            CHARTS["📈 Recharts"]
            MAP["🗺️ SVG Crime Map"]
            EXPORT["📥 CSV Export"]
            STORAGE["💾 LocalStorage"]
        end

        API["⚙️ Gemini API Integration"]
    end

    GEMINI["🧠 Google Gemini<br/>Gemini 2.0 Flash"]

    USER --> APP
    APP --> COMPONENTS

    COMPONENTS --> CONTEXT
    CONTEXT --> FILTERS
    FILTERS --> CRIMES
    CRIMES --> TYPES

    COMPONENTS --> CHARTS
    COMPONENTS --> MAP
    COMPONENTS --> EXPORT
    COMPONENTS --> STORAGE

    COMPONENTS --> API
    API --> GEMINI
    GEMINI --> API
    API --> COMPONENTS

    COMPONENTS --> USER
```

<br />

### 📊 Core Analytics Data Flow

The main dashboard does not depend on an external crime-data API. Crime records are embedded locally and processed on the client.

```text
                         👤 USER
                            │
                            ▼
                    ⚛️ NEXT.JS / REACT
                            │
                            ▼
                    ⚡ FILTER CONTEXT
                     │              │
                     ▼              ▼
                📅 YEAR         🏷️ CATEGORY
                     │              │
                     └──────┬───────┘
                            ▼
                    🔧 filters.ts
                            │
                            ▼
                     📊 crimes.ts
                            │
                            ▼
                  🧮 Filter / Aggregate
                            │
              ┌─────────────┼─────────────┐
              │             │             │
              ▼             ▼             ▼
          📈 Charts     🗺️ Crime Map   📋 Tables
              │             │             │
              └─────────────┼─────────────┘
                            ▼
                       👤 USER
```

<br />

### 🧠 Global Filter Architecture

Year and category selections are shared across multiple dashboard components through React context.

```mermaid
flowchart LR

    YEAR["📅 YearSelector"]
    CATEGORY["🏷️ CategorySelector"]

    YEARCTX["⚡ Year Context"]
    CATCTX["⚡ Category Context"]

    FILTER["🔧 Filter Functions"]

    DATA["📊 Static Crime Data"]

    DASH["📊 Dashboard"]
    CHART["📈 Charts"]
    TABLE["📋 State Table"]
    MAP["🗺️ India Map"]
    COMPARE["⚖️ State Comparison"]
    TOP["🏆 Rankings"]

    YEAR --> YEARCTX
    CATEGORY --> CATCTX

    YEARCTX --> FILTER
    CATCTX --> FILTER

    DATA --> FILTER

    FILTER --> DASH
    FILTER --> CHART
    FILTER --> TABLE
    FILTER --> MAP
    FILTER --> COMPARE
    FILTER --> TOP
```

This allows a single year or category selection to update the relevant visualisations consistently instead of maintaining independent filter state inside every component.

<br />

### 🤖 CrimeBot AI Flow

CrimeBot uses Google Gemini to answer natural-language questions about the crime analytics application.

```mermaid
sequenceDiagram
    participant U as 👤 User
    participant BOT as 🤖 CrimeBot
    participant APP as ⚛️ React App
    participant API as 🔐 Gemini Integration
    participant AI as 🧠 Gemini 2.0 Flash

    U->>BOT: Ask crime-related question
    BOT->>APP: Prepare query + available context
    APP->>API: Send AI request
    API->>AI: Prompt + user question
    AI-->>API: Generated response
    API-->>APP: AI response
    APP-->>BOT: Update conversation
    BOT-->>U: Display answer
```

The AI layer is separate from the main analytics pipeline. The dashboard can therefore continue to function using its embedded dataset even when the AI feature is unavailable.

<br />

### 🗺️ Crime Map Flow

The India crime map converts filtered state-level crime data into an SVG choropleth visualization.

```text
📊 crimes.ts
     │
     ▼
🔧 Apply Year / Category Filters
     │
     ▼
🧮 Calculate State Crime Rate
     │
     ▼
🗺️ IndiaMap Component
     │
     ▼
🎨 SVG Choropleth
     │
     ▼
👤 User selects state
     │
     ▼
📋 StateModal
     │
     ├── Category breakdown
     ├── Crime statistics
     └── Yearly trend
```

<br />

### 📈 Analytics & Visualization Pipeline

Different components consume the same filtered dataset to create different analytical views.

```mermaid
flowchart TB

    DATA["📊 crimes.ts"]
    FILTER["🔧 filters.ts"]
    STATE["⚡ Filtered Application State"]

    BAR["📊 Category Charts"]
    LINE["📈 Yearly Trends"]
    HEAT["🌡️ Crime Heatmap"]
    RADAR["📡 State Comparison"]
    SCATTER["🔵 Literacy Correlation"]
    MAP["🗺️ Crime Map"]
    TABLE["📋 State Table"]
    RANK["🏆 Top Rankings"]

    DATA --> FILTER
    FILTER --> STATE

    STATE --> BAR
    STATE --> LINE
    STATE --> HEAT
    STATE --> RADAR
    STATE --> SCATTER
    STATE --> MAP
    STATE --> TABLE
    STATE --> RANK
```

<br />

### ⚖️ State Comparison Flow

The State Comparison section allows two states to be selected and compared using the same underlying dataset.

```text
👤 User
   │
   ▼
🏳️ Select State A + State B
   │
   ▼
⚡ React State
   │
   ▼
📊 Filter Crime Dataset
   │
   ▼
🧮 Calculate Comparison Metrics
   │
   ├── Total Crime
   ├── Crime Rate
   ├── Category Breakdown
   └── Yearly Trends
   │
   ▼
📈 Bar / Line / Radar Charts
   │
   ▼
👤 User
```

<br />

### 📥 CSV Export Flow

The complete dataset can be exported directly from the browser.

```text
📊 Embedded Crime Dataset
        │
        ▼
📥 Data Export Component
        │
        ▼
🧾 Convert Records → CSV
        │
        ▼
⬇️ Browser Download
        │
        ▼
👤 User
```

No server-side export service is required.

<br />

### 🌗 Theme Persistence

Dark/light theme preferences are stored locally in the browser.

```text
👤 User
   │
   ▼
🌗 ThemeToggle
   │
   ▼
⚡ Theme Context
   │
   ├──────────────► 🎨 CSS Theme
   │
   └──────────────► 💾 LocalStorage
                         │
                         ▼
                  Persist preference
```

<br />

### ☁️ Deployment Architecture

The core application can be deployed as a static Next.js application because the primary dataset and analytics logic are bundled with the frontend. The Gemini feature introduces an external AI dependency.

```text
                         🌍 USER
                            │
                            ▼
                     ☁️ VERCEL
                            │
                            ▼
                  ⚛️ NEXT.JS APPLICATION
                            │
            ┌───────────────┼────────────────┐
            │               │                │
            ▼               ▼                ▼
       📊 Static Data   🧮 Analytics      🤖 CrimeBot
            │               │                │
            │               │                ▼
            │               │          🧠 Gemini API
            │               │                │
            └───────────────┼────────────────┘
                            ▼
                       🖥️ UI OUTPUT
                            │
                            ▼
                         👤 USER
```

<br />

### 🧠 Architecture Principles

| Layer                | Responsibility                               |
| -------------------- | -------------------------------------------- |
| **Next.js**          | Application framework, routing and rendering |
| **React**            | Component architecture and UI state          |
| **React Context**    | Shared year, category and theme state        |
| **TypeScript Data**  | Embedded crime dataset and domain types      |
| **Filter Utilities** | Filtering, aggregation and derived analytics |
| **Recharts**         | Charts and analytical visualizations         |
| **SVG**              | Interactive India crime map                  |
| **Framer Motion**    | UI and scroll animations                     |
| **LocalStorage**     | Theme preference persistence                 |
| **Gemini**           | Natural-language CrimeBot responses          |
| **Vercel**           | Application deployment and hosting           |

<br />

### 🔐 Data & Integration Boundary

The application has two distinct data paths:

```text
                    ⚛️ APPLICATION
                          │
             ┌────────────┴────────────┐
             │                         │
             ▼                         ▼
       📊 ANALYTICS PATH          🤖 AI PATH
             │                         │
             ▼                         ▼
      crimes.ts + filters.ts      Gemini Integration
             │                         │
             ▼                         ▼
       Local Processing           External AI Service
             │                         │
             └────────────┬────────────┘
                          ▼
                       🖥️ UI
```

The **analytics path is self-contained**, while the **AI path depends on Gemini** for generated responses.

<br />

### 🔁 Complete System Flow

```text
                         👤 USER
                            │
                            ▼
                    ☁️ VERCEL / NEXT.JS
                            │
                            ▼
                    ⚛️ REACT APPLICATION
                            │
             ┌──────────────┼──────────────┐
             │              │              │
             ▼              ▼              ▼
        📅 YEAR FILTER   🏷️ CATEGORY    🤖 CRIMEBOT
             │              │              │
             └──────┬───────┘              ▼
                    │                 🧠 GEMINI
                    ▼
              🔧 FILTER ENGINE
                    │
                    ▼
             📊 CRIME DATA
                    │
       ┌────────────┼────────────┐
       │            │            │
       ▼            ▼            ▼
    📈 Charts    🗺️ Map      📋 Tables
       │            │            │
       └────────────┼────────────┘
                    │
                    ▼
                 👤 USER

             💾 LocalStorage
             └── Theme preference
```

<br />

**Key architectural characteristic:** Crime of India combines a **self-contained static analytics engine** with an **external AI integration**. Crime records and analytical transformations run locally in the application, while Gemini is used only when the user interacts with CrimeBot. This keeps the core dashboard independent from external data APIs while still providing an AI-powered natural-language interface.



## License

MIT
