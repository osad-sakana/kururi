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
    const source = ["function add(a: int, b: int) -> int {", "    var total: int = a + b", "    return total", "}"].join("\n")
    expect(chipsOf(source)).toEqual([
      "1:function:function",
      "1:->:assign",
      "2:var:var",
      "2:=:assign",
      "3:return:function",
    ])
  })

  it("== や <= の = には付けない。+= などの代入には付ける", () => {
    expect(chipsOf("if a == b and c <= d != e {")).toEqual([
      "1:if:branch", "1:==:compare", "1:and:logic", "1:<=:compare", "1:!=:compare",
    ])
    expect(chipsOf("a < b or a >= c")).toEqual(["1:<:compare", "1:or:logic", "1:>=:compare"])
    expect(chipsOf("total += 1")).toEqual(["1:+=:assign"])
  })

  it("コメントと文字列の中には付けない。補間の中のコードには付ける", () => {
    expect(chipsOf('// if x = 1\nprint("if = ->")')).toEqual(["2:print:builtin"])
    expect(chipsOf('print("${not done} と if")')).toEqual(["1:print:builtin", "1:not:logic"])
  })

  it("役割ごとに種類が分かれる", () => {
    const source = ["class Dog {", "    private name: string", "}", "for i 3 times {", "    if x { break }", "}", "self.name = not y or z"].join("\n")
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

  it("組み込み関数にも付ける。ドットの後ろや、名前の一部には付けない", () => {
    expect(chipsOf("print(to_int(input()))")).toEqual(["1:print:builtin", "1:to_int:builtin", "1:input:builtin"])
    expect(syntaxChips("print(div(7, 2))").filter((c) => c.kind === "builtin").map((c) => c.label)).toEqual(["表示", "整数の割り算"])
    expect(chipsOf("xs.print(printer, my_input)")).toEqual([])
  })

  it("空白なしで隣り合うかっこは、1 つのチップにつなぐ。空白があればつなげない", () => {
    expect(chipsOf("function main() {", true)).toEqual(["1:function:function", "1:():bracket", "1:{:bracket"])
    expect(chipsOf("f(a)(b) { }", true)).toEqual(["1:(:bracket", "1:)(:bracket", "1:):bracket", "1:{:bracket", "1:}:bracket"])
  })

  it("fields は、行頭で { が続くときだけ付ける", () => {
    expect(chipsOf("    fields {")).toEqual(["1:fields:class"])
    expect(chipsOf("    fields: int")).toEqual([])
    expect(chipsOf("var fields: int = 1")).toEqual(["1:var:var", "1:=:assign"])
  })

  it("かっこ（丸・波・角）にも付ける。文字列の中には付けない", () => {
    expect(chipsOf("f(xs[0]) {", true)).toEqual(["1:(:bracket", "1:[:bracket", "1:]):bracket", "1:{:bracket"])
    expect(chipsOf('print("(${a[0]})")', true)).toEqual(["1:print:builtin", "1:(:bracket", "1:[:bracket", "1:]:bracket", "1:):bracket"])
  })

  it("列は 1 始まり（Monaco の Range と同じ）", () => {
    expect(syntaxChips("  var x: int = 1")[0]).toEqual({ line: 1, startColumn: 3, endColumn: 6, kind: "var", label: "変数" })
  })

  it("日本語の呼び名を併記する", () => {
    const labels = syntaxChips("if not a { return b } else { x = 1 }").map((c) => c.label)
    expect(labels).toEqual(["もし", "ではない", "", "呼び出し元に返す", "", "でなければ", "", "代入", ""])
  })

  it("for・else は、書き方によって呼び名が変わる。in・times・かっこには付けない", () => {
    const labelsOf = (source: string) => syntaxChips(source).filter((c) => c.kind !== "bracket").map((c) => c.label)
    expect(labelsOf("for x in xs {")).toEqual(["リストで繰り返す", ""])
    expect(labelsOf("for i 3 times {")).toEqual(["回数で繰り返す", ""])
    expect(labelsOf("while a {")).toEqual(["真偽で繰り返す"])
    expect(labelsOf("} else if a {")).toEqual(["でなくて", "もし"])
    expect(labelsOf("} else {")).toEqual(["でなければ"])
    expect(labelsOf("public name: int")).toEqual(["外からアクセス可"])
  })
})
