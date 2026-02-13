// src/engine/speed.js
export function normalizeSpeed(speed){
  const step = Math.max(0, Number(speed) || 0);

  return {
    step,                      // used for compare
    swap: Math.max(120, step), // swap animation duration
    micro: Math.max(15, Math.round(step * 0.25)), // tiny gap after swap
    range: Math.max(60, Math.round(step * 0.8)),  // binary range animation pause
    done: Math.max(40, Math.round(step * 0.6)),   // doneIndex pause
  };
}