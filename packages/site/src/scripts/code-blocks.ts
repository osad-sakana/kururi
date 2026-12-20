/**
 * 本文のコードブロックに、コードだと分かる飾り（上の帯）と、2 つの切り替えを付ける。
 *   ・見た目（ダーク / ライト）
 *   ・構文のハイライト（予約語や記号に、日本語の呼び名のチップを付ける。プレイグラウンドと同じ）
 * 選んだ値は、プレイグラウンドと同じ保存先を使う。なので、プレイグラウンドの選択に揃い、ダークが基本になる。
 */
import { loadChipsOn, loadThemePreference, saveChipsOn, saveThemePreference, type ThemePreference } from "../playground/preferences"
import { syntaxChips } from "../playground/syntax-chips"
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

function wrap(pre: HTMLPreElement): void {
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
