import { ALGORITHMS } from "./registry.js";
import { randomArray, sortedRandomArray } from "./utils.js";

import { createTokenController } from "./engine/tokens.js";
import { runAlgorithm } from "./engine/runner.js";

import { makeBars } from "./visual/bars.js";
import { makeSearchUI } from "./visual/searchUI.js";
import { makeAnimations } from "./visual/animations.js";
import { makeRenderer } from "./visual/renderer.js";

import { initTheme, toggleTheme } from "./theme.js";

import { makeStatus } from "./ui/status.js";
import { makeExplain } from "./ui/explain.js";
import { buildAlgorithmButtons, setControlsEnabled } from "./ui/controls.js";

// DOM
const stageEl = document.getElementById("stage");
const startBtn = document.getElementById("startBtn");
const stopBtn = document.getElementById("stopBtn");
const newBtn = document.getElementById("newBtn");
const statusBox = document.getElementById("statusBox");
const explainBox = document.getElementById("explainBox");
const speedSelect = document.getElementById("speedSelect");
const targetInput = document.getElementById("targetInput");
const algoButtonsEl = document.getElementById("algoButtons");
const themeBtn = document.getElementById("themeBtn");

const rangeEl = document.getElementById("range");
const mLow = document.getElementById("mLow");
const mMid = document.getElementById("mMid");
const mHigh = document.getElementById("mHigh");

// State
let activeKey = "bubble";
let arr = randomArray();

const tokens = createTokenController();

// Services
const status = makeStatus(statusBox);
const explain = makeExplain(explainBox);

const barsAPI = makeBars(stageEl);
const searchUI = makeSearchUI({ rangeEl, mLow, mMid, mHigh, barsAPI });
const animations = makeAnimations({ stageEl, barsAPI, getToken: () => tokens.get() });
const renderer = makeRenderer({ barsAPI, searchUI, animations, status });

function cleanupUI(){
  startBtn.textContent = "Start";
  stopBtn.disabled = true;
  newBtn.disabled = false;

  setControlsEnabled({
    algButtonsContainer: algoButtonsEl,
    startBtn, stopBtn, newBtn,
    targetInput, speedSelect,
    enabled: true
  });

  targetInput.disabled = false;
  speedSelect.disabled = false;
}

function lockUIRunning(){
  startBtn.textContent = "Restart";
  stopBtn.disabled = false;
  newBtn.disabled = true;

  setControlsEnabled({
    algButtonsContainer: algoButtonsEl,
    startBtn, stopBtn, newBtn,
    targetInput, speedSelect,
    enabled: false
  });
}

function refreshExplanation(){
  explain.set(ALGORITHMS[activeKey].descriptionHtml || "");
}

function prepareArrayForAlgo(){
  const meta = ALGORITHMS[activeKey];
  arr = (meta.kind === "search" && meta.needsSorted) ? sortedRandomArray() : arr;
  barsAPI.render(arr);
  barsAPI.reset();
  searchUI.hide();
}

function selectAlgorithm(key){
  tokens.cancel(); // stop any run
  activeKey = key;
  prepareArrayForAlgo();
  refreshExplanation();
  status.set(`Selected: ${ALGORITHMS[activeKey].name}\nReady.`);
  cleanupUI();
}

async function startOrRestart(){
  const token = tokens.next(); // cancels older run instantly
  lockUIRunning();

  const algo = ALGORITHMS[activeKey];
  const speed = Number(speedSelect.value);
  const target = Number(targetInput.value);

  // ensure sorted array for binary search demos
  if (algo.kind === "search" && algo.needsSorted){
    arr = arr.slice().sort((a,b)=>a-b);
    barsAPI.render(arr);
  }

  barsAPI.reset();
  searchUI.hide();

  await runAlgorithm({
    token,
    getToken: () => tokens.get(),
    algorithm: algo,
    renderer,
    speed,
    target,
    values: arr
  });

  if (token === tokens.get()) cleanupUI();
}

function stop(){
  tokens.cancel();
  barsAPI.reset();
  searchUI.hide();
  status.set("Stopped.\nReady.");
  cleanupUI();
}

function newArray(){
  tokens.cancel();
  const meta = ALGORITHMS[activeKey];

  arr = (meta.kind === "search" && meta.needsSorted) ? sortedRandomArray() : randomArray();
  barsAPI.render(arr);
  barsAPI.reset();
  searchUI.hide();

  status.set("New array generated.\nReady.");
  cleanupUI();
}

// Buttons
startBtn.addEventListener("click", startOrRestart);
stopBtn.addEventListener("click", stop);
newBtn.addEventListener("click", newArray);
themeBtn.addEventListener("click", () => {
  toggleTheme();
  updateThemeIcon();
});

function updateThemeIcon(){
  const theme = document.documentElement.dataset.theme;
  themeBtn.textContent = theme === "dark" ? "🌙" : "☀️";
}

// Build algorithm buttons from registry
buildAlgorithmButtons({
  containerEl: algoButtonsEl,
  algorithms: ALGORITHMS,
  getActiveKey: () => activeKey,
  onSelect: selectAlgorithm
});

// Init
initTheme();
updateThemeIcon();
barsAPI.render(arr);
searchUI.hide();
refreshExplanation();
status.set(`Selected: ${ALGORITHMS[activeKey].name}\nReady.`);
cleanupUI();