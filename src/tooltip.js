/**
 * Tooltip module — displays country info on hover.
 */

const tooltip = document.getElementById('tooltip');
const tooltipCountry = tooltip.querySelector('.tooltip-country');
const tooltipRate = tooltip.querySelector('.tooltip-rate');
const tooltipYear = tooltip.querySelector('.tooltip-year');

/**
 * Show tooltip with country poverty information.
 */
export function showTooltip(name, rate, year, iso3, povertyData) {
  tooltipCountry.textContent = name;

  if (rate !== null) {
    tooltipRate.textContent = `${rate.toFixed(1)}%`;
    tooltipRate.className = 'tooltip-rate';

    if (rate >= 50) {
      tooltipRate.classList.add('critical');
    } else if (rate >= 20) {
      tooltipRate.classList.add('high');
    }

    const country = povertyData.countries[iso3];
    const isInterpolated = country && !country.values.hasOwnProperty(String(year));
    tooltipYear.textContent = isInterpolated ? `${year} (estimated)` : `${year}`;
  } else {
    tooltipRate.textContent = 'No data';
    tooltipRate.className = 'tooltip-rate';
    tooltipYear.textContent = String(year);
  }

  tooltip.classList.add('visible');
  tooltip.setAttribute('aria-hidden', 'false');
}

/**
 * Position tooltip near the cursor.
 */
export function moveTooltip(event) {
  const container = document.getElementById('map-container');
  const rect = container.getBoundingClientRect();

  let x = event.clientX - rect.left + 16;
  let y = event.clientY - rect.top - 10;

  const tw = tooltip.offsetWidth;
  const th = tooltip.offsetHeight;

  if (x + tw > rect.width - 10) {
    x = event.clientX - rect.left - tw - 16;
  }
  if (y + th > rect.height - 10) {
    y = event.clientY - rect.top - th - 10;
  }
  if (y < 10) {
    y = 10;
  }

  tooltip.style.left = `${x}px`;
  tooltip.style.top = `${y}px`;
}

/**
 * Hide tooltip.
 */
export function hideTooltip() {
  tooltip.classList.remove('visible');
  tooltip.setAttribute('aria-hidden', 'true');
}
