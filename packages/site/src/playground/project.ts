const FREE_KEY = "kururi.source"
const PROJECT_PREFIX = "kururi.tutorial."
const PROJECT_NAME = /^[A-Za-z0-9-]+$/

/** `?project=章の名前` から、章ごとのプロジェクトの名前を取り出す。なければ、または変な文字があれば null */
export function projectName(search: string): string | null {
  const name = new URLSearchParams(search).get("project")
  return name !== null && PROJECT_NAME.test(name) ? name : null
}

/** コードを保存する場所。章のプロジェクトなら章ごと、そうでなければ自由に書くプレイグラウンドの場所 */
export function storageKeyFor(search: string): string {
  const name = projectName(search)
  return name === null ? FREE_KEY : `${PROJECT_PREFIX}${name}`
}

/** チュートリアルの横に埋め込まれていて、章のプロジェクトを持たないときは、コードを覚えない */
export function remembersSource(search: string): boolean {
  return !new URLSearchParams(search).has("embed") || projectName(search) !== null
}
