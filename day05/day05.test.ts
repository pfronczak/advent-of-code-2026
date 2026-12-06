import { describe, expect, test } from "bun:test";
import { day05_1, day05_2 } from "./day05";
import { inputFile } from "../utils/input";

describe("Day 05: Rhythmic Factory", () => {
  test("Part 1, example", async () => {
    expect(day05_1(await inputFile("sample.txt", import.meta.url))).toBe(4268);
  });

  test("Part 1, puzzle input", async () => {
    expect(day05_1(await inputFile("input.txt", import.meta.url))).toBe(19872);
  });

  test("Part 2, example", async () => {
    expect(day05_2(await inputFile("sample.txt", import.meta.url))).toBe(35332647);
  });

  test("Part 2, puzzle input", async () => {
    expect(day05_2(await inputFile("input.txt", import.meta.url))).toBe(38115539);
  });
});
