import { describe, expect, test } from "bun:test";
import { day06_1, day06_2 } from "./day06";
import { inputFile } from "../utils/input";

describe("Day 06: Obscured Airfield", () => {
  test("Part 1, example", async () => {
    expect(day06_1(await inputFile("sample.txt", import.meta.url))).toBe(6);
  });

  test("Part 1, puzzle input", async () => {
    expect(day06_1(await inputFile("input.txt", import.meta.url))).toBe(1461);
  });

  test("Part 2, example", async () => {
    expect(day06_2(await inputFile("sample.txt", import.meta.url))).toBe(0);
  });

  test("Part 2, puzzle input", async () => {
    expect(day06_2(await inputFile("input.txt", import.meta.url))).toBe(0);
  });
});
