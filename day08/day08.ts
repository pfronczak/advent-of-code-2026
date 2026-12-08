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
  return "";
};
