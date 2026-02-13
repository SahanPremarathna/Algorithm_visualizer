export function* insertionActions(values){
  const a = values.slice();
  const n = a.length;

  yield { type:"doneIndex", i:0, note:"First element considered sorted" };

  for (let i=1; i<n; i++){
    let j = i;
    while (j > 0){
      yield { type:"compare", i:j-1, j, note:`Compare to insert into sorted left side` };
      if (a[j-1] <= a[j]) break;

      [a[j-1], a[j]] = [a[j], a[j-1]];
      yield { type:"swap", i:j-1, j, note:`Swap left until correct spot` };
      j--;
    }
    yield { type:"doneIndex", i, note:`Processed index ${i}` };
  }

  yield { type:"doneAll", note:"Array sorted." };
}