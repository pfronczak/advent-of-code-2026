import { describe, expect, test } from "bun:test";
import { day04_1, day04_2 } from "./day04";
import { inputFile } from "../utils/input";

describe("Day 04: Perilous Pier", () => {
  test("Part 1, example", async () => {
    expect(day04_1(await inputFile("sample.txt", import.meta.url))).toBe(16);
  });

  test("Part 1, puzzle input", async () => {
    expect(day04_1(await inputFile("input.txt", import.meta.url))).toBe(8135);
  });

  test("Part 2, example", async () => {
    expect(day04_2(await inputFile("sample2.txt", import.meta.url))).toBe(16);
  });

  test("Part 2, puzzle input", async () => {
    expect(day04_2(await inputFile("input.txt", import.meta.url))).toBe(1782);
  });
});
