import { describe, expect, test } from "bun:test";
import { dayXX_1, dayXX_2 } from "./dayXX";
import { inputFile } from "../utils/input";

describe("Day XX: ", () => {
  test("Part 1, example", async () => {
    expect(dayXX_1(await inputFile("sample.txt", import.meta.url))).toBe(0);
  });

  test("Part 1, puzzle input", async () => {
    expect(dayXX_1(await inputFile("input.txt", import.meta.url))).toBe(0);
  });

  test("Part 2, example", async () => {
    expect(dayXX_2(await inputFile("sample.txt", import.meta.url))).toBe(0);
  });

  test("Part 2, puzzle input", async () => {
    expect(dayXX_2(await inputFile("input.txt", import.meta.url))).toBe(0);
  });
});
