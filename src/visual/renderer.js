export function makeRenderer({ barsAPI, searchUI, animations, status }){
  // t = timings object from normalizeSpeed()
  // { step, swap, micro, range, done }
  async function applyAction(act, algorithm, t){
    if (act.type === "compare"){
      if (algorithm.kind === "search" && algorithm.key !== "binary") searchUI.hide();
      barsAPI.highlight(act.i, act.j ?? null, act.low, act.high);
      status.set(`${algorithm.name}\n${act.note}`);
      await animations.sleep(t.step);
    }
    else if (act.type === "swap"){
      barsAPI.highlight(act.i, act.j);
      status.set(`${algorithm.name}\n${act.note}`);
      await animations.animateSwap(act.i, act.j, t.swap);
      await animations.sleep(t.micro);
    }
    else if (act.type === "doneIndex"){
      barsAPI.markDone(act.i);
      status.set(`${algorithm.name}\n${act.note}`);
      await animations.sleep(t.done);
    }
    else if (act.type === "doneAll"){
      barsAPI.bars().forEach((_, i) => barsAPI.markDone(i));
      if (algorithm.kind === "sort") searchUI.hide();
      status.set(`${algorithm.name}\n${act.note}`);
      // keep a small pause at end so user can see it finished
      await animations.sleep(Math.max(80, t.step));
    }
    else if (act.type === "range"){
      searchUI.setWindow(act.low, act.high, act.mid);
      barsAPI.dimOutsideRange(act.low, act.high);
      status.set(`${algorithm.name}\n${act.note}`);
      await animations.sleep(t.range);
    }
    else if (act.type === "move"){
      status.set(`${algorithm.name}\n${act.note}`);
      // move is just a message pause, keep it a bit shorter than range
      await animations.sleep(Math.max(40, Math.round(t.step * 0.7)));
    }
    else if (act.type === "found"){
      barsAPI.markFound(act.i);
      status.set(`${algorithm.name}\n✅ ${act.note}`);
    }
    else if (act.type === "notFound"){
      status.set(`${algorithm.name}\n❌ ${act.note}`);
    }
  }

  return { applyAction };
}
