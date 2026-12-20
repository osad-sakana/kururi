import { describe, expect, it } from "vitest"
import { compile } from "../src"
import { similarName } from "../src/semantics/similar-name"

describe("similarName", () => {
  it("綴りが 1〜2 文字ちがう名前を返す", () => {
    expect(similarName("totl", ["total", "count"])).toBe("total")
    expect(similarName("cuont", ["count", "total"])).toBe("count")
    expect(similarName("Count", ["count"])).toBe("count")
  })

  it("似ている名前がなければ undefined。2 文字以下の名前は、案内しない", () => {
    expect(similarName("xyz", ["total", "count"])).toBeUndefined()
    expect(similarName("ab", ["cd"])).toBeUndefined()
    expect(similarName("a", ["b"])).toBeUndefined()
  })

  it("同じ名前は候補にしない。いちばん近いものを選ぶ", () => {
    expect(similarName("total", ["total"])).toBeUndefined()
    expect(similarName("tota", ["totals", "total"])).toBe("total")
  })
})

const main = (body: string): string => `function main() {\n${body}\n}\n`
const helpOf = (source: string): string => compile(source).diagnostics.find((d) => d.code === "K0201")?.hint ?? ""

describe("K0201 の案内", () => {
  it("まず綴りの確認を案内し、似た名前があれば、それを示す", () => {
    expect(helpOf(main("    var total: int = 1\n    print(totl)"))).toContain("「total」")
    expect(helpOf(main("    print(zzzz)"))).toContain("綴りを確かめてください")
  })

  it("関数の呼び出しでも、似た名前を示す", () => {
    expect(helpOf("function greet() {\n}\n" + main("    gret()"))).toContain("「greet」")
    expect(helpOf(main("    prnt(1)"))).toContain("「print」")
  })

  it("他の言語の名前は、これまでどおり Kururi の書き方を案内する", () => {
    expect(helpOf(main('    println("hi")'))).toContain("print(...)")
  })
})
