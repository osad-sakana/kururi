/** 2 つの名前の、書き換えの回数（1 文字の追加・削除・置き換え、隣り合う 2 文字の入れ替えを、1 回と数える）。 */
function editDistance(a: string, b: string): number {
  const rows = Array.from({ length: a.length + 1 }, (_, i) => Array.from({ length: b.length + 1 }, (_, j) => (i === 0 ? j : j === 0 ? i : 0)))
  const at = (i: number, j: number): number => rows[i]?.[j] ?? 0
  for (let i = 1; i <= a.length; i += 1) {
    for (let j = 1; j <= b.length; j += 1) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1
      const swapped = i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1] ? at(i - 2, j - 2) + 1 : Infinity
      const row = rows[i]
      if (row !== undefined) row[j] = Math.min(at(i - 1, j) + 1, at(i, j - 1) + 1, at(i - 1, j - 1) + cost, swapped)
    }
  }
  return at(a.length, b.length)
}

/**
 * 見つからなかった名前に、綴りが近い名前を探す（綴りの間違いの案内に使う）。
 * 大文字・小文字だけのちがいも拾う。近さの上限は、名前の長さの 1/3（1〜2 文字）。2 文字以下の名前は、案内しない。
 */
export function similarName(name: string, candidates: Iterable<string>): string | undefined {
  if (name.length < 3) return undefined
  const limit = Math.min(2, Math.max(1, Math.floor(name.length / 3)))
  let best: { readonly name: string; readonly distance: number } | undefined
  for (const candidate of candidates) {
    if (candidate === name) continue
    const distance = candidate.toLowerCase() === name.toLowerCase() ? 0 : editDistance(name, candidate)
    if (distance <= limit && (best === undefined || distance < best.distance)) best = { name: candidate, distance }
  }
  return best?.name
}
