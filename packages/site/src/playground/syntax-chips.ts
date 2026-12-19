/**
 * エディタの文字に、チップ（マーカー）を付ける範囲を求める。
 * 対象は、どんなコードでも書き方が変わらない部分だけ（予約語と、代入・戻り値の記号）。種類ごとに色を変える。
 * 名前・値・文字列・コメントには付けない。
 */
export type ChipKind = "var" | "function" | "class" | "branch" | "loop" | "logic" | "compare" | "builtin" | "assign" | "bracket"

export interface Chip {
  readonly line: number
  /** 1 始まり。Monaco の Range にそのまま渡せる */
  readonly startColumn: number
  readonly endColumn: number
  readonly kind: ChipKind
  /** 吹き出しに併記する日本語（例: 変数宣言） */
  readonly label: string
}

/** 変数、関数、クラス、分岐、繰り返し、論理、組み込み関数、代入。役割ごとに色を変える（かっこは灰色） */
const WORD_KINDS: ReadonlyMap<string, ChipKind> = new Map<string, ChipKind>(Object.entries({
  var: "var", const: "var",
  function: "function", method: "function", constructor: "function", return: "function",
  class: "class", public: "class", private: "class", new: "class", self: "class",
  if: "branch", else: "branch",
  for: "loop", while: "loop", in: "loop", times: "loop", break: "loop", continue: "loop",
  and: "logic", or: "logic", not: "logic",
  print: "builtin", input: "builtin", to_string: "builtin", to_int: "builtin", to_float: "builtin", div: "builtin", random: "builtin",
}) as [string, ChipKind][])

/** 吹き出しに併記する、日本語の呼び名 */
const LABELS: ReadonlyMap<string, string> = new Map<string, string>(Object.entries({
  var: "変数", const: "定数",
  function: "関数", method: "メソッド", constructor: "コンストラクタ", return: "呼び出し元に返す",
  class: "クラス", public: "外からアクセス可", private: "非公開", new: "新しいインスタンスを作る", self: "自分自身",
  if: "もし", else: "でなければ",
  for: "繰り返し", while: "真偽で繰り返す", break: "抜ける", continue: "次へ",
  and: "かつ", or: "または", not: "ではない",
  fields: "フィールド",
  print: "表示", input: "入力", to_string: "文字列に変換", to_int: "整数に変換", to_float: "小数に変換", div: "整数の割り算", random: "乱数",
  "=": "代入", "->": "返す型", "+=": "足して代入", "-=": "引いて代入", "*=": "掛けて代入", "/=": "割って代入", "%=": "余りを代入",
  "==": "等しい", "!=": "等しくない", "<": "未満", ">": "超", "<=": "以下", ">=": "以上",
}) as [string, string][])

/** 書き方によって変わる呼び名。`for x in xs` / `for i 3 times` / `else if` */
const FOR_IN_LABEL = "リストで繰り返す"
const FOR_TIMES_LABEL = "回数で繰り返す"
const ELSE_IF_LABEL = "でなくて"

/** チップの上に常に出す呼び名（かっこ・in・times には出さない） */
export const CHIP_LABELS: readonly string[] = [...new Set([...LABELS.values(), FOR_IN_LABEL, FOR_TIMES_LABEL, ELSE_IF_LABEL])]

/** 同じ語でも、後ろの書き方で呼び名が変わるものを選ぶ */
function labelFor(word: string, after: string): string {
  if (word === "for") {
    if (/^\s+[A-Za-z_]\w*\s+in\b/.test(after)) return FOR_IN_LABEL
    if (/\btimes\b/.test(after)) return FOR_TIMES_LABEL
  }
  if (word === "else" && /^\s+if\b/.test(after)) return ELSE_IF_LABEL
  return LABELS.get(word) ?? ""
}

const BRACKETS: ReadonlySet<string> = new Set(["(", ")", "{", "}", "[", "]"])
const OPERATOR = /^(==|!=|<=|>=|->|\+=|-=|\*=|\/=|%=|=|<|>)/
const ASSIGN_OPERATORS: ReadonlySet<string> = new Set(["->", "+=", "-=", "*=", "/=", "%=", "="])
const COMPARE_OPERATORS: ReadonlySet<string> = new Set(["==", "!=", "<=", ">=", "<", ">"])
const WORD = /^[A-Za-z_][A-Za-z0-9_]*/

interface Scan {
  readonly text: string
  readonly line: number
  readonly chips: Chip[]
}

function add(scan: Scan, start: number, end: number, kind: ChipKind): void {
  const label = kind === "bracket" ? "" : labelFor(scan.text.slice(start, end), scan.text.slice(end))
  scan.chips.push({ line: scan.line, startColumn: start + 1, endColumn: end + 1, kind, label })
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
      const isFields = word === "fields" && text.slice(0, i).trim() === "" && /^\s*\{/.test(after)
      if ((kind !== undefined && text[i - 1] !== ".") || isFields) add(scan, i, i + word.length, kind ?? "class")
      i += word.length
      continue
    }
    const operator = OPERATOR.exec(rest)?.[0]
    if (operator !== undefined) {
      if (ASSIGN_OPERATORS.has(operator)) add(scan, i, i + operator.length, "assign")
      else if (COMPARE_OPERATORS.has(operator)) add(scan, i, i + operator.length, "compare")
      i += operator.length
      continue
    }
    if (ch !== undefined && BRACKETS.has(ch)) add(scan, i, i + 1, "bracket")
    i += 1
  }
  return text.length
}

/** 空白なしで隣り合うかっこ（`()` `])` など）は、1 つのチップにつなぐ */
function mergeBrackets(chips: readonly Chip[]): Chip[] {
  return chips.reduce<Chip[]>((merged, chip) => {
    const last = merged[merged.length - 1]
    if (last !== undefined && last.kind === "bracket" && chip.kind === "bracket" && last.line === chip.line && last.endColumn === chip.startColumn) {
      return [...merged.slice(0, -1), { ...last, endColumn: chip.endColumn }]
    }
    return [...merged, chip]
  }, [])
}

export function syntaxChips(source: string): Chip[] {
  const chips: Chip[] = []
  source.split("\n").forEach((text, index) => scanCode({ text, line: index + 1, chips }, 0, false))
  return mergeBrackets(chips)
}
