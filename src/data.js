/**
 * Data loading module — fetches poverty data and world topology.
 */

import * as topojson from 'topojson-client';

const WORLD_TOPO_URL = 'https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json';
const POVERTY_DATA_URL = './poverty-data.json';

/**
 * Load both poverty data and world topology in parallel.
 * @returns {Promise<[Object, Object]>} [povertyData, worldTopology]
 */
export async function loadData() {
  const [povertyResponse, worldResponse] = await Promise.all([
    fetch(POVERTY_DATA_URL),
    fetch(WORLD_TOPO_URL),
  ]);

  if (!povertyResponse.ok) {
    throw new Error(`Failed to load poverty data: ${povertyResponse.status}`);
  }
  if (!worldResponse.ok) {
    throw new Error(`Failed to load world topology: ${worldResponse.status}`);
  }

  const [povertyJson, worldTopo] = await Promise.all([
    povertyResponse.json(),
    worldResponse.json(),
  ]);

  const worldGeo = topojson.feature(worldTopo, worldTopo.objects.countries);

  return [povertyJson, { topology: worldTopo, geojson: worldGeo }];
}

/**
 * Get poverty rate for a given country and year.
 * @param {Object} povertyData - Full poverty data object
 * @param {string} iso3 - ISO3 country code
 * @param {number} year - Year
 * @returns {number|null} Poverty rate or null if unavailable
 */
export function getPovertyRate(povertyData, iso3, year) {
  const country = povertyData.countries[iso3];
  if (!country) { return null; }
  const value = country.values[year];
  return value !== undefined ? value : null;
}

/**
 * Get country name from poverty data.
 */
export function getCountryName(povertyData, iso3) {
  const country = povertyData.countries[iso3];
  return country ? country.name : null;
}
