import type { Diagnostic, Fix, Severity, Span } from "./types"

/**
 * 診断コードの体系：K + 4 桁。上位 2 桁がカテゴリ。
 *   K00xx 内部（未対応など）  K01xx 構文  K02xx 名前・スコープ
 *   K03xx 型                  K04xx クラス・アクセス  K05xx 予約語・名前の書き方
 *   K06xx 警告（動くが、見直したほうがよい書き方）
 */
export type DiagnosticCategory =
  | "internal"
  | "syntax"
  | "name"
  | "type"
  | "class"
  | "reserved"
  | "warning"
  | "unknown"

const CATEGORY_BY_PREFIX: Readonly<Record<string, DiagnosticCategory>> = {
  "00": "internal",
  "01": "syntax",
  "02": "name",
  "03": "type",
  "04": "class",
  "05": "reserved",
  "06": "warning",
}

export function categoryOf(code: string): DiagnosticCategory {
  const match = /^K(\d{2})\d{2}$/.exec(code)
  if (match === null) return "unknown"
  return CATEGORY_BY_PREFIX[match[1] ?? ""] ?? "unknown"
}

type Params = Readonly<Record<string, string>>

interface CatalogEntry {
  readonly code: string
  readonly severity: Severity
  readonly message: (params: Params) => string
  readonly label?: (params: Params) => string | undefined
  readonly hint?: (params: Params) => string | undefined
}

const COMPARISON_OPS: ReadonlySet<string> = new Set(["<", "<=", ">", ">=", "==", "!="])
const LOGICAL_OPS: ReadonlySet<string> = new Set(["and", "or", "not"])

function operatorHint(op: string): string {
  if (LOGICAL_OPS.has(op)) return "and / or / not は boolean（true か false）どうしで使います"
  if (COMPARISON_OPS.has(op)) return "比べられるのは、数値どうしか、同じ型どうしです"
  return "「+」は数値どうしか文字列どうし、「- * / %」は数値（int か float）だけで使えます"
}

function unknownCharHint(text: string): string | undefined {
  if (text === "!") return "「でない」は not と書きます（例: not x）"
  if (text === "&&") return "「かつ」は and と書きます"
  if (text === "||") return "「または」は or と書きます"
  if (text === ";") return "Kururi では文の終わりに ; は要りません。改行で文が終わります"
  return undefined
}

/** 他の言語でよく使う名前には、Kururi での書き方を案内する。 */
const OTHER_LANGUAGE_NAMES: Readonly<Record<string, string>> = {
  println: "表示するときは print(...) と書きます",
  len: "配列や文字列の長さは x.length と書きます",
  length: "配列や文字列の長さは x.length と書きます",
  str: "文字列にするときは to_string(x) と書きます",
  parseInt: "整数にするときは to_int(x) と書きます",
  parseFloat: "小数にするときは to_float(x) と書きます",
  range: "回数で回すときは for i 10 times { ... } と書きます",
  append: "配列に足すときは list.push(x) と書きます",
}

/** 見つからない名前の案内。多くは綴りの間違いなので、まず綴りの確認を案内する。 */
function undeclaredHint(name: string, suggestion: string): string {
  const other = OTHER_LANGUAGE_NAMES[name]
  if (other !== undefined) return other
  const spelling = suggestion === "" ? "綴りを確かめてください" : `綴りが違っていませんか？ もしかして「${suggestion}」ではありませんか`
  return `${spelling}（大文字・小文字も区別されます）。ただの言葉として使うなら、\" で囲みます。まだ作っていない変数や関数なら、先に var や function で作ります`
}

/** 診断の文言はここに集める。文言の見直しはこのファイルだけで済むようにする。 */
export const DIAGNOSTIC_CATALOG = {
  K0001: {
    code: "K0001",
    severity: "error",
    message: ({ text = "" }) => `「${text}」から始まる書き方には、まだ対応していません`,
    hint: () => "Kururi は開発中です。対応している書き方は、言語仕様のページを見てください",
  },
  K0002: {
    code: "K0002",
    severity: "error",
    message: ({ text = "" }) => `「${text}」はまだ使えません`,
    hint: () => "Kururi は開発中です。この書き方は次の版で対応します",
  },
  K0101: {
    code: "K0101",
    severity: "error",
    message: ({ expected = "", found = "" }) => `ここには${expected}が必要ですが、${found}がありました`,
    label: ({ expected = "" }) => `${expected}が必要です`,
    hint: ({ hint }) => hint,
  },
  K0102: {
    code: "K0102",
    severity: "error",
    message: ({ kind = "" }) => `${kind}が閉じられていません`,
    label: () => "ここから始まっています",
    hint: ({ close = "" }) => `閉じる ${close} を書いてください`,
  },
  K0103: {
    code: "K0103",
    severity: "error",
    message: ({ text = "" }) => `「${text}」は Kururi では使えない文字です`,
    hint: ({ text = "" }) => unknownCharHint(text),
  },
  K0104: {
    code: "K0104",
    severity: "error",
    message: ({ text = "" }) => `文字列の中の「${text}」は使えない書き方です`,
    hint: () => "使えるのは \\\" \\\\ \\n \\t です。\\ そのものを書くときは \\\\ と書きます",
  },
  K0105: {
    code: "K0105",
    severity: "error",
    message: () => "整数の先頭に 0 は付けられません",
    label: () => "先頭の 0 が不要です",
    hint: () => "先頭の 0 を取って書いてください（例: 7）",
  },
  K0106: {
    code: "K0106",
    severity: "error",
    message: () => "比較は 2 つの値のあいだにしか書けません",
    label: () => "ここで比較が続いています",
    hint: () => "a < b and b < c のように、and でつないで書いてください",
  },
  K0111: {
    code: "K0111",
    severity: "error",
    message: () => "条件の中に = は書けません",
    label: () => "= は代入です",
    hint: () => "比べるときは == と書きます（例: if x == 1）",
  },
  K0112: {
    code: "K0112",
    severity: "error",
    message: () => "代入できるのは変数だけです",
    label: () => "ここには代入できません",
    hint: () => "左側には変数の名前を書いてください（例: x = 1）。比べるときは == です",
  },
  K0113: {
    code: "K0113",
    severity: "error",
    message: ({ op = "" }) => `「${op}${op}」は Kururi では使えません`,
    label: () => "1 ずつ増やす・減らす書き方はありません",
    hint: ({ op = "" }) => `x ${op}= 1 と書きます（例: ${op === "+" ? "count += 1" : "count -= 1"}）`,
  },
  K0114: {
    code: "K0114",
    severity: "error",
    message: ({ old = "" }) => `「${old}」は新しい書き方に変わりました`,
    label: () => "書き方が変わっています",
    hint: ({ hint }) => hint,
  },
  K0115: {
    code: "K0115",
    severity: "error",
    message: () => "fields は 1 つのクラスに 1 回だけ、constructor と method より前に書きます",
    label: () => "ここには書けません",
    hint: () => "フィールドを fields { ... } の 1 か所にまとめて、クラスの先頭に置いてください",
  },
  K0110: {
    code: "K0110",
    severity: "error",
    message: ({ text = "" }) => `トップレベルに「${text}」は書けません`,
    hint: () => "トップレベルに書けるのは function、class、var、const だけです。プログラムは function main() { ... } の中から始まるので、文はその中に書いてください",
  },
  K0201: {
    code: "K0201",
    severity: "error",
    message: ({ name = "" }) => `「${name}」という言葉は、プログラムの中に見つかりません`,
    label: () => "綴りを確かめます",
    hint: ({ name = "", suggestion = "" }) => undeclaredHint(name, suggestion),
  },
  K0202: {
    code: "K0202",
    severity: "error",
    message: ({ name = "" }) => `「${name}」はすでに宣言されています`,
    label: () => "同じ名前をもう一度宣言しています",
    hint: () => "別の名前にしてください（関数の中では、外の変数と同じ名前も使えません）",
  },
  K0203: {
    code: "K0203",
    severity: "error",
    message: ({ name = "" }) => `「${name}」は、この行より後ろで宣言されています`,
    label: () => "まだ宣言されていません",
    hint: () => "トップレベルの変数は、使う行より前に宣言してください",
  },
  K0204: {
    code: "K0204",
    severity: "error",
    message: () => "main 関数がありません",
    hint: () => "function main() { ... } を書いてください。プログラムはここから始まります",
  },
  K0205: {
    code: "K0205",
    severity: "error",
    message: () => "main は自分で呼び出せません",
    label: () => "ここで main を呼んでいます",
    hint: () => "main はプログラムの入り口で、自動で呼ばれます",
  },
  K0206: {
    code: "K0206",
    severity: "error",
    message: ({ name = "" }) => `「${name}」は var の変数なので、トップレベルの初期値には使えません`,
    label: () => "var の変数です",
    hint: () => "トップレベルの初期値に使えるのは、const で宣言した変数だけです。const にするか、main の中で使ってください",
  },
  K0210: {
    code: "K0210",
    severity: "error",
    message: ({ name = "" }) => `${name} はループ（while か for）の中でしか使えません`,
    label: () => "ループの外です",
    hint: ({ name = "" }) => `${name} は while か for の { } の中に書きます。ループの外なら、消すか、ループの中へ移してください`,
  },
  K0211: {
    code: "K0211",
    severity: "error",
    message: ({ name = "", other = "" }) => `「${name}」は別の場所で ${other} として宣言されています`,
    label: ({ actual = "" }) => `ここでは ${actual} です`,
    hint: () => "同じ名前を使うなら、同じ型にしてください。別の名前にしてもかまいません",
  },
  K0212: {
    code: "K0212",
    severity: "error",
    message: ({ name = "" }) => `「${name}」は const なので、代入し直せません`,
    label: () => "ここで代入しています",
    hint: ({ name = "" }) => `値を変えたいときは、宣言を var ${name} に変えてください`,
  },
  K0213: {
    code: "K0213",
    severity: "error",
    message: ({ name = "" }) => `「${name}」はループ（for）の変数なので、代入できません`,
    label: () => "ここで代入しています",
    hint: () => "別の変数に入れて使ってください。条件で回したいときは while を使います",
  },
  K0207: {
    code: "K0207",
    severity: "error",
    message: () => "main は「function main() { ... }」と書きます",
    label: () => "ここが違います",
    hint: () => "main には引数も戻り値も付けられません（function main() { ... } と書きます）",
  },
  K0208: {
    code: "K0208",
    severity: "error",
    message: ({ name = "" }) => `「${name}」という型はありません`,
    label: () => "知らない型です",
    hint: ({ classes = "" }) =>
      `使える型は int、float、string、boolean${classes === "" ? "" : `、自分で作ったクラス（${classes}）`}です。配列は int[]、null を許すときは int? と書きます`,
  },
  K0301: {
    code: "K0301",
    severity: "error",
    message: ({ expected = "", actual = "", callee }) =>
      callee === undefined ? `${actual} の値を ${expected} には入れられません` : `「${callee}」は値を返さないので、${expected} には入れられません`,
    label: ({ actual = "", callee }) => (callee === undefined ? `この値は ${actual} です` : "値がありません（null になります）"),
    hint: ({ expected = "", actual = "", callee }) => {
      if (callee !== undefined) return `${callee} は文として、単独で書いてください。値を返したいときは、-> ${expected} のように戻り値の型を書いて、return で返します`
      if (actual === "null") return `null を入れたいときは、型の後ろに ? を付けてください（例: ${expected}?）`
      if (actual.endsWith("?")) return "null かもしれない値は、if x != null { ... } の中なら使えます"
      return `${expected} の値を書くか、型を ${actual} に変えてください`
    },
  },
  K0302: {
    code: "K0302",
    severity: "error",
    message: () => "文字列と数値は + でつなげません",
    label: ({ actual = "" }) => `この値は ${actual} です`,
    hint: () => 'to_string(値) で文字列にするか、文字列補間 "${値}" を使ってください',
  },
  K0303: {
    code: "K0303",
    severity: "error",
    message: ({ op = "", left = "", right }) =>
      right === undefined
        ? `${left} には「${op}」を使えません`
        : `${left} と ${right} には「${op}」を使えません`,
    label: ({ op = "" }) => `「${op}」が使えません`,
    hint: ({ op = "" }) => operatorHint(op),
  },
  K0305: {
    code: "K0305",
    severity: "error",
    message: ({ name = "", expected = "", actual = "" }) =>
      `${name} には引数が ${expected} 個必要ですが、${actual} 個書かれています`,
    label: ({ expected = "" }) => `引数は ${expected} 個です`,
    hint: ({ expected = "" }) => `引数を ${expected} 個にそろえてください（関数を作ったときの引数の数と同じにします）`,
  },
  K0306: {
    code: "K0306",
    severity: "error",
    message: ({ what = "", expected = "", actual = "" }) => `${what}には ${expected} が必要ですが、${actual} です`,
    label: ({ actual = "" }) => `この値は ${actual} です`,
    hint: ({ what = "" }) => {
      if (what === "条件") return "比べるときは == や < を使います（例: if x == 1）"
      if (what.startsWith("for の対象")) return "for x in の後ろには配列を書きます（例: for x in xs { ... }）"
      return "整数になる式を書いてください"
    },
  },
  K0313: {
    code: "K0313",
    severity: "error",
    message: ({ what = "オブジェクト" }) => `${what}はそのまま表示できません`,
    label: ({ what = "オブジェクト" }) => `${what}です`,
    hint: ({ what = "オブジェクト" }) =>
      what === "オブジェクト"
        ? "表示したいフィールドを取り出して、print してください（例: print(p.name)）"
        : "for で 1 つずつ取り出して、表示したいフィールドを print してください（例: for p in ps { print(p.name) }）",
  },
  K0314: {
    code: "K0314",
    severity: "error",
    message: () => "空の配列 [] は、型が決まる場所でしか書けません",
    label: () => "何の配列か分かりません",
    hint: () => "var a: int[] = [] のように、型を書いた変数に入れてください",
  },
  K0315: {
    code: "K0315",
    severity: "error",
    message: () => "添字に負の数は書けません",
    label: () => "負の数です",
    hint: () => "Python と違い、a[-1] は末尾を指しません。末尾は a[a.length - 1] と書きます",
  },
  K0316: {
    code: "K0316",
    severity: "error",
    message: () => "文字列の 1 文字だけを書き換えることはできません",
    label: () => "文字列は変更できません",
    hint: () => "新しい文字列を作って、変数に代入し直してください",
  },
  K0317: {
    code: "K0317",
    severity: "error",
    message: ({ type = "", name = "" }) => `${type} には「${name}」がありません`,
    label: () => "使えません",
    hint: ({ hint }) => hint ?? "配列と文字列の使えるメンバーは、仕様の「配列と文字列」を見てください",
  },
  K0319: {
    code: "K0319",
    severity: "error",
    message: ({ type = "" }) => `${type} の値に [ ] は使えません`,
    label: () => "添字は使えません",
    hint: () => "[ ] が使えるのは、配列と文字列だけです",
  },
  K0320: {
    code: "K0320",
    severity: "error",
    message: ({ expected = "" }) => `この関数は ${expected} の値を返す必要があります`,
    label: () => "値がありません",
    hint: ({ expected = "" }) => `return のあとに ${expected} の値を書いてください（例: return 0）`,
  },
  K0321: {
    code: "K0321",
    severity: "error",
    message: () => "戻り値を書いていない関数は、値を返せません",
    label: () => "値を返しています",
    hint: () => "値を返したいときは、-> int のように戻り値の型を書いてください。値を返さないなら return だけを書きます",
  },
  K0322: {
    code: "K0322",
    severity: "error",
    message: ({ name = "", expected = "" }) => `関数「${name}」は ${expected} の値を返す関数なのに、return しない道があります`,
    label: () => "ここで関数が終わってしまうことがあります",
    hint: () => "if / else のすべての場合と、関数の最後に return を書いてください",
  },
  K0323: {
    code: "K0323",
    severity: "error",
    message: ({ name = "" }) => `トップレベルの初期値で、自分で作った関数「${name}」は呼べません`,
    label: () => "ここでは呼べません",
    hint: () => "初期値に使えるのは、リテラル・演算・const・組み込み関数だけです。main の中で計算してください",
  },
  K0330: {
    code: "K0330",
    severity: "error",
    message: ({ type = "" }) => `${type} の値は null かもしれないので、このまま使えません`,
    label: () => "null かもしれません",
    hint: () => "if x != null { ... } の中なら使えます。いったん変数に入れてから確かめてください",
  },
  K0401: {
    code: "K0401",
    severity: "error",
    message: ({ name = "" }) => `「${name}」は private なので、クラスの外からは使えません`,
    label: () => "private です",
    hint: () => "public を付けるか、public なメソッド経由で使ってください",
  },
  K0403: {
    code: "K0403",
    severity: "error",
    message: ({ name = "" }) => `クラス「${name}」は、定義より前の行では使えません`,
    label: () => "まだ定義されていません",
    hint: ({ name = "" }) => `class ${name} を、使う場所より前に移してください`,
  },
  K0404: {
    code: "K0404",
    severity: "error",
    message: () => "self はクラスの中でしか使えません",
    label: () => "クラスの外です",
    hint: () => "self は、クラスの constructor やメソッドの中で、そのオブジェクト自身を指します",
  },
  K0405: {
    code: "K0405",
    severity: "error",
    message: ({ name = "" }) => `フィールド「${name}」に初期値がなく、constructor でも必ず代入されるわけではありません`,
    label: () => "値が入らないことがあります",
    hint: ({ name = "", type = "", sample = "" }) =>
      sample === ""
        ? `constructor の中で self.${name} = ... と代入してください`
        : `初期値を付ける（${name}: ${type} = ${sample}）か、constructor の中で self.${name} = ... と代入してください`,
  },
  K0409: {
    code: "K0409",
    severity: "error",
    message: ({ name = "", what = "フィールド" }) => `${what}「${name}」に、public か private が書かれていません`,
    label: () => "public か private を書きます",
    hint: () => "外から使うものは public、クラスの中だけで使うものは private を付けます。迷ったら private にします",
  },
  K0408: {
    code: "K0408",
    severity: "error",
    message: () => "constructor に public / private は付けられません",
    label: () => "不要です",
    hint: () => "constructor は常に外から呼べます。public / private を消してください",
  },
  K0308: {
    code: "K0308",
    severity: "error",
    message: ({ name = "" }) => `「${name}」は関数ではないので、呼び出せません`,
    label: () => "関数ではありません",
    hint: ({ name = "" }) => `「${name}」は変数やフィールドなどの値です。値として使うときは、かっこ () を付けずに書いてください`,
  },
  K0309: {
    code: "K0309",
    severity: "error",
    message: ({ name = "", what = "関数" }) => `「${name}」は${what}です。値としては使えません`,
    hint: ({ name = "", what = "関数" }) =>
      what === "関数" ? `関数は名前に結びついた中身で、変数に入れたり渡したりはできません。呼び出すときは ${name}(...) と書きます` : `オブジェクトを作るときは new ${name}(...) と書きます`,
  },
  K0501: {
    code: "K0501",
    severity: "error",
    message: ({ name = "" }) => `「${name}」は Kururi の予約語なので、名前には使えません`,
    label: () => "予約語です",
    hint: () => "別の名前にしてください",
  },
  K0502: {
    code: "K0502",
    severity: "error",
    message: ({ name = "" }) =>
      `「${name}」は Kururi では予約語ではありませんが、Python の予約語です。変換後の Python で動かなくなるため使えません`,
    label: () => "Python の予約語です",
    hint: () => "別の名前にしてください",
  },
  K0506: {
    code: "K0506",
    severity: "error",
    message: ({ name = "" }) => `「${name}」は、名前の書き方の決まりに合っていません`,
    label: () => "書き方が違います",
    hint: ({ rule = "", suggestion = "" }) => `${rule}。「${suggestion}」のように直してください`,
  },
  K0507: {
    code: "K0507",
    severity: "error",
    message: ({ name = "" }) => `boolean の名前「${name}」は、is_ か has_ で始めます`,
    label: () => "真偽を表す名前にします",
    hint: ({ suggestion = "", constant }) =>
      `boolean の変数・引数・フィールド・関数の名前は、${constant === "1" ? "IS_ か HAS_" : "is_ か has_"} で始めます（例: ${constant === "1" ? "IS_DEBUG、HAS_LIMIT" : "is_ready、has_items"}）。「${suggestion}」のように直してください`,
  },
  K0504: {
    code: "K0504",
    severity: "error",
    message: () => "「__」で始まる名前は使えません",
    label: () => "「__」で始まっています",
    hint: () => "変換後の Python が使う名前と重なるためです。「_」を 1 つにするか、別の名前にしてください",
  },
  K0505: {
    code: "K0505",
    severity: "error",
    message: ({ name = "" }) => `「${name}」は全角英数字や半角カナを含むため、名前に使えません`,
    label: () => "Python では別の文字に変わってしまいます",
    hint: ({ normalized = "" }) =>
      `「${normalized}」のように、半角の英数字か日本語（ひらがな・カタカナ・漢字）で書いてください`,
  },
  K0601: {
    code: "K0601",
    severity: "warning",
    message: ({ name = "" }) => `変数「${name}」は使われていません`,
    label: () => "使われていません",
    hint: () => "使わないなら消し、使うつもりなら書き忘れがないか確かめてください",
  },
  K0602: {
    code: "K0602",
    severity: "warning",
    message: () => "この行は実行されません",
    label: () => "ここには届きません",
    hint: ({ after = "" }) => `「${after}」のあとの行は実行されません。不要なら消してください`,
  },
  K0603: {
    code: "K0603",
    severity: "warning",
    message: () => "この式の値は使われていません",
    label: () => "値を計算するだけです",
    hint: ({ op }) =>
      op === "=="
        ? "値を入れるときは = と書きます（例: a = 2）。== は比べるだけで、変数は変わりません"
        : "値を使わないなら消してください。使うなら、変数に入れるか、print に渡します",
  },
  K0604: {
    code: "K0604",
    severity: "warning",
    message: ({ name = "" }) => `「${name}」は値を返しません（null になります）`,
    label: () => "値がありません",
    hint: ({ name = "" }) => `${name} は文として、単独で書くのがふつうです。この値を使うのは、間違いかもしれません`,
  },
  K0605: {
    code: "K0605",
    severity: "warning",
    message: () => "この繰り返しは、終わらないかもしれません",
    label: () => "出口がありません",
    hint: () => "while true の中に、break か return を書いて、条件で抜けられるようにしてください（例: if x > 10 { break }）",
  },
  K0606: {
    code: "K0606",
    severity: "warning",
    message: () => "この条件は、繰り返しの中で変わらないので、終わらないかもしれません",
    label: () => "条件の中の値が変わりません",
    hint: ({ names = "" }) => `条件に使っている「${names}」を、繰り返しの中で変えていますか？（例: i += 1）。変えない値だけで決まる条件は、いつまでも成り立ちます`,
  },
  K0607: {
    code: "K0607",
    severity: "warning",
    message: () => "インデントがそろっていません",
    label: ({ expected = "" }) => `ここは空白 ${expected} 個のはずです`,
    hint: () => "{ の中は、1 段（空白 4 個）ずつ右に下げます",
  },
  K0608: {
    code: "K0608",
    severity: "warning",
    message: () => "{ の中のインデントが足りません",
    label: ({ expected = "" }) => `空白 ${expected} 個ぶん下げます`,
    hint: () => "if や function の次の行は、空白 4 個ぶん右に書きます",
  },
  K0609: {
    code: "K0609",
    severity: "warning",
    message: () => "インデントが深すぎます",
    label: ({ extra = "" }) => `空白 ${extra} 個ぶん多いです`,
    hint: () => "{ の中は、1 段（空白 4 個）ずつ右に下げます。それより深くはできません",
  },
  K0610: {
    code: "K0610",
    severity: "warning",
    message: () => "インデントにタブは使えません",
    label: ({ expected = "" }) => `空白 ${expected} 個にします`,
    hint: () => "タブではなく、空白 4 個を 1 段として書きます",
  },
  K0611: {
    code: "K0611",
    severity: "warning",
    message: () => "} の位置が、対応する行とそろっていません",
    label: ({ expected = "" }) => `空白 ${expected} 個にします`,
    hint: () => "} は、{ を書いた行の先頭と、同じ深さに書きます",
  },
} as const satisfies Readonly<Record<string, CatalogEntry>>

export type DiagnosticCode = keyof typeof DIAGNOSTIC_CATALOG

export function createDiagnostic(code: DiagnosticCode, span: Span, params: Params = {}, fix?: Fix): Diagnostic {
  const entry: CatalogEntry = DIAGNOSTIC_CATALOG[code]
  const label = entry.label?.(params)
  const hint = entry.hint?.(params)
  const diagnostic: Diagnostic = {
    code: entry.code,
    severity: entry.severity,
    message: entry.message(params),
    span,
    ...(label === undefined ? {} : { label }),
    ...(hint === undefined ? {} : { hint }),
    ...(fix === undefined ? {} : { fix }),
  }
  return Object.freeze(diagnostic)
}
