import { describe, expect, it } from "vitest"
import { formatSource } from "../src"

describe("formatSource", () => {
  it("{ の中を、空白 4 個ずつ右に下げる", () => {
    expect(formatSource("function main() {\n  print(1)\n}\n")).toBe("function main() {\n    print(1)\n}\n")
  })

  it("タブも、空白 4 個にそろえる", () => {
    expect(formatSource("function main() {\n\tprint(1)\n}\n")).toBe("function main() {\n    print(1)\n}\n")
  })

  it("深すぎる行と、閉じるかっこの行も直す", () => {
    const source = "function main() {\n        if true {\n      print(1)\n        }\n}\n"
    expect(formatSource(source)).toBe("function main() {\n    if true {\n        print(1)\n    }\n}\n")
  })

  it("行末の空白を取り、最後に改行を 1 つだけ付ける", () => {
    expect(formatSource("function main() {   \n    print(1)  \n}")).toBe("function main() {\n    print(1)\n}\n")
    expect(formatSource("function main() {\n}\n\n\n")).toBe("function main() {\n}\n")
  })

  it("文字列やコメントの中身は変えない", () => {
    const source = 'function main() {\n    print("  { a  ")\n    // {   \n}\n'
    expect(formatSource(source)).toBe('function main() {\n    print("  { a  ")\n    // {\n}\n')
  })

  it("もう整っているソースは、そのまま返す（2 回かけても同じ）", () => {
    const source = "class A {\n    fields {\n        private x: int = 1\n    }\n}\n\nfunction main() {\n}\n"
    expect(formatSource(source)).toBe(source)
    expect(formatSource(formatSource("class A {\nfields {\nprivate x: int = 1\n}\n}\nfunction main() {\n}"))).toBe(
      "class A {\n    fields {\n        private x: int = 1\n    }\n}\nfunction main() {\n}\n",
    )
  })

  it("空のソースは空のまま", () => {
    expect(formatSource("")).toBe("")
    expect(formatSource("\n\n")).toBe("")
  })
})
