---
title: プログラムは文の並び
part: 1
partTitle: 文と式
chapter: 2
summary: 書いた順に、上から実行される。1行が1つの文になる。
concept: 文と実行の順番
goal: 文が上から順に実行されることを説明できる。
needs: 1-1 最初のプログラム
kind: 式文
words:
  - "文"
  - "コメント"
---

<div class="say">

ぼくは、書いてある順番に、一つずつ話すよ。順番を入れ替えたら、どうなるかな？

</div>

## プログラムは、書いた順に動く

手順には、順番があります。朝の支度で、家を出たあとに顔を洗うと書いてあったら、困ります。

プログラムも、書いた順番に、上から動きます。このルールを知らないと、書いたものがどう動くか、予想できません。

<figure class="diagram">
<svg viewBox="0 0 580 170" role="img" aria-label="朝の支度を、顔を洗う、服を着る、家を出る、の順に並べると正しく、家を出てから顔を洗う順だと困ることを比べた図">
<g style="font: 700 14px var(--font-sans)">
<text x="1" y="16" style="fill: var(--color-accent)">この順番なら、ちゃんと出かけられる</text>
<text x="1" y="104" style="fill: var(--color-danger)">順番が違うと、困る</text>
</g>
<g style="stroke-width: 1.5">
<rect x="1" y="26" width="170" height="40" rx="10" style="fill: var(--color-panel); stroke: var(--color-accent)" />
<rect x="205" y="26" width="170" height="40" rx="10" style="fill: var(--color-panel); stroke: var(--color-accent)" />
<rect x="409" y="26" width="170" height="40" rx="10" style="fill: var(--color-panel); stroke: var(--color-accent)" />
<rect x="1" y="114" width="170" height="40" rx="10" style="fill: var(--color-panel); stroke: var(--color-danger)" />
<rect x="205" y="114" width="170" height="40" rx="10" style="fill: var(--color-panel); stroke: var(--color-danger)" />
<rect x="409" y="114" width="170" height="40" rx="10" style="fill: color-mix(in srgb, var(--color-danger) 10%, var(--color-panel)); stroke: var(--color-danger)" />
</g>
<g style="fill: none; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round">
<path d="M177 46 H199 M193 40 L199 46 L193 52" style="stroke: var(--color-accent)" />
<path d="M381 46 H403 M397 40 L403 46 L397 52" style="stroke: var(--color-accent)" />
<path d="M177 134 H199 M193 128 L199 134 L193 140" style="stroke: var(--color-danger)" />
<path d="M381 134 H403 M397 128 L403 134 L397 140" style="stroke: var(--color-danger)" />
</g>
<g style="font: 15px var(--font-sans); fill: var(--color-ink)" text-anchor="middle">
<text x="86" y="51">① 顔を洗う</text>
<text x="290" y="51">② 服を着る</text>
<text x="494" y="51">③ 家を出る</text>
<text x="86" y="139">① 家を出る</text>
<text x="290" y="139">② 服を着る</text>
<text x="494" y="139">③ 顔を洗う…？</text>
</g>
</svg>
<figcaption>プログラムも同じで、書いた順番がそのまま、動く順番になります。</figcaption>
</figure>

## 3つの言葉を話させてみよう

次のコードを書き写して、実行してみてください。

```kururi
function main() {
    print("おはよう")
    print("今日もがんばろう")
    print("いってらっしゃい")
}
```

くるりんが、書いた順に1つずつ話します。

<div class="chat" role="img" aria-label="くるりんが、おはよう、今日もがんばろう、いってらっしゃい、の順に話している">
<p class="k">おはよう</p>
<p class="k">今日もがんばろう</p>
<p class="k">いってらっしゃい</p>
</div>

## 文は1行に1つ書く

`print(...)`の1行は、<strong>文</strong>です。文は1行に1つ書き、改行が文の終わりの印になります。

`main`の`{ }`の中には、文を何行でも並べられます。プログラムは、上から下へ、1つずつ文を実行します。

<figure class="diagram">
<svg viewBox="0 0 560 192" role="img" aria-label="3つの文が、上から順に実行され、同じ色の吹き出しで、くるりんが順番に話す図">
<rect x="10" y="10" width="330" height="172" rx="12" style="fill: var(--color-editor); stroke: var(--color-line)" />
<g style="stroke: none"><rect x="22" y="24" width="306" height="40" rx="8" style="fill: color-mix(in srgb, var(--color-accent) 18%, transparent)" /><rect x="22" y="76" width="306" height="40" rx="8" style="fill: color-mix(in srgb, var(--color-spark) 18%, transparent)" /><rect x="22" y="128" width="306" height="40" rx="8" style="fill: color-mix(in srgb, var(--color-success) 18%, transparent)" /></g>
<g style="font: 14px var(--font-mono); fill: var(--color-code)"><text x="70" y="49"><tspan style="fill: var(--color-code-func)">print</tspan>(<tspan style="fill: var(--color-code-string)">"おはよう"</tspan>)</text><text x="70" y="101"><tspan style="fill: var(--color-code-func)">print</tspan>(<tspan style="fill: var(--color-code-string)">"今日もがんばろう"</tspan>)</text><text x="70" y="153"><tspan style="fill: var(--color-code-func)">print</tspan>(<tspan style="fill: var(--color-code-string)">"いってらっしゃい"</tspan>)</text></g>
<g style="fill: none; stroke: var(--color-muted); stroke-width: 1.6; stroke-linecap: round"><path d="M44 58 V82 M39 77 L44 83 L49 77" /><path d="M44 110 V134 M39 129 L44 135 L49 129" /></g>
<g style="stroke: none"><circle cx="44" cy="44" r="12" style="fill: var(--color-accent)" /><text x="44" y="49" text-anchor="middle" style="fill: #fff; font: 700 13px var(--font-sans)">1</text><circle cx="44" cy="96" r="12" style="fill: var(--color-spark)" /><text x="44" y="101" text-anchor="middle" style="fill: #fff; font: 700 13px var(--font-sans)">2</text><circle cx="44" cy="148" r="12" style="fill: var(--color-success)" /><text x="44" y="153" text-anchor="middle" style="fill: #fff; font: 700 13px var(--font-sans)">3</text></g>
<g style="fill: none; stroke-width: 1.8; stroke-dasharray: 4 4"><path d="M346 44 H380" style="stroke: var(--color-accent)" /><path d="M346 96 H380" style="stroke: var(--color-spark)" /><path d="M346 148 H380" style="stroke: var(--color-success)" /></g>
<g style="stroke-width: 1.4"><rect x="386" y="27" width="160" height="34" rx="16" style="fill: color-mix(in srgb, var(--color-accent) 18%, var(--color-panel)); stroke: var(--color-accent)" /><text x="466" y="49" text-anchor="middle" style="font: 13px var(--font-sans); fill: var(--color-ink)">おはよう</text><rect x="386" y="79" width="160" height="34" rx="16" style="fill: color-mix(in srgb, var(--color-spark) 18%, var(--color-panel)); stroke: var(--color-spark)" /><text x="466" y="101" text-anchor="middle" style="font: 13px var(--font-sans); fill: var(--color-ink)">今日もがんばろう</text><rect x="386" y="131" width="160" height="34" rx="16" style="fill: color-mix(in srgb, var(--color-success) 18%, var(--color-panel)); stroke: var(--color-success)" /><text x="466" y="153" text-anchor="middle" style="font: 13px var(--font-sans); fill: var(--color-ink)">いってらっしゃい</text></g>
</svg>
<figcaption>書いた順に、1、2、3と実行されます。同じ色の文と吹き出しが対応しています。</figcaption>
</figure>

## 順番を入れ替えてみよう

さっきのコードは、「おはよう」「今日もがんばろう」「いってらっしゃい」の順に書きました。この3行の順番を、入れ替えてみましょう。「いってらっしゃい」を一番上に、「おはよう」を一番下に書きます。

```kururi-diff
function main() {
    print("いってらっしゃい")
    print("今日もがんばろう")
    print("おはよう")
}
```

実行すると、くるりんは、次のように話します。

<div class="chat" role="img" aria-label="くるりんが、いってらっしゃい、今日もがんばろう、おはよう、の順に話している">
<p class="k">いってらっしゃい</p>
<p class="k">今日もがんばろう</p>
<p class="k">おはよう</p>
</div>

書いてある言葉は、さっきと同じです。でも、書いた順番が変わったので、話す順番も変わりました。プログラムは、上から順に実行するだけで、「こう話したほうが自然だな」と考えて並べ替えたりはしません。順番は、書く人が決めます。

<div class="say">

朝に「いってらっしゃい」から始めたら、ちょっと変だよね。順番は、書く人の大事な仕事だよ。

</div>

## コメントでメモを残そう

プログラムが長くなってくると、「ここは何をしている部分だったかな」と、あとで分からなくなることがあります。そんなときのために、プログラムの中に、人間用のメモを残せます。このメモを、<strong>コメント</strong>と呼びます。

コメントは、`//`から書き始めます。`//`から、その行の終わりまでが、コメントになります。

```kururi-diff
function main() {
    // あいさつの順番を決める
    print("おはよう")
    print("いってらっしゃい")
}
```

コメントは、くるりんには、実行されません。このコードを実行すると、話すのは、次の2つだけです。

<div class="chat" role="img" aria-label="くるりんが、おはよう、いってらっしゃい、の2つだけを話している">
<p class="k">おはよう</p>
<p class="k">いってらっしゃい</p>
</div>

<figure class="diagram">
<svg viewBox="0 0 560 150" role="img" aria-label="コメントの行は実行されず、print の2行だけが実行されて、くるりんが話す図">
<rect x="10" y="10" width="330" height="130" rx="12" style="fill: var(--color-editor); stroke: var(--color-line)" />
<g style="stroke: none"><rect x="22" y="24" width="306" height="32" rx="8" style="fill: color-mix(in srgb, var(--color-muted) 16%, transparent)" /><rect x="22" y="64" width="306" height="32" rx="8" style="fill: color-mix(in srgb, var(--color-accent) 18%, transparent)" /><rect x="22" y="104" width="306" height="32" rx="8" style="fill: color-mix(in srgb, var(--color-success) 18%, transparent)" /></g>
<g style="font: 14px var(--font-mono)"><text x="36" y="45" style="fill: var(--color-muted)">// あいさつの順番を決める</text><text x="36" y="85" style="fill: var(--color-code)"><tspan style="fill: var(--color-code-func)">print</tspan>(<tspan style="fill: var(--color-code-string)">"おはよう"</tspan>)</text><text x="36" y="125" style="fill: var(--color-code)"><tspan style="fill: var(--color-code-func)">print</tspan>(<tspan style="fill: var(--color-code-string)">"いってらっしゃい"</tspan>)</text></g>
<g style="fill: none; stroke-width: 1.8; stroke-dasharray: 4 4"><path d="M346 40 H380" style="stroke: var(--color-muted)" /><path d="M346 80 H380" style="stroke: var(--color-accent)" /><path d="M346 120 H380" style="stroke: var(--color-success)" /></g>
<g style="stroke-width: 1.4"><rect x="386" y="23" width="160" height="34" rx="8" style="fill: none; stroke: var(--color-muted); stroke-dasharray: 4 3" /><text x="466" y="45" text-anchor="middle" style="font: 13px var(--font-sans); fill: var(--color-muted)">実行されない（メモ）</text><rect x="386" y="63" width="160" height="34" rx="16" style="fill: color-mix(in srgb, var(--color-accent) 18%, var(--color-panel)); stroke: var(--color-accent)" /><text x="466" y="85" text-anchor="middle" style="font: 13px var(--font-sans); fill: var(--color-ink)">おはよう</text><rect x="386" y="103" width="160" height="34" rx="16" style="fill: color-mix(in srgb, var(--color-success) 18%, var(--color-panel)); stroke: var(--color-success)" /><text x="466" y="125" text-anchor="middle" style="font: 13px var(--font-sans); fill: var(--color-ink)">いってらっしゃい</text></g>
</svg>
<figcaption>コメントの行は、飛ばされます。print の行だけが、順番に実行されます。</figcaption>
</figure>

コメントは、自分が読み返すときや、ほかの人に見せるときの、道しるべになります。

プログラマーの間には、「明日の自分は、他人だと思って書こう」という言葉があります。自分で書いたプログラムでも、何日かたつと、「なんでこう書いたんだっけ」と、分からなくなるものです。今日の自分が、明日の自分に向けて、コメントで一言残しておくと、あとで助かります。

<div class="say">

ぼくも、昨日の自分が何を話したか、ときどき忘れちゃうんだ。メモは大事だよ。

</div>

<div class="fresh-start">
<p>ここから、新しいプログラムです。</p>
<button type="button" data-fresh-start>横のプレイグラウンドを、空の main にする</button>
</div>

## 1行に2つ書いてみよう

1つの文は1行に書きます。2つの文を、同じ行に書くと、どうなるでしょうか。

```kururi-error K0101
function main() {
    print("おはよう") print("いってらっしゃい")
}
```

<div class="say">

ここには改行が必要です、って教えてくれたね。1行に1つの文、がルールだよ。

</div>

カードには、改行が必要な場所に`print`があった、と書かれています。「直し方」には、1行に書く文は1つだけで、続きは次の行に書く、とあります。文と文のあいだには、改行が要ります。

## まとめ

- プログラムは文の並びで、上から順に実行されます。
- 文は1行に1つ書きます。改行が文の終わりです。

<div class="fresh-start">
<p>ここから、新しいプログラムです。</p>
<button type="button" data-fresh-start>横のプレイグラウンドを、空の main にする</button>
</div>

## 練習

1. 自己紹介を、3行のくるりんの言葉にしてください。
2. 次のコードを実行する前に、くるりんが話す順番を予想してください。

   ```kururi
   function main() {
       print("3")
       print("1")
       print("2")
   }
   ```

3. 2行を、1行にまとめて書き、エラーを読んでください。

<details>
<summary>答えの例</summary>

2つ目は、書いた順に、3、1、2と話します。小さい順や大きい順への並べ替えは、勝手にされません。

1つ目の例です。

```kururi
function main() {
    print("はじめまして")
    print("わたしは、さくらです")
    print("よろしくお願いします")
}
```

</details>

## つぎへ

ここまでの`print`は、決まった言葉を話すだけでした。計算の結果を話させるには、どうすればよいでしょう。次は、式を見ます。
