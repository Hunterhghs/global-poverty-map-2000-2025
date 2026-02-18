# Global Poverty Map · 2000–2025

An interactive choropleth world map visualizing extreme poverty levels by country from 2000 to 2025. Built with D3.js and Vite, deployable to Cloudflare Pages.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Built with](https://img.shields.io/badge/built%20with-D3.js-orange.svg)

## Features

- **Interactive choropleth map** — country-level poverty data rendered on a Natural Earth projection
- **Year slider (2000–2025)** — scrub through 25 years of data
- **Play/pause animation** — auto-advance through years with smooth transitions
- **Tooltip** — hover any country to see name, poverty rate, and year
- **Responsive legend** — color scale with clear poverty rate breakpoints
- **Zoom & pan** — scroll to zoom, drag to pan
- **Mobile-friendly** — responsive layout adapts to all screen sizes
- **Keyboard controls** — Space to play/pause, arrow keys to step through years
- **Performance optimized** — code-split D3/TopoJSON chunks, minified production build

## Data Source

**Indicator:** `SI.POV.DDAY` — Poverty headcount ratio at $2.15/day (2017 PPP, % of population)

**Source:** [World Bank Development Indicators](https://data.worldbank.org/indicator/SI.POV.DDAY)

**Definition:** The share of the population living on less than **$2.15 per day** at 2017 international prices (purchasing power parity). This is the International Poverty Line set by the World Bank in September 2022.

See [`/docs`](./docs/) for detailed methodology, data assumptions, and update process.

## Quick Start

### Prerequisites

- [Node.js](https://nodejs.org/) 18+
- npm 9+

### Install & Run

```bash
# Clone the repository
git clone https://github.com/Hunterhghs/global-poverty-map-2000-2025.git
cd global-poverty-map-2000-2025

# Install dependencies
npm install

# (Optional) Refresh poverty data from World Bank API
npm run data:fetch

# Start development server
npm run dev
```

The app will open at `http://localhost:3000`.

### Build for Production

```bash
npm run build
```

Output goes to `/dist`. Preview with:

```bash
npm run preview
```

## Deployment (Cloudflare Pages)

### Option 1: Git Integration (recommended)

1. Push this repo to GitHub
2. Go to [Cloudflare Pages](https://pages.cloudflare.com/)
3. Create a new project → Connect your GitHub repo
4. Configure build settings:
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
   - **Root directory:** `/`
   - **Node.js version:** `18`
5. Deploy

### Option 2: Direct Upload

```bash
npm run build
npx wrangler pages deploy dist --project-name=global-poverty-map
```

### Environment Variables

No environment variables are required. The app is fully static.

## Project Structure

```
├── data/
│   └── pipeline.js          # Data fetch & clean pipeline
├── docs/
│   ├── DATA_SOURCE.md        # Data source documentation
│   ├── METHODOLOGY.md        # Methodology & assumptions
│   └── DEPLOYMENT.md         # Deployment guide
├── public/
│   └── poverty-data.json     # Generated poverty data (JSON)
├── src/
│   ├── index.html            # Entry HTML
│   ├── main.js               # App initialization
│   ├── map.js                # D3 choropleth rendering
│   ├── data.js               # Data loading & access
│   ├── controls.js           # Slider & play/pause logic
│   ├── tooltip.js            # Hover tooltip
│   ├── countryMapping.js     # ISO numeric → ISO3 mapping
│   └── styles.css            # All styles
├── package.json
├── vite.config.js
├── eslint.config.js
└── README.md
```

## Data Pipeline

The pipeline script (`data/pipeline.js`) fetches data from the World Bank API, cleans it, and outputs a structured JSON file.

```bash
npm run data:fetch
```

**What it does:**
1. Fetches `SI.POV.DDAY` indicator for all countries (2000–2025)
2. Filters out aggregate/regional codes
3. Maps country codes to ISO3 alpha-3
4. Interpolates missing years (linear between known survey points)
5. Extrapolates up to 3 years from nearest observation
6. Falls back to embedded known figures if API is unavailable

The output JSON structure:

```json
{
  "metadata": {
    "indicator": "SI.POV.DDAY",
    "source": "World Bank Development Indicators",
    "definition": "Share of population living on less than $2.15/day..."
  },
  "countries": {
    "IND": {
      "name": "India",
      "values": { "2000": 38.2, "2001": 36.6, ... }
    }
  }
}
```

## License

MIT — see [LICENSE](./LICENSE).
