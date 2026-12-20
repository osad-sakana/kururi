/** 1 行の中の、文字の範囲（0 始まり、end は含まない）を、チップの印で包む。範囲が複数の色の部分にまたがっても包める */
export function wrapRange(line: HTMLElement, startColumn: number, endColumn: number, className: string, label = ""): void {
  const start = startColumn - 1
  const end = endColumn - 1
  const walker = document.createTreeWalker(line, NodeFilter.SHOW_TEXT)
  const parts: { node: Text; from: number; to: number }[] = []
  let position = 0
  for (let node = walker.nextNode(); node !== null && position < end; node = walker.nextNode()) {
    const text = node as Text
    const from = Math.max(start, position)
    const to = Math.min(end, position + text.data.length)
    if (from < to) parts.push({ node: text, from: from - position, to: to - position })
    position += text.data.length
  }
  parts.forEach(({ node, from, to }, index) => {
    if (to < node.data.length) node.splitText(to)
    const target = from > 0 ? node.splitText(from) : node
    const mark = document.createElement("span")
    mark.className = className
    if (index === 0 && label !== "") mark.dataset.label = label
    target.replaceWith(mark)
    mark.append(target)
  })
}
