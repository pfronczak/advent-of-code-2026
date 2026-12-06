export const day06_1 = (input: string[]): number => {
  const links = new Map<number, number[]>();
  for (const line of input) {
    const [from, toStr] = line.split("-");
    const toList = toStr?.split(",");
    for (const to of toList) {
      links.set(Number(from), (links.get(Number(from)) ?? []).concat(Number(to)));
      links.set(Number(to), (links.get(Number(to)) ?? []).concat(Number(from)));
    }
  }

  const corner = links.entries().find(([from, to]) => to.length === 2)[0];
  const diagonal = [corner];
  let curr = corner;
  let connected = links.get(corner);

  while (true) {
    curr = links
      .entries()
      .find(
        ([from, to]) => from !== curr && to.includes(connected[0]) && to.includes(connected[1]),
      )![0];

    diagonal.push(curr);
    if (links.get(curr)?.length === 2) {
      break;
    }

    connected = links.get(curr).filter((to) => to !== connected[0] && to !== connected[1]);
  }

  return diagonal[(diagonal.length - 1) / 2];
};

export const day06_2 = (input: string[]): number => {
  const links = new Map<number, number[]>();
  for (const line of input) {
    const [from, toStr] = line.split("-");
    const toList = toStr.split(",")!;
    for (const to of toList) {
      links.set(Number(from), (links.get(Number(from)) ?? []).concat(Number(to)));
      links.set(Number(to), (links.get(Number(to)) ?? []).concat(Number(from)));
    }
  }
  const N = Math.sqrt(links.size);
  const corner = links.entries().find(([from, to]) => to.length === 2)[0];
  links.delete(corner);
  const directions = [
    [0, 1],
    [1, 0],
    [0, -1],
    [-1, 0],
  ];
  let dir = 0;
  const grid = Array.from({ length: N }, () => Array(N).fill(0));
  grid[0][0] = corner;
  let x = 0,
    y = 1;
  for (let i = 1; i < N * N; i++) {
    if ((x === 0 && y === N - 1) || (x === N - 1 && y === N - 1) || (x === N - 1 && y === 0)) {
      let prev = grid[y - directions[dir][1]][x - directions[dir][0]];
      let match = links.entries().find(([from, to]) => to.length === 2 && to.includes(prev))[0];
      grid[y][x] = match;
      links.delete(match);
    } else if (x === 0 || y === 0 || x === N - 1 || y === N - 1) {
      let prev = grid[y - directions[dir][1]][x - directions[dir][0]];
      let match = links.entries().find(([from, to]) => to.length === 3 && to.includes(prev))[0];
      grid[y][x] = match;
      links.delete(match);
    } else {
      let neighbours = directions.map(([dy, dx]) => grid[y + dy][x + dx]).filter((v) => v !== 0);
      let match = links.entries().find(([from, to]) => neighbours.every((n) => to.includes(n)))[0];
      grid[y][x] = match;
      links.delete(match);
    }

    let newX = x + directions[dir][0];
    let newY = y + directions[dir][1];
    if (newX >= 0 && newX < N && newY >= 0 && newY < N && grid[newY][newX] === 0) {
      x = newX;
      y = newY;
    } else {
      dir = (dir + 1) % 4;
      x += directions[dir][0];
      y += directions[dir][1];
    }
  }

  Bun.write(Bun.stdout, grid.map((row) => row.join(";")).join("\n"));
  Bun.write(Bun.stdout, "\n\n");

  return 0;
};
