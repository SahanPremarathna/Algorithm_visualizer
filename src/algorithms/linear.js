export function* linearActions(values, target){
  for (let i=0; i<values.length; i++){
    yield { type:"compare", i, j:null, note:`Check index ${i}` };
    if (values[i] === target){
      yield { type:"found", i, note:`Found ${target} at index ${i}` };
      return;
    }
  }
  yield { type:"notFound", note:`${target} not found` };
}