import { describe, expect, test } from "bun:test";
import { day08_1, day08_2 } from "./day08";
import { inputFile } from "../utils/input";

describe("Day 08: Word Pass", () => {
  test("Part 1, example", async () => {
    expect(day08_1(await inputFile("sample.txt", import.meta.url))).toBe("dceacbed");
  });

  test("Part 1, puzzle input", async () => {
    expect(day08_1(await inputFile("input.txt", import.meta.url))).toBe("jgbgqwfjgqnkfwbg");
  });

  test("Part 2, example", async () => {
    expect(day08_2(await inputFile("sample.txt", import.meta.url))).toBe("edebcaac");
  });

  test("Part 2, puzzle input", async () => {
    expect(day08_2(await inputFile("input.txt", import.meta.url))).toBe("kfjqgbwnkffwqgbw");
  });
});
