export function* selectionActions(values){
  const a = values.slice();
  const n = a.length;

  for (let start=0; start<n; start++){
    let min = start;

    for (let j=start+1; j<n; j++){
      yield { type:"compare", i:min, j, note:`Find min in remaining range` };
      if (a[j] < a[min]) min = j;
    }

    if (min !== start){
      [a[start], a[min]] = [a[min], a[start]];
      yield { type:"swap", i:start, j:min, note:`Place min at position ${start}` };
    }

    yield { type:"doneIndex", i:start, note:`Index ${start} fixed` };
  }

  yield { type:"doneAll", note:"Array sorted." };
}