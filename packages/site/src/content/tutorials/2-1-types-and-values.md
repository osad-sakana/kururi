---
title: 値と型
part: 2
partTitle: 値と名前
chapter: 1
summary: 数と文字は別の種類で、値には型がある。
concept: 型
goal: int、float、string の違いを説明できる。
needs: 1-4 関数の呼び出しも式
kind: 式文
words:
  - "型"
  - "int"
  - "float"
  - "string"
  - "キャスト"
  - "to_string"
  - "to_int"
  - "文字列補間"
---

<div class="say">

第2部では、値のことをもっと知っていこう。まずは、値の種類の話だよ！

</div>

## 同じ「+」なのに、答えが違う

`1 + 2`と`"1" + "2"`を、くるりんに計算させてみます。見た目はよく似ています。

```kururi
function main() {
    print(1 + 2)
    print("1" + "2")
}
```

<div class="chat" role="img" aria-label="くるりんが、3、12の順に話している">
<p class="k">3</p>
<p class="k">12</p>
</div>

答えが違いました。`1`は数で、`"1"`は文字だからです。数なら足し算になり、文字ならつなぎ合わせになります。

<figure class="diagram">
<svg viewBox="0 0 580 150" role="img" aria-label="数の 1 + 2 は足し算で 3 になり、文字の 1 と 2 はつなぎ合わせで 12 になる比較の図">
<g style="font: 700 14px var(--font-sans)">
<text x="1" y="16" style="fill: var(--color-accent)">数の 1 と 2（"を付けない）</text>
<text x="1" y="86" style="fill: var(--color-spark)">文字の "1" と "2"（"で囲む）</text>
</g>
<g style="stroke-width: 1.5">
<rect x="1" y="26" width="170" height="40" rx="10" style="fill: var(--color-panel); stroke: var(--color-accent)" />
<rect x="205" y="26" width="170" height="40" rx="10" style="fill: var(--color-panel); stroke: var(--color-accent)" />
<rect x="409" y="26" width="170" height="40" rx="10" style="fill: color-mix(in srgb, var(--color-accent) 10%, var(--color-panel)); stroke: var(--color-accent)" />
<rect x="1" y="96" width="170" height="40" rx="10" style="fill: var(--color-panel); stroke: var(--color-spark)" />
<rect x="205" y="96" width="170" height="40" rx="10" style="fill: var(--color-panel); stroke: var(--color-spark)" />
<rect x="409" y="96" width="170" height="40" rx="10" style="fill: color-mix(in srgb, var(--color-spark) 10%, var(--color-panel)); stroke: var(--color-spark)" />
</g>
<g style="fill: none; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round">
<path d="M177 46 H199 M193 40 L199 46 L193 52" style="stroke: var(--color-accent)" />
<path d="M381 46 H403 M397 40 L403 46 L397 52" style="stroke: var(--color-accent)" />
<path d="M177 116 H199 M193 110 L199 116 L193 122" style="stroke: var(--color-spark)" />
<path d="M381 116 H403 M397 110 L403 116 L397 122" style="stroke: var(--color-spark)" />
</g>
<g style="font: 15px var(--font-mono); fill: var(--color-ink)" text-anchor="middle">
<text x="86" y="51">1 + 2</text>
<text x="290" y="51" style="font: 15px var(--font-sans)">足し算</text>
<text x="494" y="51">3</text>
<text x="86" y="121">"1" + "2"</text>
<text x="290" y="121" style="font: 15px var(--font-sans)">つなぎ合わせ</text>
<text x="494" y="121">"12"</text>
</g>
</svg>
<figcaption>見た目が似ていても、数と文字では、<code>+</code>の動きが変わります。</figcaption>
</figure>

コンピューターは、値が何の種類かを知らないと、どう扱えばよいか分かりません。

## 値の種類を見てみよう

いろいろな値を、くるりんに話させてみます。

```kururi
function main() {
    print(42)
    print(3.14)
    print("42")
}
```

<div class="chat" role="img" aria-label="くるりんが、42、3.14、42の順に話している">
<p class="k">42</p>
<p class="k">3.14</p>
<p class="k">42</p>
</div>

1つ目と3つ目は、話す言葉が同じ`42`です。でも、1つ目は数で、3つ目は`"`で囲んだ文字です。くるりんの話す言葉は同じでも、プログラムの中では、別の値として扱われます。

## 値の種類を「型」と呼ぶ

値の種類を<strong>型</strong>と呼びます。最初に使う型は3つです。

<div class="vars">
<div class="var"><b>int</b><span>42</span><i>整数</i></div>
<div class="var"><b>float</b><span>3.14</span><i>小数</i></div>
<div class="var"><b>string</b><span>"こんにちは"</span><i>文字列</i></div>
</div>

- `int`（整数）：`42`や`-3`のような、小数点のない数です。
- `float`（小数）：`3.14`のような、小数点のある数です。
- `string`（文字列）：`"..."`で囲んだ文字です。

## 整数と小数を混ぜてみよう

`/`は、割り切れなくても小数で答えます。`int`と`float`を混ぜた計算は、答えが`float`になります。

```kururi
function main() {
    print(10 / 4)
    print(1 + 2.5)
}
```

<div class="chat" role="img" aria-label="くるりんが、2.5、3.5の順に話している">
<p class="k">2.5</p>
<p class="k">3.5</p>
</div>

## 数と文字をつなげてみよう

さっきは、`"1" + "2"`のように、文字と文字をつなげました。今度は、数と文字を、`+`でつなげてみます。

```kururi-error K0302
function main() {
    print("年齢は" + 20)
}
```

<div class="say">

文字と数は、混ぜられないんだ。種類が違うからね。

</div>

カードには、文字列と数は`+`でつなげられない、と書かれています。`"年齢は"`は`string`で、`20`は`int`です。型が違うので、そのままでは、つなげられません。

## 型を合わせよう

つなげるには、型を合わせる必要があります。型を変えることを、<strong>キャスト</strong>と呼びます。数を文字列に変えるには、`to_string`を使います。

```kururi
function main() {
    print("年齢は" + to_string(20))
}
```

<div class="chat" role="img" aria-label="くるりんが、年齢は20、と話している">
<p class="k">年齢は20</p>
</div>

`to_string(20)`は、数の`20`を、文字列の`"20"`に変えます。これで、文字列と文字列になったので、つなげられました。

逆に、文字列を数に変えるのが、`to_int`です。

```kururi-error K0302
function main() {
    print("12" + 1)
}
```

`"12"`は文字列なので、このままでは、数の`1`と足せません。`to_int`で数に変えると、計算できます。

```kururi
function main() {
    print(to_int("12") + 1)
}
```

<div class="chat" role="img" aria-label="くるりんが、13、と話している">
<p class="k">13</p>
</div>

<div class="eval" aria-label="to_int(&quot;12&quot;) + 1 が、12 + 1 を経て、13 になる">
<span>to_int("12") + 1</span><i>→</i><span>12 + 1</span><i>→</i><span>13</span>
<small>to_int("12") を先に評価して、数の 12 にします。</small>
</div>

<div class="fresh-start">
<p>ここから、新しいプログラムです。</p>
<button type="button" data-fresh-start>横のプレイグラウンドを、空の main にする</button>
</div>

## もっと簡単に、文字の中に入れよう

ただ、数を文字に入れるたびに`to_string`を書くのは、大変です。

```kururi
function main() {
    print("りんごが" + to_string(3) + "個、みかんが" + to_string(5) + "個")
}
```

そこで、文字列の中に、`${ }`を書く方法があります。`${ }`の中に書いた式は、評価されて、文字列の中に入ります。この仕組みを<strong>文字列補間</strong>と呼びます。

```kururi
function main() {
    print("りんごが${3}個、みかんが${5}個")
    print("1 + 2 は ${1 + 2} です")
}
```

<div class="chat" role="img" aria-label="くるりんが、りんごが3個、みかんが5個、1 + 2 は 3 です、の順に話している">
<p class="k">りんごが3個、みかんが5個</p>
<p class="k">1 + 2 は 3 です</p>
</div>

`${ }`の中には、数でも式でも書けます。`to_string`を何度も書かなくて済みます。

<div class="eval" aria-label="1 + 2 は ${1 + 2} です が、1 + 2 は 3 です になる">
<span>"1 + 2 は ${1 + 2} です"</span><i>→</i><span>"1 + 2 は 3 です"</span>
<small>${ } の中の式を先に評価して、文字列に入れます。</small>
</div>

## まとめ

- 値には型があります。`int`（整数）、`float`（小数）、`string`（文字列）です。
- `"1"`と`1`は別の値で、足し算の動きも変わります。
- 型が違う値は、`+`でつなげられません。`to_string`や`to_int`で、型を合わせます。
- `"... ${式} ..."`で、文字列の中に式の値を入れられます。

<div class="fresh-start">
<p>ここから、新しいプログラムです。</p>
<button type="button" data-fresh-start>横のプレイグラウンドを、空の main にする</button>
</div>

## 練習

1. `"くる" + "くる" + "りん"`を、くるりんに話させてください。
2. `to_string`を使って、`3 + 4`の答えを、「答えは7です」と話させてください。
3. 補間を使って、自分の年齢入りで`"わたしは、○歳です"`と話させてください。
4. `7 / 2`と`7 / 2.0`は、同じ答えになるでしょうか。

<details>
<summary>答えの例</summary>

1つ目です。

```kururi
function main() {
    print("くる" + "くる" + "りん")
}
```

2つ目です。

```kururi
function main() {
    print("答えは" + to_string(3 + 4) + "です")
}
```

3つ目です。

```kururi
function main() {
    print("わたしは、${10 + 5}歳です")
}
```

4つ目は、どちらも`3.5`になります。`/`は、いつも小数で答えるからです。

</details>

## つぎへ

`"さくら"`のような値を何度も書くのは、大変です。値に名前を付けて取っておくには、どうすればよいでしょう。
