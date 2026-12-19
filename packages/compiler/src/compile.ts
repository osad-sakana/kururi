import { emitPython } from "./codegen/python"
import type { PythonOutput } from "./codegen/python"
import type { Diagnostic } from "./diagnostics"
import { Reporter } from "./reporter"
import { check } from "./semantics/check"
import { lint } from "./semantics/lint"
import { lintIndent } from "./semantics/lint-indent"
import { lex } from "./syntax/lexer"
import { parse } from "./syntax/parser"

/** Kururi の行と、生成した Python の行の対応（並べて表示するための表）。 */
export interface LineMapping {
  readonly kururiLine: number
  readonly pythonLine: number
}

export interface CompileResult {
  /** 実行するための Python（Kururi の動きと同じになるよう、補助関数を使うことがある） */
  readonly python: string
  /** 読むための Python（補助関数を使わない。負の添字や null・配列の表示は、近い形にする） */
  readonly readable: string
  readonly readableLineMap: readonly LineMapping[]
  readonly diagnostics: readonly Diagnostic[]
  readonly lineMap: readonly LineMapping[]
}

/**
 * Kururi のソースを Python に変換する。
 * ファイルや DOM には触れない純粋な関数。
 *
 * 字句・構文の診断があるときは、名前や型の検査には進まない（読み取れていない部分のせいで
 * 余計なエラーが連鎖するのを避けるため）。エラーが 1 件でもあれば python は空になる（警告だけなら作る）。
 */
export interface CompileOptions {
  /** true なら、使っていない変数などの警告も返す（警告があっても python は作る） */
  readonly warnings?: boolean
}

export function compile(source: string, options: CompileOptions = {}): CompileResult {
  const lexed = lex(source)
  const parsed = parse(lexed.tokens, source)
  const syntaxDiagnostics = [...lexed.diagnostics, ...parsed.diagnostics]
  if (syntaxDiagnostics.length > 0) return result("", syntaxDiagnostics, [])

  const reporter = new Reporter(source)
  const { types, widened, safeIndexes, globalWrites } = check(parsed.program, reporter)
  if (reporter.count > 0) return result("", reporter.list(), [])

  const warnings = new Reporter(source)
  if (options.warnings === true) {
    lint(parsed.program, warnings, types)
    lintIndent(source, warnings)
  }
  const output = emitPython(parsed.program, { types, widened, safeIndexes }, globalWrites, source)
  const readable = emitPython(parsed.program, { types, widened, safeIndexes, readable: true }, globalWrites, source)
  return result(output.python, warnings.list(), output.lineMap, readable)
}

function result(
  python: string,
  diagnostics: readonly Diagnostic[],
  lineMap: CompileResult["lineMap"],
  readable: PythonOutput = { python: "", lineMap: [] },
): CompileResult {
  const sorted = [...diagnostics].sort((a, b) => a.span.start.offset - b.span.start.offset)
  return Object.freeze({
    python,
    readable: readable.python,
    readableLineMap: Object.freeze([...readable.lineMap]),
    diagnostics: Object.freeze(sorted),
    lineMap: Object.freeze([...lineMap]),
  })
}
