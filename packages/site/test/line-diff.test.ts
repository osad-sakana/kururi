import { describe, expect, it } from "vitest"
import { lineDiff } from "../src/data/line-diff"

const kinds = (before: string[], after: string[]): string[] => lineDiff(before, after).map((line) => line.kind)

describe("行の差分", () => {
  it("同じなら、すべて same", () => {
    expect(kinds(["a", "b"], ["a", "b"])).toEqual(["same", "same"])
  })

  it("足した行は add", () => {
    expect(lineDiff(["a", "c"], ["a", "b", "c"])).toEqual([
      { kind: "same", index: 0 },
      { kind: "add", index: 1 },
      { kind: "same", index: 2 },
    ])
  })

  it("消えた行は del（元の番号つき）", () => {
    expect(lineDiff(["a", "b", "c"], ["a", "c"])).toEqual([
      { kind: "same", index: 0 },
      { kind: "del", index: 1 },
      { kind: "same", index: 1 },
    ])
  })

  it("書き換えた行は、消えた行が先、足した行があとになる", () => {
    expect(kinds(["a", "x", "c"], ["a", "y", "c"])).toEqual(["same", "del", "add", "same"])
  })

  it("元が空なら、すべて add", () => {
    expect(kinds([], ["a", "b"])).toEqual(["add", "add"])
  })
})
