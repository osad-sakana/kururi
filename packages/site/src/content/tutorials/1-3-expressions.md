---
title: 式と値
part: 1
partTitle: 文と式
chapter: 3
summary: 計算はすべて式で、式は評価すると値になる。
concept: 式と評価
goal: 式が評価されて値になる流れを説明できる。
needs: 1-2 プログラムは文の並び
kind: 式文
words:
  - "式"
  - "値"
  - "評価"
  - "演算子"
---

<div class="say">

計算は、ぼくの得意技だよ。式を書いてくれたら、答えを出して話してあげる！

</div>

## 計算は、コンピューターに任せよう

りんごが1個120円で、3個買うとします。合計をくるりんに話させたいなら、自分で計算して書くこともできます。

```kururi
function main() {
    print("合計は360円です")
}
```

ただ、値段が変わると計算し直しです。計算をコンピューターにやらせれば、値段を変えるだけで済みます。

<figure class="diagram">
<svg viewBox="0 0 580 170" role="img" aria-label="自分で計算して答えを書く方法は、値段が変わると計算し直しになる。式を書く方法は、数字を変えるだけで、答えはコンピューターが出す、という比較の図">
<g style="font: 700 14px var(--font-sans)">
<text x="1" y="16" style="fill: var(--color-danger)">自分で計算して、答えを書く</text>
<text x="1" y="104" style="fill: var(--color-accent)">式を書いて、答えは任せる</text>
</g>
<g style="stroke-width: 1.5">
<rect x="1" y="26" width="170" height="40" rx="10" style="fill: var(--color-panel); stroke: var(--color-danger)" />
<rect x="205" y="26" width="170" height="40" rx="10" style="fill: var(--color-panel); stroke: var(--color-danger)" />
<rect x="409" y="26" width="170" height="40" rx="10" style="fill: color-mix(in srgb, var(--color-danger) 10%, var(--color-panel)); stroke: var(--color-danger)" />
<rect x="1" y="114" width="170" height="40" rx="10" style="fill: var(--color-panel); stroke: var(--color-accent)" />
<rect x="205" y="114" width="170" height="40" rx="10" style="fill: var(--color-panel); stroke: var(--color-accent)" />
<rect x="409" y="114" width="170" height="40" rx="10" style="fill: color-mix(in srgb, var(--color-accent) 10%, var(--color-panel)); stroke: var(--color-accent)" />
</g>
<g style="fill: none; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round">
<path d="M177 46 H199 M193 40 L199 46 L193 52" style="stroke: var(--color-danger)" />
<path d="M381 46 H403 M397 40 L403 46 L397 52" style="stroke: var(--color-danger)" />
<path d="M177 134 H199 M193 128 L199 134 L193 140" style="stroke: var(--color-accent)" />
<path d="M381 134 H403 M397 128 L403 134 L397 140" style="stroke: var(--color-accent)" />
</g>
<g style="font: 15px var(--font-sans); fill: var(--color-ink)" text-anchor="middle">
<text x="86" y="51">値段が変わる</text>
<text x="290" y="51">もう一度、計算する</text>
<text x="494" y="51">書き直す</text>
<text x="86" y="139">値段が変わる</text>
<text x="290" y="139">数字を変える</text>
<text x="494" y="139">答えは自動で出る</text>
</g>
</svg>
<figcaption>計算をコンピューターに任せると、値段が変わっても、数字を直すだけで済みます。</figcaption>
</figure>

## 計算を話させてみよう

りんご3個の合計を、`print`の中に、計算式で書いてみます。

```kururi
function main() {
    print(120 * 3)
}
```

くるりんは、360と話します。

<div class="chat" role="img" aria-label="くるりんが、360と話している">
<p class="k">360</p>
</div>

自分で計算した答えを書かなくても、くるりんが計算して、答えを話してくれました。

## いろいろな演算子

`*`のような、計算をする記号を、<strong>演算子</strong>と呼びます。使える演算子は、次のとおりです。

| 演算子 | 意味 | 例 | 値 |
|---|---|---|---|
| `+` | 足す | `1 + 2` | `3` |
| `-` | 引く | `5 - 2` | `3` |
| `*` | 掛ける | `3 * 4` | `12` |
| `/` | 割る | `7 / 2` | `3.5` |
| `%` | 余り | `7 % 3` | `1` |

`/`は、割り切れなくても小数で答えます。`+`は、文字列をつなぐこともできます。

```kururi
function main() {
    print(7 / 2)
    print(7 % 3)
    print("くる" + "りん")
}
```

くるりんは、3.5、1、くるりんと話します。

<div class="chat" role="img" aria-label="くるりんが、3.5、1、くるりんの順に話している">
<p class="k">3.5</p>
<p class="k">1</p>
<p class="k">くるりん</p>
</div>

## 式は、評価すると値になる

`120 * 3`や`7 % 3`のように、演算子を使った計算のもとを、<strong>式</strong>と呼びます。

式は、コンピューターが計算して、答えを出します。この計算することを<strong>評価</strong>、出てきた答えを<strong>値</strong>と呼びます。`print`は、この値をくるりんに話させます。

<figure class="diagram">
<svg viewBox="0 0 580 90" role="img" aria-label="式 120 * 3 を評価すると、値 360 になり、print がくるりんに話させる流れの図">
<g style="stroke-width: 1.5">
<rect x="1" y="14" width="150" height="50" rx="10" style="fill: var(--color-panel); stroke: var(--color-accent)" />
<rect x="215" y="14" width="150" height="50" rx="10" style="fill: var(--color-panel); stroke: var(--color-spark)" />
<rect x="429" y="14" width="150" height="50" rx="10" style="fill: var(--color-panel); stroke: var(--color-success)" />
</g>
<g style="fill: none; stroke: var(--color-muted); stroke-width: 2; stroke-linecap: round; stroke-linejoin: round">
<path d="M157 39 H209 M203 33 L209 39 L203 45" />
<path d="M371 39 H423 M417 33 L423 39 L417 45" />
</g>
<g style="font: 15px var(--font-mono); fill: var(--color-ink)" text-anchor="middle">
<text x="76" y="45">120 * 3</text>
<text x="290" y="45">360</text>
<text x="504" y="45" style="font: 15px var(--font-sans)">くるりんが話す</text>
</g>
<g style="font: 700 13px var(--font-sans)" text-anchor="middle">
<text x="76" y="84" style="fill: var(--color-accent)">式</text>
<text x="290" y="84" style="fill: var(--color-spark)">値（評価した答え）</text>
<text x="504" y="84" style="fill: var(--color-success)">print</text>
</g>
<text x="183" y="30" text-anchor="middle" style="font: 12px var(--font-sans); fill: var(--color-muted)">評価</text>
<text x="397" y="30" text-anchor="middle" style="font: 12px var(--font-sans); fill: var(--color-muted)">渡す</text>
</svg>
<figcaption>式を評価すると値になり、print がその値を話させます。</figcaption>
</figure>

## 計算の順番を考えよう

式が長くなると、どこから計算するのかが問題になります。次のコードを実行すると、くるりんは、何と話すでしょうか。

```kururi
function main() {
    print(1 + 2 * 3)
    print((1 + 2) * 3)
}
```

くるりんは、7、9と話します。

<div class="chat" role="img" aria-label="くるりんが、7、9の順に話している">
<p class="k">7</p>
<p class="k">9</p>
</div>

同じ数字と演算子なのに、`( )`があるかどうかで、答えが変わりました。式は、内側から順に評価されて、最後に1つの値になります。順番を、1つずつ見てみましょう。

<div class="eval" aria-label="1 + 2 * 3 が、1 + 6 を経て、7 になる">
<span>1 + 2 * 3</span><i>→</i><span>1 + 6</span><i>→</i><span>7</span>
<small>2 * 3 を先に評価します。</small>
</div>

<div class="eval" aria-label="(1 + 2) * 3 が、3 * 3 を経て、9 になる">
<span>(1 + 2) * 3</span><i>→</i><span>3 * 3</span><i>→</i><span>9</span>
<small>かっこの中を先に評価します。</small>
</div>

数学と同じで、`*`と`/`は、`+`と`-`より先に評価されます。順番を変えたいときは、`( )`で囲みます。

数学では、かっこが何重にもなると、`{ }`や`[ ]`など、違う種類のかっこを使い分けることがあります。でも、Kururiでは、`{ }`や`[ ]`は別の使い方があるので、順番を変えるときは使えません。いくつ重ねても、普通の`( )`だけを使います。

`print(...)`の`( )`の中には、式を書けます。くるりんが話しているのは、式を評価した値です。

<div class="fresh-start">
<p>ここから、新しいプログラムです。</p>
<button type="button" data-fresh-start>横のプレイグラウンドを、空の main にする</button>
</div>

## 式を途中で止めてみよう

式が途中で終わっていたら、評価できません。`*`の右側を、書かないでおくと、どうなるでしょうか。

```kururi-error K0101
function main() {
    print(3 * )
}
```

<div class="say">

`*`の右側がからっぽだと、計算できないんだ。ここには、値になるもの、つまり式を入れてね。

</div>

カードには、式が必要な場所に`)`があった、と書かれています。「3 * 」のあとに、計算する相手がないので、評価できないのです。

## まとめ

<div class="say">

式は、評価すると値になる。これがいちばん大事だよ！

</div>

- 式は、評価すると値になるものです。
- 式は、内側から順に評価されます。`*`と`/`は、`+`と`-`より先です。
- `print`は、式を評価した値を、くるりんに話させます。

<div class="fresh-start">
<p>ここから、新しいプログラムです。</p>
<button type="button" data-fresh-start>横のプレイグラウンドを、空の main にする</button>
</div>

## 練習

1. 1個120円のりんごを3個と、50円のかごを買います。合計を、くるりんに話させてください。
2. `10 - 2 * 3`と`(10 - 2) * 3`の値を、実行する前に予想してください。
3. `17 / 5`と`17 % 5`は、どんな値になるでしょう。

<details>
<summary>答えの例</summary>

1つ目です。

```kururi
function main() {
    print(120 * 3 + 50)
}
```

2つ目は、`10 - 2 * 3`が`4`、`(10 - 2) * 3`が`24`です。

```text
10 - 2 * 3
→ 10 - 6
→ 4
```

3つ目は、`17 / 5`が`3.4`、`17 % 5`が`2`です。

</details>

## つぎへ

値になるものは、計算だけではありません。キーボードから入力を受け取る関数の呼び出しも、値になります。次は、それを見ます。
