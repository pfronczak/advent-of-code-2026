import { describe, expect, test } from "bun:test";
import { day01_1, day01_2 } from "./day01";
import { inputFile } from "../utils/input";

describe("Day 01: Dusty Shed", () => {
  test("Part 1, example", async () => {
    expect(day01_1(await inputFile("sample.txt", import.meta.url))).toBe(186276);
  });

  test("Part 1, input", async () => {
    expect(day01_1(await inputFile("input.txt", import.meta.url))).toBe(134626765);
  });

  test("Part 2, example", async () => {
    expect(day01_2(await inputFile("sample.txt", import.meta.url))).toBe(193050);
  });

  test("Part 2, input", async () => {
    expect(day01_2(await inputFile("input.txt", import.meta.url))).toBe(220355787);
  });
});
