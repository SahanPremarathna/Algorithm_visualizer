export function makeExplain(explainEl){
  return {
    set(html){ explainEl.innerHTML = html; }
  };
}