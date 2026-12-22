---
title: 変数
part: 2
partTitle: 値と名前
chapter: 2
summary: 値に名前を付けて取っておく。あとから中身を変えることもできる。
concept: 変数と代入
goal: 変数を作って、値を入れたり変えたりできる。
needs: 2-1 値と型
kind: 宣言代入文
words:
  - "変数"
  - "var"
  - "const"
  - "代入"
  - "宣言代入文"
---

<div class="say">

値に名前を付けると、ぼくも覚えておけるよ。名前を付けた値は、何度でも使えるんだ。

</div>

## 同じ値を何度も書くと、直すのが大変

名前を何度も使うプログラムを考えてみます。

```kururi
function main() {
    print("こんにちは、さくらさん")
    print("さくらさん、今日もがんばろう")
    print("さくらさん、またね")
}
```

名前を「たろう」に変えたいなら、3か所を全部直さなければなりません。1か所、直し忘れるかもしれません。

そこで使うのが<strong>変数</strong>です。変数を使うと、値に名前を付けて保存しておけます。保存した値は、名前を書くだけで何度でも使えます。変えたいときも、保存した1か所を直すだけで済みます。

## 変数の作り方

変数は、次の形で作ります。

<svg viewBox="0 0 580 110" role="img" aria-label="var 変数名: 型名 = 値 という変数の作り方の図">
<g style="stroke-width: 1.5">
<rect x="1" y="26" width="90" height="40" rx="10" style="fill: var(--color-panel); stroke: var(--color-accent)" />
<rect x="111" y="26" width="140" height="40" rx="10" style="fill: var(--color-panel); stroke: var(--color-accent)" />
<rect x="291" y="26" width="140" height="40" rx="10" style="fill: var(--color-panel); stroke: var(--color-spark)" />
<rect x="471" y="26" width="108" height="40" rx="10" style="fill: var(--color-panel); stroke: var(--color-accent)" />
</g>
<g style="font: 700 16px var(--font-mono); fill: var(--color-text); text-anchor: middle">
<text x="46" y="52">var</text>
<text x="181" y="52">変数名</text>
<text x="361" y="52">型名</text>
<text x="525" y="52">値</text>
<text x="271" y="52" style="fill: var(--color-muted)">:</text>
<text x="451" y="52" style="fill: var(--color-muted)">=</text>
</g>
<g style="font: 13px var(--font-sans); fill: var(--color-muted); text-anchor: middle">
<text x="46" y="90">変数を作る合図</text>
<text x="181" y="90">好きな名前</text>
<text x="361" y="90">int など</text>
<text x="525" y="90">入れる値</text>
</g>
</svg>

`var`のあとに名前、`:`のあとに型、`=`のあとに値を書きます。型は必ず書きます。この1行が<strong>宣言代入文</strong>です。

## 名前を変数に入れてみよう

```kururi
function main() {
    var name: string = "さくら"
    print("こんにちは、${name}さん")
    print("${name}さん、今日もがんばろう")
    print("${name}さん、またね")
}
```

名前の意味は、次のとおりです。

| 名前 | 意味 |
|---|---|
| `name` | 名前 |

`"さくら"`を`"たろう"`に変えてみてください。直すのは1か所だけです。

<div class="chat" role="img" aria-label="くるりんが、こんにちは、さくらさん、さくらさん、今日もがんばろう、さくらさん、またね、と話している">
<p class="k">こんにちは、さくらさん</p>
<p class="k">さくらさん、今日もがんばろう</p>
<p class="k">さくらさん、またね</p>
</div>

## 変数の中身を変える（代入）

`var name: string = "さくら"`は、`name`という名前の入れ物を作って、`"さくら"`を入れる、という意味です。

<div class="vars">
<div class="var"><b>name</b><span>"さくら"</span><i>string の変数</i></div>
</div>

変数の中身は、あとから<strong>代入</strong>で変えられます。`=`は、等しいという意味ではなく、右の値を左に入れるという意味です。Kururiでは、`=`は値を入れるときだけに使います。`function`や`class`で名前を付けるときには、`=`は使いません。

```kururi
function main() {
    var count: int = 0
    print(count)
    count = count + 1
    print(count)
}
```

名前の意味は、次のとおりです。

| 名前 | 意味 |
|---|---|
| `count` | 数、数えた数 |

`count = count + 1`は、右側を先に評価してから、結果を左の変数に入れます。

<div class="eval" aria-label="count が 0 のとき、count + 1 が、0 + 1 を経て、1 になり、count に入る">
<span>count + 1</span><i>→</i><span>0 + 1</span><i>→</i><span>1</span>
<small>count が 0 のとき。評価した値 1 を、count に入れ直します。</small>
</div>

<div class="vars">
<div class="var old"><b>count</b><span>0</span><i>前</i></div>
<div class="var"><b>count</b><span>1</span><i>代入のあと</i></div>
</div>

## 代入を短く書こう

`count = count + 1`は、`count += 1`と短く書けます。`-=`と`*=`も同じ仕組みです。

```kururi
function main() {
    var score: int = 10
    score += 5
    score *= 2
    print(score)
}
```

名前の意味は、次のとおりです。

| 名前 | 意味 |
|---|---|
| `score` | 点数 |

くるりんは、30と話します。10に5を足して、2をかけた数です。

## 変えない値は、定数にしよう

変数の中身は、あとから変えられます。でも、1時間は60分のように、プログラムの途中で変わってはいけない値もあります。こういう値は、<strong>定数</strong>にします。

定数は、`var`の代わりに`const`を使って作ります。書き方は、`var`と同じです。

```kururi
function main() {
    const MINUTES_PER_HOUR: int = 60
    var hours: int = 3
    print(hours * MINUTES_PER_HOUR)
}
```

名前の意味は、次のとおりです。

| 名前 | 意味 |
|---|---|
| `MINUTES_PER_HOUR` | 1時間あたりの分（`minutes`は分、`per`は「ごとの」、`hour`は時間） |
| `hours` | 時間（`hour`の複数形） |

くるりんは、180と話します。定数も、名前を書くだけで何度でも使えます。変数との違いは、あとから中身を変えられないことです。うっかり書き換えて、計算が狂うのを防げます。

定数の名前は、大文字と`_`だけで書きます。小文字の名前は、変数だけに使うので、見分けやすくなります。名前の決まりは、2-4で詳しく見ます。

<div class="fresh-start">
<p>ここから、新しいプログラムです。</p>
<button type="button" data-fresh-start>横のプレイグラウンドを、空の main にする</button>
</div>

## 定数を書き換えてみよう

`const`の中身を書き換えてみます。

```kururi-error K0212
function main() {
    const GREETING: string = "こんにちは"
    GREETING = "おはよう"
}
```

<div class="say">

`const`は、変えちゃだめの印だよ。うっかり書き換えたら、エラーで教えてくれるんだ。

</div>

## まとめ

- `var 名前: 型 = 値`で、変数を作ります。
- `名前 = 式`で、変数の中身を変えます。これが代入で、右側を先に評価します。
- 変えない値には、`const`を使います。

<div class="fresh-start">
<p>ここから、新しいプログラムです。</p>
<button type="button" data-fresh-start>横のプレイグラウンドを、空の main にする</button>
</div>

## 練習

1. 自分の名前と年齢を、2つの変数に入れて、くるりんに話させてください。
2. `var n: int = 3`のあとで、`n`を2倍にして、話させてください。
3. 次のコードを実行する前に、最後に話す値を予想してください。

   ```kururi
   function main() {
       var a: int = 1
       a = a + 10
       a = a * 2
       print(a)
   }
   ```

<details>
<summary>答えの例</summary>

1つ目です。

```kururi
function main() {
    var name: string = "さくら"
    var age: int = 10
    print("${name}さんは、${age}歳です")
}
```

名前の意味は、次のとおりです。

| 名前 | 意味 |
|---|---|
| `age` | 年齢 |

2つ目です。

```kururi
function main() {
    var n: int = 3
    n *= 2
    print(n)
}
```

3つ目は、`22`です。`1 + 10`で`11`、それを2倍にして`22`です。

</details>

## つぎへ

変数には、型が決まっています。`int`の変数に`"three"`を入れたら、どうなるでしょう。次は、型の約束を見ます。
