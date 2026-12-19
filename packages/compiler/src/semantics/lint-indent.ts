import type { DiagnosticCode } from "../diagnostics"
import type { Reporter } from "../reporter"

const INDENT = 4

/** 文字列（`${ … }` の中も含む）の終わりの、次の位置。閉じていなければ行末 */
function skipString(text: string, from: number): number {
  let i = from + 1
  while (i < text.length) {
    const ch = text[i]
    if (ch === "\\") i += 2
    else if (ch === '"') return i + 1
    else if (ch === "$" && text[i + 1] === "{") i = skipTemplate(text, i + 2)
    else i += 1
  }
  return text.length
}

function skipTemplate(text: string, from: number): number {
  let depth = 1
  let i = from
  while (i < text.length) {
    const ch = text[i]
    if (ch === '"') i = skipString(text, i)
    else {
      if (ch === "{") depth += 1
      else if (ch === "}") depth -= 1
      i += 1
      if (depth === 0) return i
    }
  }
  return text.length
}

interface Masked {
  readonly text: string
  /** 行の終わりで、`/* … *​/` の中にいるか（次の行へ続く） */
  readonly inBlock: boolean
}

/** 文字列とコメントの中身を空白にして、かっこだけを数えられるようにする（`/* … *​/` は複数行にまたがる） */
function maskLine(text: string, startInBlock: boolean): Masked {
  let out = ""
  let i = 0
  let inBlock = startInBlock
  while (i < text.length) {
    if (inBlock) {
      const close = text.indexOf("*/", i)
      const end = close === -1 ? text.length : close + 2
      out += " ".repeat(end - i)
      i = end
      inBlock = close === -1
    } else if (text[i] === "/" && text[i + 1] === "/") {
      break
    } else if (text[i] === "/" && text[i + 1] === "*") {
      inBlock = true
      out += "  "
      i += 2
    } else if (text[i] === '"') {
      const end = skipString(text, i)
      out += " ".repeat(end - i)
      i = end
    } else {
      out += text[i]
      i += 1
    }
  }
  return { text: out, inBlock }
}

/** 行の終わりが演算子や `,` なら、式が次の行へ続く（続きの行は、深さを決めない） */
const CONTINUES = /(?:[+\-*/%=<>,]|\b(?:and|or|not))\s*$/

function count(text: string, chars: string): number {
  return [...text].filter((ch) => chars.includes(ch)).length
}

/**
 * インデントを調べる。`{` の中は、空白 4 個ずつ右に下げる決まり。
 * 警告だけにして、実行は止めない。1 行に 1 件だけ出し、1 クリックで直せるようにする。
 */
export function lintIndent(source: string, reporter: Reporter): void {
  let depth = 0
  let nested = 0
  let afterOpen = false
  let inBlockComment = false
  let continued = false
  let offset = 0
  for (const raw of source.split("\n")) {
    const lineStart = offset
    offset += raw.length + 1
    const text = raw.replace(/\r$/, "")
    const startedInComment = inBlockComment
    const masked = maskLine(text, inBlockComment)
    inBlockComment = masked.inBlock
    const body = masked.text.trimStart()
    if (body.trim() === "") continue
    const indentLength = text.length - text.trimStart().length

    const leadingClosers = /^\}*/.exec(body)?.[0].length ?? 0
    const expected = Math.max(0, depth - leadingClosers) * INDENT
    // ( や [ の中で続く行、演算子で終わる行の続き、コメントの続きは、深さを決めない
    if (nested === 0 && !continued && !startedInComment) {
      const code = classify(text.slice(0, indentLength), expected, leadingClosers > 0, afterOpen)
      if (code !== undefined) {
        const first = [...text.slice(indentLength)][0] ?? ""
        const actual = indentLength
        reporter.report(
          code,
          { start: lineStart, end: lineStart + indentLength + first.length },
          { expected: String(expected), extra: String(Math.max(0, actual - expected)) },
          { title: "インデントを直す", text: " ".repeat(expected) + first },
        )
      }
    }
    depth = Math.max(0, depth + count(body, "{") - count(body, "}"))
    nested = Math.max(0, nested + count(body, "([") - count(body, ")]"))
    afterOpen = body.trimEnd().endsWith("{")
    continued = CONTINUES.test(body)
  }
}

/** この行の先頭の空白の問題を、1 つだけ選ぶ（問題がなければ undefined） */
function classify(leading: string, expected: number, startsWithCloser: boolean, afterOpen: boolean): DiagnosticCode | undefined {
  if (leading.includes("\t")) return "K0610"
  const actual = leading.length
  if (actual === expected) return undefined
  if (startsWithCloser) return "K0611"
  if (actual > expected) return "K0609"
  // 足りない。直前の行が { で終わっていれば、「{ の中が下がっていない」という言い方にする
  return afterOpen ? "K0608" : "K0607"
}
