const NAME = "(?:[\\p{L}_][\\p{L}\\p{N}_]*)"
const TYPE = `(?:${NAME}(?:\\[\\]|\\?)*)`
const TYPE_HINT = "型名（int・float・string など）"
const BLOCK_HINT = "「{」で、中身を書き始める"

type Rule = readonly [RegExp, string]
const rule = (pattern: string, hint: string): Rule => [new RegExp(pattern, "u"), hint]

/** `var` と `const`：名前 → `:` 型 → `=` 値 */
function declarationRules(head: string, nameLabel: string): readonly Rule[] {
  return [
    rule(`^\\s*${head}(?:\\s+${NAME}?)?$`, nameLabel),
    rule(`^\\s*${head}\\s+${NAME}\\s+$`, "「:」と型名（int・float・string）"),
    rule(`^\\s*${head}\\s+${NAME}\\s*:\\s*${TYPE}?$`, TYPE_HINT),
    rule(`^\\s*${head}\\s+${NAME}\\s*:\\s*${TYPE}\\s+$`, "「=」と、入れる値"),
    rule(`^\\s*${head}\\s+${NAME}\\s*:\\s*${TYPE}\\s*=\\s*$`, "入れる値"),
  ]
}

/** `function` と `method`（名前あり）、`constructor`（名前なし）：名前 → `(引数)` → `-> 戻り値の型` → `{` */
function callableRules(head: string, nameLabel: string | null): readonly Rule[] {
  const name = nameLabel === null ? "" : `\\s+${NAME}`
  const open = `^\\s*${head}${name}\\s*\\(`
  return [
    ...(nameLabel === null ? [rule(`^\\s*${head}\\s*$`, "「(引数)」を書く")] : [rule(`^\\s*${head}(?:\\s+${NAME}?)?$`, nameLabel)]),
    rule(`${open}(?:[^)]*,)?\\s*${NAME}?$`, "引数（名前: 型）。なければ「)」"),
    rule(`${open}(?:[^)]*,)?\\s*${NAME}\\s*:\\s*${TYPE}?$`, TYPE_HINT),
    rule(`${open}[^)]*\\)\\s*$`, nameLabel === null ? BLOCK_HINT : "戻り値があれば「-> 型」、なければ「{」"),
    rule(`${open}[^)]*\\)\\s*->\\s*${TYPE}?$`, "戻り値の型"),
    rule(`${open}[^)]*\\)\\s*->\\s*${TYPE}\\s+$`, BLOCK_HINT),
  ]
}

const ACCESS = "(?:public|private)"
const CONDITION_END = "(?!.*\\{).*[^\\s+\\-*/%<>=!&|(,.]\\s+$"

const RULES: readonly Rule[] = [
  rule(`"[^"]*\\$\\{[^}"]*$`, "文字の中に入れる式（例: ${name}）"),
  ...declarationRules("var", "変数名（好きな名前）"),
  ...declarationRules("const", "定数名（好きな名前）"),
  ...callableRules("function", "関数名"),
  ...callableRules(`${ACCESS}\\s+method`, "メソッド名"),
  ...callableRules("constructor", null),
  rule(`^\\s*${ACCESS}\\s+${NAME}\\s*:\\s*${TYPE}?$`, TYPE_HINT),
  rule(`^\\s*${ACCESS}\\s+${NAME}\\s*:\\s*${TYPE}\\s+$`, "「=」と初期値（省けます）"),
  rule(`^\\s*${ACCESS}\\s+${NAME}\\s*:\\s*${TYPE}\\s*=\\s*$`, "初期値"),
  rule(`^\\s*${ACCESS}(?:\\s+${NAME}?)?$`, "「method」か、フィールドの名前"),
  rule(`^\\s*class(?:\\s+${NAME}?)?$`, "クラス名"),
  rule(`^\\s*class\\s+${NAME}\\s+$`, BLOCK_HINT),
  rule("^\\s*fields\\s*$", BLOCK_HINT),
  rule("^\\s*(?:\\}\\s*)?else\\s*$", "「{」か、「if 条件」"),
  rule("^\\s*(?:if|while)\\s*$", "条件（true か false になる式）"),
  rule(`^\\s*(?:if|while)\\s+${CONDITION_END}`, "条件が終わったら「{」"),
  rule(`^\\s*for(?:\\s+${NAME}?)?$`, "変数名（1つずつ入る入れ物）"),
  rule(`^\\s*for\\s+${NAME}\\s+(?:${NAME})?$`, "「回数 times」か、「in 配列」"),
  rule(`^\\s*for\\s+${NAME}\\s+in\\s+$`, "配列"),
  rule(`^\\s*for\\s+${NAME}\\s+in\\s+\\S+\\s+$`, BLOCK_HINT),
  rule(`^\\s*for\\s+${NAME}\\s+\\S+\\s+times\\s+$`, BLOCK_HINT),
  rule(`^\\s*for\\s+${NAME}\\s+(?!in\\s)\\S+\\s+$`, "times"),
  rule("^\\s*return\\s*$", "返す値"),
  rule(`^\\s*${NAME}(?:\\.${NAME})*\\s*[+\\-*/%]?=\\s*$`, "入れる値（右側を先に計算します）"),
]

/** `} else if ...` は、`if ...` として見る */
const ELSE_IF = /^\s*(?:\}\s*)?else\s+(?=if\b)/u

/** 行頭からカーソルまでの文字を見て、いま書くべきものを返す。なければ null */
export function inputHint(beforeCursor: string): string | null {
  const line = beforeCursor.replace(ELSE_IF, "")
  return RULES.find(([pattern]) => pattern.test(line))?.[1] ?? null
}
