const DEFAULT_DURATION = 25 * 60; // 25 minutes in seconds

let remaining = DEFAULT_DURATION;
let intervalId = null;

const display = document.getElementById("display");
const startBtn = document.getElementById("startBtn");
const stopBtn = document.getElementById("stopBtn");
const resetBtn = document.getElementById("resetBtn");

function format(seconds) {
  const m = Math.floor(seconds / 60)
    .toString()
    .padStart(2, "0");
  const s = (seconds % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
}

function render() {
  display.textContent = format(remaining);
}

function start() {
  if (intervalId !== null) return;
  intervalId = setInterval(() => {
    if (remaining <= 0) {
      stop();
      return;
    }
    remaining -= 1;
    render();
  }, 1000);
}

function stop() {
  if (intervalId === null) return;
  clearInterval(intervalId);
  intervalId = null;
}

function reset() {
  stop();
  remaining = DEFAULT_DURATION;
  render();
}

startBtn.addEventListener("click", start);
stopBtn.addEventListener("click", stop);
resetBtn.addEventListener("click", reset);

render();
