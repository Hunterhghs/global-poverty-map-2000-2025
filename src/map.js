/**
 * Map module — renders and updates the D3 choropleth.
 */

import * as d3 from 'd3';
import { getPovertyRate, getCountryName } from './data.js';
import { showTooltip, moveTooltip, hideTooltip } from './tooltip.js';
import { numericToIso3 } from './countryMapping.js';

let svg, g, projection, path, countries;
let currentData, currentYear;

/**
 * Poverty rate color scale: green (low) → yellow → orange → red (high).
 */
const colorScale = d3.scaleThreshold()
  .domain([1, 5, 15, 30, 50, 70])
  .range([
    '#d1fae5', // < 1%   – very low
    '#6ee7b7', // 1–5%   – low
    '#fde68a', // 5–15%  – moderate
    '#fb923c', // 15–30% – elevated
    '#ef4444', // 30–50% – high
    '#b91c1c', // 50–70% – very high
    '#7f1d1d', // > 70%  – extreme
  ]);

const NO_DATA_COLOR = '#334155';

export function getColor(rate) {
  if (rate === null || rate === undefined) { return NO_DATA_COLOR; }
  return colorScale(rate);
}

export function createMap(worldTopology, povertyData, year) {
  currentData = povertyData;
  currentYear = year;

  svg = d3.select('#map');
  const container = document.getElementById('map-container');
  const width = container.clientWidth;
  const height = container.clientHeight;

  svg.attr('viewBox', `0 0 ${width} ${height}`)
    .attr('preserveAspectRatio', 'xMidYMid meet');

  projection = d3.geoNaturalEarth1()
    .fitSize([width - 20, height - 20], worldTopology.geojson)
    .translate([width / 2, height / 2]);

  path = d3.geoPath().projection(projection);

  g = svg.append('g');

  // Graticule
  const graticule = d3.geoGraticule10();
  g.append('path')
    .datum(graticule)
    .attr('class', 'graticule')
    .attr('d', path);

  // Sphere outline
  g.append('path')
    .datum({ type: 'Sphere' })
    .attr('class', 'sphere')
    .attr('d', path);

  // Countries
  countries = g.selectAll('.country')
    .data(worldTopology.geojson.features)
    .enter()
    .append('path')
    .attr('class', d => {
      const iso3 = numericToIso3(d.id);
      const rate = getPovertyRate(povertyData, iso3, year);
      return rate !== null ? 'country' : 'country no-data';
    })
    .attr('d', path)
    .attr('fill', d => {
      const iso3 = numericToIso3(d.id);
      const rate = getPovertyRate(povertyData, iso3, year);
      return getColor(rate);
    })
    .on('mouseenter', handleMouseEnter)
    .on('mousemove', handleMouseMove)
    .on('mouseleave', handleMouseLeave)
    .on('touchstart', handleTouchStart, { passive: true });

  // Zoom behavior
  const zoom = d3.zoom()
    .scaleExtent([1, 8])
    .on('zoom', (event) => {
      g.attr('transform', event.transform);
    });

  svg.call(zoom);
}

export function updateMap(year) {
  currentYear = year;

  countries
    .attr('fill', d => {
      const iso3 = numericToIso3(d.id);
      const rate = getPovertyRate(currentData, iso3, year);
      return getColor(rate);
    })
    .attr('class', d => {
      const iso3 = numericToIso3(d.id);
      const rate = getPovertyRate(currentData, iso3, year);
      return rate !== null ? 'country' : 'country no-data';
    });
}

export function resizeMap() {
  const container = document.getElementById('map-container');
  const width = container.clientWidth;
  const height = container.clientHeight;

  svg.attr('viewBox', `0 0 ${width} ${height}`);

  projection.fitSize([width - 20, height - 20], { type: 'Sphere' })
    .translate([width / 2, height / 2]);

  g.selectAll('path').attr('d', path);
}

function handleMouseEnter(event, d) {
  const iso3 = numericToIso3(d.id);
  const rate = getPovertyRate(currentData, iso3, currentYear);
  const name = getCountryName(currentData, iso3) || d.properties?.name || 'Unknown';

  showTooltip(name, rate, currentYear, iso3, currentData);
  moveTooltip(event);

  d3.select(this).raise();
}

function handleMouseMove(event) {
  moveTooltip(event);
}

function handleMouseLeave() {
  hideTooltip();
}

function handleTouchStart(event, d) {
  const iso3 = numericToIso3(d.id);
  const rate = getPovertyRate(currentData, iso3, currentYear);
  const name = getCountryName(currentData, iso3) || d.properties?.name || 'Unknown';

  const touch = event.touches[0];
  showTooltip(name, rate, currentYear, iso3, currentData);
  moveTooltip({ clientX: touch.clientX, clientY: touch.clientY });

  setTimeout(hideTooltip, 3000);
}
