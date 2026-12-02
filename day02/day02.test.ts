import { describe, expect, test } from "bun:test";
import { day02_1, day02_2 } from "./day02";
import { inputFile } from "../utils/input";

describe("Day 02: Fulminating Farmland", () => {
  test("Part 1, examples", async () => {
    expect(day02_1(["obbvb"])).toBe(16);
    expect(day02_1(["roygbv"])).toBe(11);
    expect(day02_1(["vbgyor"])).toBe(30);
    expect(day02_1(["vvvvvv"])).toBe(35);
  });

  test("Part 1, puzzle input", async () => {
    expect(day02_1(await inputFile("input.txt", import.meta.url))).toBe(3960);
  });

  test("Part 2, examples", async () => {
    expect(day02_2(["rybryb"])).toBe(32);
    expect(day02_2(["vrvbvg"])).toBe(33);
    expect(day02_2(["groovyyoyo"])).toBe(55);
    expect(day02_2(["roygbvroygbvroygbv"])).toBe(103);
  });

  test("Part 2, puzzle input", async () => {
    expect(day02_2(await inputFile("input.txt", import.meta.url))).toBe(6445);
  });
});
