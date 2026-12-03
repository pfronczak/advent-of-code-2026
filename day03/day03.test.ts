import { describe, expect, test } from "bun:test";
import { day03_1, day03_2 } from "./day03";
import { inputFile } from "../utils/input";

describe("Day 03: Foggy Forest", () => {
  test("Part 1, example", async () => {
    const samples = await inputFile("sample.txt", import.meta.url);
    expect(day03_1(samples.slice(0, 5))).toBe(1);
    expect(day03_1(samples.slice(6, 11))).toBe(1);
    expect(day03_1(samples.slice(12, 17))).toBe(1);
    expect(day03_1(samples.slice(18, 23))).toBe(1);

    expect(day03_1(samples.slice(24, 28))).toBe(2);
    expect(day03_1(samples.slice(29, 34))).toBe(2);
    expect(day03_1(samples.slice(35, 42))).toBe(2);
    expect(day03_1(samples.slice(43, 48))).toBe(2);

    expect(day03_1(samples.slice(49, 54))).toBe(5);

    expect(day03_1(samples.slice(55, 60))).toBe(30);
  });

  test("Part 1, puzzle input", async () => {
    expect(day03_1(await inputFile("input.txt", import.meta.url))).toBe(283);
  });

  test("Part 2, example", async () => {
    const samples = await inputFile("sample2.txt", import.meta.url);
    expect(day03_2(samples.slice(0, 5))).toBe(1);
    expect(day03_2(samples.slice(6, 11))).toBe(1);
    expect(day03_2(samples.slice(12, 17))).toBe(1);
    expect(day03_2(samples.slice(18, 25))).toBe(1);

    expect(day03_2(samples.slice(26, 33))).toBe(6);
    expect(day03_2(samples.slice(34, 41))).toBe(6);

    expect(day03_2(samples.slice(42, 47))).toBe(5);

    expect(day03_2(samples.slice(48, 55))).toBe(196);
  });

  test("Part 2, puzzle input", async () => {
    expect(day03_2(await inputFile("input.txt", import.meta.url))).toBe(947);
  });
});
