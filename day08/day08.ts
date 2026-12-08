export const day08_1 = (input: string[]): string => {
  const seed = input[0].split(": ")[1];
  const pwStart = parseInt(input[1].split(": ")[1]);
  const pwLen = parseInt(input[2].split(": ")[1]);

  const str = seed.split("");
  let step = 1;
  while (str.length < pwStart + pwLen) {
    for (let i = 2 * step - 2; i >= step - 1; i--) {
      str.push(str[i]);
    }
    step++;
  }
  return str.slice(pwStart - 1, pwStart - 1 + pwLen).join("");
};

export const day08_2 = (input: string[]): string => {
  const offset = 100000000000000;
  const seed = input[0].split(": ")[1];
  const pwStart = parseInt(input[1].split(": ")[1]) + offset;
  const pwLen = parseInt(input[2].split(": ")[1]);

  const finalStep = Math.trunc(Math.sqrt(2 * pwStart));
  const startIdx = (finalStep * (finalStep + 1)) / 2 + seed.length;
  const endIdx = (finalStep * (finalStep + 1)) / 2 + seed.length + finalStep;
  const pwMirrorStart = finalStep + endIdx - (pwStart - 1) - pwLen + 1;

  console.log(finalStep);
  console.log(startIdx);
  console.log(endIdx);
  console.log(pwMirrorStart);

  const str = seed.split("");
  let step = 1;
  while (str.length < pwMirrorStart) {
    for (let i = 2 * step - 2; i >= step - 1; i--) {
      str.push(str[i]);
    }
    step++;
  }

  console.log(str.length);

  return str
    .slice(pwMirrorStart, pwMirrorStart + pwLen)
    .reverse()
    .join("");
};
