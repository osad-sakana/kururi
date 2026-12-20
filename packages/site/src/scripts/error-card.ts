/**
 * エラー（や警告）になるコードのブロックには、必ず、そのコードで実際に出るメッセージを添える。
 * プレイグラウンドと同じ部品（renderProblems）で、同じカードを作る。メッセージは、コンパイラに通して作るので、手書きの文章と食い違わない。
 * 本文のページはライトに統一しているので、カードもライトで出る。
 */
import "../styles/problem.css"
import { analyze } from "../playground/analyze"
import type { EditorMarker } from "../playground/analyze"
import { renderProblems } from "../playground/problems"
import { wrapRange } from "./wrap-range"

/** main がない断片は、完全なプログラムにする（テストと同じ。行は 1 つずれる） */
function complete(source: string): { text: string; offset: number } {
  return /^\s*function main\b/m.test(source) ? { text: source, offset: 0 } : { text: `function main() {\n${source}\n}\n`, offset: 1 }
}

/** 断片を包んだぶんのずれを戻し、直し方（1 クリックで直すボタン）は付けない */
function shifted(marker: EditorMarker, offset: number): EditorMarker {
  const { fix: _fix, ...rest } = marker
  return { ...rest, startLineNumber: marker.startLineNumber - offset, endLineNumber: marker.endLineNumber - offset }
}

export function showDiagnostics(box: HTMLElement, pre: HTMLPreElement, severity: "error" | "warning"): void {
  const lines = [...pre.querySelectorAll<HTMLElement>("code > .line")]
  const sourceLines = lines.map((line) => line.textContent ?? "")
  const { text, offset } = complete(sourceLines.join("\n"))
  const markers = analyze(text)
    .markers.filter((marker) => marker.severity === severity)
    .map((marker) => shifted(marker, offset))
    .filter((marker) => marker.startLineNumber >= 1 && marker.startLineNumber <= sourceLines.length)
  if (markers.length === 0) return
  for (const marker of markers) {
    const line = lines[marker.startLineNumber - 1]
    const endColumn = marker.endLineNumber === marker.startLineNumber ? marker.endColumn : (line?.textContent?.length ?? 0) + 1
    if (line !== undefined) wrapRange(line, marker.startColumn, endColumn, `cb-err cb-err-${severity}`)
  }
  const list = document.createElement("ul")
  list.className = "errcards"
  renderProblems(list, markers, { jump: () => box.scrollIntoView({ block: "center", behavior: "smooth" }), fix: () => undefined }, sourceLines)
  box.after(list)
}
