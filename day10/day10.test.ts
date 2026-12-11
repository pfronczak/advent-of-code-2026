import { describe, expect, test } from "bun:test";
import { day10_1, day10_2 } from "./day10";
import { inputFile } from "../utils/input";

describe("Day 10: Icy Expanse", () => {
  test("Part 1, example", async () => {
    expect(day10_1(await inputFile("sample.txt", import.meta.url))).toBe(48384);
  });

  test("Part 1, puzzle input", async () => {
    expect(day10_1(await inputFile("input.txt", import.meta.url))).toBe(46464897024);
  });

  test("Part 2, example", async () => {
    expect(day10_2(await inputFile("sample.txt", import.meta.url))).toBe(0);
  });

  test("Part 2, puzzle input", async () => {
    expect(day10_2(await inputFile("input.txt", import.meta.url))).toBe(0);
  });
});
