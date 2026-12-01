export const day01_1 = (input: string[]): number => {
  const counts = new Map<number, number>();

  for (let id of input.map(Number)) {
    counts.set(id, (counts.get(id) ?? 0) + 1);
  }

  const sorted = Array.from(counts.keys()).sort((a, b) => counts.get(b)! - counts.get(a)!);

  return sorted[0]! * sorted[1]! * sorted[2]!;
};

export const day01_2 = (input: string[]): number => {
  const counts = new Map<number, number>();

  for (let id of input.map(Number)) {
    counts.set(id, (counts.get(id) ?? 0) + 1);
  }

  const sorted = Array.from(counts.keys()).sort((a, b) => counts.get(a)! - counts.get(b)!);

  return sorted[0]! * sorted[1]! * sorted[2]!;
};
