/**
 * 本文のコードブロックに、コードだと分かる飾り（上の帯）と、2 つの切り替えを付ける。
 *   ・見た目（ダーク / ライト）
 *   ・構文のハイライト（予約語や記号に、日本語の呼び名のチップを付ける。プレイグラウンドと同じ）
 * 選んだ値は、プレイグラウンドと同じ保存先を使う。なので、プレイグラウンドの選択に揃い、ダークが基本になる。
 */
import { loadChipsOn, loadThemePreference, saveChipsOn, saveThemePreference, type ThemePreference } from "../playground/preferences"
import { syntaxChips, type Chip } from "../playground/syntax-chips"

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

/** 1 行の中の、文字の範囲（0 始まり、end は含まない）を、チップの印で包む。範囲が複数の色の部分にまたがっても包める */
function wrapRange(line: HTMLElement, chip: Chip): void {
  const start = chip.startColumn - 1
  const end = chip.endColumn - 1
  const walker = document.createTreeWalker(line, NodeFilter.SHOW_TEXT)
  const parts: { node: Text; from: number; to: number }[] = []
  let position = 0
  for (let node = walker.nextNode(); node !== null && position < end; node = walker.nextNode()) {
    const text = node as Text
    const from = Math.max(start, position)
    const to = Math.min(end, position + text.data.length)
    if (from < to) parts.push({ node: text, from: from - position, to: to - position })
    position += text.data.length
  }
  parts.forEach(({ node, from, to }, index) => {
    if (to < node.data.length) node.splitText(to)
    const target = from > 0 ? node.splitText(from) : node
    const mark = document.createElement("span")
    mark.className = `cb-chip cb-chip-${chip.kind}`
    if (index === 0 && chip.label !== "") mark.dataset.label = chip.label
    target.replaceWith(mark)
    mark.append(target)
  })
}

function addChips(pre: HTMLPreElement): void {
  const lines = [...pre.querySelectorAll<HTMLElement>("code > .line")]
  for (const chip of syntaxChips(lines.map((line) => line.textContent ?? "").join("\n"))) {
    const line = lines[chip.line - 1]
    if (line !== undefined) wrapRange(line, chip)
  }
}

function wrap(pre: HTMLPreElement): void {
  const isKururi = pre.dataset.language === "kururi"
  const box = document.createElement("div")
  box.className = "codeblock"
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
}

for (const pre of document.querySelectorAll<HTMLPreElement>(".prose pre.astro-code")) wrap(pre)
showTheme(loadThemePreference())
showChips(loadChipsOn())
// 別の画面（横のプレイグラウンドなど）で切り替えたときも、合わせる
window.addEventListener("storage", (event) => {
  if (event.key === "kururi.theme") showTheme(loadThemePreference())
  if (event.key === "kururi.chips") showChips(loadChipsOn())
})
