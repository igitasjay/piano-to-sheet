// =====================================================================
// Lesson 1: hearing the piano
// =====================================================================

// How many samples are drawn on the screen at one time.
const SAMPLES_ON_SCREEN = 2048;

// The parts of the page we use (they are defined in index.html).
const listenButton = document.getElementById("listen");
const info = document.getElementById("info");
const canvas = document.getElementById("waveform");
const pen = canvas.getContext("2d"); // draws lines on the canvas

let audioContext = null; // the browser's sound system
let analyser = null;     // gives us the latest samples from the microphone
let samples = null;      // the list where the latest samples are stored


// ---------------------------------------------------------------------
// BLANK 1 (filled in by Claude when we moved to the training section)
// A sample is a number from -1 to +1.
// The canvas is `height` pixels tall. On a canvas, y = 0 is the TOP edge
// and y = height is the BOTTOM edge.
// Return the y position where this sample should be drawn, so that:
//   sample = +1  is drawn at the top edge
//   sample =  0  is drawn in the middle
//   sample = -1  is drawn at the bottom edge
// ---------------------------------------------------------------------
function sampleToY(sample, height) {
  return (1 - sample) * height / 2;
}


// ---------------------------------------------------------------------
// BLANK 2 (filled in by Claude when we moved to the training section)
// The screen shows `sampleCount` samples. The microphone takes
// `sampleRate` samples per second.
// Return how many milliseconds of sound are on the screen.
// (1 second = 1000 milliseconds)
// ---------------------------------------------------------------------
function millisecondsOnScreen(sampleCount, sampleRate) {
  return (sampleCount / sampleRate) * 1000;
}


// =====================================================================
// Code below this line is given. Read it, but you don't need to change it.
// =====================================================================

async function startListening() {
  // Ask the browser for the microphone. The three settings turn off
  // processing made for phone calls, which would change the piano sound.
  const stream = await navigator.mediaDevices.getUserMedia({
    audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false },
  });

  audioContext = new AudioContext();
  const microphone = audioContext.createMediaStreamSource(stream);
  analyser = audioContext.createAnalyser();
  analyser.fftSize = SAMPLES_ON_SCREEN; // how many samples the analyser keeps
  microphone.connect(analyser);
  samples = new Float32Array(SAMPLES_ON_SCREEN);

  const ms = millisecondsOnScreen(SAMPLES_ON_SCREEN, audioContext.sampleRate);
  info.textContent =
    `Sample rate: ${audioContext.sampleRate} samples per second. ` +
    `The screen shows ${SAMPLES_ON_SCREEN} samples = ${ms.toFixed(1)} milliseconds of sound.`;

  listenButton.textContent = "Listening";
  listenButton.disabled = true;
  drawWaveform();
}

function drawWaveform() {
  // Copy the latest samples from the microphone into our list.
  analyser.getFloatTimeDomainData(samples);

  // Clear the canvas and draw a gray line through the middle (sample = 0).
  pen.clearRect(0, 0, canvas.width, canvas.height);
  pen.strokeStyle = "#ddd";
  pen.beginPath();
  pen.moveTo(0, canvas.height / 2);
  pen.lineTo(canvas.width, canvas.height / 2);
  pen.stroke();

  // Draw the waveform: one point per sample, left to right.
  pen.strokeStyle = "#1a5fb4";
  pen.lineWidth = 2;
  pen.beginPath();
  for (let i = 0; i < samples.length; i++) {
    const x = (i / (samples.length - 1)) * canvas.width;
    const y = sampleToY(samples[i], canvas.height);
    if (i === 0) pen.moveTo(x, y);
    else pen.lineTo(x, y);
  }
  pen.stroke();

  // Ask the browser to run this function again before the next screen refresh.
  requestAnimationFrame(drawWaveform);
}

listenButton.addEventListener("click", () => {
  startListening().catch((error) => {
    info.textContent = "Could not use the microphone: " + error.message;
  });
});
