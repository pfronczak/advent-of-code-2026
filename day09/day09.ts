export const day09_1 = (input: string[]): number => {
  const grid = input.map((line) => line.split(""));
  let changed = false;
  do {
    changed = false;
    for (let y = 0; y < grid.length; y++) {
      for (let x = 0; x < grid[0].length; x++) {
        if (grid[y][x] !== ".") continue;

        const canConnect: Record<string, boolean> = {
          up: false,
          down: false,
          left: false,
          right: false,
        };

        if (y > 0 && ["|", "F", "7"].includes(grid[y - 1][x])) canConnect.up = true;
        if (y < grid.length - 1 && ["|", "J", "L"].includes(grid[y + 1][x])) canConnect.down = true;
        if (x > 0 && ["-", "F", "L"].includes(grid[y][x - 1])) canConnect.left = true;
        if (x < grid[0].length - 1 && ["-", "J", "7"].includes(grid[y][x + 1]))
          canConnect.right = true;

        if (Object.keys(canConnect).filter((key) => canConnect[key]).length < 2) {
          if (y > 0 && [".", "|", "F", "7"].includes(grid[y - 1][x])) canConnect.up = true;
          if (y < grid.length - 1 && [".", "|", "J", "L"].includes(grid[y + 1][x]))
            canConnect.down = true;
          if (x > 0 && [".", "-", "F", "L"].includes(grid[y][x - 1])) canConnect.left = true;
          if (x < grid[0].length - 1 && [".", "-", "J", "7"].includes(grid[y][x + 1]))
            canConnect.right = true;
        }

        if (Object.keys(canConnect).filter((key) => canConnect[key]).length === 2) {
          if (canConnect.left && canConnect.right) grid[y][x] = "-";
          if (canConnect.up && canConnect.down) grid[y][x] = "|";
          if (canConnect.left && canConnect.down) grid[y][x] = "7";
          if (canConnect.left && canConnect.up) grid[y][x] = "J";
          if (canConnect.right && canConnect.down) grid[y][x] = "F";
          if (canConnect.right && canConnect.up) grid[y][x] = "L";
          changed = true;
        }
      }
    }
  } while (changed);

  // console.log(grid);

  const baseTime = new Map<string, number>([
    [".", 0],
    ["#", 0],
    ["|", 2],
    ["-", 3],
    ["F", 5],
    ["7", 7],
    ["L", 11],
    ["J", 13],
  ]);
  let totalTime = 0;
  for (let y = 0; y < grid.length; y++) {
    for (let x = 0; x < grid[0].length; x++) {
      totalTime += baseTime.get(grid[y][x]) * (1 + y + x * 1000);
    }
  }

  return totalTime;
};

export const day09_2 = (input: string[]): number => {
  return 0;
};
