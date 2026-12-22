---
title: クラスの 3 つの部分
part: 6
partTitle: 設計と安全
chapter: 1
summary: 関連するデータと手順を、ひとまとめにする。クラスは「設計図」。
concept: クラス
goal: fields、constructor、method を持つ、クラスを作れる。
needs: 5-2 変数の有効範囲
kind: 宣言
words:
  - "クラス"
  - "オブジェクト"
  - "フィールド"
  - "コンストラクタ（constructor）"
  - "メソッド（method）"
  - "self"
---

<div class="say">

最後の部は、ぼくみたいなものを作る話だよ。名前と、できることを、まとめて持っているんだ！

</div>

## 関連するものを、ひとまとめにしたい

数を数える「カウンター」を作りたいとします。数を入れる変数、増やす関数、表示する関数がばらばらにあると、どれがどれの仲間なのか分かりにくくなります。

```kururi
var count: int = 0

function count_up() {
    count += 1
}

function show_count() {
    print("いまの数は${count}")
}

function main() {
    count_up()
    show_count()
}
```

カウンターを2つ使いたくなれば、変数も関数も2組ずつ要ります。関連するものをひとまとめにできたら、ずっと楽になります。

現実のモノは、持っている情報と、できることを、セットで持っています。カウンターなら、「いまの数」という情報と、「1つ増やす」「数を見せる」というできることです。プログラムでも、このセットを1つのまとまりにして考える書き方があります。これを<strong>オブジェクト指向</strong>と呼びます。まとまりにしたものは、<strong>オブジェクト</strong>と呼びます。

まとまりにすると、次の3つがうれしくなります。
- どの変数と関数が仲間なのかが、ひと目で分かります。
- 同じものを、何個でも作れます。カウンターが2つほしければ、オブジェクトを2つ作るだけです。
- 使う人は、中の細かい手順を知らなくても、できることを呼ぶだけで使えます。

## class の書き方

関連するデータと動きをひとまとめにしたものを、<strong>クラス</strong>と呼びます。クラスは、オブジェクトの設計図です。次の形で書きます。

<svg viewBox="0 0 580 194" role="img" aria-label="class クラス名 { 中身 } という class の書き方の図">
<g style="stroke-width: 1.5">
<rect x="1" y="26" width="80" height="40" rx="10" style="fill: var(--color-panel); stroke: var(--color-accent)" />
<rect x="95" y="26" width="130" height="40" rx="10" style="fill: var(--color-panel); stroke: var(--color-spark)" />
<rect x="239" y="26" width="44" height="40" rx="10" style="fill: var(--color-panel); stroke: var(--color-accent)" />
<rect x="41" y="82" width="200" height="40" rx="10" style="fill: none; stroke: var(--color-muted)" stroke-dasharray="5 4" />
<rect x="1" y="138" width="44" height="40" rx="10" style="fill: var(--color-panel); stroke: var(--color-accent)" />
</g>
<g style="font: 700 16px var(--font-mono); fill: var(--color-text); text-anchor: middle">
<text x="41" y="52">class</text>
<text x="160" y="52">クラス名</text>
<text x="261" y="52">{</text>
<text x="141" y="108" style="font-family: var(--font-sans); font-weight: 500; fill: var(--color-muted)">ここに中身</text>
<text x="23" y="164">&#125;</text>
</g>
<g style="font: 13px var(--font-sans); fill: var(--color-muted); text-anchor: middle">
<text x="41" y="16">クラスの合図</text>
<text x="160" y="16">クラスの名前</text>
<text x="261" y="16">ここから</text>
</g>
<g style="font: 13px var(--font-sans); fill: var(--color-muted)">
<text x="257" y="107">データや動きなど</text>
<text x="61" y="163">ここまで</text>
</g>
</svg>

`class`のあとにクラスの名前を書いて、`{ }`の中に中身を書きます。名前は、先頭を大文字にします。ここでは、カウンターのクラス`Counter`を、少しずつ作っていきます。

## 空のクラスから、オブジェクトを作ろう

まずは、中身が空のクラスです。

```kururi
class Counter {
}

function main() {
    var counter: Counter = new Counter()
}
```

クラスは設計図なので、書いただけでは、何も作られません。家の設計図を描いただけでは、住めないのと同じです。設計図から実際のオブジェクトを作るのが、`new`です。

`new Counter()`と書くと、`Counter`のオブジェクトができて、変数`counter`に入ります。クラスも、変数の型として使えます。実行しても、くるりんは何も話しません。まだ、中身がないからです。

<div class="eval" aria-label="new Counter() を評価すると、Counter のオブジェクトになる">
<span>new Counter()</span><i>→</i><span>Counter のオブジェクト</span>
<small>new も式です。評価すると、新しいオブジェクトができあがります。</small>
</div>

## fields で、データを持たせよう

オブジェクトが持つデータを、<strong>フィールド</strong>と呼びます。フィールドは、`fields { }`の中に書きます。

<svg viewBox="0 0 580 194" role="img" aria-label="fields { public 名前: 型 = 初期値 } という fields の書き方の図">
<g style="stroke-width: 1.5">
<rect x="1" y="26" width="100" height="40" rx="10" style="fill: var(--color-panel); stroke: var(--color-accent)" />
<rect x="115" y="26" width="44" height="40" rx="10" style="fill: var(--color-panel); stroke: var(--color-accent)" />
<rect x="41" y="82" width="330" height="40" rx="10" style="fill: none; stroke: var(--color-muted)" stroke-dasharray="5 4" />
<rect x="1" y="138" width="44" height="40" rx="10" style="fill: var(--color-panel); stroke: var(--color-accent)" />
</g>
<g style="font: 700 16px var(--font-mono); fill: var(--color-text); text-anchor: middle">
<text x="51" y="52">fields</text>
<text x="137" y="52">{</text>
<text x="206" y="108" style="font-family: var(--font-sans); font-weight: 500; fill: var(--color-muted)">public 名前: 型 = 初期値</text>
<text x="23" y="164">&#125;</text>
</g>
<g style="font: 13px var(--font-sans); fill: var(--color-muted); text-anchor: middle">
<text x="51" y="16">データの合図</text>
<text x="137" y="16">ここから</text>
</g>
<g style="font: 13px var(--font-sans); fill: var(--color-muted)">
<text x="387" y="107">フィールドを並べる</text>
<text x="61" y="163">ここまで</text>
</g>
</svg>

書き方は、変数を作るときとほぼ同じです。`public`は、クラスの外から使えるという印です。くわしくは、6-2で見ます。

```kururi-diff
class Counter {
    fields {
        public count: int = 0
    }
}

function main() {
    var counter: Counter = new Counter()
    print(counter.count)
}
```

<div class="chat" role="img" aria-label="くるりんが、0、と話している">
<p class="k">0</p>
</div>

`counter.count`のように、オブジェクトの名前のあとに`.`とフィールドの名前を書くと、そのオブジェクトのフィールドを取り出せます。`new`で作った直後は、初期値の`0`です。

## method で、動きを持たせよう

オブジェクトができること、つまり動きを、<strong>メソッド</strong>と呼びます。書き方は、関数と同じです。前に、`public method`を付けます。

<svg viewBox="0 0 580 194" role="img" aria-label="public method 名前() { 動き } という method の書き方の図">
<g style="stroke-width: 1.5">
<rect x="1" y="26" width="150" height="40" rx="10" style="fill: var(--color-panel); stroke: var(--color-accent)" />
<rect x="165" y="26" width="100" height="40" rx="10" style="fill: var(--color-panel); stroke: var(--color-spark)" />
<rect x="279" y="26" width="44" height="40" rx="10" style="fill: var(--color-panel); stroke: var(--color-accent)" />
<rect x="41" y="82" width="200" height="40" rx="10" style="fill: none; stroke: var(--color-muted)" stroke-dasharray="5 4" />
<rect x="1" y="138" width="44" height="40" rx="10" style="fill: var(--color-panel); stroke: var(--color-accent)" />
</g>
<g style="font: 700 16px var(--font-mono); fill: var(--color-text); text-anchor: middle">
<text x="76" y="52">public method</text>
<text x="215" y="52">名前()</text>
<text x="301" y="52">{</text>
<text x="141" y="108" style="font-family: var(--font-sans); font-weight: 500; fill: var(--color-muted)">ここに動き</text>
<text x="23" y="164">&#125;</text>
</g>
<g style="font: 13px var(--font-sans); fill: var(--color-muted); text-anchor: middle">
<text x="76" y="16">動きの合図</text>
<text x="215" y="16">動きの名前</text>
<text x="301" y="16">ここから</text>
</g>
<g style="font: 13px var(--font-sans); fill: var(--color-muted)">
<text x="257" y="107">呼ばれたときの処理</text>
<text x="61" y="163">ここまで</text>
</g>
</svg>

```kururi-diff
class Counter {
    fields {
        public count: int = 0
    }

    public method up() {
        self.count += 1
    }

    public method show() {
        print("いまの数は${self.count}")
    }
}

function main() {
    var counter: Counter = new Counter()
    counter.up()
    counter.up()
    counter.show()
}
```

<div class="chat" role="img" aria-label="くるりんが、いまの数は2、と話している">
<p class="k">いまの数は2</p>
</div>

メソッドは、`counter.up()`のように、オブジェクトの名前のあとに`.`とメソッドの名前を書いて、呼び出します。

メソッドの中の`self`は、そのオブジェクト自身を指します。`self.count`は、「このオブジェクトの`count`」です。

## constructor で、作るときの手順を決めよう

これまでは、`count`が、いつも`0`から始まりました。作るときに、最初の数を決められたら便利です。そのための手順が、<strong>constructor</strong>です。`new`でオブジェクトを作るときに、最初に実行されます。

<svg viewBox="0 0 580 194" role="img" aria-label="constructor(引数) { 手順 } という constructor の書き方の図">
<g style="stroke-width: 1.5">
<rect x="1" y="26" width="130" height="40" rx="10" style="fill: var(--color-panel); stroke: var(--color-accent)" />
<rect x="145" y="26" width="100" height="40" rx="10" style="fill: var(--color-panel); stroke: var(--color-success)" />
<rect x="259" y="26" width="44" height="40" rx="10" style="fill: var(--color-panel); stroke: var(--color-accent)" />
<rect x="41" y="82" width="200" height="40" rx="10" style="fill: none; stroke: var(--color-muted)" stroke-dasharray="5 4" />
<rect x="1" y="138" width="44" height="40" rx="10" style="fill: var(--color-panel); stroke: var(--color-accent)" />
</g>
<g style="font: 700 16px var(--font-mono); fill: var(--color-text); text-anchor: middle">
<text x="66" y="52">constructor</text>
<text x="195" y="52">(引数)</text>
<text x="281" y="52">{</text>
<text x="141" y="108" style="font-family: var(--font-sans); font-weight: 500; fill: var(--color-muted)">ここに手順</text>
<text x="23" y="164">&#125;</text>
</g>
<g style="font: 13px var(--font-sans); fill: var(--color-muted); text-anchor: middle">
<text x="66" y="16">作るときの合図</text>
<text x="195" y="16">受け取る値</text>
<text x="281" y="16">ここから</text>
</g>
<g style="font: 13px var(--font-sans); fill: var(--color-muted)">
<text x="257" y="107">new で作るときの処理</text>
<text x="61" y="163">ここまで</text>
</g>
</svg>

```kururi-diff
class Counter {
    fields {
        public count: int = 0
    }

    constructor(start: int) {
        self.count = start
    }

    public method up() {
        self.count += 1
    }

    public method show() {
        print("いまの数は${self.count}")
    }
}

function main() {
    var counter: Counter = new Counter(10)
    counter.up()
    counter.up()
    counter.show()
}
```

<div class="chat" role="img" aria-label="くるりんが、いまの数は12、と話している">
<p class="k">いまの数は12</p>
</div>

`new Counter(10)`の`10`が、`constructor`の引数`start`に入ります。`self.count = start`で、`count`が`10`になるので、2回`up`した答えは`12`です。`constructor`には、戻り値も、`public`も`private`も付けません。

## クラスの3つの部分

ここまでで、クラスの3つの部分が出そろいました。クラスは設計図で、オブジェクトは、その設計図から作った、実際に動くものです。名前は`UpperCamelCase`で、先頭を大文字にします。

<figure class="diagram">
<svg viewBox="0 0 560 250" role="img" aria-label="Counter クラスの、fields、constructor、method の、3つの部分を示す図">
<rect x="10" y="10" width="360" height="230" rx="14" style="fill: var(--color-editor); stroke: var(--color-line)" />
<text x="28" y="38" style="font: 700 15px var(--font-mono); fill: var(--color-code)"><tspan style="fill: var(--color-code-keyword)">class</tspan> Counter</text>
<rect x="28" y="54" width="324" height="50" rx="8" style="fill: color-mix(in srgb, var(--color-accent) 16%, transparent)" />
<text x="44" y="84" style="font: 14px var(--font-mono); fill: var(--color-code)">fields: count</text>
<rect x="28" y="112" width="324" height="50" rx="8" style="fill: color-mix(in srgb, var(--color-spark) 22%, transparent)" />
<text x="44" y="142" style="font: 14px var(--font-mono); fill: var(--color-code)">constructor: 作るときの手順</text>
<rect x="28" y="170" width="324" height="52" rx="8" style="fill: color-mix(in srgb, var(--color-success) 18%, transparent)" />
<text x="44" y="200" style="font: 14px var(--font-mono); fill: var(--color-code)">method: up、show</text>
<g style="font: 700 14px var(--font-sans)">
<text x="390" y="84" style="fill: var(--color-accent)">フィールド</text><text x="390" y="142" style="fill: var(--color-spark)">コンストラクタ</text><text x="390" y="200" style="fill: var(--color-success)">メソッド</text>
</g>
<g style="font: 12px var(--font-sans); fill: var(--color-muted)">
<text x="390" y="102">持っているデータ</text><text x="390" y="160">new で作るときの手順</text><text x="390" y="218">できること（動き）</text>
</g>
</svg>
<figcaption>クラスは3つの部分でできています。同じ色の部分どうしが対応しています。</figcaption>
</figure>

フィールドとメソッドの前には、`public`か`private`を必ず書きます。これは「そのクラスの外から使ってよいか」を決める印です。

| 印 | 意味 |
|---|---|
| `public` | クラスの外（`main`など）からも使える |
| `private` | そのクラスの中だけで使える |

この章では、`main`から使うものに`public`を付けています。どちらを付けるかは次の章（6-2）でくわしく学ぶので、今は「必ずどちらかを書く」ことだけ覚えてください。書き忘れると、エラーが出ます。迷ったら`private`にします。

## メソッドも、値を返せる

メソッドも、関数と同じ書き方で値を返せます。

```kururi
class Counter {
    fields {
        public count: int = 0
    }

    public method next_value() -> int {
        self.count += 1
        return self.count
    }
}

function main() {
    var counter: Counter = new Counter()
    print(counter.next_value())
    print(counter.next_value())
}
```

<div class="chat" role="img" aria-label="くるりんが、1、2、と話している">
<p class="k">1</p>
<p class="k">2</p>
</div>

<div class="fresh-start">
<p>ここから、新しいプログラムです。</p>
<button type="button" data-fresh-start>横のプレイグラウンドを、空の main にする</button>
</div>

## self. を付け忘れてみよう

メソッドの中で、`self.`をわざと付け忘れてみます。

```kururi-error K0201
class Counter {
    fields {
        public count: int = 0
    }

    public method up() {
        count += 1
    }
}

function main() {
}
```

<div class="say">

`count`だけだと、「どこの`count`？」って迷っちゃう。このオブジェクトの`count`は、`self.count`って書いてね。

</div>

## まとめ

- クラスは、データ（`fields`）と手順（`method`）をひとまとめにした設計図です。
- `constructor`は、`new`で作るときの手順です。`self`は、そのオブジェクト自身を指します。
- クラスから作ったオブジェクトにも、型があります。

<div class="fresh-start">
<p>ここから、新しいプログラムです。</p>
<button type="button" data-fresh-start>横のプレイグラウンドを、空の main にする</button>
</div>

## 練習

1. `name`と`say_hello`メソッドを持つ`Robot`クラスを作ってください。
2. 作ったクラスから`new`でオブジェクトを作り、`say_hello`を呼んでください。
3. `Counter`に`reset`メソッドを足して、`count`を`0`に戻してください。

<details>
<summary>答えの例</summary>

1つ目と、2つ目です。

```kururi
class Robot {
    fields {
        public name: string = "ロボ"
    }

    public method say_hello() {
        print("ぼくは、${self.name}だよ")
    }
}

function main() {
    var robot: Robot = new Robot()
    robot.say_hello()
}
```

3つ目です。

```kururi
class Counter {
    fields {
        public count: int = 5
    }

    public method reset() {
        self.count = 0
    }
}

function main() {
    var counter: Counter = new Counter()
    counter.reset()
    print(counter.count)
}
```

</details>

## つぎへ

`public`を付けると、だれでも`counter.count = 100`のように書き換えられます。勝手に書き換えられては困るとき、どうすればよいのでしょう。
