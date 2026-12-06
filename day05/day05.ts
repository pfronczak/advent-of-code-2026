const applyButton = (value: string, button: string): string => {
  if (button.startsWith("[*")) {
    return (parseInt(value) * parseInt(button.charAt(2))).toString();
  } else if (button.startsWith("[/")) {
    return Math.trunc(parseInt(value) / parseInt(button.charAt(2))).toString();
  } else if (button.indexOf("->") > 0) {
    return value.replaceAll(button.charAt(1), button.charAt(4));
  } else if (button === "[oct]") {
    return parseInt(value).toString(8);
  } else if (button === "[bksp]") {
    return value.length === 1 ? "0" : value.substring(0, value.length - 1);
  }
  return value === "0" ? button.charAt(1) : value.concat(button.charAt(1));
};

export const press = (
  value: string,
  buttons: string[],
  count: number,
  possibleNumbers: Set<string>,
) => {
  if (count > 3) return;

  for (const button of buttons) {
    let newVal = applyButton(value, button);
    possibleNumbers.add(newVal);
    press(newVal, buttons, count + 1, possibleNumbers);
  }
};

export const day05_1 = (input: string[]): number => {
  const buttons = input[0]!.split(" ");
  const possibleNumbers = new Set<string>(["0"]);

  press("0", buttons, 1, possibleNumbers);

  return Array.from(possibleNumbers).reduce((sum, n) => sum + parseInt(n), 0);
};

export const day05_2 = (input: string[]): number => {
  const buttons = input[0]!.split(" ");
  const possibleNumbers = new Set<string>(["0"]);

  const seen = new Set<string>();
  const queue = buttons.map((button) => ["0", button]);
  while (queue.length > 0) {
    const [value, button] = queue.shift()!;
    seen.add(`${value}:${button}`);

    let newVal = applyButton(value!, button!);
    if (newVal.length > 4) continue;
    possibleNumbers.add(newVal);
    for (const nextButton of buttons) {
      if (!seen.has(`${newVal}:${nextButton}`)) {
        queue.push([newVal, nextButton]);
      }
    }
  }

  return Array.from(possibleNumbers).reduce((sum, n) => sum + parseInt(n), 0);
};
