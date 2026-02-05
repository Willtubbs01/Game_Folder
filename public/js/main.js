const gameCanvas = document.getElementById("game");
const gameCtx = gameCanvas.getContext("2d");

const uiCanvas = document.getElementById("ui");
const uiCtx = uiCanvas.getContext("2d");

// Internal game resolution (your "world" resolution)
const BASE_W = 800;
const BASE_H = 600;

gameCanvas.width = BASE_W;
gameCanvas.height = BASE_H;

// Keep pixel art crisp when scaling the GAME canvas
gameCtx.imageSmoothingEnabled = false;

// UI canvas should match the real screen pixels for crisp text
function resizeUI() {
  uiCanvas.width = window.innerWidth;
  uiCanvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeUI);
resizeUI();

let last = performance.now();
let fps = 0;

function update(dt) {
  // game logic goes here
}

function drawGame() {
  // draw your game to the internal-resolution canvas
  gameCtx.fillStyle = "white";
  gameCtx.fillRect(0, 0, BASE_W, BASE_H);

  // example placeholder so you know it's drawing
  gameCtx.fillStyle = "black";
  gameCtx.fillRect(100, 100, 50, 50);
}

function drawUI() {
  // clear UI (screen-resolution)
  uiCtx.clearRect(0, 0, uiCanvas.width, uiCanvas.height);

  // crisp FPS in bottom-left of the screen
  uiCtx.fillStyle = "black";
  uiCtx.font = "16px monospace";
  uiCtx.textBaseline = "bottom";
  uiCtx.fillText(`FPS: ${fps}`, 10, uiCanvas.height - 10);
}

function loop(now) {
  const dt = (now - last) / 1000;
  last = now;

  const safeDt = Math.min(dt, 0.05);
  fps = Math.round(1 / safeDt);

  update(safeDt);
  drawGame();
  drawUI();

  requestAnimationFrame(loop);
}

requestAnimationFrame(loop);
