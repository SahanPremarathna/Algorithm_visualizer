export function buildAlgorithmButtons({ containerEl, algorithms, getActiveKey, onSelect }){
  containerEl.innerHTML = "";

  Object.values(algorithms).forEach((meta) => {
    const btn = document.createElement("button");
    btn.className = "alg";
    btn.textContent = meta.name;

    const refreshActive = () => {
      btn.classList.toggle("active", meta.key === getActiveKey());
    };

    refreshActive();

    btn.addEventListener("click", () => {
      onSelect(meta.key);
      // refresh all buttons
      containerEl.querySelectorAll("button.alg").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
    });

    containerEl.appendChild(btn);
  });
}

export function setControlsEnabled({ algButtonsContainer, startBtn, stopBtn, newBtn, targetInput, speedSelect, enabled }){
  algButtonsContainer.querySelectorAll("button.alg").forEach(b => b.disabled = !enabled);
  targetInput.disabled = !enabled;
  speedSelect.disabled = !enabled;

  // Start/Stop/New are controlled outside (more predictable)
  // (We still let caller decide)
  void startBtn; void stopBtn; void newBtn;
}