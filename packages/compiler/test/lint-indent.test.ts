import { describe, expect, it } from "vitest"
import { compile } from "../src"

/** インデントの警告だけを、`コード:行` の一覧にする */
function indentWarnings(source: string): string[] {
  return compile(source, { warnings: true })
    .diagnostics.filter((d) => ["K0607", "K0608", "K0609", "K0610", "K0611"].includes(d.code))
    .map((d) => `${d.code}:${d.span.start.line}`)
}

const lines = (...rows: string[]): string => rows.join("\n") + "\n"

describe("インデントの警告", () => {
  it("そろっていれば、警告しない（else・空行・コメント・文字列の中のかっこも含む）", () => {
    const source = lines(
      "function main = () {",
      "    var a: int = 1",
      "",
      "    // コメントは、どこに書いてもよい",
      "  // これも",
      "    if a == 1 {",
      '        print("{ 文字列の中のかっこは数えない")',
      "    } else {",
      "        print(a)",
      "    }",
      "}",
    )
    expect(indentWarnings(source)).toEqual([])
  })

  it("複数行のコメントの中と、演算子で次の行へ続く式の続きは、調べない", () => {
    const source = lines(
      "function main = () {",
      "    /* ここから",
      "  ここまでがコメント */",
      "    var total: int = 1 +",
      "            2 +",
      "        3",
      "    print(total)",
      "}",
    )
    expect(indentWarnings(source)).toEqual([])
  })

  it("{ のあとの行が下がっていなければ K0608", () => {
    const source = lines("function main = () {", "  print(1)", "}")
    expect(indentWarnings(source)).toEqual(["K0608:2"])
  })

  it("深さが合わなければ K0607、深すぎれば K0609", () => {
    const source = lines(
      "function main = () {",
      "    var a: int = 1",
      "  print(a)",
      "      print(a)",
      "}",
    )
    expect(indentWarnings(source)).toEqual(["K0607:3", "K0609:4"])
  })

  it("空白 4 個ごとでない深さも警告する", () => {
    const source = lines("function main = () {", "     print(1)", "}")
    expect(indentWarnings(source)).toEqual(["K0609:2"])
  })

  it("インデントのタブは K0610", () => {
    const source = lines("function main = () {", "\tprint(1)", "}")
    expect(indentWarnings(source)).toEqual(["K0610:2"])
  })

  it("} の位置がずれていたら K0611", () => {
    const source = lines("function main = () {", "    print(1)", "    }")
    expect(indentWarnings(source)).toEqual(["K0611:3"])
  })

  it("1 クリックで直せる（行頭の空白と最初の 1 文字を、正しい深さに置き換える）", () => {
    const source = lines("function main = () {", "  print(1)", "}")
    const [warning] = compile(source, { warnings: true }).diagnostics.filter((d) => d.code === "K0608")
    expect(warning?.severity).toBe("warning")
    expect(warning?.fix).toEqual({ title: "インデントを直す", text: "    p" })
    // 範囲は、行頭の空白と、最初の 1 文字
    expect(source.slice(warning?.span.start.offset, warning?.span.end.offset)).toBe("  p")
  })

  it("警告があっても、Python は作られる", () => {
    const { python, diagnostics } = compile(lines("function main = () {", "  print(1)", "}"), { warnings: true })
    expect(python).not.toBe("")
    expect(diagnostics.every((d) => d.severity === "warning")).toBe(true)
  })
})
