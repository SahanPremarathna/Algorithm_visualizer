export const sleep = (ms) => new Promise(r => setTimeout(r, ms));
export const clamp = (n, a, b) => Math.max(a, Math.min(b, n));

export function randomArray(n=28, min=5, max=100){
  return Array.from({length:n}, () => Math.floor(Math.random()*(max-min+1))+min);
}

export function sortedRandomArray(n=28, min=5, max=100){
  const arr = randomArray(n, min, max);
  arr.sort((a,b)=>a-b);
  return arr;
}