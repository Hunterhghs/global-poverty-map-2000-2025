/**
 * Controls module — year slider, play/pause animation.
 */

import { updateMap } from './map.js';

let isPlaying = false;
let animationTimer = null;
let currentYear;
let startYear;
let endYear;

const ANIMATION_INTERVAL_MS = 800;

const slider = document.getElementById('year-slider');
const playBtn = document.getElementById('play-btn');
const playIcon = document.getElementById('play-icon');
const pauseIcon = document.getElementById('pause-icon');
const yearDisplay = document.getElementById('current-year');

export function initControls(povertyData, start, end) {
  startYear = start;
  endYear = end;
  currentYear = start;

  slider.min = start;
  slider.max = end;
  slider.value = start;

  slider.addEventListener('input', handleSliderInput);
  playBtn.addEventListener('click', togglePlay);

  document.addEventListener('keydown', handleKeyDown);
}

function handleSliderInput() {
  const year = parseInt(slider.value, 10);
  setYear(year);

  if (isPlaying) {
    pause();
  }
}

function handleKeyDown(e) {
  if (e.key === ' ' || e.key === 'Spacebar') {
    e.preventDefault();
    togglePlay();
  } else if (e.key === 'ArrowRight') {
    if (isPlaying) { pause(); }
    setYear(Math.min(currentYear + 1, endYear));
    slider.value = currentYear;
  } else if (e.key === 'ArrowLeft') {
    if (isPlaying) { pause(); }
    setYear(Math.max(currentYear - 1, startYear));
    slider.value = currentYear;
  }
}

function togglePlay() {
  if (isPlaying) {
    pause();
  } else {
    play();
  }
}

function play() {
  isPlaying = true;
  playIcon.style.display = 'none';
  pauseIcon.style.display = 'block';
  playBtn.setAttribute('aria-label', 'Pause animation');

  if (currentYear >= endYear) {
    setYear(startYear);
    slider.value = startYear;
  }

  tick();
}

function pause() {
  isPlaying = false;
  playIcon.style.display = 'block';
  pauseIcon.style.display = 'none';
  playBtn.setAttribute('aria-label', 'Play animation');

  if (animationTimer) {
    clearTimeout(animationTimer);
    animationTimer = null;
  }
}

function tick() {
  if (!isPlaying) { return; }

  if (currentYear < endYear) {
    setYear(currentYear + 1);
    slider.value = currentYear;
    animationTimer = setTimeout(tick, ANIMATION_INTERVAL_MS);
  } else {
    pause();
  }
}

function setYear(year) {
  currentYear = year;
  yearDisplay.textContent = year;
  updateMap(year);
}
