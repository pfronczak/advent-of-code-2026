const findItem = (
  item: string,
  locInstr: Map<string, string[]>,
  locations: Map<string, number[]>,
): number[] => {
  if (locations.has(item)) return locations.get(item);

  const instructions = locInstr.get(item);
  let coords;

  if (instructions[1] === "at") {
    coords = instructions[2].split(",").map(Number);
  } else if (instructions[2] === "from") {
    coords = findItem(instructions[3], locInstr, locations);
    const delta = instructions[1].split(",");
    if (delta[0].startsWith("+")) {
      coords[0] += parseInt(delta[0].substring(1));
    } else {
      coords[0] -= parseInt(delta[0].substring(1));
    }
    if (delta[1].startsWith("+")) {
      coords[1] += parseInt(delta[1].substring(1));
    } else {
      coords[1] -= parseInt(delta[1].substring(1));
    }
  } else if (instructions[1] === "between") {
    const item1 = findItem(instructions[2], locInstr, locations);
    const item2 = findItem(instructions[4], locInstr, locations);
    coords = [item1[0] + (item2[0] - item1[0]) / 2, item1[1] + (item2[1] - item1[1]) / 2];
  }

  locations.set(item, coords);
  return coords;
};

export const day07_1 = (input: string[]): string => {
  const locInstr = new Map<string, string[]>(
    input.map((line) => {
      const tokens = line.split(" ");
      return [tokens[0], tokens.slice(1)];
    }),
  );
  const locations = new Map<string, number[]>();
  return findItem("SHOVEL", locInstr, locations).join(",");
};

export const day07_2 = (input: string[]): string => {
  const locInstr = new Map<string, string[]>();
  const locations = new Map<string, number[]>();
  return findItem("X", locInstr, locations).join(",");
};
