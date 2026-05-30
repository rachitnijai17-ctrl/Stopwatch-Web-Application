// Stopwatch DOM elements
const displayElement = document.getElementById('time-display');
const startButton = document.getElementById('start-btn');
const pauseButton = document.getElementById('pause-btn');
const resumeButton = document.getElementById('resume-btn');
const resetButton = document.getElementById('reset-btn');
const lapButton = document.getElementById('lap-btn');
const lapsList = document.getElementById('laps-list');

// Stopwatch state values
let startTime = 0;
let elapsedTime = 0;
let timerInterval = null;
let lapCount = 0;
let lastLapTime = 0;

// Format milliseconds into HH:MM:SS.mmm
function formatTime(milliseconds) {
  const totalMilliseconds = Math.max(0, milliseconds);
  const hours = Math.floor(totalMilliseconds / 3600000);
  const minutes = Math.floor((totalMilliseconds % 3600000) / 60000);
  const seconds = Math.floor((totalMilliseconds % 60000) / 1000);
  const millis = totalMilliseconds % 1000;

  const hoursString = String(hours).padStart(2, '0');
  const minutesString = String(minutes).padStart(2, '0');
  const secondsString = String(seconds).padStart(2, '0');
  const millisString = String(millis).padStart(3, '0');

  return `${hoursString}:${minutesString}:${secondsString}.${millisString}`;
}

// Update the timer display with the elapsed time
function updateDisplay() {
  displayElement.textContent = formatTime(elapsedTime);
}

// Start the stopwatch timer and show pause/lap controls
function startStopwatch() {
  startTime = performance.now() - elapsedTime;
  timerInterval = setInterval(() => {
    elapsedTime = performance.now() - startTime;
    updateDisplay();
  }, 10);

  startButton.classList.add('hidden');
  pauseButton.classList.remove('hidden');
  lapButton.classList.remove('hidden');
  resumeButton.classList.add('hidden');
}

// Pause the stopwatch and keep the current elapsed time
function pauseStopwatch() {
  clearInterval(timerInterval);
  timerInterval = null;

  pauseButton.classList.add('hidden');
  resumeButton.classList.remove('hidden');
}

// Resume the stopwatch after a pause
function resumeStopwatch() {
  startTime = performance.now() - elapsedTime;
  timerInterval = setInterval(() => {
    elapsedTime = performance.now() - startTime;
    updateDisplay();
  }, 10);

  resumeButton.classList.add('hidden');
  pauseButton.classList.remove('hidden');
}

// Reset the stopwatch and clear all laps
function resetStopwatch() {
  clearInterval(timerInterval);
  timerInterval = null;
  elapsedTime = 0;
  lapCount = 0;
  lastLapTime = 0;
  updateDisplay();
  resetLapList();

  startButton.classList.remove('hidden');
  pauseButton.classList.add('hidden');
  resumeButton.classList.add('hidden');
  lapButton.classList.add('hidden');
}

// Add a new lap record to the list
function recordLap() {
  lapCount += 1;
  const lapTime = elapsedTime - lastLapTime;
  lastLapTime = elapsedTime;

  if (lapsList.querySelector('.empty-state')) {
    lapsList.innerHTML = '';
  }

  const lapItem = document.createElement('li');
  lapItem.innerHTML = `
    <span class="lap-number">Lap ${lapCount}</span>
    <span class="lap-time">${formatTime(lapTime)}</span>
    <span class="lap-total">${formatTime(elapsedTime)}</span>
  `;
  lapsList.prepend(lapItem);
}

// Reset the lap list UI to its initial state
function resetLapList() {
  lapsList.innerHTML = '<li class="empty-state">No laps yet. Press <strong>Lap</strong> to start saving times.</li>';
}

// Event listeners for interactive buttons
startButton.addEventListener('click', startStopwatch);
pauseButton.addEventListener('click', pauseStopwatch);
resumeButton.addEventListener('click', resumeStopwatch);
resetButton.addEventListener('click', resetStopwatch);
lapButton.addEventListener('click', recordLap);

// Initialize page state on load
updateDisplay();
resetLapList();
