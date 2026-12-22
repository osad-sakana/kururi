export interface DiffLine {
  readonly kind: "same" | "add" | "del"
  /** 元（kind が del のとき）または新しい側（それ以外）の行の番号（0 から） */
  readonly index: number
}

/** 行ごとの差分。変わらない行・足した行・消えた行を、新しいコードの並びで返す（消えた行は、その位置に差し込む） */
export function lineDiff(before: readonly string[], after: readonly string[]): readonly DiffLine[] {
  const n = before.length
  const m = after.length
  // lcs[i][j] = before[i..] と after[j..] の、共通する行の最長の長さ
  const lcs: number[][] = Array.from({ length: n + 1 }, () => new Array<number>(m + 1).fill(0))
  for (let i = n - 1; i >= 0; i--) {
    for (let j = m - 1; j >= 0; j--) {
      lcs[i]![j] = before[i] === after[j] ? lcs[i + 1]![j + 1]! + 1 : Math.max(lcs[i + 1]![j]!, lcs[i]![j + 1]!)
    }
  }
  const result: DiffLine[] = []
  let i = 0
  let j = 0
  while (i < n || j < m) {
    if (i < n && j < m && before[i] === after[j]) {
      result.push({ kind: "same", index: j })
      i++
      j++
    } else if (i < n && (j === m || lcs[i + 1]![j]! >= lcs[i]![j + 1]!)) {
      // 書き換えた行は、消えた行を先に、足した行をあとに並べる
      result.push({ kind: "del", index: i })
      i++
    } else {
      result.push({ kind: "add", index: j })
      j++
    }
  }
  return result
}
