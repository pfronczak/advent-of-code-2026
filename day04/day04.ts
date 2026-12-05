const allEqual = (code: string[], start: number, step: number) => {
  let equal = true;
  let first = code[start];
  for (let i = start; i < code.length; i += step) {
    if (first === "?") first = code[i];
    if (code[i] !== first && code[i] !== "?") {
      return false;
    }
  }
  return equal;
};

export const day04_1 = (input: string[]): number => {
  let sum = 0;

  for (const code of input.map((line) => line.split(""))) {
    for (let cycle = 1; cycle <= code.length; cycle++) {
      let matches = true;
      for (let i = 0; i < cycle; i++) {
        if (!allEqual(code, i, cycle)) {
          matches = false;
          break;
        }
      }
      if (matches) {
        sum += cycle;
        break;
      }
    }
  }

  return sum;
};

export const day04_2 = (input: string[]): number => {
  return day04_1([input.join("")]);
};
