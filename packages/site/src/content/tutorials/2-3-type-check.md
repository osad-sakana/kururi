---
title: 型が合わないと弾かれる
part: 2
partTitle: 値と名前
chapter: 3
summary: 変数の型と入れる値の型はそろえる。間違いは、実行する前に見つかる。
concept: 型の一致と変換
goal: 型が合わないときのエラーを読んで直せる。
needs: 2-2 変数
kind: 宣言代入文
words:
  - "型の一致"
  - "型変換"
  - "to_int"
  - "to_string"
  - "to_float"
---

<div class="say">

変数には、入れていい値の型が決まっているよ。合わない値を入れようとしたら、ぼくがすぐに教えてあげる！

</div>

## 間違いは、実行する前に見つけたい

テストの点数を記録するとします。うっかり、点数を入れる所に文字を入れたら、どうなるでしょう。

動かしてから気づくと、どこで間違えたかを探すのが大変です。間違いは、実行する前に見つけたいものです。

Kururiは、型が合わないと、実行する前にエラーで教えてくれます。

## 型が合っているプログラムを書いてみよう

まず、型が合っているプログラムを書いてみます。

```kururi
function main() {
    var name: string = "さくら"
    var score: int = 85
    var average: float = 72.5
    print("${name}さんの点数は、${score}点（平均は${average}点）")
}
```

<div class="chat" role="img" aria-label="くるりんが、さくらさんの点数は、85点（平均は72.5点）、と話している">
<p class="k">さくらさんの点数は、85点（平均は72.5点）</p>
</div>

名前の意味は、次のとおりです。

| 名前 | 意味 |
|---|---|
| `name` | 名前 |
| `score` | 点数 |
| `average` | 平均 |

## 型は、そろえるのが決まり

変数を作るとき、`: 型`で、入れる値の型を決めました。この型と`=`の右の値の型は、同じでなければなりません。

<div class="vars">
<div class="var"><b>score: int</b><span>85</span><i>int の値なので、OK</i></div>
<div class="var old"><b>score: int</b><span>"八十五"</span><i>string の値は、入れられない</i></div>
</div>

例外は1つだけです。`int`の値は、`float`の変数にそのまま入れられます。`1`は`1.0`として入ります。

```kururi
function main() {
    var price: float = 100
    print(price)
}
```

名前の意味は、次のとおりです。

| 名前 | 意味 |
|---|---|
| `price` | 値段 |

くるりんは、100.0と話します。

型を自分で変えたいときは、変換の関数を使います。

| 関数 | 意味 | 例 | 値 |
|---|---|---|---|
| `to_int(x)` | `int`にする | `to_int("12")` | `12` |
| `to_float(x)` | `float`にする | `to_float(3)` | `3.0` |
| `to_string(x)` | `string`にする | `to_string(12)` | `"12"` |

## input() の答えを、数に変えよう

`input()`は文字列を返します。計算に使うときは、`to_int`で数に変えます。

```kururi
function main() {
    print("年齢は？")
    var age: int = to_int(input())
    print("来年は、${age + 1}歳だね")
}
```

<div class="chat" role="img" aria-label="くるりんが年齢を聞き、10と答えると、来年は、11歳だね、と返す">
<p class="k">年齢は？</p>
<p class="y">10</p>
<p class="k">来年は、11歳だね</p>
</div>

名前の意味は、次のとおりです。

| 名前 | 意味 |
|---|---|
| `age` | 年齢 |

<div class="fresh-start">
<p>ここから、新しいプログラムです。</p>
<button type="button" data-fresh-start>横のプレイグラウンドを、空の main にする</button>
</div>

## 文字列を int の変数に入れてみよう

`int`の変数に、文字列を入れてみます。

```kururi-error K0301
function main() {
    var count: int = "three"
    print(count)
}
```

エラーのカードには、string の値は int には入れられない、と書いてあります。直し方は、int の値を書くか、型を string に変えるか、のどちらかです。

<div class="say">

どっちを直すかは、あなたが決めるんだ。数を入れたいなら`3`、文字を入れたいなら、型を`string`にしてね。

</div>

## まとめ

- 変数の型と入れる値の型は、そろえます。例外は、`int`を`float`に入れるときだけです。
- 型が合わないと、実行する前にエラーで教えてくれます。
- 型を変えたいときは、`to_int`、`to_float`、`to_string`を使います。

<div class="fresh-start">
<p>ここから、新しいプログラムです。</p>
<button type="button" data-fresh-start>横のプレイグラウンドを、空の main にする</button>
</div>

## 練習

1. `var age: int = "10"`を、エラーが出ないように、2通りの方法で直してください。
2. `to_string`で`123`を文字列にして、`"番号は"`とつなげてください。
3. `var a: int = 3.5`は、エラーになるでしょうか。`to_int`で直してください。

<details>
<summary>答えの例</summary>

1つ目は、値を数にするか、型を`string`にします。

```kururi
function main() {
    var age: int = 10
    var age_text: string = "10"
    print(age)
    print(age_text)
}
```

名前の意味は、次のとおりです。

| 名前 | 意味 |
|---|---|
| `age_text` | 年齢の文字（`text`は文字、文章） |

2つ目です。

```kururi
function main() {
    print("番号は" + to_string(123))
}
```

3つ目は、`float`の値を`int`には入れられないので、エラーになります。`to_int`で、小数点以下を切り捨てて変換します。

```kururi
function main() {
    var a: int = to_int(3.5)
    print(a)
}
```

</details>

## つぎへ

変数が増えてくると、名前をどう付けるかが問題になります。次は、名前の付け方を見ます。
