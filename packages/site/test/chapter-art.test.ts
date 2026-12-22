import { readdirSync } from "node:fs"
import { describe, expect, it } from "vitest"
import { CHAPTER_ART } from "../src/data/chapter-art"
import { slugOf } from "../src/data/tutorials"

const chapters = readdirSync(new URL("../src/content/tutorials/", import.meta.url)).filter((name) => name.endsWith(".md"))

describe("一覧の章ごとの絵", () => {
  it("すべての章に、絵がある", () => {
    for (const chapter of chapters) expect(CHAPTER_ART[slugOf(chapter.replace(/\.md$/, ""))], chapter).toBeTruthy()
  })
})
