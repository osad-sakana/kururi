import type { Diagnostic } from "./diagnostics"
import { Reporter } from "./reporter"
import { lintIndent } from "./semantics/lint-indent"

/** 直した結果を作るときの、1 か所ぶんの置き換え */
interface Edit {
  readonly start: number
  readonly end: number
  readonly text: string
}

function indentEdits(diagnostics: readonly Diagnostic[]): Edit[] {
  return diagnostics.flatMap((d) =>
    d.fix === undefined ? [] : [{ start: d.span.start.offset, end: d.span.end.offset, text: d.fix.text }],
  )
}

/** 後ろの置き換えから順に当てる（前の位置がずれないように） */
function applyEdits(source: string, edits: readonly Edit[]): string {
  return [...edits]
    .sort((a, b) => b.start - a.start)
    .reduce((text, edit) => text.slice(0, edit.start) + edit.text + text.slice(edit.end), source)
}

/**
 * ソースの書き方をそろえる。
 * インデントを空白 4 個ずつにして、行末の空白を取り、最後に改行を 1 つだけ付ける。
 * 文字列やコメントの中身は変えない。構文エラーがあっても使える。
 */
export function formatSource(source: string): string {
  const unified = source.replaceAll("\r\n", "\n")
  const reporter = new Reporter(unified)
  lintIndent(unified, reporter)
  const indented = applyEdits(unified, indentEdits(reporter.list()))
  const trimmed = indented
    .split("\n")
    .map((line) => line.trimEnd())
    .join("\n")
    .replace(/\n+$/, "")
  return trimmed === "" ? "" : `${trimmed}\n`
}
