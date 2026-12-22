---
title: 関数の呼び出しも式
part: 1
partTitle: 文と式
chapter: 4
summary: 関数を呼び出すと値が返ってくる。値を返さない関数もある。
concept: 戻り値と null
goal: 関数の呼び出しも式で、評価すると戻り値になることを説明できる。
needs: 1-3 式と値
kind: 式文
words:
  - "戻り値"
  - "関数の呼び出し"
  - "input"
  - "null"
---

<div class="say">

ここまでは、ぼくが一方的に話していたね。今度は、あなたの答えを聞かせて！

</div>

## 答えを受け取るには

ここまでの`print`は、決まった言葉しか話せませんでした。くるりんと会話するには、こちらの答えをプログラムが受け取らなければなりません。

受け取った答えは、プログラムの中で値として使います。その値は、計算ではなく、関数の呼び出しから返ってきます。

## 名前を聞いて、あいさつさせよう

くるりんに名前を聞かれて、答えてみます。

```kururi
function main() {
    print("お名前は？")
    print(input() + "さん、こんにちは！")
}
```

実行すると、くるりんが名前を聞いて、入力欄が出ます。名前を入れてEnterを押すと、くるりんがその名前であいさつします。

<div class="chat" role="img" aria-label="くるりんが名前を聞き、さくらと答えると、さくらさん、こんにちは！、と返す">
<p class="k">お名前は？</p>
<p class="y">さくら</p>
<p class="k">さくらさん、こんにちは！</p>
</div>

コードに出てくる`+`は、足し算ではありません。文字列と文字列を、つなげて1つの文字列にします。`input() + "さん、こんにちは！"`は、入力された名前の後ろに、「さん、こんにちは！」をつなげています。

## input() は、評価すると入力した言葉になる

`input()`は、キーボードで入力した言葉を受け取る関数です。`input()`と書いた場所には、あとで、入力した言葉が入ります。例えば、「さくら」と入力すると、次のように、計算が進みます。

<div class="eval" aria-label="入力が「さくら」のとき、input() が「さくら」になり、文字列がつながる">
<span>input() + "さん、こんにちは！"</span><i>→</i><span>"さくら" + "さん、こんにちは！"</span><i>→</i><span>"さくらさん、こんにちは！"</span>
<small>input() の場所に、入力した「さくら」が入ります。そのあとで、文字列がつながります。</small>
</div>

このように、関数を呼び出すと、答えが返ってくることがあります。この答えを<strong>戻り値</strong>と呼びます。`input()`の戻り値は、入力した言葉です。

関数の呼び出しも式なので、評価できます。評価すると、関数の中に決められた処理が行われて、そのあと、呼び出した場所が戻り値に変わります。`input()`なら、「入力を受け取る」という処理が行われて、`input()`と書いた場所が、入力した言葉に変わります。

<figure class="diagram">
<svg viewBox="0 0 560 90" role="img" aria-label="関数を呼び出すと戻り値が返る図。キーボードで入力した言葉が input に渡り、さくらが戻り値として返る">
<defs><marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" style="fill: var(--color-muted)" /></marker></defs>
<g style="font: 12px var(--font-sans); fill: var(--color-muted)"><text x="20" y="40">キーボードで</text><text x="20" y="58">入力する</text><text x="490" y="52">戻り値</text></g>
<g style="fill: none; stroke: var(--color-muted); stroke-width: 1.6"><path d="M100 46 H168" marker-end="url(#ah)" /><path d="M320 46 H388" marker-end="url(#ah)" /></g>
<rect x="172" y="22" width="148" height="48" rx="12" style="fill: var(--color-panel); stroke: var(--color-line); stroke-width: 1.4" />
<text x="246" y="52" text-anchor="middle" style="font: 700 14px var(--font-mono); fill: var(--color-ink)">input()</text>
<rect x="392" y="28" width="90" height="36" rx="10" style="fill: var(--color-accent)" />
<text x="437" y="52" text-anchor="middle" style="font: 700 15px var(--font-mono); fill: var(--color-accent-ink)">"さくら"</text>
</svg>
<figcaption><code>input()</code>は、入力した言葉を戻り値として返します。</figcaption>
</figure>

関数は、どれも戻り値を返すわけではありません。戻り値を返すかどうかは、その関数によって違います。関数には、戻り値を返すものと、返さないものがあります。

| 種類 | 例 | 呼び出したあと |
|---|---|---|
| 戻り値を返す関数 | `input()` | 戻り値になる |
| 戻り値を返さない関数 | `print("...")` | 何もない（`null`） |

`print`は、くるりんに話させるのが仕事で、答えは返しません。返すものが何もないことを、`null`と呼びます。今は、「答えを返さない関数もある」と覚えておけば十分です。`null`のくわしい話は、あとの章（6-4）で出てきます。

では、`print`を呼び出すと、どうなるでしょうか。`input()`と同じように見てみます。

<figure class="diagram">
<svg viewBox="0 0 560 90" role="img" aria-label="print にこんにちはを渡すと、くるりんが話し、戻り値は何もなく null になる図">
<defs><marker id="ah2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" style="fill: var(--color-muted)" /></marker></defs>
<g style="font: 14px var(--font-mono); fill: var(--color-ink)"><text x="20" y="52">"こんにちは"</text></g>
<g style="font: 12px var(--font-sans); fill: var(--color-muted)"><text x="490" y="52">何も返さない</text></g>
<g style="fill: none; stroke: var(--color-muted); stroke-width: 1.6"><path d="M148 46 H168" marker-end="url(#ah2)" /><path d="M320 46 H388" marker-end="url(#ah2)" /></g>
<rect x="172" y="22" width="148" height="48" rx="12" style="fill: var(--color-panel); stroke: var(--color-line); stroke-width: 1.4" />
<text x="246" y="52" text-anchor="middle" style="font: 700 14px var(--font-mono); fill: var(--color-ink)">print</text>
<rect x="392" y="28" width="90" height="36" rx="10" style="fill: var(--color-editor); stroke: var(--color-line)" />
<text x="437" y="52" text-anchor="middle" style="font: 700 15px var(--font-mono); fill: var(--color-muted)">null</text>
</svg>
<figcaption>くるりんが「こんにちは」と話すのが、<code>print</code>の仕事です。呼び出したあとは、何も返らないので<code>null</code>になります。</figcaption>
</figure>

<div class="fresh-start">
<p>ここから、新しいプログラムです。</p>
<button type="button" data-fresh-start>横のプレイグラウンドを、空の main にする</button>
</div>

## print の結果を、print に渡してみよう

`print`の結果を、そのまま`print`に渡してみます。

```kururi-warning K0604
function main() {
    print(print("こんにちは"))
}
```

<div class="say">

あれ？　ぼく、nullって言っちゃった。`print`は値を返さないから、中身がないんだ。

</div>

くるりんは、こんにちはのあとに、nullと話します。内側の`print`が値を返さない関数だからです。エラーではありませんが、「値を返さないので、null になります」という警告が出ます。`print`の結果は使えない、と覚えておきましょう。

## まとめ

<div class="say">

関数を呼び出すのも式。評価すると戻り値になるよ。次は、その値に名前を付けて取っておこう！

</div>

- 関数の呼び出しも式です。評価すると戻り値になります。
- `input()`は、入力された文字列を返します。
- `print`のように値を返さない関数の呼び出しは、`null`になります。

<div class="fresh-start">
<p>ここから、新しいプログラムです。</p>
<button type="button" data-fresh-start>横のプレイグラウンドを、空の main にする</button>
</div>

## 練習

1. 好きな食べ物を聞いて、くるりんに、「〇〇、おいしいよね」と返させてください。
2. 好きな動物を聞いて、くるりんに、「〇〇が好きなんだね」と返させてください。
3. 質問を2つ（好きな色と、好きな季節）して、答えを、順番に話させてください。

<details>
<summary>答えの例</summary>

1つ目です。

```kururi
function main() {
    print("好きな食べ物は？")
    print(input() + "、おいしいよね")
}
```

2つ目です。

```kururi
function main() {
    print("好きな動物は？")
    print(input() + "が好きなんだね")
}
```

3つ目です。`input()`は、呼び出すたびに、新しい入力を待ちます。

```kururi
function main() {
    print("好きな色は？")
    print(input())
    print("好きな季節は？")
    print(input())
}
```

</details>

## つぎへ

`input()`で受け取った答えは、1回使うと消えてしまいます。同じ値を何度も使うには、どうすればよいでしょう。次の第2部で、値に名前を付ける方法を見ます。
