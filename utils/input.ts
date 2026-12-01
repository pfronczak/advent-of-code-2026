export const inputFile = async (
  fileName: string,
  baseDir: string,
  options: Record<string, any> = { trin: true },
): Promise<string[]> =>
  (await Bun.file(new URL(fileName, baseDir)).text())
    .split(/\r?\n/)
    .map((line) => (options.trim ? line.trim() : line));
