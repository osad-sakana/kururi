---
title: 最初のプログラム
part: 1
partTitle: 文と式
chapter: 1
summary: くるりんにあいさつをさせて、プログラムが動くところをまず見る。
concept: プログラムと手順
goal: くるりんに好きな言葉を話させることができる。
words:
  - "プログラム"
  - "main"
  - "print"
  - "関数"
  - "文字列"
---

<div class="say">

はじめまして、くるりんです！　これから、プログラミングを一緒に始めよう。まずは、「どうしてプログラミングをするのか」から話すね。

</div>

## プログラミングって何だろう？

ゲーム、スマホのアプリ、電車の改札、電子レンジ。身のまわりの機械の多くは、コンピューターで動いています。でもコンピューターは、自分では何も考えません。<strong>人が書いた手順の通りに、そのまま動く</strong>だけです。

人同士なら、「カレーを作って」と頼めば、材料を買うことも、切る順番も、相手が考えて補ってくれます。コンピューターには、それができません。何を、どの順番でするのかを、一つひとつ、はっきり書いて渡す必要があります。この手順を書いたものが<strong>プログラム</strong>で、書くことが<strong>プログラミング</strong>です。

<figure class="diagram">
<svg viewBox="0 0 580 224" role="img" aria-label="人同士は「カレーを作って」だけで相手が考えて補ってくれるが、コンピューターは書いた手順の通りにしか動かないことを比べた図">
<g style="font: 700 14px var(--font-sans)">
<text x="1" y="16" style="fill: var(--color-accent)">人同士</text>
<text x="1" y="134" style="fill: var(--color-spark)">コンピューター</text>
</g>
<g style="stroke-width: 1.5">
<rect x="1" y="28" width="170" height="76" rx="10" style="fill: var(--color-panel); stroke: var(--color-accent)" />
<rect x="205" y="28" width="170" height="76" rx="10" style="fill: color-mix(in srgb, var(--color-accent) 16%, transparent); stroke: var(--color-accent)" />
<rect x="409" y="28" width="170" height="76" rx="10" style="fill: var(--color-panel); stroke: var(--color-accent)" />
<rect x="1" y="146" width="170" height="76" rx="10" style="fill: var(--color-panel); stroke: var(--color-spark)" />
<rect x="205" y="146" width="170" height="76" rx="10" style="fill: color-mix(in srgb, var(--color-spark) 22%, transparent); stroke: var(--color-spark)" />
<rect x="409" y="146" width="170" height="76" rx="10" style="fill: var(--color-panel); stroke: var(--color-spark)" />
</g>
<g style="fill: none; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round">
<path d="M177 66 H199 M193 60 L199 66 L193 72" style="stroke: var(--color-accent)" />
<path d="M381 66 H403 M397 60 L403 66 L397 72" style="stroke: var(--color-accent)" />
<path d="M177 184 H199 M193 178 L199 184 L193 190" style="stroke: var(--color-spark)" />
<path d="M381 184 H403 M397 178 L403 184 L397 190" style="stroke: var(--color-spark)" />
</g>
<g style="stroke-width: 2; stroke-linecap: round; stroke-linejoin: round">
<circle cx="236" cy="55" r="9" style="fill: var(--color-panel); stroke: var(--color-accent)" />
<path d="M220 86 C220 58 252 58 252 86 Z" style="fill: var(--color-panel); stroke: var(--color-accent)" />
<path d="M236 163 V170" style="fill: none; stroke: var(--color-spark)" />
<circle cx="236" cy="160" r="3" style="fill: var(--color-spark); stroke: none" />
<rect x="220" y="170" width="32" height="24" rx="6" style="fill: var(--color-panel); stroke: var(--color-spark)" />
<circle cx="229" cy="180" r="3" style="fill: var(--color-spark); stroke: none" />
<circle cx="243" cy="180" r="3" style="fill: var(--color-spark); stroke: none" />
<path d="M229 187 H243" style="fill: none; stroke: var(--color-spark)" />
<rect x="224" y="198" width="24" height="14" rx="4" style="fill: var(--color-panel); stroke: var(--color-spark)" />
</g>
<g style="font: 15px var(--font-sans); fill: var(--color-ink)" text-anchor="middle">
<text x="86" y="72">「カレーを作って」</text>
<text x="314" y="60">相手が考えて</text>
<text x="314" y="82">補ってくれる</text>
<text x="494" y="72">カレーができる</text>
<text x="314" y="178">手順の通りに</text>
<text x="314" y="200">そのまま動く</text>
<text x="494" y="178">書いたことだけ</text>
<text x="494" y="200">が起きる</text>
</g>
<g style="font: 13px var(--font-mono); fill: var(--color-code)">
<text x="16" y="168">1. 玉ねぎを切る</text>
<text x="16" y="188">2. いためる</text>
<text x="16" y="208">3. 水を入れて煮る</text>
</g>
</svg>
<figcaption>人同士は、ざっくり頼んでも通じます。コンピューターは、書いた手順の通りにしか動きません。</figcaption>
</figure>

プログラミングができると、次のことができるようになります。

- 自分で考えたものを、コンピューターに作らせられます。ゲームでも、計算の道具でも、作れます。
- 毎日使うアプリが、どんなしくみで動いているのか、分かるようになります。
- 同じことをくり返す作業を、コンピューターに任せられます。

この教材では、書いたプログラムの通りに、くるりんが話します。まずは、くるりんに声を出させてみましょう。

## くるりんに話させてみよう

プログラムを動かす流れは、3 ステップです。

<figure class="diagram">
<svg viewBox="0 0 580 90" role="img" aria-label="コードを書く、実行ボタンを押す、くるりんが話す、という 3 つの流れを示す図">
<g style="stroke-width: 1.5">
<rect x="1" y="1" width="170" height="88" rx="10" style="fill: var(--color-editor); stroke: var(--color-line)" />
<rect x="205" y="1" width="170" height="88" rx="10" style="fill: var(--color-panel); stroke: var(--color-accent)" />
<rect x="409" y="1" width="170" height="88" rx="10" style="fill: color-mix(in srgb, var(--color-spark) 22%, transparent); stroke: var(--color-spark)" />
</g>
<g style="fill: none; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round">
<path d="M177 45 H199 M193 39 L199 45 L193 51" style="stroke: var(--color-accent)" />
<path d="M381 45 H403 M397 39 L403 45 L397 51" style="stroke: var(--color-accent)" />
</g>
<g style="font: 700 15px var(--font-sans); fill: var(--color-ink)" text-anchor="middle">
<text x="86" y="40">① コードを書く</text>
<text x="290" y="40">② 実行を押す</text>
<text x="494" y="40">③ くるりんが話す</text>
</g>
<g style="font: 12px var(--font-sans); fill: var(--color-muted)" text-anchor="middle">
<text x="86" y="62">右のプレイグラウンドで</text>
<text x="290" y="62">「実行」ボタンを押す</text>
<text x="494" y="62">吹き出しで言葉が出る</text>
</g>
</svg>
<figcaption>書く、押す、見る。この 3 つをくり返して、プログラミングを覚えていきます。</figcaption>
</figure>

右のプレイグラウンドを開いて、次のコードを書き写して、実行してみてください。コピーせず自分の手で書くほうが、覚えやすいです。

```kururi
function main() {
    print("こんにちは、くるりん！")
}
```

実行すると、くるりんが吹き出しで話します。

<div class="chat" role="img" aria-label="くるりんが「こんにちは、くるりん！」と話している">
<p class="k">こんにちは、くるりん！</p>
</div>

## プログラムの形を読んでみよう

さっきのプログラムは、2つの部分でできています。

<figure class="diagram">
<svg viewBox="0 0 580 160" role="img" aria-label="function main の行と閉じかっこが入口（青）、print の行が手順（だいだい色）であることを示す図">
<rect x="10" y="14" width="370" height="132" rx="12" style="fill: var(--color-editor); stroke: var(--color-line)" />
<g style="stroke: none">
<rect x="11" y="26" width="368" height="36" style="fill: color-mix(in srgb, var(--color-accent) 16%, transparent)" />
<rect x="11" y="62" width="368" height="36" style="fill: color-mix(in srgb, var(--color-spark) 22%, transparent)" />
<rect x="11" y="98" width="368" height="36" style="fill: color-mix(in srgb, var(--color-accent) 16%, transparent)" />
</g>
<polygon points="22,37 22,51 34,44" style="fill: var(--color-accent)" />
<g style="font: 15px var(--font-mono); fill: var(--color-code)">
<text x="46" y="49"><tspan style="fill: var(--color-code-keyword)">function</tspan> main() {</text>
<text x="46" y="85">&#160;&#160;&#160;&#160;<tspan style="fill: var(--color-code-func)">print</tspan>(<tspan style="fill: var(--color-code-string)">"こんにちは、くるりん！"</tspan>)</text>
<text x="46" y="121">}</text>
</g>
<g style="fill: none; stroke-width: 2"><path d="M386 44 H414" style="stroke: var(--color-accent)" /><path d="M386 80 H414" style="stroke: var(--color-spark)" /><path d="M386 116 H414" style="stroke: var(--color-accent)" /></g>
<g style="font: 700 15px var(--font-sans)">
<text x="424" y="42" style="fill: var(--color-accent)">入口</text>
<text x="424" y="78" style="fill: var(--color-spark)">手順</text>
<text x="424" y="114" style="fill: var(--color-accent)">入口の終わり</text>
</g>
<g style="font: 12px var(--font-sans); fill: var(--color-muted)">
<text x="424" y="58">ここから実行が始まる</text>
<text x="424" y="94">くるりんに話させる</text>
</g>
</svg>
<figcaption>青い行が入口（<code>main</code>）で、だいだい色の行が、入口の中の手順です。</figcaption>
</figure>

- `function main() { ... }`は、プログラムの<strong>入口</strong>です。実行すると、ここから始まります。`{ }`の中に、してほしいことを書きます。
- `function main() { ... }`と書いただけでは、まだ何も動きません。`main`は「こういう手順がある」と教えておく宣言で、実行を始めるときに、Kururiが最初に呼びます。
- `print("こんにちは、くるりん！")`は、くるりんに言葉を話させる手順です。

`print`のように、名前の付いた手順のまとまりを<strong>関数</strong>と呼びます。`print(...)`と書くと、その手順が実行されます。これを、関数を呼び出す、と言います。

`"こんにちは、くるりん！"`のように、`"`で囲んだものは<strong>文字列</strong>です。`print`は、渡された文字列をくるりんに話させます。

## 言葉を変えてみよう

`"`で囲んだ文字列の中身を変えれば、くるりんの言葉が変わります。日本語でも、ほかの文字でも書けます。

```kururi
function main() {
    print("きょうは、いい天気だね")
}
```

`"`で囲むのが、大事な目印です。囲んであれば「ただの言葉」として、そのまま話します。囲むのを忘れると、プログラムの中の「名前」だと思われて、エラーになります。

<figure class="diagram">
<svg viewBox="0 0 580 130" role="img" aria-label="引用符で囲むとただの言葉として話し、囲まないと名前だと思われてエラーになることを比べた図">
<g style="stroke-width: 1.5">
<rect x="1" y="1" width="318" height="56" rx="10" style="fill: var(--color-editor); stroke: var(--color-line)" />
<rect x="361" y="1" width="218" height="56" rx="10" style="fill: color-mix(in srgb, var(--color-accent) 16%, transparent); stroke: var(--color-accent)" />
<rect x="1" y="73" width="318" height="56" rx="10" style="fill: var(--color-editor); stroke: var(--color-line)" />
<rect x="361" y="73" width="218" height="56" rx="10" style="fill: color-mix(in srgb, var(--color-danger) 14%, transparent); stroke: var(--color-danger)" />
</g>
<g style="fill: none; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round">
<path d="M325 29 H355 M349 23 L355 29 L349 35" style="stroke: var(--color-accent)" />
<path d="M325 101 H355 M349 95 L355 101 L349 107" style="stroke: var(--color-danger)" />
</g>
<g style="font: 14px var(--font-mono); fill: var(--color-code)">
<text x="16" y="34"><tspan style="fill: var(--color-code-func)">print</tspan>(<tspan style="fill: var(--color-code-string)">"きょうは、いい天気だね"</tspan>)</text>
<text x="16" y="106"><tspan style="fill: var(--color-code-func)">print</tspan>(きょうは、いい天気だね)</text>
</g>
<g style="font: 700 14px var(--font-sans)" text-anchor="middle">
<text x="470" y="34" style="fill: var(--color-accent)">ただの言葉として話す</text>
<text x="470" y="106" style="fill: var(--color-danger)">名前だと思われてエラー</text>
</g>
</svg>
<figcaption>文字列は、<code>"</code>で囲んで書きます。</figcaption>
</figure>

## エラーを読んでみよう

プログラムを書いていると、まちがえて動かないことが、よくあります。エラーは、そのときに出る知らせです。わざとかっこを閉じ忘れて、見てみましょう。

<div class="say">

エラーは、怒っているんじゃなくて、直し方を教えてくれているんだよ。

</div>

```kururi-error K0101
function main() {
    print("こんにちは"
}
```

エラーのカードには、次のことが書いてあります。

- 何が起きたか。ここでは、かっこが必要なのに改行があった、と書かれています。
- どこで起きたか。カードの右上と、コードの波線が示しています。
- どう直すか。カードの「直し方」に書かれています。

読み方が分かれば、エラーは怖くありません。`)`を足して直してみてください。

## まとめ

<div class="say">

やったね、最初のプログラムが動いた！　ぼくの声、ちゃんと聞こえたかな？

</div>

- プログラムは、コンピューターへの手順です。
- `function main() { ... }`が入口で、`{ }`の中に手順を書きます。
- `print("...")`は、くるりんに言葉を話させる関数の呼び出しです。

## 練習

1. くるりんに、自分の好きな言葉を話させてください。
2. `"`を1つ消して実行し、エラーのカードを読んでみてください。
3. `print`を`Print`に書き換えて実行し、どんなエラーになるか見てください。

<details>
<summary>答えの例</summary>

1つ目は、文字列の中身を変えるだけです。

```kururi
function main() {
    print("プログラミング、はじめました")
}
```

3つ目は、名前の大文字と小文字も区別されるので、`Print`という名前は宣言されていません、というエラーになります。

```kururi-error K0201
function main() {
    Print("こんにちは")
}
```

</details>

## つぎへ

`print`が1つだけだと、くるりんは一言しか話せません。何回も話させるには、どうすればよいでしょう。次は、プログラムが動く順番を見ます。
