---
title: while
part: 4
partTitle: 条件で決める
chapter: 3
summary: 条件が成り立つあいだ繰り返す。終わらせ方も考える。
concept: 条件の繰り返しと break
goal: while で、回数が決まっていない繰り返しを書ける。
needs: 4-2 if
kind: ブロック文、ジャンプ文
words:
  - "while"
  - "break"
  - "continue"
  - "終わらない繰り返し"
---

<div class="say">

条件が成り立つあいだ、ずっと。これがぼくのいちばん得意な繰り返しだよ。終わらせ方も、一緒に考えようね！

</div>

## 回数が分からないときも、繰り返したい

3、2、1、発射！とカウントダウンさせたいとします。`for i 3 times`でもできそうです。では、数える回数が前もって分からないときは。

例えば、正しい合言葉が入力されるまで聞き続ける場合です。何回で終わるかは、答えが出るまで分かりません。

こういうときは、条件が成り立つあいだ繰り返す仕組みが要ります。

## while の書き方

条件が成り立つあいだ繰り返すには、<strong>while</strong>を使います。次の形で書きます。

<svg viewBox="0 0 580 194" role="img" aria-label="while 条件 { 処理 } という while の書き方の図">
<g style="stroke-width: 1.5">
<rect x="1" y="26" width="90" height="40" rx="10" style="fill: var(--color-panel); stroke: var(--color-accent)" />
<rect x="105" y="26" width="110" height="40" rx="10" style="fill: var(--color-panel); stroke: var(--color-spark)" />
<rect x="229" y="26" width="44" height="40" rx="10" style="fill: var(--color-panel); stroke: var(--color-accent)" />
<rect x="41" y="82" width="260" height="40" rx="10" style="fill: none; stroke: var(--color-muted)" stroke-dasharray="5 4" />
<rect x="1" y="138" width="44" height="40" rx="10" style="fill: var(--color-panel); stroke: var(--color-accent)" />
</g>
<g style="font: 700 16px var(--font-mono); fill: var(--color-text); text-anchor: middle">
<text x="46" y="52">while</text>
<text x="160" y="52">条件</text>
<text x="251" y="52">{</text>
<text x="171" y="108" style="font-family: var(--font-sans); font-weight: 500; fill: var(--color-muted)">ここに処理</text>
<text x="23" y="164">&#125;</text>
</g>
<g style="font: 13px var(--font-sans); fill: var(--color-muted); text-anchor: middle">
<text x="46" y="16">繰り返す合図</text>
<text x="160" y="16">true か false</text>
<text x="251" y="16">ここから</text>
</g>
<g style="font: 13px var(--font-sans); fill: var(--color-muted)">
<text x="317" y="107">true のあいだ、繰り返し実行</text>
<text x="61" y="163">ここまで</text>
</g>
</svg>

`while`のあとに条件を書いて、`{ }`の中に、繰り返したい処理を書きます。条件は、`count > 0`のように、`true`か`false`になる式です。

## カウントダウンしてみよう

```kururi
function main() {
    var count: int = 3
    while count > 0 {
        print(count)
        count -= 1
    }
    print("発射！")
}
```

<div class="chat" role="img" aria-label="くるりんが、3、2、1、発射！、と話している">
<p class="k">3</p>
<p class="k">2</p>
<p class="k">1</p>
<p class="k">発射！</p>
</div>

## while は、条件が true のあいだ繰り返す

`while 条件 { ... }`は、条件が`true`のあいだ、`{ }`の中を繰り返します。条件は1周ごとに調べ直します。

<figure class="diagram">
<svg viewBox="0 0 560 210" role="img" aria-label="条件を調べて、true なら本体を実行して、また条件に戻る。false になったら、ループを出る図">
<defs><marker id="ah3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" style="fill: var(--color-muted)" /></marker></defs>
<g style="fill: var(--color-panel); stroke: var(--color-accent); stroke-width: 1.6"><rect x="30" y="76" width="150" height="48" rx="24" /></g>
<g style="fill: color-mix(in srgb, var(--color-spark) 22%, var(--color-panel)); stroke: var(--color-spark); stroke-width: 1.6"><rect x="260" y="76" width="170" height="48" rx="12" /></g>
<g style="fill: var(--color-panel); stroke: var(--color-success); stroke-width: 1.6"><rect x="30" y="156" width="150" height="40" rx="20" /></g>
<g style="font: 700 14px var(--font-mono); fill: var(--color-ink)" text-anchor="middle"><text x="105" y="105">count > 0</text><text x="345" y="105">{ ... を実行 }</text></g>
<g style="font: 700 14px var(--font-sans); fill: var(--color-ink)" text-anchor="middle"><text x="105" y="181">ループを出る</text></g>
<g style="fill: none; stroke: var(--color-muted); stroke-width: 1.6"><path d="M182 100 H256" marker-end="url(#ah3)" /><path d="M345 74 C345 30 105 30 105 72" marker-end="url(#ah3)" /><path d="M105 126 V152" marker-end="url(#ah3)" /></g>
<g style="font: 12px var(--font-sans); fill: var(--color-muted)"><text x="204" y="94">true</text><text x="114" y="144">false</text><text x="190" y="30">また、条件を調べる</text></g>
</svg>
<figcaption>条件が<code>false</code>になるまで、調べて、実行して、また調べます。</figcaption>
</figure>

条件がいつか`false`になるようにしておかなければなりません。この例では、`count -= 1`で`count`が少しずつ減り、いずれ`0`になります。

## 繰り返しから抜けたり、飛ばしたりしよう

繰り返しの途中で抜けたいときは、`break`を使います。`break`は、その場で繰り返し全体を終えます。

```kururi
function main() {
    while true {
        print("合言葉は？")
        var word: string = input()
        if word == "くるくる" {
            break
        }
        print("違うよ")
    }
    print("あたり！")
}
```

<div class="chat" role="img" aria-label="くるりんが合言葉を聞き、違うと答えると、違うよ、と返し、くるくると答えると、あたり、と返す">
<p class="k">合言葉は？</p>
<p class="y">わからない</p>
<p class="k">違うよ</p>
<p class="k">合言葉は？</p>
<p class="y">くるくる</p>
<p class="k">あたり！</p>
</div>

`while true`は、条件がいつも`true`なので、自分では終わりません。`break`で抜け道を作ります。

`continue`は、今回の1周だけを終えて次の周に進みます。

```kururi
function main() {
    var n: int = 0
    while n < 5 {
        n += 1
        if n == 3 {
            continue
        }
        print(n)
    }
}
```

くるりんは、1、2、4、5と話します。3は飛ばされます。

<div class="fresh-start">
<p>ここから、新しいプログラムです。</p>
<button type="button" data-fresh-start>横のプレイグラウンドを、空の main にする</button>
</div>

## 減らす行を書き忘れてみよう

`count`を減らす行を、書き忘れてみます。

```kururi-warning K0606
function main() {
    var count: int = 3
    while count > 0 {
        print(count)
    }
}
```

これはエラーではなく警告です。動かすと`3`を話し続けて、終わりません。プレイグラウンドでは、10秒たつと止まります。

<div class="say">

条件に使っている`count`が、繰り返しの中で変わっていないよ、と先に教えてあげるね。`while true`なのに`break`も`return`もないときも、警告するんだ。

</div>

## まとめ

- `while 条件 { ... }`は、条件が`true`のあいだ繰り返します。
- 繰り返しの中で、条件をいつか`false`にしてください。忘れると<strong>終わらない繰り返し</strong>になります。
- `break`は繰り返しを抜け、`continue`は今回の周だけを終えます。

<div class="fresh-start">
<p>ここから、新しいプログラムです。</p>
<button type="button" data-fresh-start>横のプレイグラウンドを、空の main にする</button>
</div>

## 練習

1. `count`を`5`から`1`まで数えて、最後に「おしまい！」と話させてください。
2. `n`を`1`から始めて2倍にしていき、`100`を超えたら止まるようにしてください。
3. 合言葉のプログラムを、自分の合言葉に変えてください。

<details>
<summary>答えの例</summary>

1つ目です。

```kururi
function main() {
    var count: int = 5
    while count > 0 {
        print(count)
        count -= 1
    }
    print("おしまい！")
}
```

2つ目です。

```kururi
function main() {
    var n: int = 1
    while n <= 100 {
        n *= 2
    }
    print(n)
}
```

くるりんは、128と話します。

</details>

## つぎへ

これで第4部は終わりです。ここまでは、`print`のように用意されている関数を使ってきました。自分で関数を作る方法は、第5部で見ていきます。
