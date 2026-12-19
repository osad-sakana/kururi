import { describe, expect, it } from "vitest"
import { nameMarks } from "../src"

/** `種類:名前@行` の一覧にして、読みやすく比べる */
function marksOf(source: string): string[] {
  return nameMarks(source).map((m) => {
    const line = source.slice(0, m.start).split("\n").length
    return `${m.kind}:${source.slice(m.start, m.end)}@${line}`
  })
}

describe("nameMarks", () => {
  it("var の変数は、宣言と使う所すべてに付く。const には付かない", () => {
    const source = [
      "function main = () {",
      "    const limit: int = 3",
      "    var n: int = 0",
      "    n += limit",
      "    print(n)",
      "}",
    ].join("\n")
    expect(marksOf(source)).toEqual(["function:main@1", "mutable:n@3", "mutable:n@4", "mutable:n@5"])
  })

  it("引数は書き換えられるので、変数と同じ印が付く。繰り返しの変数は付かない", () => {
    const source = [
      "function show = (x: int) {",
      "    for i 3 times {",
      "        print(i + x)",
      "    }",
      "}",
      "function main = () {",
      "    show(1)",
      "}",
    ].join("\n")
    expect(marksOf(source)).toEqual(["function:show@1", "mutable:x@1", "mutable:x@3", "function:main@6", "function:show@7"])
  })

  it("同じ名前でも、別の関数の変数は別のもの（トップレベルの const は付かない）", () => {
    const source = [
      "const base: int = 1",
      "function a = () {",
      "    var base2: int = base",
      "    print(base2)",
      "}",
      "function main = () {",
      "    const base2: int = 2",
      "    print(base2)",
      "}",
    ].join("\n")
    expect(marksOf(source)).toEqual(["function:a@2", "mutable:base2@3", "mutable:base2@4", "function:main@6"])
  })

  it("クラスのフィールドとメソッドは、呼び出しの側にも付く", () => {
    const source = [
      "class Counter = {",
      "    fields = {",
      "      private count: int = 0",
      "    }",
      "    constructor = (start: int) {",
      "        self.count = start",
      "    }",
      "    public method next = () -> int {",
      "        self.count += 1",
      "        return self.count",
      "    }",
      "}",
      "function main = () {",
      "    const c: Counter = new Counter(1)",
      "    print(c.next())",
      "}",
    ].join("\n")
    expect(marksOf(source)).toEqual([
      "mutable:count@3",
      "mutable:start@5",
      "mutable:count@6",
      "mutable:start@6",
      "function:next@8",
      "mutable:count@9",
      "mutable:count@10",
      "function:main@13",
      "function:next@15",
    ])
  })

  it("書き方に間違いがあっても、例外を出さない", () => {
    expect(() => nameMarks("function main = ( {")).not.toThrow()
  })
})
