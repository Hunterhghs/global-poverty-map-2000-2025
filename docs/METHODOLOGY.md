# Methodology & Assumptions

## Data Processing Pipeline

The data pipeline (`data/pipeline.js`) transforms raw World Bank API responses into a structured JSON file optimized for the visualization. Here is each step:

### 1. Fetching

- Queries the World Bank API v2 for indicator `SI.POV.DDAY` across all countries for years 2000–2025
- Paginates through results (500 records per page)
- Includes a 300ms delay between page requests to respect rate limits

### 2. Filtering

The pipeline removes:
- **Aggregate/regional codes** (e.g., WLD for World, SSA for Sub-Saharan Africa, EAP for East Asia & Pacific) — these are summary statistics, not country-level data
- **Records with null values** — the API returns entries for all country-year combinations, but many have no survey data
- **Invalid ISO codes** — entries without a valid 3-letter country code

### 3. Code Normalization

Some countries have historical or alternate ISO codes in the World Bank database:
- `ROM` → `ROU` (Romania)
- `TMP` → `TLS` (Timor-Leste)
- `ZAR` → `COD` (Democratic Republic of Congo)
- `KSV` → `XKX` (Kosovo)

### 4. Gap Filling

Since household surveys are conducted infrequently, the raw data has many missing years. The pipeline fills gaps using two methods:

#### Linear Interpolation
For years between two known survey points, a linear interpolation is applied:

```
value(year) = v0 + (year - y0) / (y1 - y0) × (v1 - v0)
```

Where `v0` and `v1` are the poverty rates at the nearest known years `y0` and `y1`.

Values are clamped to a minimum of 0% (poverty rates cannot be negative).

#### Limited Extrapolation
For years beyond the last known survey point (or before the first):
- Values are **held constant** from the nearest known observation
- Extrapolation is limited to **3 years** from the nearest data point
- Beyond 3 years, the value is left as missing (displayed as "No data" on the map)

### 5. Rounding

All values are rounded to 2 decimal places to reduce JSON file size and avoid false precision.

## Assumptions

1. **Linear change between surveys:** Poverty rates are assumed to change linearly between survey years. In reality, changes may be non-linear due to economic shocks, policy changes, or natural disasters.

2. **Short-term stability:** When extrapolating, we assume the poverty rate remains roughly constant for up to 3 years from the last measurement. This is a conservative assumption.

3. **PPP comparability:** The $2.15/day threshold uses 2017 PPP exchange rates, which assume price comparability across countries. PPP estimates have known limitations, especially for non-traded goods.

4. **Survey methodology consistency:** We assume World Bank-harmonized survey data is comparable across countries and over time. In practice, survey methodologies vary.

5. **No imputation for missing countries:** Countries with no survey data in the 2000–2025 window are shown as "No data" rather than estimated from regional averages.

## Color Scale

The map uses a sequential threshold color scale:

| Range | Color | Classification |
|-------|-------|---------------|
| < 1% | Light green | Very low |
| 1–5% | Green | Low |
| 5–15% | Yellow | Moderate |
| 15–30% | Orange | Elevated |
| 30–50% | Red | High |
| 50–70% | Dark red | Very high |
| > 70% | Darkest red | Extreme |
| No data | Dark gray | — |

These breakpoints were chosen to reflect meaningful poverty reduction milestones used in development economics literature.

## Updating the Data

To refresh data with the latest World Bank releases:

```bash
npm run data:fetch
```

The pipeline will:
1. Attempt to fetch from the World Bank API
2. If the API is unavailable, fall back to embedded known figures
3. Write the result to `public/poverty-data.json`

**Recommended update frequency:** Quarterly, or when the World Bank publishes new PIP estimates (typically 1–2 times per year).
