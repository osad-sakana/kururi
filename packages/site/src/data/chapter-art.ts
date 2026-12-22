/** 一覧のカードに出す、章ごとの小さな絵（SVG の中身）。幅 120、高さ 64 の中に描く。色は、サイトの色の変数を使う */
type Tone = "accent" | "spark" | "success" | "muted" | "ink"

const stroke = (tone: Tone): string => `stroke: var(--color-${tone}); stroke-width: 1.6`

function box(x: number, y: number, w: number, h: number, tone: Tone, label = "", font = 12): string {
  const rect = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" style="fill: var(--color-panel); ${stroke(tone)}" />`
  const text = label === "" ? "" : `<text x="${x + w / 2}" y="${y + h / 2 + font * 0.36}" text-anchor="middle" style="font: 700 ${font}px var(--font-mono); fill: var(--color-ink)">${label}</text>`
  return rect + text
}

function note(x: number, y: number, label: string, size = 9, tone: Tone = "muted"): string {
  return `<text x="${x}" y="${y}" text-anchor="middle" style="font: ${size}px var(--font-sans); fill: var(--color-${tone})">${label}</text>`
}

/** 右向きの矢印 */
function arrowRight(x1: number, x2: number, y: number, tone: Tone = "muted"): string {
  return `<path d="M${x1} ${y} H${x2} M${x2 - 5} ${y - 4} L${x2} ${y} L${x2 - 5} ${y + 4}" style="fill: none; ${stroke(tone)}; stroke-linecap: round; stroke-linejoin: round" />`
}

/** 任意の線（終わりに矢じりを付ける）。矢じりは、最後の向きに合わせて、右・下のどちらか */
function line(d: string, head: string, tone: Tone = "muted"): string {
  return `<path d="${d}" style="fill: none; ${stroke(tone)}; stroke-linecap: round; stroke-linejoin: round" /><path d="${head}" style="fill: none; ${stroke(tone)}; stroke-linecap: round; stroke-linejoin: round" />`
}

export const CHAPTER_ART: Readonly<Record<string, string>> = {
  "first-program": [
    `<rect x="10" y="8" width="100" height="36" rx="14" style="fill: var(--color-panel); ${stroke("accent")}" />`,
    `<path d="M26 44 L20 56 L38 44" style="fill: var(--color-panel); ${stroke("accent")}; stroke-linejoin: round" />`,
    `<text x="60" y="31" text-anchor="middle" style="font: 700 13px var(--font-sans); fill: var(--color-ink)">こんにちは</text>`,
  ].join(""),

  statements: [1, 2, 3]
    .map((n, i) => {
      const y = 6 + i * 20
      return `<circle cx="16" cy="${y + 8}" r="8" style="fill: var(--color-accent)" /><text x="16" y="${y + 12}" text-anchor="middle" style="font: 700 11px var(--font-mono); fill: var(--color-accent-ink)">${n}</text><rect x="32" y="${y}" width="78" height="16" rx="6" style="fill: var(--color-panel); ${stroke("line" as Tone)}" />`
    })
    .join(""),

  expressions: box(6, 19, 50, 26, "accent", "1 + 2") + arrowRight(60, 74, 32) + box(78, 19, 36, 26, "success", "3", 14),

  "function-calls": box(4, 19, 54, 26, "spark", "input()", 11) + arrowRight(60, 72, 32) +
    `<rect x="74" y="16" width="42" height="30" rx="12" style="fill: var(--color-panel); ${stroke("accent")}" />` + note(95, 35, "答え", 11, "ink"),

  "types-and-values":
    box(6, 14, 32, 26, "accent", "42", 11) + box(44, 14, 32, 26, "spark", "3.14", 10) + box(82, 14, 32, 26, "success", '"a"', 11) +
    note(22, 56, "int") + note(60, 56, "float") + note(98, 56, "string"),

  variables:
    `<rect x="22" y="6" width="76" height="52" rx="10" style="fill: var(--color-panel); ${stroke("accent")}" />` +
    note(60, 21, "name", 11, "accent") + box(34, 28, 52, 22, "spark", "さくら", 11),

  "type-check":
    box(6, 16, 44, 30, "accent", "int", 12) + arrowRight(54, 76, 31, "muted") +
    box(80, 16, 34, 30, "success", '"a"', 11) +
    `<text x="62" y="26" text-anchor="middle" style="font: 700 14px var(--font-mono); fill: var(--color-spark)">✕</text>`,

  naming:
    box(8, 8, 36, 22, "muted", "a", 12) + `<text x="62" y="24" style="font: 700 14px var(--font-mono); fill: var(--color-spark)">✕</text>` +
    box(8, 36, 64, 22, "success", "price", 12) + `<text x="86" y="52" style="font: 700 14px var(--font-mono); fill: var(--color-success)">✓</text>`,

  arrays:
    [80, 65, 90, 75].map((v, i) => box(6 + i * 28, 12, 26, 26, "accent", String(v), 10) + note(19 + i * 28, 52, String(i))).join(""),

  "for-each":
    [0, 1, 2].map((i) => box(8 + i * 36, 34, 32, 24, "accent", String(["A", "B", "C"][i]), 12)).join("") +
    line("M24 30 Q42 6 60 30", "M55 26 L60 30 L63 24", "spark") + line("M60 30 Q78 6 96 30", "M91 26 L96 30 L99 24", "spark"),

  "for-times":
    `<path d="M42 12 A20 20 0 1 1 24.7 22" style="fill: none; ${stroke("accent")}; stroke-linecap: round" />` +
    `<path d="M25.2 29.2 L24.7 22 L18.2 25.2" style="fill: none; ${stroke("accent")}; stroke-linecap: round; stroke-linejoin: round" />` +
    `<text x="90" y="39" text-anchor="middle" style="font: 700 17px var(--font-mono); fill: var(--color-ink)">×3</text>`,

  booleans:
    `<rect x="8" y="19" width="48" height="26" rx="13" style="fill: var(--color-panel); ${stroke("success")}" />` +
    `<text x="32" y="36" text-anchor="middle" style="font: 700 11px var(--font-mono); fill: var(--color-ink)">true</text>` +
    `<rect x="64" y="19" width="48" height="26" rx="13" style="fill: var(--color-panel); ${stroke("spark")}" />` +
    `<text x="88" y="36" text-anchor="middle" style="font: 700 11px var(--font-mono); fill: var(--color-ink)">false</text>`,

  "if-else":
    `<path d="M26 32 L44 16 L62 32 L44 48 Z" style="fill: var(--color-panel); ${stroke("accent")}; stroke-linejoin: round" />` +
    note(44, 36, "?", 13, "ink") +
    line("M62 32 H68 V16 H86", "M81 12 L86 16 L81 20", "success") + line("M62 32 H68 V48 H86", "M81 44 L86 48 L81 52", "spark") +
    box(88, 6, 26, 20, "success", "A", 11) + box(88, 38, 26, 20, "spark", "B", 11),

  "while-loop":
    `<path d="M10 28 L28 12 L46 28 L28 44 Z" style="fill: var(--color-panel); ${stroke("accent")}; stroke-linejoin: round" />` +
    note(28, 32, "?", 13, "ink") + arrowRight(46, 66, 28, "success") + box(68, 15, 44, 26, "success", "処理", 11) +
    line("M90 41 V56 H28 V46", "M24 51 L28 46 L32 51", "spark"),

  "own-functions":
    box(38, 16, 44, 30, "accent", "f", 15) + arrowRight(18, 36, 31) + arrowRight(84, 98, 31) +
    note(10, 35, "n", 11, "ink") + note(109, 35, "2n", 10, "ink"),

  scope:
    `<rect x="6" y="6" width="108" height="52" rx="10" style="fill: var(--color-panel); ${stroke("accent")}; stroke-dasharray: 5 4" />` +
    note(36, 20, "total", 10, "accent") +
    box(38, 26, 70, 26, "spark", "count", 11),

  "class-parts":
    `<rect x="14" y="4" width="92" height="56" rx="8" style="fill: var(--color-panel); ${stroke("accent")}" />` +
    [["fields", "accent"], ["constructor", "spark"], ["method", "success"]]
      .map(([label, tone], i) => `<rect x="22" y="${10 + i * 16}" width="76" height="12" rx="4" style="fill: color-mix(in srgb, var(--color-${tone}) 25%, transparent)" />` + `<text x="60" y="${19.5 + i * 16}" text-anchor="middle" style="font: 700 8px var(--font-mono); fill: var(--color-ink)">${label}</text>`)
      .join(""),

  encapsulation:
    `<rect x="26" y="8" width="68" height="48" rx="10" style="fill: var(--color-panel); ${stroke("success")}" />` +
    `<rect x="50" y="36" width="20" height="16" rx="3" style="fill: var(--color-ink)" />` +
    `<path d="M54 36 V31 a6 6 0 0 1 12 0 V36" style="fill: none; ${stroke("ink")}" />` +
    note(60, 21, "private", 9, "success"),

  instances:
    box(4, 18, 34, 28, "accent", "class", 10) +
    [0, 1, 2].map((i) => line(`M40 32 L66 ${13 + i * 19}`, "", "muted") + box(70, 6 + i * 19, 44, 15, "spark", "", 9)).join("") +
    [0, 1, 2].map((i) => note(92, 17 + i * 19, `new #${i + 1}`, 8, "ink")).join(""),

  nothing:
    `<rect x="26" y="12" width="68" height="40" rx="10" style="fill: none; ${stroke("muted")}; stroke-dasharray: 5 4" />` +
    `<text x="60" y="37" text-anchor="middle" style="font: 700 16px var(--font-mono); fill: var(--color-muted)">null</text>`,
}
