# Data Source Documentation

## Primary Source

**World Bank Development Indicators**
- **Indicator code:** `SI.POV.DDAY`
- **Indicator name:** Poverty headcount ratio at $2.15 a day (2017 PPP) (% of population)
- **API endpoint:** `https://api.worldbank.org/v2/country/all/indicator/SI.POV.DDAY`
- **Data portal:** https://data.worldbank.org/indicator/SI.POV.DDAY

## What This Measures

The **poverty headcount ratio** measures the proportion of a country's population living below the **International Poverty Line (IPL)** of **$2.15 per day** in 2017 purchasing power parity (PPP) terms.

This threshold was updated by the World Bank in September 2022 (from the previous $1.90/day line in 2011 PPP) to reflect updated price data from the 2017 International Comparison Program.

## Data Coverage

- **Time range:** 2000–2025
- **Geographic scope:** ~170 countries with at least one observation
- **Unit:** Percentage (0–100) of national population

### Important Limitations

1. **Survey-based data:** Poverty estimates are derived from household surveys, which are not conducted every year in most countries. The World Bank typically has survey data every 3–5 years for developing countries.

2. **High-income countries:** Many OECD/high-income countries report very low values (< 1%) as extreme poverty at $2.15/day is rare. Values near 0% are common and expected.

3. **Conflict/fragile states:** Countries experiencing conflict or institutional fragility often have the least reliable and least frequent data (e.g., Syria, Yemen, Somalia, South Sudan).

4. **China & India:** These countries have a massive impact on global poverty aggregates. Small changes in their rates shift global numbers significantly.

## Supplementary Sources

When World Bank API data has gaps, the pipeline references:

- **Our World in Data:** https://ourworldindata.org/extreme-poverty
  - Uses the same World Bank source but provides additional context and interpolated series
- **World Bank Poverty and Inequality Platform (PIP):** https://pip.worldbank.org/
  - The underlying computational engine behind SI.POV.DDAY

## Data License

World Bank data is available under the [Creative Commons Attribution 4.0 International License (CC BY 4.0)](https://creativecommons.org/licenses/by/4.0/).

## Geographic Boundaries

Country geometries are sourced from:
- **world-atlas** (TopoJSON): https://github.com/topojson/world-atlas
- Resolution: 110m (Natural Earth)
- Projection: Natural Earth 1

Country matching uses ISO 3166-1 numeric codes (from the topology) mapped to ISO 3166-1 alpha-3 codes (used by the World Bank). The mapping is maintained in `src/countryMapping.js`.
