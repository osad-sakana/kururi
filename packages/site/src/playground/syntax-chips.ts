/**
 * エディタの文字に、チップ（マーカー）を付ける範囲を求める。
 * 対象は、どんなコードでも書き方が変わらない部分だけ（予約語と、代入・戻り値の記号）。種類ごとに色を変える。
 * 名前・値・文字列・コメントには付けない。
 */
export type ChipKind = "var" | "function" | "class" | "branch" | "loop" | "logic" | "assign" | "bracket"

export interface Chip {
  readonly line: number
  /** 1 始まり。Monaco の Range にそのまま渡せる */
  readonly startColumn: number
  readonly endColumn: number
  readonly kind: ChipKind
}

/** 変数、関数、クラス、分岐、繰り返し、論理、代入。役割ごとに色を変える（かっこは灰色） */
const WORD_KINDS: ReadonlyMap<string, ChipKind> = new Map<string, ChipKind>(Object.entries({
  var: "var", const: "var",
  function: "function", method: "function", constructor: "function", return: "function",
  class: "class", public: "class", private: "class", new: "class", self: "class",
  if: "branch", else: "branch",
  for: "loop", while: "loop", in: "loop", times: "loop", break: "loop", continue: "loop",
  and: "logic", or: "logic", not: "logic",
}) as [string, ChipKind][])

const BRACKETS: ReadonlySet<string> = new Set(["(", ")", "{", "}", "[", "]"])
const OPERATOR = /^(==|!=|<=|>=|->|\+=|-=|\*=|\/=|%=|=)/
const ASSIGN_OPERATORS: ReadonlySet<string> = new Set(["->", "+=", "-=", "*=", "/=", "%=", "="])
const WORD = /^[A-Za-z_][A-Za-z0-9_]*/

interface Scan {
  readonly text: string
  readonly line: number
  readonly chips: Chip[]
}

function add(scan: Scan, start: number, end: number, kind: ChipKind): void {
  scan.chips.push({ line: scan.line, startColumn: start + 1, endColumn: end + 1, kind })
}

/** 文字列の中を読み、閉じる `"` の次の位置を返す（`${ … }` の中は、コードとして読む） */
function scanString(scan: Scan, from: number): number {
  const { text } = scan
  let i = from + 1
  while (i < text.length) {
    const ch = text[i]
    if (ch === "\\") i += 2
    else if (ch === '"') return i + 1
    else if (ch === "$" && text[i + 1] === "{") i = scanCode(scan, i + 2, true)
    else i += 1
  }
  return text.length
}

/** コードを読む。補間の中（inTemplate）では、対応する `}` で止まり、その次の位置を返す */
function scanCode(scan: Scan, from: number, inTemplate: boolean): number {
  const { text } = scan
  let i = from
  while (i < text.length) {
    const rest = text.slice(i)
    const ch = text[i]
    if (ch === "/" && text[i + 1] === "/") return text.length
    if (ch === '"') {
      i = scanString(scan, i)
      continue
    }
    if (inTemplate && ch === "}") return i + 1
    const word = WORD.exec(rest)?.[0]
    if (word !== undefined) {
      const kind = WORD_KINDS.get(word)
      const after = text.slice(i + word.length)
      const isFields = word === "fields" && text.slice(0, i).trim() === "" && /^\s*=(?!=)/.test(after)
      if ((kind !== undefined && text[i - 1] !== ".") || isFields) add(scan, i, i + word.length, kind ?? "class")
      i += word.length
      continue
    }
    const operator = OPERATOR.exec(rest)?.[0]
    if (operator !== undefined) {
      if (ASSIGN_OPERATORS.has(operator)) add(scan, i, i + operator.length, "assign")
      i += operator.length
      continue
    }
    if (ch !== undefined && BRACKETS.has(ch)) add(scan, i, i + 1, "bracket")
    i += 1
  }
  return text.length
}

export function syntaxChips(source: string): Chip[] {
  const chips: Chip[] = []
  source.split("\n").forEach((text, index) => scanCode({ text, line: index + 1, chips }, 0, false))
  return chips
}
