---
title: for（配列を 1 つずつ）
part: 3
partTitle: 並べて繰り返す
chapter: 2
summary: 配列の要素に、同じ処理を1つずつ行う。
concept: 配列の繰り返し
goal: for を使って、配列の全部の要素を順番に処理できる。
needs: 3-1 配列
kind: ブロック文
words:
  - "繰り返し"
  - "for"
  - "ブロック文"
  - "ループ変数"
---

<div class="say">

配列の中身を、順番に全部読み上げるよ。何人いても大丈夫！

</div>

## 配列の全部の要素に、同じ処理をしたい

3人の名前が入った配列に、あいさつをさせたいとします。位置を1つずつ書くと、こうなります。

```kururi
function main() {
    var names: string[] = ["さくら", "たろう", "はなこ"]
    print("こんにちは、${names[0]}さん")
    print("こんにちは、${names[1]}さん")
    print("こんにちは、${names[2]}さん")
}
```

100人なら100行です。名前が増えるたびに、書き足さなければなりません。

同じ処理を配列の全部の要素に行うには、どう書けばよいのでしょう。

## for の書き方

同じ処理を、配列の要素ぶんだけ繰り返すには、<strong>for</strong>を使います。次の形で書きます。

<svg viewBox="0 0 580 194" role="img" aria-label="for 変数名 in 配列 { 繰り返す処理 } という for の書き方の図">
<g style="stroke-width: 1.5">
<rect x="1" y="26" width="60" height="40" rx="10" style="fill: var(--color-panel); stroke: var(--color-accent)" />
<rect x="75" y="26" width="120" height="40" rx="10" style="fill: var(--color-panel); stroke: var(--color-spark)" />
<rect x="209" y="26" width="54" height="40" rx="10" style="fill: var(--color-panel); stroke: var(--color-accent)" />
<rect x="277" y="26" width="110" height="40" rx="10" style="fill: var(--color-panel); stroke: var(--color-success)" />
<rect x="401" y="26" width="44" height="40" rx="10" style="fill: var(--color-panel); stroke: var(--color-accent)" />
<rect x="41" y="82" width="260" height="40" rx="10" style="fill: none; stroke: var(--color-muted)" stroke-dasharray="5 4" />
<rect x="1" y="138" width="44" height="40" rx="10" style="fill: var(--color-panel); stroke: var(--color-accent)" />
</g>
<g style="font: 700 16px var(--font-mono); fill: var(--color-text); text-anchor: middle">
<text x="31" y="52">for</text>
<text x="135" y="52">変数名</text>
<text x="236" y="52">in</text>
<text x="332" y="52">配列</text>
<text x="423" y="52">{</text>
<text x="171" y="108" style="font-family: var(--font-sans); font-weight: 500; fill: var(--color-muted)">ここに処理</text>
<text x="23" y="164">&#125;</text>
</g>
<g style="font: 13px var(--font-sans); fill: var(--color-muted); text-anchor: middle">
<text x="31" y="16">合図</text>
<text x="135" y="16">ループ変数</text>
<text x="236" y="16">〜の中の</text>
<text x="332" y="16">取り出す配列</text>
<text x="423" y="16">ここから</text>
</g>
<g style="font: 13px var(--font-sans); fill: var(--color-muted)">
<text x="317" y="107">1周ごとに実行</text>
<text x="61" y="163">ここまで</text>
</g>
</svg>

`for`のあとに変数名、`in`のあとに配列を書いて、繰り返したい処理を`{ }`で囲みます。

変数名には、配列から取り出した要素が、1つずつ入ります。この変数を<strong>ループ変数</strong>と呼びます。名前は、好きに付けられます。配列は複数形（`names`）で書いて、ループ変数は単数形（`name`）で書くと、分かりやすくなります。

## 全員にあいさつさせよう

```kururi
function main() {
    var names: string[] = ["さくら", "たろう", "はなこ"]
    for name in names {
        print("こんにちは、${name}さん")
    }
}
```

<div class="chat" role="img" aria-label="くるりんが、さくらさん、たろうさん、はなこさんの順に、あいさつをしている">
<p class="k">こんにちは、さくらさん</p>
<p class="k">こんにちは、たろうさん</p>
<p class="k">こんにちは、はなこさん</p>
</div>

名前が増えても、`for`の部分は書き換えなくて済みます。

## for は、要素を1つずつ取り出す

`for name in names { ... }`は、`names`の要素を先頭から1つずつ取り出して、`{ }`の中を実行します。取り出した要素が入る`name`が、ループ変数です。

<div class="eval" aria-label="1周目は name が さくら、2周目は たろう、3周目は はなこ">
<span>name = "さくら"</span><i>→</i><span>name = "たろう"</span><i>→</i><span>name = "はなこ"</span>
<small>{ } の中を1周実行するたびに、name は次の要素に替わります。</small>
</div>

`for`は<strong>ブロック文</strong>で、`{ }`の中に文を並べられます。その中にブロック文を入れることもできます。

## 合計を作ってみよう

繰り返しの中で変数を書き換えれば、合計を作れます。

```kururi
function main() {
    var scores: int[] = [80, 65, 90]
    var total: int = 0
    for score in scores {
        total += score
    }
    print("合計は、${total}点")
}
```

`total`は、1周ごとに`0 → 80 → 145 → 235`と増えていきます。

<div class="eval" aria-label="total が、0、80、145、235、と増えていく">
<span>0</span><i>→</i><span>80</span><i>→</i><span>145</span><i>→</i><span>235</span>
<small>1周ごとに score が足されます。</small>
</div>

<div class="chat" role="img" aria-label="くるりんが、合計は、235点、と話している">
<p class="k">合計は、235点</p>
</div>

<div class="fresh-start">
<p>ここから、新しいプログラムです。</p>
<button type="button" data-fresh-start>横のプレイグラウンドを、空の main にする</button>
</div>

## 配列ではないものを for に渡してみよう

配列ではないものを`for`に渡してみます。

```kururi-error K0306
function main() {
    var count: int = 5
    for x in count {
        print(x)
    }
}
```

<div class="say">

`for x in`の後ろに書けるのは配列だけだよ。`5`のような1つの数は順番に取り出せないから、エラーになるんだ。

</div>

## まとめ

- `for 変数 in 配列 { ... }`は、配列の要素を1つずつ処理します。
- 取り出した要素は、ループ変数に入ります。
- `{ }`の中には文を並べられます。こうした文がブロック文です。

<div class="fresh-start">
<p>ここから、新しいプログラムです。</p>
<button type="button" data-fresh-start>横のプレイグラウンドを、空の main にする</button>
</div>

## 練習

1. 好きな食べ物の配列を、`for`で1つずつ話させてください。
2. 点数の配列の平均を求めてください。合計を`length`で割ります。割り算には`div`を使います。
3. `for`の中で`print`の代わりに`total += 1`と書くと、何を数えられるでしょうか。

<details>
<summary>答えの例</summary>

1つ目です。

```kururi
function main() {
    var foods: string[] = ["カレー", "すし", "ラーメン"]
    for food in foods {
        print("${food}が好き")
    }
}
```

2つ目です。`div(a, b)`は、整数の割り算です。

```kururi
function main() {
    var scores: int[] = [80, 65, 90]
    var total: int = 0
    for score in scores {
        total += score
    }
    print(div(total, scores.length))
}
```

3つ目は、`total`が要素の数になります。`length`と同じ答えです。

</details>

## つぎへ

`for ... in`は、配列の要素を1つずつ取り出しました。では、3回繰り返すように、回数を決めて繰り返したいときは、どうするのでしょう。
