const WAYPOINTS: Record<string, number> = {
  r: 1,
  o: 2,
  y: 3,
  g: 4,
  b: 5,
  v: 6,
};

export const day02_1 = (input: string[]): number => {
  let dist = 0;
  let pos = 1;

  for (let step of input[0]!) {
    dist += WAYPOINTS[step]! - pos;
    if (WAYPOINTS[step]! - pos <= 0) dist += 6;
    pos = WAYPOINTS[step]!;
  }

  return dist;
};

export const day02_2 = (input: string[]): number => {
  const counts = new Map<string, number>();
  for (let step of input[0]!) {
    counts.set(step, (counts.get(step) ?? 0) + 1);
  }

  let dist = 0;
  let pos = 1;

  while (counts.size > 0) {
    let maxMove = 0;
    let maxStep = "r";
    for (let step of counts.keys()) {
      let delta = WAYPOINTS[step]! - pos;
      if (delta <= 0) delta += 6;
      if (delta > maxMove) {
        maxMove = delta;
        maxStep = step;
      }
    }

    dist += maxMove;
    pos = WAYPOINTS[maxStep]!;
    if (counts.get(maxStep) === 1) counts.delete(maxStep);
    else counts.set(maxStep, counts.get(maxStep)! - 1);
  }

  return dist;
};
