import { describe, expect, it } from "vitest"
import { projectName, remembersSource, storageKeyFor } from "../../src/playground/project"

describe("章ごとのプロジェクト", () => {
  it("?project= の名前を取り出す", () => {
    expect(projectName("?embed=1&project=variables")).toBe("variables")
    expect(projectName("?embed=1")).toBeNull()
  })

  it("変な文字の入った名前は、使わない", () => {
    expect(projectName("?project=../x")).toBeNull()
    expect(projectName("?project=")).toBeNull()
  })

  it("保存先は、章ごと。章がなければ、自由に書く場所", () => {
    expect(storageKeyFor("?embed=1&project=for-each")).toBe("kururi.tutorial.for-each")
    expect(storageKeyFor("")).toBe("kururi.source")
  })

  it("埋め込みでも、章のプロジェクトなら覚える。章のない埋め込みは覚えない", () => {
    expect(remembersSource("?embed=1&project=arrays")).toBe(true)
    expect(remembersSource("?embed=1")).toBe(false)
    expect(remembersSource("")).toBe(true)
  })
})
