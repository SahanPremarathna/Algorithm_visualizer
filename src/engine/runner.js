import { normalizeSpeed } from "./speed.js";

export async function runAlgorithm({ token, getToken, algorithm, renderer, speed, target, values }){
  const actions = algorithm.getActions(values.slice(), target);
  const timings = normalizeSpeed(speed);

  for (const act of actions){
    if (token !== getToken()) return;
    await renderer.applyAction(act, algorithm, timings);
    if (act.type === "found" || act.type === "notFound") break;
  }
}