import { describe, expect, it } from "vitest"
import { syntaxChips } from "../../src/playground/syntax-chips"

/** `行:語:種類` の一覧にして、読みやすく比べる */
function chipsOf(source: string, withBrackets = false): string[] {
  const lines = source.split("\n")
  return syntaxChips(source)
    .filter((c) => withBrackets || c.kind !== "bracket")
    .map((c) => `${c.line}:${lines[c.line - 1]?.slice(c.startColumn - 1, c.endColumn - 1)}:${c.kind}`)
}

describe("syntaxChips", () => {
  it("予約語と代入の記号にだけ、種類ごとにチップを付ける", () => {
    const source = ["function add = (a: int, b: int) -> int {", "    var total: int = a + b", "    return total", "}"].join("\n")
    expect(chipsOf(source)).toEqual([
      "1:function:function",
      "1:=:assign",
      "1:->:assign",
      "2:var:var",
      "2:=:assign",
      "3:return:function",
    ])
  })

  it("== や <= の = には付けない。+= などの代入には付ける", () => {
    expect(chipsOf("if a == b and c <= d != e {")).toEqual(["1:if:branch", "1:and:logic"])
    expect(chipsOf("total += 1")).toEqual(["1:+=:assign"])
  })

  it("コメントと文字列の中には付けない。補間の中のコードには付ける", () => {
    expect(chipsOf('// if x = 1\nprint("if = ->")')).toEqual([])
    expect(chipsOf('print("${not done} と if")')).toEqual(["1:not:logic"])
  })

  it("役割ごとに種類が分かれる", () => {
    const source = ["class Dog = {", "    private name: string", "}", "for i 3 times {", "    if x { break }", "}", "self.name = not y or z"].join("\n")
    expect(chipsOf(source).filter((c) => !c.endsWith(":assign"))).toEqual([
      "1:class:class",
      "2:private:class",
      "4:for:loop",
      "4:times:loop",
      "5:if:branch",
      "5:break:loop",
      "7:self:class",
      "7:not:logic",
      "7:or:logic",
    ])
  })

  it("名前の一部や、ドットの後ろの語には付けない", () => {
    expect(chipsOf("var info: int = 0\nxs.times = 1")).toEqual(["1:var:var", "1:=:assign", "2:=:assign"])
  })

  it("toString のような、JavaScript の組み込みの名前には付けない", () => {
    expect(chipsOf("var toString: int = 0")).toEqual(["1:var:var", "1:=:assign"])
  })

  it("fields は、行頭で = が続くときだけ付ける", () => {
    expect(chipsOf("    fields = {")).toEqual(["1:fields:class", "1:=:assign"])
    expect(chipsOf("var fields: int = 1")).toEqual(["1:var:var", "1:=:assign"])
  })

  it("かっこ（丸・波・角）にも付ける。文字列の中には付けない", () => {
    expect(chipsOf("f(xs[0]) {", true)).toEqual(["1:(:bracket", "1:[:bracket", "1:]:bracket", "1:):bracket", "1:{:bracket"])
    expect(chipsOf('print("(${a[0]})")', true)).toEqual(["1:(:bracket", "1:[:bracket", "1:]:bracket", "1:):bracket"])
  })

  it("列は 1 始まり（Monaco の Range と同じ）", () => {
    expect(syntaxChips("  var x: int = 1")[0]).toEqual({ line: 1, startColumn: 3, endColumn: 6, kind: "var" })
  })
})
