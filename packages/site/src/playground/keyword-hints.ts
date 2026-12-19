/** 予約語ごとの短い説明（ホバーの説明と、入力の候補に出す）。 */
export const HINTS = {
  var: "var: あとから変えられる値を入れる",
  const: "const: 変えられない値（定数）",
  function: "function: 処理にまとめて名前を付ける",
  class: "class: データと動きをひとまとめにする設計図",
  constructor: "constructor: インスタンスを作るときの手順",
  method: "method: クラスの動き",
  fields: "fields: クラスが持つデータの宣言",
  if: "if: 条件が成り立つときだけ実行する",
  else: "else: if の条件が成り立たないときに実行する",
  for: "for: 回数や配列の要素の分だけ繰り返す",
  while: "while: 条件が成り立つあいだ繰り返す",
  return: "return: 値を返して関数を終える",
} as const satisfies Readonly<Record<string, string>>
