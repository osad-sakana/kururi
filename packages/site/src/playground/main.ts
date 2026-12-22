import { kururinBubble, youBubble, youInput } from "./chat"
import * as monaco from "monaco-editor/esm/vs/editor/editor.api"
import "monaco-editor/esm/vs/basic-languages/python/python.contribution"
// editor.api は中身だけなので、使う機能（補完・ホバー・電球・検索 など）を足す
import "monaco-editor/esm/vs/editor/contrib/suggest/browser/suggestController"
import "monaco-editor/esm/vs/editor/contrib/snippet/browser/snippetController2"
import "monaco-editor/esm/vs/editor/contrib/hover/browser/hoverContribution"
import "monaco-editor/esm/vs/editor/contrib/codeAction/browser/codeActionContributions"
import "monaco-editor/esm/vs/editor/contrib/comment/browser/comment"
import "monaco-editor/esm/vs/editor/contrib/find/browser/findController"
import "monaco-editor/esm/vs/editor/contrib/bracketMatching/browser/bracketMatching"
import "monaco-editor/esm/vs/editor/contrib/linesOperations/browser/linesOperations"
import "monaco-editor/esm/vs/editor/contrib/wordHighlighter/browser/wordHighlighter"
import editorWorker from "monaco-editor/esm/vs/editor/editor.worker?worker"
import { applyBrand } from "./brand"
import { formatSource, nameMarks } from "@kururi/compiler"
import { analyze, debounce, narapyUrl, type EditorMarker } from "./analyze"
import { applyFix } from "./quick-fix"
import { renderProblems } from "./problems"
import { kururiLineFor, pythonLinesFor } from "./line-link"
import { registerEditorHelp } from "./editor-help"
import { createHintWidget } from "./hint-widget"
import { LANGUAGE_ID, monarchDefinition } from "./language"
import { CHIP_LABELS, syntaxChips } from "./syntax-chips"
import { mapRuntimeError } from "./runtime"
import { createRunner } from "./runner"
import type { TraceResult } from "./trace-types"
import { createStepPanel } from "./step-panel"
import { START_CURSOR, START_SOURCE } from "./sample"
import { remembersSource, storageKeyFor } from "./project"
import { sourceFromHash } from "./share"
import { SAMPLES } from "./samples"
import type { ThemePreference } from "./preferences"
import { FONT_SIZE, clampFontSize, loadChipsOn, loadFontSize, loadPythonOpen, saveChipsOn, savePythonOpen, loadThemePreference, nextThemePreference, saveFontSize, saveThemePreference } from "./preferences"
import { applyTheme, defineThemes } from "./theme"

applyBrand()

self.MonacoEnvironment = { getWorker: () => new editorWorker() }

const MARKER_OWNER = "kururi"
const STORAGE_KEY = storageKeyFor(location.search)

function element<T extends HTMLElement>(id: string): T {
  const found = document.getElementById(id)
  if (found === null) throw new Error(`#${id} がありません`)
  return found as T
}

function loadSource(): string {
  // チュートリアルなどのリンク（#code=...）で開いたときは、そのコードを使う
  const shared = sourceFromHash(location.hash)
  if (shared !== null) return shared
  // チュートリアルの横では、章ごとのプロジェクトのコードを使う（自由に書くコードは、持ち込まない）
  if (!remembersSource(location.search)) return START_SOURCE
  try {
    return localStorage.getItem(STORAGE_KEY) ?? START_SOURCE
  } catch {
    return START_SOURCE
  }
}

/** #code= のリンクで開いたときは、自分で書き換えるまで保存しない（前に書いていたコードを、上書きしないため） */
let canSave = sourceFromHash(location.hash) === null

function saveSource(source: string): void {
  // チュートリアルの横に埋め込まれているときは、章ごとのプロジェクトにだけ保存する（自分のプレイグラウンドのコードは、上書きしない）
  if (!remembersSource(location.search)) return
  if (!canSave) return
  try {
    localStorage.setItem(STORAGE_KEY, source)
  } catch {
    // 保存できなくても編集は続けられる
  }
}

monaco.languages.register({ id: LANGUAGE_ID })
monaco.languages.setMonarchTokensProvider(LANGUAGE_ID, monarchDefinition() as monaco.languages.IMonarchLanguage)
monaco.languages.setLanguageConfiguration(LANGUAGE_ID, {
  comments: { lineComment: "//" },
  brackets: [["{", "}"], ["[", "]"], ["(", ")"]],
  autoClosingPairs: [
    { open: "{", close: "}" },
    { open: "[", close: "]" },
    { open: "(", close: ")" },
    { open: '"', close: '"', notIn: ["string"] },
    { open: "`", close: "`", notIn: ["string"] },
  ],
})

defineThemes()
// 見た目はダークが基本。切り替えた選択は保存して、チュートリアルの横に埋め込んだときも引き継ぐ
const embedded = new URLSearchParams(location.search).has("embed")
let themePreference: ThemePreference = loadThemePreference()
applyTheme(themePreference)
let fontSize = loadFontSize()
// narapy のエディタと同じ設定（書体、折り返し、細いスクロールバー など）
registerEditorHelp(LANGUAGE_ID)
const editorOptions = {
  automaticLayout: true,
  minimap: { enabled: false },
  fontSize,
  fontFamily: '"0xProto", "Fira Code", "Cascadia Code", monospace',
  fontLigatures: true,
  scrollBeyondLastLine: false,
  tabSize: 4,
  insertSpaces: true,
  renderWhitespace: "boundary",
  bracketPairColorization: { enabled: true },
  overviewRulerLanes: 0,
  hideCursorInOverviewRuler: true,
  overviewRulerBorder: false,
  scrollbar: { verticalScrollbarSize: 6, horizontalScrollbarSize: 6 },
} as const
const editor = monaco.editor.create(element("editor"), { ...editorOptions, value: loadSource(), language: LANGUAGE_ID })
const chipDecorations = editor.createDecorationsCollection()

/** 予約語と代入の記号に、チップ（色付きの下地）を付ける。書き方が変わらない部分だけを、はっきり見せる */
let chipsOn = loadChipsOn()
/** 呼び名は、チップの上に CSS の疑似要素で常に出す（呼び名ごとにクラスを作る） */
const labelIndex = new Map(CHIP_LABELS.map((label, i) => [label, i] as const))
const labelStyle = document.createElement("style")
labelStyle.textContent = CHIP_LABELS.map((label, i) => `.kururi-lb-${i}::before { content: "${label}"; }`).join("\n")
document.head.append(labelStyle)
/** 呼び名を置く余白のため、ハイライト中だけ行を高くする */
function applyLineHeight(): void {
  editor.updateOptions({ lineHeight: chipsOn ? Math.round(fontSize * 2.4) : 0, padding: { top: chipsOn ? 8 : 0 } })
}
function renderChips(source: string): void {
  chipDecorations.set(
    syntaxChips(source)
      // 組み込み関数は構文ではないので、チップにしない。関数と同じ実線の下線を引き、ハイライト中だけ上に注釈を出す
      .filter(({ kind }) => chipsOn || kind === "builtin")
      .map(({ line, startColumn, endColumn, kind, label }) => {
        const index = chipsOn ? labelIndex.get(label) : undefined
        const labelClass = index !== undefined ? ` kururi-lb kururi-lb-${index}` : ""
        const base = kind === "builtin" ? "kururi-name kururi-name-function kururi-builtin" : `kururi-chip kururi-chip-${kind}`
        return {
          range: new monaco.Range(line, startColumn, line, endColumn),
          options: { inlineClassName: `${base}${labelClass}` },
        }
      }),
  )
}
applyLineHeight()
const inputHints = createHintWidget(editor, () => chipsOn)

/** 書き換えられる値（変数・引数・フィールド）には点線、関数・メソッドには実線の下線を引く。コンパイラが、名前を解決して決める */
const nameDecorations = editor.createDecorationsCollection()
function renderNames(source: string): void {
  const model = editor.getModel()
  if (model === null) return
  nameDecorations.set(
    nameMarks(source).map(({ start, end, kind }) => {
      const from = model.getPositionAt(start)
      const to = model.getPositionAt(end)
      return {
        range: new monaco.Range(from.lineNumber, from.column, to.lineNumber, to.column),
        options: { inlineClassName: `kururi-name kururi-name-${kind}` },
      }
    }),
  )
}

const pythonView = monaco.editor.create(element("python"), {
  ...editorOptions,
  value: "",
  language: "python",
  readOnly: true,
  domReadOnly: true,
  readOnlyMessage: { value: "Python は Kururi から自動で作られます。左の Kururi を直してください" },
  renderLineHighlight: "none",
  wordWrap: "on",
})

const status = element("status")
const openButton = element<HTMLButtonElement>("open-narapy")
const runButton = element<HTMLButtonElement>("run")
const stopButton = element<HTMLButtonElement>("stop")
const output = element("output")
let currentUrl: string | null = null
let currentAnalysis = analyze("")
let pendingInput: { readonly row: HTMLElement; readonly cancel: () => void } | null = null

// Python 欄は、初めは閉じておく（開閉は覚えておく）
const pythonToggle = element<HTMLButtonElement>("python-toggle")
const rightPane = pythonToggle.closest("section")
function setPythonOpen(open: boolean): void {
  rightPane?.classList.toggle("python-closed", !open)
  pythonToggle.setAttribute("aria-expanded", String(open))
  savePythonOpen(open)
  if (open) requestAnimationFrame(() => pythonView.layout())
}
pythonToggle.addEventListener("click", () => setPythonOpen(pythonToggle.getAttribute("aria-expanded") !== "true"))
setPythonOpen(loadPythonOpen())

// 構文のハイライトは、チェックボックスで切り替える（選んだ状態は覚えておく）
const chipsToggle = element<HTMLInputElement>("chips-toggle")
chipsToggle.checked = chipsOn
chipsToggle.addEventListener("change", () => {
  chipsOn = chipsToggle.checked
  saveChipsOn(chipsOn)
  applyLineHeight()
  renderChips(editor.getValue())
  inputHints.refresh()
})

const THEME_LABELS = { light: "見た目：ライト", dark: "見た目：ダーク" } as const
const themeButton = element<HTMLButtonElement>("theme")
const fontLabel = element("font-size")
const fontDown = element<HTMLButtonElement>("font-down")
const fontUp = element<HTMLButtonElement>("font-up")

function showPreferences(): void {
  themeButton.textContent = THEME_LABELS[themePreference]
  fontLabel.textContent = String(fontSize)
  fontDown.disabled = fontSize <= FONT_SIZE.min
  fontUp.disabled = fontSize >= FONT_SIZE.max
  document.documentElement.style.setProperty("--code-size", `${fontSize}px`)
  editor.updateOptions({ fontSize })
  applyLineHeight()
  pythonView.updateOptions({ fontSize })
}

function changeFontSize(next: number): void {
  fontSize = clampFontSize(next)
  saveFontSize(fontSize)
  showPreferences()
}

fontDown.addEventListener("click", () => changeFontSize(fontSize - FONT_SIZE.step))
fontUp.addEventListener("click", () => changeFontSize(fontSize + FONT_SIZE.step))
themeButton.addEventListener("click", () => {
  themePreference = nextThemePreference(themePreference)
  saveThemePreference(themePreference)
  applyTheme(themePreference)
  showPreferences()
})
showPreferences()
// 別の画面（チュートリアルのコードブロックなど）で設定を変えたときも、合わせる（この画面は、チュートリアルの横にも埋め込まれる）
window.addEventListener("storage", (event) => {
  if (event.key === "kururi.theme") {
    themePreference = loadThemePreference()
    applyTheme(themePreference)
    showPreferences()
  } else if (event.key === "kururi.chips") {
    chipsOn = loadChipsOn()
    chipsToggle.checked = chipsOn
    applyLineHeight()
    renderChips(editor.getValue())
    inputHints.refresh()
  } else if (event.key === "kururi.fontSize") {
    fontSize = loadFontSize()
    showPreferences()
  } else if (event.key === "kururi.pythonOpen") {
    setPythonOpen(loadPythonOpen())
  }
})

/** エディタの中身を入れ替える（元に戻す操作で、書いていたコードに戻せる） */
function replaceSource(text: string, focus: boolean): void {
  const model = editor.getModel()
  if (model === null) return
  editor.pushUndoStop()
  editor.executeEdits("replace", [{ range: model.getFullModelRange(), text }])
  editor.pushUndoStop()
  editor.setPosition({ lineNumber: 1, column: 1 })
  if (focus) editor.focus()
}

/** 今のコードを消してよいか、確かめる。まだ何も書いていない（最初のままか、空）なら、聞かない。 */
function confirmDiscard(): boolean {
  const current = editor.getValue()
  if (current.trim() === "" || current === START_SOURCE) return true
  return window.confirm("今のコードは消えます。新しく始めてよいですか？\n（Ctrl+Z / ⌘+Z で、元に戻せます）")
}

function startFresh(): void {
  if (!confirmDiscard()) return
  replaceSource(START_SOURCE, true)
  editor.setPosition(START_CURSOR)
}
element("new-file").addEventListener("click", startFresh)
// チュートリアルから「新しく始める」と言われたときも、空の main に戻す
window.addEventListener("message", (event) => {
  if (event.origin !== location.origin) return
  if ((event.data as { type?: unknown } | null)?.type === "kururi:fresh-start") startFresh()
})

// サンプルは、メニューから開く（今のコードは、確かめてから入れ替える）
const sampleList = element("sample-list")
for (const sample of SAMPLES) {
  const item = document.createElement("button")
  item.type = "button"
  item.setAttribute("role", "menuitem")
  item.textContent = sample.title
  item.addEventListener("click", () => {
    setMenu(false)
    if (!confirmDiscard()) return
    replaceSource(sample.source, true)
  })
  sampleList.append(item)
}

// チュートリアルの横に埋め込まれたとき：ロゴやサイトのリンクを隠す
if (new URLSearchParams(location.search).has("embed")) document.body.classList.add("embed")

const BUBBLE_DELAY_MS = 300
let outputChain: Promise<void> = Promise.resolve()
let outputGeneration = 0

/** 吹き出しは、前のものから少し間をあけて順番に出す（実行し直したら、残りは捨てる） */
function later(show: () => void, wait = true): void {
  const generation = outputGeneration
  outputChain = outputChain.then(async () => {
    if (wait) await new Promise((resolve) => setTimeout(resolve, BUBBLE_DELAY_MS))
    if (generation === outputGeneration) show()
  })
}

function appendOutput(text: string, className?: string): void {
  output.append(kururinBubble(text, className))
  output.scrollTop = output.scrollHeight
}

/** input() を、くるりんの問いかけ（prompt）と、こちらの返事の吹き出しで受け取る */
function askInline(prompt: string): Promise<string | null> {
  return new Promise((resolve) => later(() => {
    if (prompt !== "") output.append(kururinBubble(prompt))
    const field = youInput(prompt, (value) => {
      pendingInput = null
      field.row.replaceWith(youBubble(value))
      resolve(value)
    })
    output.append(field.row)
    field.focus()
    output.scrollTop = output.scrollHeight
    pendingInput = { row: field.row, cancel: () => resolve(null) }
  }))
}

function cancelInput(): void {
  pendingInput?.row.remove()
  pendingInput?.cancel()
  pendingInput = null
}

function markRuntimeError(line: number | null): void {
  const model = editor.getModel()
  if (model === null) return
  const markers =
    line === null
      ? []
      : [{ startLineNumber: line, startColumn: 1, endLineNumber: line, endColumn: model.getLineMaxColumn(line), message: "ここで実行時エラーが起きました", severity: monaco.MarkerSeverity.Warning, source: "実行" }]
  monaco.editor.setModelMarkers(model, "kururi-runtime", markers)
}

function fixedSource(marker: EditorMarker): string | null {
  return marker.fix === undefined ? null : applyFix(editor.getValue(), marker, marker.fix)
}

/** 直し方を当てる（元に戻す操作で戻せる） */
function applyMarkerFix(marker: EditorMarker): void {
  const model = editor.getModel()
  const next = fixedSource(marker)
  if (model === null || next === null) return
  editor.pushUndoStop()
  editor.executeEdits("quick-fix", [{ range: model.getFullModelRange(), text: next }])
  editor.pushUndoStop()
  editor.focus()
}

/** 書き方をそろえる（元に戻す操作で戻せる） */
function formatEditor(): void {
  const model = editor.getModel()
  if (model === null) return
  const next = formatSource(editor.getValue())
  if (next !== editor.getValue()) {
    editor.pushUndoStop()
    editor.executeEdits("format", [{ range: model.getFullModelRange(), text: next }])
    editor.pushUndoStop()
  }
  editor.focus()
}

element("format").addEventListener("click", formatEditor)

// 電球（Ctrl+. / Cmd+.）からも、同じ直し方を使えるようにする
monaco.languages.registerCodeActionProvider(LANGUAGE_ID, {
  provideCodeActions(model, range) {
    const actions: monaco.languages.CodeAction[] = []
    for (const marker of currentAnalysis.markers) {
      const text = marker.fix === undefined ? null : fixedSource(marker)
      if (marker.fix === undefined || text === null) continue
      if (range.startLineNumber > marker.endLineNumber || range.endLineNumber < marker.startLineNumber) continue
      actions.push({
        title: marker.fix.title,
        kind: "quickfix",
        isPreferred: true,
        edit: { edits: [{ resource: model.uri, versionId: model.getVersionId(), textEdit: { range: model.getFullModelRange(), text } }] },
      })
    }
    return { actions, dispose() {} }
  },
})

const problemsList = element("problems")
function showProblems(markers: readonly EditorMarker[], lines: readonly string[]): void {
  renderProblems(problemsList, markers, {
    jump: (marker) => {
      editor.setPosition({ lineNumber: marker.startLineNumber, column: marker.startColumn })
      editor.revealLineInCenterIfOutsideViewport(marker.startLineNumber)
      editor.focus()
    },
    fix: applyMarkerFix,
  }, lines)
}

let runLines: string[] = []
let savedOutput: Node[] | null = null
let pendingTrace: TraceResult | null = null
const stepButton = element<HTMLButtonElement>("step")
const stepHighlights = { kururi: editor.createDecorationsCollection(), python: pythonView.createDecorationsCollection() }

/** カーソルのある行と、対応する反対側の行を薄く示す（Kururi ↔ Python） */
const linkHighlights = { kururi: editor.createDecorationsCollection(), python: pythonView.createDecorationsCollection() }

function linkDecoration(line: number) {
  return { range: new monaco.Range(line, 1, line, 1), options: { isWholeLine: true, className: "kururi-link-line" } }
}

function showLinkedLines(from: "kururi" | "python", line: number): void {
  const lineMap = currentAnalysis.readableLineMap
  if (from === "kururi") {
    linkHighlights.kururi.set([linkDecoration(line)])
    linkHighlights.python.set(pythonLinesFor(line, lineMap).map(linkDecoration))
    return
  }
  const kururiLine = kururiLineFor(line, lineMap)
  linkHighlights.python.set([linkDecoration(line)])
  linkHighlights.kururi.set(kururiLine === null ? [] : [linkDecoration(kururiLine)])
}

editor.onDidChangeCursorPosition((event) => showLinkedLines("kururi", event.position.lineNumber))
pythonView.onDidChangeCursorPosition((event) => showLinkedLines("python", event.position.lineNumber))

function highlightLine(collection: monaco.editor.IEditorDecorationsCollection, view: monaco.editor.IStandaloneCodeEditor, line: number | null): void {
  collection.set(line === null ? [] : [{ range: new monaco.Range(line, 1, line, 1), options: { isWholeLine: true, className: "kururi-step-line" } }])
  if (line !== null) view.revealLineInCenterIfOutsideViewport(line)
}

/** ステップ実行中は、出力を今の位置までに絞って見せ、閉じたら元に戻す */
function showStepOutput(lines: number | null): void {
  if (lines === null) {
    if (savedOutput !== null) output.replaceChildren(...savedOutput)
    savedOutput = null
    return
  }
  savedOutput ??= [...output.childNodes].map((node) => node.cloneNode(true))
  output.replaceChildren(
    ...runLines.slice(0, lines).map((text) => kururinBubble(text)),
  )
}

const stepPanel = createStepPanel(element("stepper"), {
  highlight: (kururiLine, pythonLine) => {
    highlightLine(stepHighlights.kururi, editor, kururiLine)
    // 実行する Python と、右の欄の Python は行が違うことがあるので、Kururi の行を経由して合わせる
    const shownLine = kururiLine === null ? null : (pythonLinesFor(kururiLine, currentAnalysis.readableLineMap)[0] ?? null)
    highlightLine(stepHighlights.python, pythonView, shownLine)
  },
  showOutput: showStepOutput,
})

const runner = createRunner({
  onTrace: (trace) => {
    pendingTrace = trace
  },
  onInput: askInline,
  onOutput: (text) => {
    runLines = [...runLines, text]
    later(() => appendOutput(text))
  },
  onStatus: (text) => {
    status.textContent = text
    // 準備中・実行中は、実行ボタンの文字が、ピカッと光る電球になる
    runButton.classList.toggle("running", text !== "")
  },
  onError: (traceback) => {
    const error = mapRuntimeError(traceback, currentAnalysis.lineMap)
    markRuntimeError(error.kururiLine)
    const where = error.kururiLine === null ? "" : `（Kururi の ${error.kururiLine} 行目）`
    later(() => appendOutput(`実行時エラー${where}: ${error.summary}`, "error"))
  },
  onFinish: () => {
    cancelInput()
    runButton.disabled = currentAnalysis.errorCount > 0 || currentAnalysis.python === ""
    stepButton.disabled = runButton.disabled
    stopButton.hidden = true
    const trace = pendingTrace
    pendingTrace = null
    // 吹き出しが出そろってから、ステップ実行の画面に切り替える
    if (trace !== null) later(() => stepPanel.open(trace, currentAnalysis.lineMap), false)
  },
})

function start(trace: boolean): void {
  outputGeneration += 1
  outputChain = Promise.resolve()
  stepPanel.close()
  output.replaceChildren()
  runLines = []
  pendingTrace = null
  markRuntimeError(null)
  runButton.disabled = true
  stepButton.disabled = true
  stopButton.hidden = false
  runner.run(currentAnalysis.python, { trace })
}

runButton.addEventListener("click", () => start(false))
stepButton.addEventListener("click", () => start(true))
stopButton.addEventListener("click", () => runner.stop())

function render(): void {
  const source = editor.getValue()
  const analysis = analyze(source)
  currentAnalysis = analysis
  renderNames(source)
  renderChips(source)
  showProblems(analysis.markers, source.split("\n"))
  const model = editor.getModel()
  if (model !== null) {
    monaco.editor.setModelMarkers(
      model,
      MARKER_OWNER,
      analysis.markers.map((marker) => ({
        ...marker,
        severity: marker.severity === "error" ? monaco.MarkerSeverity.Error : monaco.MarkerSeverity.Warning,
        source: marker.code,
      })),
    )
  }
  // Python にできない間は、Python 欄にエラーを出し続ける
  const pythonModel = pythonView.getModel()
  // エラーは「実行結果」の欄に出す。Python 欄は、変換できないあいだ、その旨だけ出す
  if (pythonModel !== null) monaco.editor.setModelLanguage(pythonModel, "python")
  pythonView.setValue(analysis.errorCount > 0 ? "# エラーを直すと、ここに Python が出ます\n" : analysis.readable)

  try {
    currentUrl = narapyUrl(source, analysis)
    status.textContent = analysis.errorCount > 0 ? `エラー ${analysis.errorCount} 件` : ""
  } catch (error) {
    currentUrl = null
    status.textContent = error instanceof Error ? error.message : String(error)
  }
  status.classList.toggle("error", analysis.errorCount > 0)
  openButton.disabled = currentUrl === null
  if (stopButton.hidden) {
    runButton.disabled = analysis.errorCount > 0 || analysis.python === ""
    stepButton.disabled = runButton.disabled
  }
  saveSource(source)
}

editor.onDidChangeModelContent(() => {
  canSave = true
  stepPanel.close()
})
editor.onDidChangeModelContent(debounce(render, 200))
const menuButton = element<HTMLButtonElement>("menu-button")
const menuList = element("menu-list")
function setMenu(open: boolean): void {
  menuList.hidden = !open
  menuButton.setAttribute("aria-expanded", String(open))
}
menuButton.addEventListener("click", () => setMenu(menuList.hidden !== false))
document.addEventListener("click", (event) => {
  if (!menuList.hidden && !(event.target instanceof Node && menuButton.parentElement?.contains(event.target))) setMenu(false)
})
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !menuList.hidden) {
    setMenu(false)
    menuButton.focus()
  }
})
openButton.addEventListener("click", () => {
  setMenu(false)
  if (currentUrl !== null) window.open(currentUrl, "_blank", "noopener")
})
render()

// はじめて開いたときは、main の枠の中にカーソルを置く
if (editor.getValue() === START_SOURCE) {
  editor.setPosition(START_CURSOR)
  editor.focus()
}

// 準備ができたら、読み込みの画面を消す
const boot = document.getElementById("boot")
if (boot !== null) {
  requestAnimationFrame(() => {
    boot.classList.add("done")
    boot.addEventListener("transitionend", () => boot.remove(), { once: true })
  })
}
