export function makeBars(stageEl){
  function bars(){
    return Array.from(stageEl.querySelectorAll(".bar"));
  }

  function render(values){
    stageEl.querySelectorAll(".bar").forEach(b => b.remove());

    const maxVal = Math.max(...values);
    values.forEach((v) => {
      const bar = document.createElement("div");
      bar.className = "bar";
      bar.dataset.value = String(v);
      bar.style.height = `${Math.round((v / maxVal) * 300) + 30}px`;

      const label = document.createElement("span");
      label.textContent = v;
      bar.appendChild(label);

      stageEl.appendChild(bar);
    });

    // Keep rangeBox on top
    const rangeBox = stageEl.querySelector(".rangeBox");
    if (rangeBox) stageEl.appendChild(rangeBox);
  }

  function reset(){
    bars().forEach(b => {
      b.style.background = "var(--bar)";
      b.style.opacity = 1;
    });
  }

  function highlight(i, j=null, low=null, high=null){
    const bs = bars();
    const hasRange = Number.isInteger(low) && Number.isInteger(high);
    bs.forEach((b, idx) => {
      if (hasRange && (idx < low || idx > high)){
        b.style.opacity = 0.25;
        b.style.background = "var(--dim)";
      } else {
        b.style.background = "var(--bar)";
        b.style.opacity = 1;
      }
    });
    if (bs[i]) bs[i].style.background = "var(--a)";
    if (bs[i]) bs[i].style.opacity = 1;
    if (j !== null && bs[j]){
      bs[j].style.background = "var(--b)";
      bs[j].style.opacity = 1;
    }
  }

  function markDone(i){
    const bs = bars();
    if (bs[i]){
      bs[i].style.background = "var(--done)";
      bs[i].style.opacity = 1;
    }
  }

  function markFound(i){
    const bs = bars();
    if (bs[i]) bs[i].style.background = "var(--done)";
  }

  function dimOutsideRange(low, high){
    const bs = bars();
    bs.forEach((b, idx) => {
      if (idx < low || idx > high){
        b.style.opacity = 0.25;
        b.style.background = "var(--dim)";
      } else {
        b.style.opacity = 1;
        b.style.background = "var(--bar)";
      }
    });
  }

  function indexToX(idx){
    const bs = bars();
    if (!bs[idx]) return 0;
    const rect = bs[idx].getBoundingClientRect();
    const stageRect = stageEl.getBoundingClientRect();
    return (rect.left - stageRect.left) + rect.width/2;
  }

  return { bars, render, reset, highlight, markDone, markFound, dimOutsideRange, indexToX };
}
