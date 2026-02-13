export function createTokenController(){
  let token = 0;
  return {
    next(){ token += 1; return token; },
    cancel(){ token += 1; },
    get(){ return token; }
  };
}