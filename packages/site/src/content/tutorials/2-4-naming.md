---
title: 名前の付け方
part: 2
partTitle: 値と名前
chapter: 4
summary: 読んで分かる名前を付ける。名前の書き方の決まりは、Kururiが教えてくれる。
concept: 命名規則
goal: 変数や定数の名前を決まりどおりに付けられる。
needs: 2-3 型が合わないと弾かれる
kind: 宣言代入文
words:
  - "snake_case"
  - "UPPER_SNAKE_CASE"
  - "命名規則"
---

<div class="say">

名前は、あとで読む人のためのものだよ。その人は、あなた自身かもしれないね！

</div>

## 名前は、コードの説明になる

次の2つのコードは、同じ計算をしています。

```kururi
function main() {
    var a: int = 1200
    var b: int = 3
    var c: int = a * b
    print(c)
}
```

```kururi
function main() {
    var price: int = 1200
    var count: int = 3
    var total: int = price * count
    print(total)
}
```

何をしているかがすぐ分かるのは、どちらでしょう。名前は、コードの説明になります。

2つ目の名前は、英語の単語です。

| 単語 | 意味 |
|---|---|
| `price` | 値段 |
| `count` | 個数、数えた数 |
| `total` | 合計 |

## 読みやすい名前を付けてみよう

```kururi
const TAX_PERCENT: int = 10

function main() {
    var item_price: int = 1200
    var item_count: int = 3
    var subtotal: int = item_price * item_count
    var total: int = subtotal + div(subtotal * TAX_PERCENT, 100)
    print("合計は、${total}円です")
}
```

<div class="chat" role="img" aria-label="くるりんが、合計は、3960円です、と話している">
<p class="k">合計は、3960円です</p>
</div>

名前の意味は、次のとおりです。

| 名前 | 意味 |
|---|---|
| `TAX_PERCENT` | 税率（`tax`は税金、`percent`はパーセント） |
| `item_price` | 商品の値段（`item`は品物） |
| `item_count` | 商品の個数 |
| `subtotal` | 小計（`sub`は「下の」、`total`は合計） |

`div(a, b)`は、割り算の答えを、小数点以下を切り捨てた整数で返す関数です。`div`は、割る（divide）という意味です。
## 名前の書き方の決まり

名前の書き方には、決まりがあります。これを<strong>命名規則</strong>と呼びます。

| 名前の種類 | 書き方 | 例 |
|---|---|---|
| 変数、関数、引数 | 小文字と`_`だけ（`snake_case`） | `item_price`、`total` |
| `const`の定数 | 大文字と`_`だけ（`UPPER_SNAKE_CASE`） | `TAX_PERCENT` |
| クラス（第6部） | 先頭が大文字（`UpperCamelCase`） | `ShoppingCart` |

書き方の名前は、見た目から付けられています。
- `snake`は蛇です。`_`でつないだ小文字が、蛇のように長く続いて見えます。
- `UPPER`は上の、つまり大文字のことです。
- `camel`はラクダです。`ShoppingCart`の大文字が、ラクダのこぶのように見えます。
- `shopping cart`は、買い物かごです。

- 単語は`_`でつなぎます。`itemPrice`のように大文字でつなぐ書き方は、エラーです。
- `boolean`の名前は、`is_`か`has_`で始めます。詳しくは第4部で見ます。

決まりがあるのは、だれが書いても同じ読み方になるようにするためです。

<div class="fresh-start">
<p>ここから、新しいプログラムです。</p>
<button type="button" data-fresh-start>横のプレイグラウンドを、空の main にする</button>
</div>

## 大文字の名前を付けてみよう

大文字を使った名前を付けてみます。

```kururi-error K0506
function main() {
    var itemPrice: int = 1200
    print(itemPrice)
}
```

<div class="say">

プレイグラウンドでは、エラーのカードに「`item_price`に直す」というボタンが出るよ。押すと、その名前が出てくる所を、全部まとめて直してくれるんだ。

</div>

## まとめ

- 名前は、コードの説明です。読んで分かる名前を付けます。
- 変数は`snake_case`、定数は`UPPER_SNAKE_CASE`、クラスは`UpperCamelCase`です。
- 決まりに合わない名前はエラーになり、ボタンで直せます。

<div class="fresh-start">
<p>ここから、新しいプログラムです。</p>
<button type="button" data-fresh-start>横のプレイグラウンドを、空の main にする</button>
</div>

## 練習

1. `var totalPrice: int = 100`を、決まりに合う名前に直してください。
2. 消費税率を入れる定数を、作ってください。
3. `var x: int = 3`の`3`は、りんごの個数です。`x`を、りんごの個数だと分かる名前に変えてください。

<details>
<summary>答えの例</summary>

1つ目です。`total_price`は、合計金額という意味です。

```kururi
function main() {
    var total_price: int = 100
    print(total_price)
}
```

2つ目です。`TAX_PERCENT`は、税率（%）という意味です。

```kururi
const TAX_PERCENT: int = 10

function main() {
    print(TAX_PERCENT)
}
```

3つ目は、例えば、`apple_count`のような名前です。`apple`はりんご、`count`は個数です。

```kururi
function main() {
    var apple_count: int = 3
    print(apple_count)
}
```

</details>

## つぎへ

これで第2部は終わりです。次の第3部では、同じ種類の値をたくさん並べて、順番に扱う方法を見ます。
