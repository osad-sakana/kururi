import { PROGRESS_KEY, parseProgress, withDone } from "../data/progress"

function load(): readonly string[] {
  try {
    return parseProgress(localStorage.getItem(PROGRESS_KEY))
  } catch {
    return []
  }
}

function save(done: readonly string[]): void {
  try {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(done))
  } catch {
    // 保存できなくても、読むのは続けられる
  }
}

/** 章の終わり（前後の回へのリンク）まで読み進めたら、その章を「読んだ」と覚える */
const reader = document.querySelector<HTMLElement>(".reader[data-project]")
const pager = document.querySelector(".reader .pager")
if (reader?.dataset.project !== undefined && pager !== null) {
  const slug = reader.dataset.project
  new IntersectionObserver((entries, observer) => {
    if (!entries.some((entry) => entry.isIntersecting)) return
    save(withDone(load(), slug))
    observer.disconnect()
  }).observe(pager)
}

/** 一覧では、読んだ章に印を付けて、数を出す */
const items = document.querySelectorAll<HTMLElement>("[data-slug]")
if (items.length > 0) {
  const done = load()
  for (const item of items) item.toggleAttribute("data-done", done.includes(item.dataset.slug ?? ""))
  const total = new Set([...items].map((item) => item.dataset.slug)).size
  const count = done.filter((slug) => [...items].some((item) => item.dataset.slug === slug)).length
  for (const label of document.querySelectorAll("[data-progress-count]")) label.textContent = String(count)
  for (const label of document.querySelectorAll("[data-progress-total]")) label.textContent = String(total)
}
