/**
 * Main entry point — initializes the application.
 */

import { loadData } from './data.js';
import { createMap, resizeMap } from './map.js';
import { initControls } from './controls.js';

const START_YEAR = 2000;
const END_YEAR = 2025;

async function init() {
  const loading = createLoadingOverlay();

  try {
    const [povertyData, worldTopology] = await loadData();

    createMap(worldTopology, povertyData, START_YEAR);
    initControls(povertyData, START_YEAR, END_YEAR);

    window.addEventListener('resize', resizeMap);

    removeLoadingOverlay(loading);
  } catch (error) {
    console.error('Failed to initialize:', error);
    loading.querySelector('.loading-text').textContent =
      'Failed to load data. Please refresh the page.';
  }
}

function createLoadingOverlay() {
  const overlay = document.createElement('div');
  overlay.className = 'loading-overlay';
  overlay.innerHTML = `
    <div class="loading-spinner"></div>
    <div class="loading-text">Loading poverty data…</div>
  `;
  document.body.appendChild(overlay);
  return overlay;
}

function removeLoadingOverlay(overlay) {
  requestAnimationFrame(() => {
    overlay.classList.add('fade-out');
    setTimeout(() => overlay.remove(), 400);
  });
}

init();
