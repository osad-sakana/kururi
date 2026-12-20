import { describe, expect, it } from "vitest"
import { compile } from "../src"

const main = (body: string): string => `function main() {\n${body}\n}\n`

describe("readable（表示用の Python）", () => {
  it("補助関数を出さない。実行用の python には、これまでどおり出る", () => {
    const source = main("    var xs: int[] = [1, 2]\n    var i: int = to_int(input())\n    print(xs[i])\n    var flags: boolean[] = [true]\n    print(flags)")
    const result = compile(source)
    expect(result.diagnostics).toEqual([])
    expect(result.python).toContain("__kururi_")
    expect(result.readable).not.toContain("__kururi_")
    expect(result.readable).toContain("print(xs[i])")
  })

  it("数の配列は、そのまま表示する。文字列と boolean の配列は、Kururi の書き方で表示する", () => {
    const readable = compile(
      main('    var a: int[] = [1]\n    var s: string[] = ["x"]\n    var b: boolean[] = [true]\n    print(a)\n    print(s)\n    print(b)'),
    ).readable
    expect(readable).toContain("    print(a)\n")
    expect(readable).toContain('print("[" + ", ".join(\'"\' + x + \'"\' for x in s) + "]")')
    expect(readable).toContain('print("[" + ", ".join("true" if x else "false" for x in b) + "]")')
  })

  it("T? は、null と表示する（変数や self.x のように、2 回書いても同じ式のとき）", () => {
    const readable = compile(
      main('    var name: string? = null\n    var ok: boolean? = true\n    print(name)\n    print("ok は${ok}")'),
    ).readable
    expect(readable).toContain('print(("null" if name is None else name))')
    expect(readable).toContain('{("null" if ok is None else "true" if ok else "false")}')
  })

  it("行の対応表も、表示用に作る", () => {
    const result = compile(main("    print(1)"))
    expect(result.readableLineMap.length).toBeGreaterThan(0)
    expect(result.readableLineMap).toEqual(result.lineMap)
  })

  it("エラーがあれば、どちらも空", () => {
    const result = compile("function main() {\n    print(x)\n}\n")
    expect(result.readable).toBe("")
    expect(result.readableLineMap).toEqual([])
  })
})
