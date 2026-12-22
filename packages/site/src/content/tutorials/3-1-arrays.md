---
title: 配列
part: 3
partTitle: 並べて繰り返す
chapter: 1
summary: 同じ種類の値を順番に並べて、ひとまとめにする。
concept: 配列と位置
goal: 配列を作り、位置を指定して値を取り出せる。
needs: 2-4 名前の付け方
kind: 宣言代入文
words:
  - "配列"
  - "要素"
  - "位置（添字）"
  - "length"
  - "push"
---

<div class="say">

第3部では、たくさんの値をまとめて扱うよ。数えるのは、ぼくの得意技なんだ！

</div>

## 同じ種類の値を、まとめて入れたい

クラス5人の点数を記録したいとします。変数を人数ぶん作るしかないのでしょうか。

```kururi
function main() {
    var score1: int = 80
    var score2: int = 65
    var score3: int = 90
    var score4: int = 72
    var score5: int = 88
    print(score1 + score2 + score3 + score4 + score5)
}
```

名前の意味は、次のとおりです。

| 名前 | 意味 |
|---|---|
| `score1〜score5` | 1人目から5人目の点数（`score`は点数） |

100人なら変数が100個。人数が変わるたびに、プログラムを書き直すことになります。

同じ種類の値なら、1つの入れ物に並べて入れたいところです。

## 点数を配列に入れてみよう

5人ぶんの変数の代わりに、1つの入れ物に、点数を並べて入れてみます。

```kururi
function main() {
    var scores: int[] = [80, 65, 90]
    print(scores)
}
```

<div class="chat" role="img" aria-label="くるりんが、[80, 65, 90]、と話している">
<p class="k">[80, 65, 90]</p>
</div>

名前の意味は、次のとおりです。

| 名前 | 意味 |
|---|---|
| `scores` | 点数（複数）。名前の終わりの`s`は、複数を表します |

`int[]`は、`int`の<strong>配列</strong>を表す型です。`[80, 65, 90]`のように、`[ ]`の中に値を`,`で区切って並べます。並んだ1つ1つの値を、<strong>要素</strong>と呼びます。

入れられる要素は、同じ型だけです。`int[]`なら、`int`の値しか入りません。

## 位置を指定して、取り出してみよう

配列の要素は、<strong>位置</strong>で取り出します。添字とも呼びます。位置は、先頭が0で、1、2と続きます。

<div class="cells" role="img" aria-label="80、65、90の3つの要素が、位置0、1、2に並んでいる">
<span data-i="0">80</span><span data-i="1">65</span><span data-i="2">90</span>
</div>

配列の名前のあとに、`[ ]`で位置を書きます。

```kururi-diff
function main() {
    var scores: int[] = [80, 65, 90]
    print(scores[0])
    print(scores[2])
}
```

<div class="chat" role="img" aria-label="くるりんが、80、90、の順に話している">
<p class="k">80</p>
<p class="k">90</p>
</div>

`scores[0]`は先頭の要素で、`scores[2]`は3つ目の要素です。「1つ目」ではなく「0番目」と数えるので、気をつけてください。

## 要素の数を調べてみよう

配列の名前のあとに、`.length`と書くと、要素の数が分かります。`length`は、長さという意味です。

```kururi-diff
function main() {
    var scores: int[] = [80, 65, 90]
    print(scores.length)
}
```

<div class="chat" role="img" aria-label="くるりんが、3、と話している">
<p class="k">3</p>
</div>

要素が3つなので、`3`です。最後の要素の位置は`2`なので、要素の数より1つ小さくなります。

## 要素を書き換えてみよう

位置を指定して、`=`で値を入れると、その要素を書き換えられます。

```kururi-diff
function main() {
    var scores: int[] = [80, 65, 90]
    scores[1] = 70
    print(scores)
}
```

<div class="chat" role="img" aria-label="くるりんが、[80, 70, 90]、と話している">
<p class="k">[80, 70, 90]</p>
</div>

位置`1`の`65`が、`70`になりました。

## 要素を足してみよう

`push`を使うと、配列の末尾に、要素を足せます。

```kururi-diff
function main() {
    var scores: int[] = [80, 65, 90]
    scores.push(75)
    print(scores)
}
```

<div class="chat" role="img" aria-label="くるりんが、[80, 65, 90, 75]、と話している">
<p class="k">[80, 65, 90, 75]</p>
</div>

<div class="cells" role="img" aria-label="80、65、90の後ろに、75が足された">
<span data-i="0">80</span><span data-i="1">65</span><span data-i="2">90</span><span data-i="3" class="new">75</span>
</div>

`push`は、押し込むという意味です。`scores.push(75)`は、値を返しません。

## 要素を取り除いてみよう

`remove_at(位置)`を使うと、その位置の要素を取り除けます。`remove_at`は、位置（at）を指定して、取り除く（remove）という意味です。

```kururi-diff
function main() {
    var scores: int[] = [80, 65, 90]
    scores.remove_at(0)
    print(scores)
}
```

<div class="chat" role="img" aria-label="くるりんが、[65, 90]、と話している">
<p class="k">[65, 90]</p>
</div>

先頭の`80`がなくなって、残りの要素が前に詰まります。

## 最後の要素を取り出そう

最後の要素を取り出したいときは、`length`を使います。位置は0から数えるので、最後の位置は、要素の数より1つ小さくなります。

```kururi-diff
function main() {
    var scores: int[] = [80, 65, 90]
    print(scores[scores.length - 1])
}
```

<div class="chat" role="img" aria-label="くるりんが、90、と話している">
<p class="k">90</p>
</div>

`scores.length - 1`は、`3 - 1`で`2`です。`scores[2]`が、最後の要素です。

<div class="fresh-start">
<p>ここから、新しいプログラムです。</p>
<button type="button" data-fresh-start>横のプレイグラウンドを、空の main にする</button>
</div>

## マイナスの位置を指定してみよう

位置にマイナスの数を書いてみます。

```kururi-error K0315
function main() {
    var scores: int[] = [80, 65, 90]
    print(scores[-1])
}
```

<div class="say">

位置は0以上の数だけだよ。長さを超えた位置を指定したときは、実行中にぼくが止まって教えるね。

</div>

## まとめ

- 配列は、同じ型の値を順番に並べたものです。`int[]`がその一例です。
- 要素は位置で取り出し、位置は0から数えます。
- `length`は要素の数、`push`は要素を足す、`remove_at`は要素を取り除くものです。

<div class="fresh-start">
<p>ここから、新しいプログラムです。</p>
<button type="button" data-fresh-start>横のプレイグラウンドを、空の main にする</button>
</div>

## 練習

1. 好きな食べ物を3つ`string[]`に入れて、2番目を話させてください。
2. その配列にもう1つ足して、`length`を話させてください。
3. 配列の最後の要素を取り出してください。

<details>
<summary>答えの例</summary>

```kururi
function main() {
    var foods: string[] = ["カレー", "すし", "ラーメン"]
    print(foods[1])
    foods.push("ピザ")
    print(foods.length)
    print(foods[foods.length - 1])
}
```

名前の意味は、次のとおりです。

| 名前 | 意味 |
|---|---|
| `foods` | 食べ物（複数） |

くるりんは、すし、4、ピザの順に話します。

</details>

## つぎへ

配列の値を全部使いたいとき、`scores[0]`、`scores[1]`と1つずつ書いていくのは大変です。次は繰り返しで、これを楽にします。
