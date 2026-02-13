export function* bubbleActions(values){
  const a = values.slice();
  const n = a.length;

  for (let end = n-1; end > 0; end--){
    for (let i=0; i<end; i++){
      yield { type:"compare", i, j:i+1, note:`Compare a[${i}] and a[${i+1}]` };
      if (a[i] > a[i+1]){
        [a[i], a[i+1]] = [a[i+1], a[i]];
        yield { type:"swap", i, j:i+1, note:`Swap because out of order` };
      }
    }
    yield { type:"doneIndex", i:end, note:`Index ${end} is in final position` };
  }

  yield { type:"doneAll", note:"Array sorted." };
}