import { describe, expect, test } from "bun:test";
import { day11_1, day11_2 } from "./day11";
import { inputFile } from "../utils/input";

describe("Day 11: Sprawling Warehouse", () => {
  test("Part 1, example", async () => {
    expect(day11_1(await inputFile("sample.txt", import.meta.url))).toBe(3545n);
  });

  test("Part 1, puzzle input", async () => {
    expect(day11_1(await inputFile("input.txt", import.meta.url))).toBe(114416610143n);
  });

  test("Part 2, example", async () => {
    expect(day11_2(await inputFile("sample.txt", import.meta.url))).toBe(0);
  });

  test("Part 2, puzzle input", async () => {
    expect(day11_2(await inputFile("input.txt", import.meta.url))).toBe(0);
  });
});
