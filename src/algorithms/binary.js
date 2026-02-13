export function* binaryActions(sortedValues, target){
  let low = 0, high = sortedValues.length - 1;

  while (low <= high){
    const mid = Math.floor((low + high) / 2);

    yield { type:"range", low, high, mid, note:`Window [${low}..${high}], mid=${mid}` };
    yield { type:"compare", i:mid, j:null, note:`Compare mid value with target` };

    if (sortedValues[mid] === target){
      yield { type:"found", i:mid, note:`Found ${target} at index ${mid}` };
      return;
    } else if (sortedValues[mid] < target){
      low = mid + 1;
      yield { type:"move", note:`mid < target → low = mid+1` };
    } else {
      high = mid - 1;
      yield { type:"move", note:`mid > target → high = mid-1` };
    }
  }

  yield { type:"notFound", note:`${target} not found` };
}