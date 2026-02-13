export function makeStatus(statusEl){
  return {
    set(text){ statusEl.textContent = text; }
  };
}