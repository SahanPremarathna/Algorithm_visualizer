import { clamp } from "../utils.js";

export function makeSearchUI({ rangeEl, mLow, mMid, mHigh, barsAPI }){
  function show(){
    rangeEl.style.display = "block";
    mLow.style.display = "block";
    mMid.style.display = "block";
    mHigh.style.display = "block";
  }

  function hide(){
    rangeEl.style.display = "none";
    mLow.style.display = "none";
    mMid.style.display = "none";
    mHigh.style.display = "none";
  }

  function setWindow(low, high, mid=null){
    show();

    const n = barsAPI.bars().length;
    low = clamp(low, 0, n-1);
    high = clamp(high, 0, n-1);

    const leftX = barsAPI.indexToX(low);
    const rightX = barsAPI.indexToX(high);

    const left = Math.min(leftX, rightX);
    const width = Math.abs(rightX - leftX);

    rangeEl.style.left = `${left}px`;
    rangeEl.style.width = `${Math.max(10, width)}px`;

    mLow.style.left = `${leftX}px`;
    mHigh.style.left = `${rightX}px`;

    if (mid !== null){
      const midX = barsAPI.indexToX(mid);
      mMid.style.left = `${midX}px`;
    }
  }

  return { show, hide, setWindow };
}