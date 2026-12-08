import { describe, expect, test } from "bun:test";
import { day07_1, day07_2 } from "./day07";
import { inputFile } from "../utils/input";

describe("Day 07: Lava Flows", () => {
  test("Part 1, example", async () => {
    expect(day07_1(await inputFile("sample.txt", import.meta.url))).toBe("10185,13797");
  });

  test("Part 1, puzzle input", async () => {
    expect(day07_1(await inputFile("input.txt", import.meta.url))).toBe("11864,12266");
  });

  test("Part 2, puzzle input", async () => {
    expect(day07_2(await inputFile("input.txt", import.meta.url))).toBe("");
  });
});
