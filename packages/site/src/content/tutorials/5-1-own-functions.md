---
title: 自作の関数
part: 5
partTitle: 手順に名前を付ける
chapter: 1
summary: 同じ手順に名前を付けて、何度でも使えるようにする。
concept: 関数と戻り値
goal: 引数と戻り値のある関数を、作って、呼び出せる。
needs: 4-3 while
kind: ジャンプ文
words:
  - "関数"
  - "引数"
  - "戻り値"
  - "return"
---

<div class="say">

ぼくに新しい技を教えてくれないかな。名前を付けて教えてくれたら、何度でも使えるよ！

</div>

## 同じ手順に、名前を付けてまとめたい

何人かに、同じ形であいさつしたいとします。

```kururi
function main() {
    print("こんにちは、さくらさん！ 今日もよろしくね")
    print("こんにちは、たろうさん！ 今日もよろしくね")
    print("こんにちは、はなこさん！ 今日もよろしくね")
}
```

あいさつの文を変えたくなったら、3か所を直すことになります。同じ手順に名前を付けてまとめられたら、楽そうです。

## 関数の書き方

手順に名前を付けたものを、<strong>関数</strong>と呼びます。関数は、次の形で作ります。

<svg viewBox="0 0 580 194" role="img" aria-label="function 関数名(引数) { 手順 } という関数の作り方の図">
<g style="stroke-width: 1.5">
<rect x="1" y="26" width="100" height="40" rx="10" style="fill: var(--color-panel); stroke: var(--color-accent)" />
<rect x="115" y="26" width="120" height="40" rx="10" style="fill: var(--color-panel); stroke: var(--color-spark)" />
<rect x="249" y="26" width="110" height="40" rx="10" style="fill: var(--color-panel); stroke: var(--color-success)" />
<rect x="373" y="26" width="44" height="40" rx="10" style="fill: var(--color-panel); stroke: var(--color-accent)" />
<rect x="41" y="82" width="260" height="40" rx="10" style="fill: none; stroke: var(--color-muted)" stroke-dasharray="5 4" />
<rect x="1" y="138" width="44" height="40" rx="10" style="fill: var(--color-panel); stroke: var(--color-accent)" />
</g>
<g style="font: 700 16px var(--font-mono); fill: var(--color-text); text-anchor: middle">
<text x="51" y="52">function</text>
<text x="175" y="52">関数名</text>
<text x="304" y="52">(引数)</text>
<text x="395" y="52">{</text>
<text x="171" y="108" style="font-family: var(--font-sans); font-weight: 500; fill: var(--color-muted)">ここに手順</text>
<text x="23" y="164">&#125;</text>
</g>
<g style="font: 13px var(--font-sans); fill: var(--color-muted); text-anchor: middle">
<text x="51" y="16">関数を作る合図</text>
<text x="175" y="16">呼ぶときの名前</text>
<text x="304" y="16">受け取る値</text>
<text x="395" y="16">ここから</text>
</g>
<g style="font: 13px var(--font-sans); fill: var(--color-muted)">
<text x="317" y="107">呼ばれたときの処理</text>
<text x="61" y="163">ここまで</text>
</g>
</svg>

- 関数名は、呼ぶときに使う名前です。`snake_case`で付けます。
- 引数は、関数が受け取る値です。`名前: 型`の形で書き、複数あるときは`,`で区切ります。受け取る値がなければ、`( )`の中は空にします。
- `{ }`の中に、呼ばれたときに行う手順を書きます。

`function`で関数を書いても、その場では何も動きません。関数は「こういう処理がある」と教えておくだけで、呼ばれたときに初めて動きます。`class`も同じです。`var a: int = 1`のように値を入れる文には`=`がありますが、`function`と`class`には`=`がありません。`=`がなければ、その場では動かない宣言だと見分けられます。

## あいさつの関数を作ってみよう

```kururi
function greet(name: string) {
    print("こんにちは、${name}さん！ 今日もよろしくね")
}

function main() {
    greet("さくら")
    greet("たろう")
    greet("はなこ")
}
```

あいさつの文を変えたいなら、`greet`の中を1か所直せば済みます。

<div class="chat" role="img" aria-label="くるりんが、さくらさん、たろうさん、はなこさんに、順番にあいさつをしている">
<p class="k">こんにちは、さくらさん！ 今日もよろしくね</p>
<p class="k">こんにちは、たろうさん！ 今日もよろしくね</p>
<p class="k">こんにちは、はなこさん！ 今日もよろしくね</p>
</div>

## 値を返す関数は、どう作るのだろう

1-4で、関数には、値を返すものと、返さないものがあると学びました。`input()`は入力した言葉を返しますが、`print`は何も返しません。いま作った`greet`も、あいさつをするだけで、値を返さない関数です。

「値を返す」とは、関数の結果の値を、呼び出した場所に渡すことです。関数の呼び出しは式なので、評価すると、返された値に置き換わります。この返された値を、戻り値と呼びます。例えば`input()`は、入力された言葉を返すので、評価すると、その言葉に置き換わります。

では、入れた数の2倍を返す関数のように、戻り値を返す関数は、どう作るのでしょう。その場合は、`->`と戻り値の型を足して、書きます。

<figure class="diagram">
<svg viewBox="0 0 580 194" role="img" aria-label="function double(n: int) -> int { ... } の、名前、引数、戻り値の型の部分を示す図">
<g style="stroke-width: 1.5">
<rect x="1" y="26" width="100" height="40" rx="10" style="fill: var(--color-panel); stroke: var(--color-accent)" />
<rect x="115" y="26" width="110" height="40" rx="10" style="fill: var(--color-panel); stroke: var(--color-accent)" />
<rect x="239" y="26" width="130" height="40" rx="10" style="fill: var(--color-panel); stroke: var(--color-spark)" />
<rect x="383" y="26" width="110" height="40" rx="10" style="fill: var(--color-panel); stroke: var(--color-success)" />
<rect x="507" y="26" width="44" height="40" rx="10" style="fill: var(--color-panel); stroke: var(--color-accent)" />
<rect x="41" y="82" width="170" height="40" rx="10" style="fill: var(--color-panel); stroke: var(--color-muted)" />
<rect x="1" y="138" width="44" height="40" rx="10" style="fill: var(--color-panel); stroke: var(--color-accent)" />
</g>
<g style="font: 700 16px var(--font-mono); fill: var(--color-text); text-anchor: middle">
<text x="51" y="52">function</text>
<text x="170" y="52">double</text>
<text x="304" y="52">(n: int)</text>
<text x="438" y="52">-&gt; int</text>
<text x="529" y="52">{</text>
<text x="126" y="108">return n * 2</text>
<text x="23" y="164">&#125;</text>
</g>
<g style="font: 13px var(--font-sans); fill: var(--color-muted); text-anchor: middle">
<text x="170" y="16">名前</text>
<text x="304" y="16">引数</text>
<text x="438" y="16">戻り値の型</text>
</g>
<g style="font: 13px var(--font-sans); fill: var(--color-muted)">
<text x="227" y="107">n の2倍を返す</text>
<text x="61" y="163">ここまで</text>
</g>
</svg>
<figcaption>名前、引数、戻り値の型の3つで、関数の形が決まります。</figcaption>
</figure>

- 戻り値の型は、関数が返す値の型です。`->`のあとに書きます。

関数に値を返させるには、`return`を使います。`return 式`と書くと、関数はそこで終わり、式の値が呼び出し元に返ります。

```kururi
function double(n: int) -> int {
    return n * 2
}

function main() {
    print(double(21))
}
```

関数の呼び出しは式でした。評価すると、戻り値になります。

<div class="eval" aria-label="double(21) が、21 * 2 を経て、42 になる">
<span>double(21)</span><i>→</i><span>21 * 2</span><i>→</i><span>42</span>
<small>n に 21 が入り、return の式が評価されます。</small>
</div>

`->`を書かない関数は、`-> null`と書いたのと同じです。返す値がないときは、`null`（値がないこと）が返ります。呼び出しを評価すると`null`になります。`greet`がこちらです。

## 名前の付け方と、関数から関数を呼ぶ

`boolean`を返す関数には、`is_`か`has_`で始まる名前を付けます。

```kururi
function is_even(n: int) -> boolean {
    return n % 2 == 0
}

function main() {
    print(is_even(4))
    print(is_even(7))
}
```

関数の中から別の関数を呼ぶこともできます。呼び出しは、定義より前に書いてもかまいません。

<div class="chat" role="img" aria-label="くるりんが、true、false、と話している">
<p class="k">true</p>
<p class="k">false</p>
</div>

<div class="fresh-start">
<p>ここから、新しいプログラムです。</p>
<button type="button" data-fresh-start>横のプレイグラウンドを、空の main にする</button>
</div>

## 引数の数を間違えてみよう

引数の数をわざと間違えて、呼んでみます。

```kururi-error K0305
function add(a: int, b: int) -> int {
    return a + b
}

function main() {
    print(add(1))
}
```

<div class="say">

`add`は2つの値を受け取る関数だよ。1つしかないと足し算ができないから、ぼくが教えるんだ。

</div>

## まとめ

- `function 名前(引数) -> 戻り値の型 { ... }`で、関数を作ります。
- `return 式`で値を返します。`->`を書かない関数は、値を返しません。
- 関数の呼び出しは式で、評価すると戻り値になります。

<div class="fresh-start">
<p>ここから、新しいプログラムです。</p>
<button type="button" data-fresh-start>横のプレイグラウンドを、空の main にする</button>
</div>

## 練習

1. 名前を受け取って、「おはよう、〇〇さん」と話す関数を作ってください。
2. 2つの数を受け取って、大きいほうを返す関数を作ってください。
3. 数を受け取って、その3倍を返す関数を作ってください。

<details>
<summary>答えの例</summary>

1つ目です。

```kururi
function say_morning(name: string) {
    print("おはよう、${name}さん")
}

function main() {
    say_morning("さくら")
}
```

2つ目です。

```kururi
function bigger(a: int, b: int) -> int {
    if a > b {
        return a
    }
    return b
}

function main() {
    print(bigger(3, 8))
}
```

3つ目です。

```kururi
function triple(n: int) -> int {
    return n * 3
}

function main() {
    print(triple(5))
}
```

</details>

## つぎへ

関数の中で作った変数は、関数の外でも使えるのでしょうか。名前はどこまで届くのか、次は変数の有効範囲を見ていきます。
