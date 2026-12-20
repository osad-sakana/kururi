import { describe, expect, it } from "vitest"
import { FONT_SIZE, clampFontSize, loadChipsOn, loadPythonOpen, loadThemePreference, nextThemePreference } from "../../src/playground/preferences"

describe("clampFontSize", () => {
  it("範囲に収め、整数にする", () => {
    expect(clampFontSize(3)).toBe(FONT_SIZE.min)
    expect(clampFontSize(99)).toBe(FONT_SIZE.max)
    expect(clampFontSize(13.4)).toBe(13)
  })
  it("数でない値は初期値に戻す", () => {
    expect(clampFontSize(Number.NaN)).toBe(FONT_SIZE.initial)
  })
})

describe("theme", () => {
  it("ダーク ⇄ ライト と切り替わる", () => {
    expect(nextThemePreference("dark")).toBe("light")
    expect(nextThemePreference("light")).toBe("dark")
  })
  it("保存した値がなければ、ダークにする（OS の設定には従わない）", () => {
    expect(loadThemePreference()).toBe("dark")
  })
})

describe("Python 欄", () => {
  it("保存した値がなければ、閉じておく", () => {
    expect(loadPythonOpen()).toBe(false)
  })
})

describe("構文のハイライト", () => {
  it("保存した値がなければ、付ける", () => {
    expect(loadChipsOn()).toBe(true)
  })
})
