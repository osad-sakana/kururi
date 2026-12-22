/**
 * 本文のコードブロックに、コードだと分かる飾り（上の帯）と、2 つの切り替えを付ける。
 *   ・見た目（ダーク / ライト）
 *   ・構文のハイライト（予約語や記号に、日本語の呼び名のチップを付ける。プレイグラウンドと同じ）
 * 選んだ値は、プレイグラウンドと同じ保存先を使う。なので、プレイグラウンドの選択に揃い、ダークが基本になる。
 */
import { loadChipsOn, loadThemePreference, saveChipsOn, saveThemePreference, type ThemePreference } from "../playground/preferences"
import { syntaxChips } from "../playground/syntax-chips"
import { lineDiff } from "../data/line-diff"
import { showDiagnostics } from "./error-card"
import { wrapRange } from "./wrap-range"

const THEME_LABELS: Readonly<Record<ThemePreference, string>> = { dark: "ダーク", light: "ライト" }
const root = document.documentElement

function showTheme(theme: ThemePreference): void {
  root.dataset.codeTheme = theme
  for (const button of document.querySelectorAll<HTMLButtonElement>(".codeblock-theme")) {
    button.textContent = THEME_LABELS[theme]
    button.setAttribute("aria-label", `コードの見た目：${THEME_LABELS[theme]}（押すと切り替わります）`)
  }
}

function showChips(on: boolean): void {
  root.dataset.chips = on ? "on" : "off"
  for (const box of document.querySelectorAll<HTMLInputElement>(".codeblock-chips input")) box.checked = on
}

function addChips(pre: HTMLPreElement): void {
  const lines = [...pre.querySelectorAll<HTMLElement>("code > .line")]
  for (const chip of syntaxChips(lines.map((line) => line.textContent ?? "").join("\n"))) {
    const line = lines[chip.line - 1]
    if (line !== undefined) wrapRange(line, chip.startColumn, chip.endColumn, `cb-chip cb-chip-${chip.kind}`, chip.label)
  }
}

/** 変える前のコード（ブロックごとの、行の文字と、色付きの行の写し）。飾りを付ける前に取っておく */
interface Original {
  readonly texts: readonly string[]
  readonly lines: readonly HTMLElement[]
}
const originals = new Map<HTMLPreElement, Original>()
let previousKururi: HTMLPreElement | undefined

function remember(pre: HTMLPreElement): Original {
  const lines = [...pre.querySelectorAll<HTMLElement>("code > .line")]
  const original = { texts: lines.map((line) => line.textContent ?? ""), lines: lines.map((line) => line.cloneNode(true) as HTMLElement) }
  originals.set(pre, original)
  return original
}

/** ```kururi-diff：直前の kururi のコードと比べて、足した行と消えた行を示す */
function showDiff(pre: HTMLPreElement, before: Original | undefined): void {
  const now = originals.get(pre)
  if (before === undefined || now === undefined) return
  const lines = [...pre.querySelectorAll<HTMLElement>("code > .line")]
  for (const entry of lineDiff(before.texts, now.texts)) {
    if (entry.kind === "add") lines[entry.index]?.classList.add("diff-add")
  }
  // 消えた行は、その位置に差し込む（コピーには含めない）
  let anchor: HTMLElement | undefined
  for (const entry of lineDiff(before.texts, now.texts)) {
    if (entry.kind === "del") {
      const removed = before.lines[entry.index]?.cloneNode(true) as HTMLElement | undefined
      if (removed === undefined) continue
      removed.classList.add("diff-del")
      // 取り消し線が、行頭の空白（インデント）にかからないようにする
      const first = document.createTreeWalker(removed, NodeFilter.SHOW_TEXT).nextNode()
      const indent = first?.textContent?.match(/^\s+/)?.[0]
      if (first instanceof Text && indent !== undefined) {
        const mark = document.createElement("span")
        mark.className = "diff-indent"
        mark.textContent = indent
        first.textContent = first.textContent?.slice(indent.length) ?? ""
        first.parentNode?.insertBefore(mark, first)
      }
      removed.setAttribute("aria-label", "消した行")
      if (anchor === undefined) lines[0]?.before(removed)
      else anchor.after(removed)
      anchor = removed
    } else {
      anchor = lines[entry.index]
    }
  }
}

function wrap(pre: HTMLPreElement): void {
  remember(pre)
  const before = previousKururi !== undefined ? originals.get(previousKururi) : undefined
  const isKururi = pre.dataset.language?.startsWith("kururi") === true
  const box = document.createElement("div")
  box.className = isKururi ? "codeblock codeblock-kururi" : "codeblock"
  const bar = document.createElement("div")
  bar.className = "codeblock-bar"
  const label = document.createElement("span")
  label.className = "codeblock-label"
  const logo = document.querySelector<HTMLTemplateElement>("#codeblock-logo")
  if (logo !== null) label.append(logo.content.cloneNode(true))
  label.append("コード")
  const controls = document.createElement("span")
  controls.className = "codeblock-controls"
  if (isKururi) {
    const chips = document.createElement("label")
    chips.className = "codeblock-chips"
    const input = document.createElement("input")
    input.type = "checkbox"
    input.addEventListener("change", () => {
      saveChipsOn(input.checked)
      showChips(input.checked)
    })
    chips.append(input, " 構文をハイライト")
    controls.append(chips)
  }
  const button = document.createElement("button")
  button.type = "button"
  button.className = "codeblock-theme"
  button.title = "コードの見た目を、ダーク / ライトに切り替える"
  button.addEventListener("click", () => {
    const next: ThemePreference = root.dataset.codeTheme === "light" ? "dark" : "light"
    saveThemePreference(next)
    showTheme(next)
  })
  controls.append(button)
  bar.append(label, controls)
  pre.replaceWith(box)
  box.append(bar, pre)
  if (isKururi) addChips(pre)
  if (pre.dataset.language === "kururi-diff") showDiff(pre, before)
  if (isKururi) previousKururi = pre
  const expected = pre.dataset.language === "kururi-error" ? "error" : pre.dataset.language === "kururi-warning" ? "warning" : undefined
  if (expected !== undefined) showDiagnostics(box, pre, expected)
}

for (const pre of document.querySelectorAll<HTMLPreElement>(".prose pre.astro-code")) wrap(pre)
showTheme(loadThemePreference())
showChips(loadChipsOn())
// 別の画面（横のプレイグラウンドなど）で切り替えたときも、合わせる
window.addEventListener("storage", (event) => {
  if (event.key === "kururi.theme") showTheme(loadThemePreference())
  if (event.key === "kururi.chips") showChips(loadChipsOn())
})
