import { sleep } from "../utils.js";

export function makeAnimations({ stageEl, barsAPI, getToken }){
  async function animateSwap(i, j, ms){
    const token = getToken();
    const bs = barsAPI.bars();
    if (!bs[i] || !bs[j]) return;

    if (i === j) return;
    if (i > j){
      [i, j] = [j, i];
    }

    const a = bs[i], b = bs[j];

    const aRect1 = a.getBoundingClientRect();
    const bRect1 = b.getBoundingClientRect();

    const aNext = a.nextSibling;
    const bNext = b.nextSibling;

    if (aNext === b){
      stageEl.insertBefore(b, a);
    } else {
      stageEl.insertBefore(b, aNext);
      if (bNext) stageEl.insertBefore(a, bNext);
      else stageEl.appendChild(a);
    }

    const aRect2 = a.getBoundingClientRect();
    const bRect2 = b.getBoundingClientRect();

    const aDx = aRect1.left - aRect2.left;
    const bDx = bRect1.left - bRect2.left;

    a.style.transition = "none";
    b.style.transition = "none";
    a.style.transform = `translateX(${aDx}px)`;
    b.style.transform = `translateX(${bDx}px)`;

    a.offsetHeight;

    a.style.transition = `transform ${ms}ms ease`;
    b.style.transition = `transform ${ms}ms ease`;
    a.style.transform = "translateX(0)";
    b.style.transform = "translateX(0)";

    await sleep(ms);
    if (token !== getToken()) return;

    a.style.transition = "";
    b.style.transition = "";
  }

  return { sleep, animateSwap };
}
