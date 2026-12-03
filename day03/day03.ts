export const day03_1 = (input: string[]): number => {
  const grid: string[][] = input.map((line) => line.split(""));
  const width = grid[0]!.length;
  const height = grid.length;
  let squares = 0;

  for (let y = 0; y < height - 1; y++) {
    for (let x = 0; x < width - 1; x++) {
      if (grid[y]![x] === "#") {
        for (let j = 1; j < width && y + j < height; j++) {
          if (grid[y]![x + j] === "#") {
            if (grid[y + j]![x + j] === "#" && grid[y + j]![x] === "#") {
              squares++;
            }
          }
        }
      }
    }
  }

  return squares;
};

export const day03_2 = (input: string[]): number => {
  const grid: string[][] = input.map((line) => line.split(""));
  const points: { x: number; y: number }[] = [];

  for (let y = 0; y < grid.length; y++) {
    for (let x = 0; x < grid[y]!.length; x++) {
      if (grid[y]![x] === "#") {
        points.push({ x, y });
      }
    }
  }

  let squares = 0;

  for (let i = 0; i < points.length - 2; i++) {
    for (let j = i + 1; j < points.length - 1; j++) {
      for (let k = j + 1; k < points.length; k++) {
        const v1 = {
          x: points[j]!.x - points[i]!.x,
          y: points[j]!.y - points[i]!.y,
        };
        const v2 = {
          x: points[k]!.x - points[i]!.x,
          y: points[k]!.y - points[i]!.y,
        };

        if (v1.x * v2.x + v1.y * v2.y === 0 && v1.x ** 2 + v1.y ** 2 === v2.x ** 2 + v2.y ** 2) {
          if (grid[points[j]!.y + v2.y]?.[points[j]!.x + v2.x] === "#") {
            squares++;
          }
        }
      }
    }
  }

  return squares;
};
