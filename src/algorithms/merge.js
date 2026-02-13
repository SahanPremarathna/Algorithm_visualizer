export function* mergeActions(values){
  const a = values.slice();
  const n = a.length;

  if (n <= 1){
    yield { type: "doneAll", note: "Array sorted." };
    return;
  }

  function* sort(left, right){
    if (left >= right){
      yield { type: "move", note: `Single-element subarray at index ${left} is already sorted` };
      return;
    }

    const mid = Math.floor((left + right) / 2);
    yield { type: "range", low: left, high: right, mid, note: `Split range [${left}..${right}] at mid ${mid}` };
    yield* sort(left, mid);
    yield* sort(mid + 1, right);
    yield { type: "range", low: left, high: right, mid, note: `Merge sorted halves [${left}..${mid}] and [${mid + 1}..${right}]` };
    yield* merge(left, mid, right);
  }

  function* merge(left, mid, right){
    let i = left;
    let j = mid + 1;
    let localMid = mid;

    while (i <= localMid && j <= right){
      yield { type: "compare", i, j, low: left, high: right, note: `Merge: compare a[${i}] and a[${j}]` };

      if (a[i] <= a[j]){
        yield { type: "move", note: `Keep ${a[i]} on the left side of merged range` };
        i++;
        continue;
      }

      const valueToInsert = a[j];
      yield { type: "move", note: `Take ${valueToInsert} from right half and insert at index ${i}` };
      let k = j;
      while (k > i){
        [a[k - 1], a[k]] = [a[k], a[k - 1]];
        yield { type: "swap", i: k - 1, j: k, note: `Move ${a[k - 1]} into merged position` };
        k--;
      }

      i++;
      localMid++;
      j++;
    }

    yield { type: "move", note: `Range [${left}..${right}] is now merged and sorted` };
  }

  yield* sort(0, n - 1);
  yield { type: "doneAll", note: "Array sorted." };
}
