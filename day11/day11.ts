const runOp = (acc: bigint, expr: string): bigint => {
  const [op, cond] = expr.split(" if ");
  if (cond) {
    const condParts = cond.split(" ");
    if (
      (condParts[1] === "<" && acc >= BigInt(condParts[2])) ||
      (condParts[1] === ">" && acc <= BigInt(condParts[2]))
    ) {
      return acc;
    }
  }
  const opParts = op.split(" ");
  if (opParts[1] === "+") {
    return acc + BigInt(opParts[2]);
  } else {
    return BigInt(opParts[0]) - acc;
  }
};

export const day11_1 = (input: string[]): bigint => {
  let acc = 2026n;
  for (let line of input) {
    acc = runOp(acc, line.split(" = ")[1]);
  }
  return acc;
};

export const day11_2 = (input: string[]): number => {
  return 0;
};
