import { describe, expect, test } from "bun:test";
import { day09_1, day09_2 } from "./day09";
import { inputFile } from "../utils/input";

describe("Day 09: Peaceful Parlor", () => {
  test("Part 1, examples", async () => {
    expect(day09_1(await inputFile("sample.txt", import.meta.url))).toBe(50104);
    expect(day09_1(await inputFile("sample2.txt", import.meta.url))).toBe(1853455);
    expect(day09_1(await inputFile("sample3.txt", import.meta.url))).toBe(290521);
  });

  test("Part 1, puzzle input", async () => {
    expect(day09_1(await inputFile("input.txt", import.meta.url))).toBe(7875755811);
  });

  test("Part 2, example", async () => {
    expect(day09_2(await inputFile("sample.txt", import.meta.url))).toBe(0);
  });

  test("Part 2, puzzle input", async () => {
    expect(day09_2(await inputFile("input.txt", import.meta.url))).toBe(0);
  });
});
