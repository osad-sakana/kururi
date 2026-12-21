import { describe, expect, it } from "vitest"
import { inputHint } from "../../src/playground/input-hint"

describe("inputHint", () => {
  it.each([
    // var / const
    ["var", "変数名"],
    ["    var ", "変数名"],
    ["var na", "変数名"],
    ["var name ", "「:」と型名"],
    ["var name:", "型名"],
    ["var name: ", "型名"],
    ["var name: in", "型名"],
    ["var list: int[", null],
    ["var list: int[] ", "「=」と、入れる値"],
    ["var name: int ", "「=」と、入れる値"],
    ["var name: int =", "入れる値"],
    ["var name: int = ", "入れる値"],
    ["const ", "定数名"],
    ["const PI: float = ", "入れる値"],
    // function / method / constructor
    ["function", "関数名"],
    ["function ad", "関数名"],
    ["function add(", "引数"],
    ["function add(a: ", "型名"],
    ["function add(a: int, ", "引数"],
    ["function add(a: int, b: ", "型名"],
    ["function add(a: int, b: int)", "戻り値があれば"],
    ["function add(a: int, b: int) -> ", "戻り値の型"],
    ["function add(a: int, b: int) -> int ", "「{」"],
    ["    public method up(", "引数"],
    ["    private method ", "メソッド名"],
    ["    constructor", "「(引数)」"],
    ["    constructor(start: ", "型名"],
    ["    constructor(start: int) ", "「{」"],
    // クラス
    ["class ", "クラス名"],
    ["class Counter ", "「{」"],
    ["    fields", "「{」"],
    ["        private count: ", "型名"],
    ["        private count: int ", "初期値（省けます）"],
    ["        public label: string = ", "初期値"],
    ["    public ", "「method」か"],
    // if / while / else
    ["if", "条件"],
    ["    while ", "条件"],
    ["if score >= 90 ", "「{」"],
    ["if score >= ", null],
    ["if score >= 90 {", null],
    ["} else ", "「{」か"],
    ["} else if ", "条件"],
    ["else", "「{」か"],
    // for
    ["for", "変数名"],
    ["for i ", "「回数 times」"],
    ["for i 3 ", "times"],
    ["for i 3 times ", "「{」"],
    ["for name in ", "配列"],
    ["for name in names ", "「{」"],
    // return・代入・文字列
    ["return", "返す値"],
    ["    return ", "返す値"],
    ["count =", "右側を先に"],
    ["count += ", "右側を先に"],
    ["self.count = ", "右側を先に"],
    ['print("りんごが${', "文字の中に入れる式"],
  ])("%j のあと", (before, expected) => {
    const hint = inputHint(before)
    if (expected === null) expect(hint).toBeNull()
    else expect(hint).toContain(expected)
  })

  it.each(["", "variable", "constant", "var name: int = 3", "print(var", "x = var ", "x == ", "if score >= 90 {", 'print("りんご${a}'])("%j では、何も出さない", (before) => {
    expect(inputHint(before)).toBeNull()
  })
})
