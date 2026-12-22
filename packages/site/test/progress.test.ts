import { describe, expect, it } from "vitest"
import { parseProgress, withDone } from "../src/data/progress"

describe("読んだ章の記録", () => {
  it("保存された一覧を読む。壊れていれば、空にする", () => {
    expect(parseProgress('["variables","arrays"]')).toEqual(["variables", "arrays"])
    expect(parseProgress(null)).toEqual([])
    expect(parseProgress("{")).toEqual([])
    expect(parseProgress('{"a":1}')).toEqual([])
    expect(parseProgress('["a",1,"a"]')).toEqual(["a"])
  })

  it("章を足す。二重には足さない", () => {
    expect(withDone(["a"], "b")).toEqual(["a", "b"])
    expect(withDone(["a"], "a")).toEqual(["a"])
  })
})
