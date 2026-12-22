export const PROGRESS_KEY = "kururi.progress"

/** 保存された文字列から、読み終えた章の名前の一覧を取り出す。壊れていれば、空にする */
export function parseProgress(raw: string | null): readonly string[] {
  if (raw === null) return []
  try {
    const value: unknown = JSON.parse(raw)
    return Array.isArray(value) ? [...new Set(value.filter((item): item is string => typeof item === "string"))] : []
  } catch {
    return []
  }
}

/** 章を読み終えたことを足した、新しい一覧（同じ章を二重に足さない） */
export function withDone(done: readonly string[], slug: string): readonly string[] {
  return done.includes(slug) ? done : [...done, slug]
}
