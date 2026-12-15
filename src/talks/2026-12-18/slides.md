---
theme: ../theme
title: WorkQuest 技術発表
info: AIにどこまで作り切らせられるか
event: CREFIL 12月全社会
layout: section
---

# WorkQuest<br>技術発表

AIスクラッチ領域強化チーム

<!--
お疲れ様です、AIスクラッチ領域強化チームのAdwinです。

今日はWorkQuestの裏側、特にAIをどう使って作ったかについて話します。

概要程度の話になりますが、少しでもヒントになって、自分のワークフローに取り入れていただけると幸いです。
-->

---

# なぜ作ったのか

<div class="grid grid-cols-3 gap-6 mt-10">
  <div v-click class="pop node human !p-6 flex flex-col items-center gap-4">
    <mdi-fire class="text-6xl text-orange-400" />
    <div class="text-xl font-bold">モチベーション</div>
    <div class="flex items-center gap-1.5 text-xs">
      <span class="node !px-2 !py-1">業務の活動</span><mdi-arrow-right class="opacity-60" />
      <span class="node gate !px-2 !py-1">EXP</span><mdi-arrow-right class="opacity-60" />
      <mdi-gamepad-variant class="text-2xl" />
    </div>
    <div class="text-xs opacity-60">働くほどゲームが進む</div>
  </div>
  <div v-click class="pop node trigger !p-6 flex flex-col items-center gap-4">
    <mdi-chat-processing class="text-6xl text-sky-400" />
    <div class="text-xl font-bold">会話</div>
    <div class="flex items-center gap-1.5 text-xs">
      <mdi-gift class="text-2xl" /> プレゼント・ガチャ披露
    </div>
    <div class="text-xs opacity-60">チームを越えた会話が生まれる</div>
  </div>
  <div v-click class="pop node ai !p-6 flex flex-col items-center gap-4">
    <mdi-robot-happy class="text-6xl text-violet-400" />
    <div class="text-xl font-bold">AIの限界を試す</div>
    <div class="text-xs"><span class="text-2xl font-bold">98%+</span> のコミットがAI</div>
    <div class="text-xs opacity-60">本番システムを作り切らせる実験</div>
  </div>
</div>

<!--
本題に入る前に少し背景の話をいたします。
目的は3つありまして

[click] 1つ目はモチベーション。普段の業務の活動をAIが評価して経験値にします。働けば働くほどゲームが進むと、モチベーションも上がって、さらにアウトプットが上がる、という循環を作りたかった

[click] 2つ目はコミュニケーション。プレゼント機能やガチャ結果の披露で、普段話さないチームの人とも会話が生まれるようにしました。

[click] 3つ目が今日の本題です。Leader会の課題の1つとして、AIにシステムをどこまで作り切らせられるか。実際、コミットの98%以上はAIが書いています。コードを書かせる以外の領域もどこまで任せられるかの検証でもあります。
-->

---

# 役割分担

<div v-click class="pop grid grid-cols-2 gap-8 mt-12">
  <div class="node human !p-6 text-left">
    <div class="flex items-center gap-3 mb-4">
      <mdi-account-star class="text-4xl" style="color: var(--node-color)" />
      <div class="text-2xl font-bold">加藤さん</div>
    </div>
    <div class="flex flex-col gap-2">
      <div class="flex items-center gap-2"><mdi-flask class="opacity-60" />プロトタイプの作成</div>
      <div class="flex items-center gap-2"><mdi-gamepad-variant class="opacity-60" />ゲームディレクター</div>
    </div>
  </div>
  <div class="node ai !p-6 text-left">
    <div class="flex items-center gap-3 mb-4">
      <mdi-account-cog class="text-4xl" style="color: var(--node-color)" />
      <div class="text-2xl font-bold">Adwin</div>
    </div>
    <div class="flex flex-col gap-2">
      <div class="flex items-center gap-2"><mdi-star-shooting class="opacity-60" />AIの経験値評価パイプライン</div>
      <div class="flex items-center gap-2"><mdi-server class="opacity-60" />プロトタイプをサーバへ統合</div>
    </div>
  </div>
</div>

<!--
役割分担になります。

[click] このゲームは、主に加藤さんと自分の2人で作っています。

加藤さんが主にゲームの方針や仕様を策定する役割で、
プロトタイプを作り、ゲームディレクターとしてゲームの中身を決めています

自分は主に実装と技術面を担当する役割で、
AIで経験値を評価する仕組みと、
加藤さんが作ったプロトタイプをDBに連携して本番のサーバに載せる部分を担当しました。

少し余談になりますが、加藤さんとは前職で同じチームでして、当時もこういう感じで作業を進めていました。
-->

---

# プロトタイプの作成

<div v-click="1" class="pop text-lg mt-2">テーマ：ゲーム性は最低限、プレイヤーの強さで戦う</div>

<!-- 箇条書きとスクショは同じ場所に重ね、クリックごとに入れ替える -->
<div class="relative h-90 mt-4">
  <div v-click="[2, 3]" class="pop absolute inset-x-0 top-6 grid grid-cols-3 gap-6">
    <div class="node gate !p-6 flex flex-col items-center gap-4">
      <mdi-account-arrow-up class="text-5xl" style="color: var(--node-color)" />
      <div>ステータスは<br>プレイヤーのレベルのみ</div>
    </div>
    <div class="node gate !p-6 flex flex-col items-center gap-4">
      <mdi-dice-multiple class="text-5xl" style="color: var(--node-color)" />
      <div>対戦もランダム性重視の<br>パーティーゲーム</div>
    </div>
    <div class="node gate !p-6 flex flex-col items-center gap-4">
      <mdi-paw class="text-5xl" style="color: var(--node-color)" />
      <div>モンスターは<br>見た目用のコレクション要素</div>
    </div>
  </div>
  <figure v-click="[3, 4]" class="pop absolute inset-0 flex flex-col items-center">
    <img src="./images/prototype-battle.jpg" class="h-80 rounded-lg" />
    <figcaption class="text-xs opacity-60 mt-1">バトル</figcaption>
  </figure>
  <figure v-click="[4, 5]" class="pop absolute inset-0 flex flex-col items-center">
    <img src="./images/prototype-arena.jpg" class="h-80 rounded-lg" />
    <figcaption class="text-xs opacity-60 mt-1">対戦</figcaption>
  </figure>
  <figure v-click="5" class="pop absolute inset-0 flex flex-col items-center">
    <img src="./images/prototype-survival.jpg" class="h-80 rounded-lg" />
    <figcaption class="text-xs opacity-60 mt-1">サバイバル</figcaption>
  </figure>
</div>

<!--
まずは加藤さんがプロトタイプを作りました

[click] テーマは、ゲーム性は最低限にして、プレイヤー自身の強さで戦うこと。働いた分だけ強くなる、がWorkQuestの軸なので

[click] なので、ステータスはプレイヤーのレベルだけ。対戦もランダム性の強いパーティーゲームで、モンスターは見た目を集めるだけのコレクション要素でした

[click] 実際のスクショですがバトルはこんな感じです。当時はまだモンスターが3体しかなくて、動きもなかった

[click] 対戦はこんな感じで3対3しかないですね

[click] そしてサバイバルモードですね。最終的なゲームには入っていませんが、モンスターが歩き回って敵を探して攻撃する仕組みでした
-->

---

# とある方の一声でゲーム性が変わった

<div class="grid grid-cols-[16rem_1fr] gap-10 mt-8 items-start">
  <div v-click="1" class="pop flex flex-col items-center gap-4">
    <img src="./images/someone.jpg" class="w-56 rounded-xl" />
    <div class="node human !px-4 !py-2 text-lg font-bold whitespace-nowrap">「オレ対戦で1位になる」</div>
  </div>
  <div v-click="2" class="pop flex flex-col gap-2">
    <div class="node gate flex items-center gap-3 text-left"><mdi-chart-bar class="text-xl shrink-0" />モンスターそれぞれにステータスを設定</div>
    <div class="node gate flex items-center gap-3 text-left"><mdi-paw class="text-xl shrink-0" />モンスターを152体に増産</div>
    <div class="node gate flex items-center gap-3 text-left"><mdi-fire class="text-xl shrink-0" />属性とスキルを実装</div>
    <div class="node gate flex items-center gap-3 text-left"><mdi-account-group class="text-xl shrink-0" />チーム編成で3パーティ対戦</div>
    <div class="node gate flex items-center gap-3 text-left"><mdi-puzzle class="text-xl shrink-0" />最適な編成を組まないと勝てない</div>
  </div>
</div>

<div v-click="2" class="pop text-center text-lg font-bold mt-6">&rarr; 試行錯誤の末、今のゲームの仕様に</div>

<!--
ところが、とある方に先ほどのプロトタイプをお見せしたところ、その一声でゲーム性が完全に変わりました

[click] 「オレ対戦で1位になる」

[click] これを受けて、こういう機能を導入しました。

モンスターそれぞれにステータスを付けて、数を152体まで増やし、属性とスキルを実装。

チームを編成して3パーティで戦う対戦にして、
最適な編成を組まないと勝てないように調整しました

試行錯誤の末に、今のゲームの仕様になっています
-->

---

# 技術スタック

<div class="grid grid-cols-[9rem_1fr] gap-x-6 gap-y-5 mt-8 items-center">
  <div class="font-bold text-emerald-400">バックエンド</div>
  <div class="flex flex-wrap gap-2">
    <span class="node backend">Bun</span><span class="node backend">TypeScript</span><span class="node backend">Elysia</span><span class="node backend">Drizzle ORM</span><span class="node backend">PostgreSQL</span><span class="node backend">Better Auth</span><span class="node backend">Zod</span>
  </div>
  <div class="font-bold text-pink-400">フロントエンド</div>
  <div class="flex flex-wrap gap-2">
    <span class="node frontend">Phaser</span><span class="node frontend">Tailwind CSS</span>
  </div>
  <div class="font-bold text-sky-400">インフラ</div>
  <div class="flex flex-wrap gap-2">
    <span class="node infra">Docker</span><span class="node infra">Kamal</span><span class="node infra">VPS</span><span class="node infra">GitHub Actions</span>
  </div>
  <div class="font-bold text-yellow-400">テスト</div>
  <div class="flex flex-wrap gap-2">
    <span class="node test">Vitest</span>
  </div>
  <div class="font-bold text-violet-400">AI</div>
  <div class="flex flex-wrap gap-2">
    <span class="node ai">Claude Code</span><span class="node ai">Codex</span><span class="node ai">OpenCode</span>
  </div>
</div>

<!--
技術スタックはこんな感じです。

興味がある方は後でスライド資料を見てみてください。
-->

---

# 使っているツール

<div class="grid grid-cols-[10rem_1fr] gap-x-6 gap-y-6 mt-8 items-center">
  <div v-click="1" class="pop font-bold text-violet-400">ハーネス</div>
  <div v-click="1" class="pop flex flex-wrap gap-2">
    <span class="node ai">Claude Code</span><span class="node ai">Codex</span><span class="node ai">OpenCode</span>
  </div>
  <div v-click="2" class="pop font-bold text-orange-400">スキル</div>
  <div v-click="2" class="pop flex flex-col gap-2 text-sm">
    <div class="flex flex-wrap items-center gap-2"><span class="w-10 text-xs opacity-60">仕様</span><code>/grill-me</code><code>/to-spec</code><code>/to-tickets</code><code>/triage</code></div>
    <div class="flex flex-wrap items-center gap-2"><span class="w-10 text-xs opacity-60">実装</span><code>/implement</code><code>/tdd</code><code>/agent-browser</code></div>
    <div class="flex flex-wrap items-center gap-2"><span class="w-10 text-xs opacity-60">検証</span><code>/sol-loop</code><code>/code-review</code></div>
    <div class="flex flex-wrap items-center gap-2"><span class="w-10 text-xs opacity-60">運用</span><code>/slack-bugs</code><code>/prod-watch</code><code>/retro</code></div>
  </div>
  <div v-click="3" class="pop font-bold text-sky-400">まとめ役</div>
  <div v-click="3" class="pop node trigger flex items-center gap-3 text-left">
    <mdi-view-dashboard class="text-3xl shrink-0" style="color: var(--node-color)" />
    <div>
      <div class="font-bold">T3 Code</div>
      <div class="text-xs opacity-60">エージェントのスレッドを一か所で管理・Webhookで起動</div>
    </div>
  </div>
</div>

<!--
開発に使うツールを紹介します

[click] AIハーネスは、Claude CodeとCodexをメインで使っていて、たまにOpenCodeも使っています

[click] よく使うスキルです。主に Matt Pocock さんのスキルを使っています。よく使っているのは、以前社内ブログ記事にした grill-me スキル、sol-loop（Codexエージェントによるコードレビュー）、これから紹介する retro スキルです

[click] そして、これらをまとめるのがT3 Codeです。複数のエージェントのスレッドを一か所で管理できて、Webhookで新しいスレッドを立ち上げたりします
-->

---

# インフラ構成

<div class="grid grid-cols-[1fr_3.5rem_1.5fr_3.5rem_1fr] items-center mt-6 text-sm">
  <div v-click="3" class="pop rounded-xl border-2 border-dashed border-gray-500/50 p-3 flex flex-col gap-1">
    <div class="text-xs opacity-60 flex items-center gap-1"><mdi-github />GitHub</div>
    <div class="node infra">Actions<div class="text-xs opacity-60">型チェック・テスト<br>（実PostgreSQL 17）</div></div>
    <mdi-arrow-down class="arrow !text-xl" />
    <div class="node infra">GHCR<div class="text-xs opacity-60">Dockerイメージ</div></div>
  </div>
  <div v-click="3" class="draw r flex flex-col items-center text-xs opacity-70">
    <mdi-arrow-right class="text-2xl" />Kamal<br>SSH
  </div>
  <div v-click="1" class="pop rounded-xl border-2 border-dashed border-gray-500/50 p-3 flex flex-col gap-2">
    <div class="text-xs opacity-60 flex items-center gap-1"><mdi-server />さくらのVPS（1台）</div>
    <div class="node infra">Kamal Proxy<div class="text-xs opacity-60">HTTPS・Let's Encrypt</div></div>
    <div class="node backend">workquest-api<div class="text-xs opacity-60">Bun / Elysia・ゲームも配信・毎時バッチ</div></div>
    <div class="grid grid-cols-2 gap-2">
      <div class="node backend">PostgreSQL 17</div>
      <div v-click="2" class="pop node infra">DBバックアップ<div class="text-xs opacity-60">毎日・デプロイ前</div></div>
    </div>
  </div>
  <div v-click="4" class="draw l flex flex-col items-center text-xs opacity-70">
    <mdi-swap-horizontal class="text-2xl" />API
  </div>
  <div class="flex flex-col gap-4">
    <div v-click="4" class="pop node">Slack・GitHub<br>Google Workspace<div class="text-xs opacity-60">活動データ</div></div>
    <div v-click="5" class="pop node ai">Claude Code<br>ルーティン<div class="text-xs opacity-60">AIによる経験値評価</div></div>
  </div>
</div>

<div v-click="5" class="pop mt-6 flex items-center justify-center gap-2 text-xs">
  <span class="node backend">毎時バッチ</span>
  <mdi-arrow-right class="opacity-60" />
  <span class="node backend">依頼ID＋使い捨てトークンだけ渡す</span>
  <mdi-arrow-right class="opacity-60" />
  <span class="node ai">ルーティンが活動を取りに来る</span>
  <mdi-arrow-right class="opacity-60" />
  <span class="node ai">採点を返す</span>
</div>

<div class="flex gap-6 mt-6 text-xs opacity-70">
  <span class="flex items-center gap-1"><span class="w-3 h-3 rounded border-2 border-emerald-400" />バックエンド</span>
  <span class="flex items-center gap-1"><span class="w-3 h-3 rounded border-2 border-sky-400" />インフラ</span>
  <span class="flex items-center gap-1"><span class="w-3 h-3 rounded border-2 border-violet-400" />AI</span>
  <span class="flex items-center gap-1"><span class="w-3 h-3 rounded border-2 border-gray-400" />外部サービス</span>
</div>

<!--
インフラはシンプルにしています。

[click] さくらのVPS 1台に全部載っています。GCPとかAWSを使うのは一般的ですが、ガッツリ使うと月数万かかって、しかも通信量によってさらに上がります。画像が多いシステムなのでコストがかなりかかるため、月2千円ぐらいのVPSで十分かと思います。

[click] DBのバックアップはVPS内で取って保存しています。本当は別のサーバに保存するのが望ましいですが、ゲームなのでいいかなと

[click] デプロイはGitHub Actionsから。変更を反映するたびに、いろんなチェックを自動で回して、Dockerイメージを作って、SSH経由でVPSに反映します

[click] 運用する際の流れですが、経験値の元になる活動は、Slack、GitHub、Google Workspaceなど様々なサービスのAPIから取ってきます

[click] メインの処理である経験値の評価は、AIに分析してもらいます。本当はAPIで従量課金を使わないといけないですが、無理やりClaudeのアカウントで処理していました。Web版のClaude Codeに毎時依頼を投げて、活動データをサーバーから取ってきて経験値を評価させます。処理が終わったら、結果をサーバーに送り返します
-->

---

# 開発の流れ

<script setup>
const start = Date.parse('2026-05-25')
const end = Date.parse('2026-11-30')
const pos = (date) => ((Date.parse(date) - start) / (end - start)) * 100

// 日付は workquest のコミット履歴、#work-quest、Anthropic と OpenAI の発表から。
// row（ラベルの段）と anchor（線に対するラベルの位置）は、近い日付のラベルと線が重ならないように手で決める
const milestones = [
  { date: '2026-05-26', row: 0, anchor: 'start', label: 'プロジェクト開始', sub: '経験値基盤から' },
  { date: '2026-07-30', row: 1, label: 'プロトタイプ統合', sub: 'ゲームをサーバへ' },
  { date: '2026-10-13', row: 0, label: 'クローズドβ', sub: '15人・10/23まで' },
  { date: '2026-10-30', row: 1, anchor: 'start', label: 'リリース', sub: '全社に公開' },
]
const models = [
  { date: '2026-05-28', vendor: 'claude', row: 0, anchor: 'start', label: 'Opus 4.8' },
  { date: '2026-07-09', vendor: 'gpt', row: 1, label: 'GPT-5.6 Sol' },
  { date: '2026-07-24', vendor: 'claude', row: 0, label: 'Opus 5' },
  { date: '2026-09-22', vendor: 'claude', row: 0, anchor: 'end', label: 'Opus 5.5' },
  { date: '2026-09-22', vendor: 'gpt', row: 1, anchor: 'end', label: 'GPT-6 Sol' },
  { date: '2026-09-29', vendor: 'gpt', row: 1, anchor: 'start', label: 'GPT-6.1 Sol' },
  { date: '2026-11-17', vendor: 'gpt', row: 0, anchor: 'end', label: 'GPT-6.2 Sol' },
]
// マイルストーンを1つずつ出し、次にコミット数、最後にモデルのリリースをまとめて重ねる
const commitsClick = milestones.length + 1
const modelsClick = milestones.length + 2
// 最後のマイルストーン（リリース）で、今日までの軸を見せる
const progress = (clicks) => (clicks === 0 ? 0 : clicks >= milestones.length ? 100 : pos(milestones[clicks - 1].date))

const anchorClass = (anchor, gap = '') =>
  anchor === 'start' ? `translate-x-0 ${gap && 'ml-1'}` : anchor === 'end' ? `-translate-x-full ${gap && '-ml-1'}` : '-translate-x-1/2'
// モデルの線はチャートの中から、その段のラベルの上端まで伸ばす。色はベンダーで分ける
const vendorColor = { claude: 'var(--c-violet)', gpt: 'var(--c-teal)' }
const lineHeight = (row) => `${9.5 + row * 1.9}rem`
const mmdd = (date) => date.slice(5).replace('-', '/')

// ISO週ごとのコミット数（2026-W22〜W48、月曜始まり）
const weeklyCommits = [21, 4, 4, 0, 1, 6, 0, 1, 5, 8, 22, 30, 34, 81, 24, 36, 43, 25, 10, 16, 58, 21, 94, 48, 28, 18, 6]
const weekWidth = 100 / weeklyCommits.length
const maxCommits = Math.max(...weeklyCommits)
const months = ['2026-06-01', '2026-07-01', '2026-08-01', '2026-09-01', '2026-10-01', '2026-11-01']
</script>

<div class="relative h-[22.6rem] mx-2">
  <!-- 週ごとのコミット数: 軸の上端から一度に伸ばす -->
  <div v-click="commitsClick" class="grow absolute inset-x-0 top-0 h-[16.75rem]">
    <div
      v-for="(count, i) in weeklyCommits"
      :key="i"
      class="absolute bottom-0 rounded-t-sm bg-gray-500/25"
      :style="{ left: `${i * weekWidth}%`, width: `calc(${weekWidth}% - 2px)`, height: `${(count / maxCommits) * 7}rem` }"
    />
  </div>

  <!-- 軸: 灰色の上に、時間とともに伸びるオレンジを重ねる -->
  <div class="absolute top-[16.75rem] inset-x-0 h-1 rounded bg-gray-500/20" />
  <div
    class="absolute top-[16.75rem] inset-x-0 h-1 rounded transition-[clip-path] duration-700 ease-out"
    :style="{ background: 'var(--c-orange)', clipPath: `inset(0 ${100 - progress($clicks)}% 0 0)` }"
  />

  <!-- 月の目盛り -->
  <div
    v-for="month in months"
    :key="month"
    class="absolute top-[17.5rem] -translate-x-1/2 text-xs opacity-60"
    :style="{ left: `${pos(month)}%` }"
  >
    {{ Number(month.slice(5, 7)) }}月
  </div>

  <!-- モデルのリリース: 線はラベルの上端で止める -->
  <div
    v-for="model in models"
    :key="model.label"
    class="absolute top-[9.5rem]"
    :style="{ left: `${pos(model.date)}%` }"
  >
    <div v-click="modelsClick" class="pop flex flex-col">
      <div
        class="-ml-px border-l-2 border-dashed"
        :style="{ height: lineHeight(model.row), borderColor: vendorColor[model.vendor] }"
      />
      <div
        class="w-max px-2 py-0.5 rounded-md border-2 text-xs"
        :class="anchorClass(model.anchor, 'gap')"
        :style="{ borderColor: vendorColor[model.vendor] }"
      >
        {{ model.label }}<span class="opacity-60 ml-1">{{ mmdd(model.date) }}</span>
      </div>
    </div>
  </div>

  <!-- マイルストーン: 線はラベルの下端から軸まで -->
  <div
    v-for="event in milestones"
    :key="event.label"
    class="absolute bottom-[calc(100%-16.875rem)]"
    :style="{ left: `${pos(event.date)}%`, top: `${event.row * 3.2}rem` }"
  >
    <div v-click="milestones.indexOf(event) + 1" class="pop h-full flex flex-col">
      <div class="w-max node human !py-1 text-left" :class="anchorClass(event.anchor)">
        <div class="text-sm font-bold">{{ event.label }}</div>
        <div class="text-[0.65rem] opacity-70">{{ mmdd(event.date) }}・{{ event.sub }}</div>
      </div>
      <div class="flex-1 w-0.5 -ml-px opacity-60" style="background: var(--c-orange)" />
      <div class="absolute -bottom-2 -left-2 w-4 h-4 rounded-full ring-4 ring-orange-400/30" style="background: var(--c-orange)" />
    </div>
  </div>
</div>

<div class="flex gap-6 text-xs opacity-80 mx-2">
  <span class="flex items-center gap-1"><span class="w-3 h-3 rounded-full" style="background: var(--c-orange)" />マイルストーン</span>
  <span v-click="commitsClick" class="pop flex items-center gap-1"><span class="w-3 h-3 rounded-sm bg-gray-500/40" />週ごとのコミット数</span>
  <span v-click="modelsClick" class="pop flex items-center gap-1"><span class="w-3 border-t-2 border-dashed" style="border-color: var(--c-violet)" />Claude Opus</span>
  <span v-click="modelsClick" class="pop flex items-center gap-1"><span class="w-3 border-t-2 border-dashed" style="border-color: var(--c-teal)" />GPT Sol</span>
</div>

<!--
開発のタイムラインになりますが

[click] プロジェクトを開始したのは5月末で、プロトタイプを待っている間とりあえずSlackなどの活動を集めて経験値にする基盤から作りました

[click] 7月末にやっと加藤さんがAIで作ったプロトタイプの最終版をいただいて、サーバ側との繋ぎ込みを始めました。

[click] 10月13日からクローズドβを始めました。10日間、限られた社員にプレイしてもらいました

[click] で10月30日に全社へ公開して本番運用が始まりました。

[click] 週ごとのコミット数を重ねてみるとこんな感じ。データ収集のロジックがすぐできていたのであまり動きがなくて、プロトタイプをいただいてから一気に活発になりますね

[click] さらにClaudeとGPTのモデルのリリースを重ねてみます。使っているモデルは、Opus 5.5の前と後で大きく分かれます。それまでは、仕様策定はOpus、実装はGPTに任せていました。Opus 5.5以降はほぼOpus 5.5に任せて、違った視点でコードレビューしたいときにGPT Solを使っています。
-->

---
layout: section
---

# ゴール

<div v-click class="pop">
  <div class="text-3xl mt-6">AIで全部自動化する</div>
  <div class="opacity-60 mt-2">（できるだけ）</div>
</div>

<!--
個人的に、このプロジェクトのゴールは

[click] 実装から運用までAIで全部自動化すること

少なくとも、できるだけ。です
-->

---
# 3つ出した後、最初の章（信頼を築く）だけを強調する
clicks: 4
---

# どうやって実現する？

<div class="grid grid-cols-3 gap-8 mt-14">
  <div v-click="1" :class="{ 'scale-110': $clicks >= 4 }" class="pop node ai !p-5 flex flex-col items-center gap-3">
    <mdi-shield-check class="text-5xl text-violet-400" />
    <div class="text-xl font-bold">信頼を築く</div>
  </div>
  <div v-click="2" :class="{ 'opacity-30': $clicks >= 4 }" class="pop node trigger !p-5 flex flex-col items-center gap-3">
    <mdi-sync class="spin-in text-5xl text-sky-400" />
    <div class="text-xl font-bold">ループを作る</div>
  </div>
  <div v-click="3" :class="{ 'opacity-30': $clicks >= 4 }" class="pop node !p-5 flex flex-col items-center gap-3" style="--node-color: var(--c-green)">
    <mdi-sprout class="text-5xl text-green-400" />
    <div class="text-xl font-bold">継続的のお手入れ</div>
  </div>
</div>

<!--
そのゴールに向けてどうやって実現するか。大きく3つあります

[click] 1つ目は信頼を築くこと。AIを信頼できないと、任せられません。

[click] 2つ目は、ループを作って、AIが自律的に動けるようにすること

[click] 3つ目は、作った環境の手入れを続けることです

[click] まずは1つ目、信頼を築くことから話します
-->

---

# 信頼を築く：主導権を握る

<div v-click="1" class="pop text-lg mt-2">「AIが何をやってるかわからない」状態を避ける</div>

<div v-click="2" class="pop grid grid-cols-[1fr_2.5rem_1fr_2.5rem_1fr_2.5rem_1fr] items-center mt-14">
  <div class="node human h-20 flex items-center justify-center">ざっくりした依頼</div>
  <mdi-arrow-right class="arrow" />
  <div class="node ai h-20 flex flex-col items-center justify-center">
    <div class="font-mono font-bold">/grill-me</div>
    <div class="flex items-center justify-center gap-1 mt-1 text-xs opacity-80">
      AIが質問 <mdi-sync class="animate-spin [animation-duration:3s]" /> 自分が回答
    </div>
  </div>
  <mdi-arrow-right class="arrow" />
  <div class="node gate h-20 flex items-center justify-center">曖昧さのない仕様</div>
  <mdi-arrow-right class="arrow" />
  <div class="node ai h-20 flex items-center justify-center">実装</div>
</div>

<div v-click="2" class="pop text-center text-xs opacity-60 mt-10">
  社内ブログ記事：<a href="https://note.com/crefil/n/nb6a671bdfa01">AIに詰めてもらう。 /grill-me スキルで、動き出す前に認識を揃える｜CREFIL</a>
</div>

<!--
まずは信頼の構築です。いろんな手段がありますが、1つ目は主導権を握ることです。

[click] AIが何をやってるかわからない状態を避けることが重要です。

[click] 社内ブログ記事でも紹介したんですが、grill-meというスキルを使って解決します。ざっくりした依頼をこのスキルに渡すと、AIと一緒に詰めて、曖昧さのない仕様にできます。
-->

---

# 信頼を築く：小さく始めて、少しずつ広げる

<script setup>
// 任せる範囲が広がるほど高く、色も濃くする。最後の段だけ緑
const steps = [
  { label: '質問', text: 'このコード、どう動く？', color: 'var(--c-orange)', tint: 15 },
  { label: '変更', text: 'ここを変えて', color: 'var(--c-orange)', tint: 25 },
  { label: '実装', text: 'この仕様で実装して', color: 'var(--c-orange)', tint: 35 },
  { label: '設計', text: 'この機能、どう作る？', color: 'var(--c-orange)', tint: 45 },
  { label: '自走', text: 'チケットを監視して\n自分で着手', color: 'var(--c-orange)', tint: 55 },
  { label: '自律', text: 'システムを監視して\n修正を自動でpush', color: 'var(--c-green)', tint: 70 },
]
</script>

<div v-click class="flex items-end gap-3 h-80 mt-4">
  <div
    v-for="(step, i) in steps"
    :key="step.text"
    class="bar-in flex-1 rounded-t-lg p-2 text-xs whitespace-pre-line"
    :style="{
      height: `${22 + i * 13}%`,
      background: `color-mix(in srgb, ${step.color} ${step.tint}%, transparent)`,
      transitionDelay: `${i * 150}ms`,
    }"
  >
    <div class="opacity-60">{{ step.label }}</div>
    {{ step.text }}
  </div>
</div>
<div class="flex items-center gap-2 mt-2 text-sm opacity-60">
  任せる範囲 <mdi-arrow-right />
</div>

<!--
信頼を構築する手段の2つ目になりますが、いきなり全部任せるのではなく、小さいタスクから始めます

[click] 最初は「このコードはどう動くの？」という質問をして

次に、このファイルを修正して、という指示

少しずつタスクの規模を大きくして信頼を構築していきます。

最終的には、システムを監視して、修正まで自動で反映する

うまくいったら次のステップへ進む。この繰り返しで信頼を積み上げていきます
-->

---
layout: two-cols
---

# 信頼を築く：<br>人のチェックなしで<br>どうマージする？

<div v-click="1" class="pop text-3xl font-bold mt-10 text-orange-400">トークンをもっと燃やそうぜ</div>

<div v-click="1" class="pop mt-8 space-y-2">
  <div class="flex items-center gap-3"><div class="h-4 rounded bg-orange-400" style="width: 14rem" /><span>検証 70%</span></div>
  <div class="flex items-center gap-3"><div class="h-4 rounded bg-violet-400" style="width: 5rem" /><span>作成 20〜30%</span></div>
</div>

::right::

<img v-click="1" src="./images/burn-tokens.png" class="pop h-120 mx-auto rounded-lg" />

<!--
最後の段階で、やはり人間の最終チェックが入らないと不安にもなりますよね？

人がコードを読まずにマージするにはどうするか

自分でいろいろ調べてみて、よく出てくる答えはこれでした。

[click] トークンをもっと燃やすことです

例えばこちらのツイートによると、半年前ぐらいはAIで生成したPRにバグが入っていたんですが、
実装の2、3倍のトークンを検証にかけたらこの問題が解消されたそうです。
-->

---

# ガードレールを作る

一枚の門ではなく、何層ものチェック

<script setup>
// 元画像（1370×930）の英語ラベルを、同じ位置で日本語に差し替える。座標は元画像のピクセル
const crop = { top: 130, height: 800 } // 画像のタイトル部分はスライドの見出しと重なるので切る
const layers = [
  { y: 281, label: '検証', sub: 'エージェントがブラウザで画面を確認' },
  { y: 384, label: '必須CI', sub: '静的解析・ずれ検出ガード・実DBのテスト' },
  { y: 481, label: 'AIレビュー', sub: '別ベンダーのモデルで反復レビュー' },
  { y: 584, label: 'セキュリティレビュー' },
  { y: 684, label: '人の承認' },
  { y: 784, label: 'マージキュー＋フラグ' },
  { y: 860, label: '高速ロールバック', sub: 'デプロイ前のDBバックアップ＋revert', accent: true },
]
const box = (x, y, w, h) => ({
  left: `${(x / 1370) * 100}%`,
  top: `${((y - crop.top) / crop.height) * 100}%`,
  width: `${(w / 1370) * 100}%`,
  height: `${(h / crop.height) * 100}%`,
})
</script>

<div class="relative w-150 mx-auto mt-2 overflow-hidden rounded-lg" :style="{ aspectRatio: `1370 / ${crop.height}` }">
  <img src="./images/code-review-layers.png" class="absolute left-0 w-full max-w-none" :style="{ top: `${(-crop.top / crop.height) * 100}%` }" />
  <div class="absolute flex items-center justify-center text-xs whitespace-nowrap text-[#a8a29e] bg-[#141413]" :style="box(100, 160, 170, 42)">問題が入る</div>
  <div
    v-for="layer in layers"
    :key="layer.label"
    class="absolute flex items-center bg-[#141413]"
    :style="box(740, layer.y - 38, 625, 76)"
  >
    <div class="leading-tight">
      <div class="text-sm font-bold" :class="layer.accent ? 'text-[#db7655]' : 'text-white'">{{ layer.label }}</div>
      <div v-if="layer.sub" class="text-[0.6rem] text-[#a8a29e]">{{ layer.sub }}</div>
    </div>
  </div>
</div>

<div class="text-center text-xs opacity-60 mt-1">
  出典: <a href="https://claude.dev/blog/solving-code-review-at-anthropic/">claude.dev/blog/solving-code-review-at-anthropic</a>
</div>

<!--
実際に検証の仕組みをどう実現すればいいのか、まずはガードレールを作ることになります。

チェックを1か所にまとめるのではなく、何層も重ねます。レイヤーごとに検証方法が違っていて、チェックする観点も変わります。

いろんなレイヤーがありますが、例えばAIが実際にブラウザを動かしてみて検証する、自動テストを実行する、別のAIエージェントにレビューさせる、などがあります。

どのレイヤーにも穴はありますが、すべてのレイヤーをすり抜けることはほとんどありません

念のため、最後の砦として、素早く前の状態に巻き戻す手段を用意します。
-->

---
hide: true
---

# 決定的な層を優先する

ルールを書くより、コードで縛る

<div class="relative w-200 mx-auto mt-4 overflow-hidden rounded-lg" style="aspect-ratio: 1472 / 599">
  <img src="./images/deterministic.png" class="absolute left-0 w-full max-w-none" style="top: -37.56%" />
</div>

<div class="text-center text-xs opacity-60 mt-1">
  出典: <a href="https://x.com/poteto/status/2111133080526495985">x.com/poteto/status/2111133080526495985</a>
</div>

<!--
レイヤーを作るには、多分皆さんが最初に思いつくのはCLAUDE.mdなどMarkdownファイルにルールを記述したりするんですが、実際には優先すべきものがあります。

こちらの画像はXで@potetoというユーザーからのものですが、potetoさんはCursor・Grok botの開発チームに所属しているスーパーエンジニアです。彼女は1か月で何千ものPRを出した実績があって、寝る時でもAIエージェントが機能の追加や修正をやっていたそうです。

この逆ピラミッドで下に行くほどコストが上がります。検証のレイヤーは、なるべく上の層で作るべきです

一番上はコードベースそのもの。設計やアーキテクチャを良くすることが大事です。AIが間違えたときに、そもそもそのミスが起きないようにコードを変えられないか、まずそれを考えるべきです。

次が静的解析またはツールの使用ですね。例えば、AIが生成したExcelファイルが開けない場合は、有効なExcelファイルかどうかを検出するツールを導入すべきですね。

その下が検証。実際に動かして確かめます。操作に関しての違和感は、実際にブラウザで開いて検証してもらうとかですね。

で、上の3つが無理でしたら、Markdownで記載しても大丈夫です。ただし、AIが記載したルールを守らない場合もあります。

最後に人のレビューにはなりますが、時間のコストが一番かかるのでなるべく避けるべきですね
-->

---

# どうやって実現する？

<div class="grid grid-cols-3 gap-8 mt-14">
  <div class="opacity-30 node ai !p-5 flex flex-col items-center gap-3">
    <mdi-shield-check class="text-5xl text-violet-400" />
    <div class="text-xl font-bold">信頼を築く</div>
  </div>
  <div class="scale-110 node trigger !p-5 flex flex-col items-center gap-3">
    <mdi-sync class="spin-in text-5xl text-sky-400" />
    <div class="text-xl font-bold">ループを作る</div>
  </div>
  <div class="opacity-30 node !p-5 flex flex-col items-center gap-3" style="--node-color: var(--c-green)">
    <mdi-sprout class="text-5xl text-green-400" />
    <div class="text-xl font-bold">継続的のお手入れ</div>
  </div>
</div>

<!--
ここまでが信頼を築く話でした

次は2つ目、ループを作ることです
-->

---
layout: section
---

# ループを作る

<div v-click class="pop flex flex-col gap-3 items-center mt-4">
  <img src="./images/loop-1.png" class="w-95 rounded-lg" />
  <img src="./images/loop-2.png" class="w-125 rounded-lg" />
</div>

<!--
信頼ができたら、次はループを作ります

[click] 2箇所から引用したものになりますが、

上の方がOpenClawの開発者で、下の方がClaude Codeの責任者なんですが、

いちいちプロンプトを作ってエージェントに送るよりは、
自律的に動くループを書くべきだと両者が言っています。

WorkQuestでも、ループを作ることを目指しました
-->

---

# エージェントループ

<div class="grid grid-cols-[1fr_3rem_1fr_3rem_1fr] items-center mt-20">
  <div v-click="1" class="pop node trigger !py-4">
    <mdi-bell-ring class="text-3xl mb-1" style="color: var(--node-color)" />
    <div class="font-bold">トリガー</div>
    <div class="text-xs opacity-60">Slackへの投稿・定期実行</div>
  </div>
  <mdi-arrow-right v-click="2" class="draw r arrow" />
  <div v-click="2" class="pop node ai !py-4">
    <mdi-robot class="text-3xl mb-1" style="color: var(--node-color)" />
    <div class="font-bold">エージェントが作業</div>
    <div class="text-xs opacity-60">調査・修正・検証</div>
  </div>
  <mdi-arrow-right v-click="3" class="draw r arrow" />
  <div v-click="3" class="pop node !py-4" style="--node-color: var(--c-green)">
    <mdi-send class="text-3xl mb-1" style="color: var(--node-color)" />
    <div class="font-bold">結果を反映</div>
    <div class="text-xs opacity-60">PR・Slackへの報告</div>
  </div>
  <!-- 戻りの矢印: 幅 868px（スライド幅 980px − 左右の余白）を前提に、1列目と3列目の中心を結ぶ -->
  <div v-click="4" class="draw l col-span-5 relative pb-3">
    <svg viewBox="0 0 868 48" class="block w-full" fill="none" stroke="var(--c-gray)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M739.33 0 V36 Q739.33 46 729.33 46 H138.67 Q128.67 46 128.67 36 V2" />
      <path d="M122.67 8 L128.67 2 L134.67 8" />
    </svg>
    <span class="absolute left-1/2 top-[46px] -translate-x-1/2 -translate-y-1/2 px-2 text-xs bg-main">繰り返す</span>
  </div>
</div>

<!--
そもそもループとは何か？ループの形はシンプルです

[click] まずトリガー。Slackへの投稿や、定期実行です

[click] トリガーを受けて、エージェントが作業します。調査なり、修正なり、検証なり、エージェントが自分でやります

[click] 結果を反映します。例えばシステムに反映するか、もし自分で判断できないものであれば、人間に通知を送ったりします。

[click] これが繰り返し回ります。WorkQuestでは、こういったループを作りました。
-->

---
layout: two-cols
---

# ループ①<br>Slackチャンネル監視

<div v-click="1" class="pop flex flex-col items-start gap-1 mt-6 mr-8">
  <div class="node human w-full flex items-center gap-3"><mdi-slack class="text-xl" />社員がバグ報告チャンネルに投稿</div>
  <mdi-arrow-down class="d arrow" />
  <div class="node ai w-full flex items-center gap-3"><mdi-robot class="text-xl" />Botが受け付けて、修正に着手</div>
  <mdi-arrow-down class="d arrow" />
  <div class="node ai w-full flex items-center gap-3"><mdi-alert-circle-outline class="text-xl" />イシュー化</div>
  <mdi-arrow-down class="d arrow" />
  <div class="node ai w-full flex items-center gap-3"><mdi-source-pull class="text-xl" />修正PR作成</div>
  <mdi-arrow-down class="d arrow" />
  <div class="node ai w-full flex items-center gap-3"><mdi-reply class="text-xl" />報告に返信</div>
</div>

::right::

<img src="./images/trigger-slack.png" class="max-h-120 mx-auto rounded-lg" />

<!--
ループの1つ目、Slackです

Slackのworkquestチャンネルで見かけたことがあると思いますが、TurnGボットがバグ報告に対して返事したりしてますね。これは実際に自動で動いています。

[click] チャンネルを定期的に監視していて、社員からバグ報告の投稿があると、エージェントが起動して修正に着手し、GitHubでissueを立てて修正PRまで出します。最後にTurnGボットが投稿に対して返事をします。場合によりますが、報告に情報が足りない場合は、TurnGボットが追加情報を求めることもあったりします。
-->

---

# イシューで仕事を渡す

<div class="grid grid-cols-[1fr_3rem_1.2fr_3rem_1fr] items-center mt-10 text-sm">
  <div v-click="1" class="pop flex flex-col gap-3">
    <div class="node human flex items-center gap-2 text-left"><mdi-slack class="text-xl shrink-0" />Slackのバグ報告</div>
    <div class="node human flex items-center gap-2 text-left"><mdi-chat-question class="text-xl shrink-0" /><div>会話から<div class="text-xs mt-1"><code>/to-spec</code> <code>/to-tickets</code></div></div></div>
  </div>
  <mdi-arrow-right v-click="2" class="draw r arrow" />
  <div v-click="2" class="pop rounded-xl border-2 border-dashed border-gray-500/50 p-3 flex flex-col gap-2">
    <div class="text-xs opacity-60 flex items-center gap-1"><mdi-github />イシュー（ラベルで状態を管理）</div>
    <div class="node gate !py-1"><code>needs-triage</code><div class="text-xs opacity-60"><code>/triage</code> で仕分け</div></div>
    <mdi-arrow-down class="arrow !text-xl" />
    <div class="node !py-1" style="--node-color: var(--c-green)"><code>ready-for-agent</code><div class="text-xs opacity-60">仕様が決まった</div></div>
    <div class="flex flex-wrap justify-center gap-1 text-xs opacity-60">
      <code>needs-info</code><code>ready-for-human</code><code>wontfix</code>
    </div>
  </div>
  <mdi-arrow-right v-click="3" class="draw r arrow" />
  <div v-click="3" class="pop flex flex-col gap-1">
    <div class="node trigger flex items-center gap-2 text-left"><mdi-clock-outline class="text-xl shrink-0" />平日30分ごとに監視</div>
    <mdi-arrow-down class="arrow !text-xl" />
    <div class="node ai flex items-center gap-2 text-left"><mdi-robot class="text-xl shrink-0" />T3 Codeに新しいスレッド</div>
    <mdi-arrow-down class="arrow !text-xl" />
    <div class="node ai flex items-center gap-2 text-left"><mdi-source-pull class="text-xl shrink-0" />修正してPR・レビュー対応</div>
  </div>
</div>

<!--
Botの裏側では、GitHub Issuesが依頼の窓口になっています

[click] issueの入り口は2つ。Slackのバグ報告と、普段の自分とエージェントの会話です。/grill-me で詰めた内容を /to-spec で仕様に、/to-tickets でチケットに分けて、そのままイシューにします

[click] issueの状態はラベルで管理します。/triage で仕分けて、仕様が決まってエージェントだけで対応できるものに ready-for-agent を付けます。情報が足りなければ needs-info、人の作業が必要なものは ready-for-human です

[click] 30分ごとに監視していて、ready-for-agent のissueを見つけると、T3 Codeに新しいスレッドを立てて渡します。エージェントは修正してPRを出し、レビューが付けば対応まで進めます
-->

---
layout: two-cols
---

# ループ②<br>本番ログ・DB監視

<div v-click class="pop flex flex-col items-start gap-0.5 mt-4 mr-8 text-sm">
  <div class="node trigger w-full flex items-center gap-3"><mdi-clock-outline class="text-xl" />平日は1時間ごとに点検</div>
  <mdi-arrow-down class="d arrow !text-xl" />
  <div class="node ai w-full flex items-center gap-3"><mdi-lock class="text-xl" />読み取り専用の権限で本番を読む</div>
  <mdi-arrow-down class="d arrow !text-xl" />
  <div class="node gate w-full flex items-center gap-3"><mdi-database-search class="text-xl" />決まりに反する値やエラーを検出</div>
  <mdi-arrow-down class="d arrow !text-xl" />
  <div class="node ai w-full flex items-center gap-3"><mdi-message-text class="text-xl" />原因の見立てと取れる手を報告</div>
  <mdi-arrow-down class="d arrow !text-xl" />
  <div class="node human w-full flex items-center gap-3"><mdi-account-check class="text-xl" />本番への書き込みは承認してから</div>
</div>

::right::

<!-- 縦長なので「補足」の手前（元画像の y=1905）で下を切る -->
<img src="./images/trigger-logs.png" class="w-full object-cover object-top rounded-lg" style="aspect-ratio: 1838 / 1905" />

<!--
2つ目のループは、本番のログとDB監視になります

[click] 平日は1時間ごとに、エージェントが本番を見に行ってエラーログや異常状態を探して、見つけたら原因の見立てと、取れる手をいくつか用意して報告してくれます

右の例では、同じGmailのデータを渡しているのに、付与された経験値がプレイヤーごとに違っていました。

調査の結果、Gmailの採点ルールの書き方が曖昧だったことがわかりました

本番への書き込みが必要な場合は、手順を出して人間の承認をもらってから実施することになります

ちなみに、Claudeで変なスクリプトを実行させるや裏技探しで不審な行為も報告されています。トークンや時間の無駄遣いを避けましょう
-->

---

# どうやって実現する？

<div class="grid grid-cols-3 gap-8 mt-14">
  <div class="opacity-30 node ai !p-5 flex flex-col items-center gap-3">
    <mdi-shield-check class="text-5xl text-violet-400" />
    <div class="text-xl font-bold">信頼を築く</div>
  </div>
  <div class="opacity-30 node trigger !p-5 flex flex-col items-center gap-3">
    <mdi-sync class="spin-in text-5xl text-sky-400" />
    <div class="text-xl font-bold">ループを作る</div>
  </div>
  <div class="scale-110 node !p-5 flex flex-col items-center gap-3" style="--node-color: var(--c-green)">
    <mdi-sprout class="text-5xl text-green-400" />
    <div class="text-xl font-bold">継続的のお手入れ</div>
  </div>
</div>

<!--
ループの話は以上で

最後の3つ目は、継続的なお手入れです
-->

---

# 継続的のお手入れ：古い情報を消す

<img src="./images/maintenance.png" class="w-150 mx-auto mt-4 rounded-lg" />

<div class="text-center text-xs opacity-60 mt-1">
  出典: <a href="https://www.youtube.com/watch?v=O_zcc6Xl12g">Lauren Tan「All Code Is Slop (Except Mine)」AI Engineer CODE 2026</a>
</div>

<!--
1つ目は、古い情報を消すこと

potetoさんの発表から借りパクった絵になりますが、

庭に例えると、雑草を取らないと繁殖して、庭が健康な状態ではなくなります

ソースコードも似ていて、AIは既存のものを真似して実装を行います。クソコードを放置すると、実装するほどクソコードが広まって、変更に柔軟に対応できないコードベースになってしまいます。

なので、古い情報や使われていない情報に限らず、役に立たない情報は残さず、綺麗な状態を維持しましょう
-->

---

# 継続的のお手入れ：詰まりを洗い出す

<div class="text-sm opacity-60">エージェントが詰まった所を直す</div>

<div v-click class="pop grid grid-cols-[1fr_3rem_1fr_3rem_1fr] items-center mt-16">
  <div class="node ai !py-4">
    <mdi-robot class="text-3xl mb-1" style="color: var(--node-color)" />
    <div class="font-bold">エージェントの作業</div>
    <div class="text-xs opacity-60">セッションの記録</div>
  </div>
  <mdi-arrow-right class="draw r arrow" />
  <div class="node ai !py-4" style="--node-color: var(--c-sky)">
    <mdi-magnify class="text-3xl mb-1" style="color: var(--node-color)" />
    <div class="font-bold"><code>/retro</code></div>
    <div class="text-xs opacity-60">どこで詰まったかを洗い出す</div>
  </div>
  <mdi-arrow-right class="draw r arrow" />
  <div class="node !py-4" style="--node-color: var(--c-green)">
    <mdi-wrench class="text-3xl mb-1" style="color: var(--node-color)" />
    <div class="font-bold">仕組みを直す</div>
    <div class="text-xs opacity-60">次から詰まらないように</div>
  </div>
</div>

<!--
2つ目は、詰まりを洗い出すこと。

AIエージェントが作業しやすいように、なるべくAIが想定している構成にするべきです。
想定外のものがあると、AIがつまずいて余計な調査やデバッグをすることになり、トークンや時間の無駄になります

どうすればAIが詰まったところを特定できるかというと

[click] Matt Pocockさんの/retro スキルを使います。

retroはretrospectiveの略、つまり振り返りという意味で、今までのエージェントとの会話を遡ってどこで詰まったかを洗い出します。そして、次から詰まらないための改善を提案してもらい、仕組みを直します
-->

---
layout: section
---

# どれぐらい達成したの？

<div class="w-140 mx-auto mt-10">
  <div class="h-6 rounded-full bg-gray-500/20 overflow-hidden">
    <div
      class="h-full rounded-full bg-orange-400 transition-all duration-[1500ms] ease-out"
      :style="{ width: $clicks >= 1 ? '90%' : '0%' }"
    />
  </div>
  <div v-click class="pop text-5xl font-bold mt-6">90%</div>
</div>

<!--
で、ゴールまであとどれくらいか

[click] 体感として9割ぐらいかと思います
-->

---

# 残りの10%

<div class="grid grid-cols-2 gap-4 mt-8">
  <div v-click="1" class="pop node !p-4 flex items-center gap-4 text-left" style="--node-color: var(--c-sky)">
    <mdi-eye class="text-4xl shrink-0" style="color: var(--node-color)" />
    <div>
      <div class="font-bold">コードレビュー</div>
      <div class="text-xs opacity-60">たまにざっと見る</div>
    </div>
  </div>
  <div v-click="2" class="pop node !p-4 flex items-center gap-4 text-left" style="--node-color: var(--c-violet)">
    <mdi-calendar-sync class="text-4xl shrink-0" style="color: var(--node-color)" />
    <div>
      <div class="font-bold"><code>/retro</code></div>
      <div class="text-xs opacity-60">1〜2週間に1回</div>
    </div>
  </div>
  <div v-click="3" class="pop node !p-4 flex items-center gap-4 text-left" style="--node-color: var(--c-pink)">
    <mdi-compass class="text-4xl shrink-0" style="color: var(--node-color)" />
    <div>
      <div class="font-bold">仕様の決定</div>
      <div class="text-xs opacity-60">方向性・センス・見た目</div>
    </div>
  </div>
  <div v-click="4" class="pop node !p-4 flex items-center gap-4 text-left" style="--node-color: var(--c-emerald)">
    <mdi-laptop class="text-4xl shrink-0" style="color: var(--node-color)" />
    <div>
      <div class="font-bold">開発環境</div>
      <div class="text-xs opacity-60">構築が大変</div>
    </div>
  </div>
</div>

<div v-click="5" class="pop node human !p-4 mt-4 flex items-center justify-center gap-4">
  <mdi-bird class="text-4xl text-orange-400" />
  <div class="font-bold mr-4">伝書鳩</div>
  <span class="node human">加藤さん</span>
  <mdi-arrow-right class="arrow !mx-0" />
  <span class="node human">自分</span>
  <mdi-arrow-right class="arrow !mx-0" />
  <span class="node ai">Claude</span>
</div>

<!--
残りの1割は、まだ人間の入力が必要ですね

[click] まずはコードレビュー。ほぼ見ないですがたまにざっと見ることはあります

[click] そして先程の /retro スキルを回す。回すこと自体は自動化できても提案の採用はやはり人間の判断がまだ必要です

[click] あと仕様や方針の決定ですね。やはりこれは人間でないと。方向性やセンス、見た目の判断はまだ任せられません

[click] 開発環境。今回のゲームはつなぐサービスが多くてセットアップが大変なので、もう少し楽に環境構築ができるといいなと思います

[click] 最後に、これが一番大きいですが、加藤さんとClaudeの間の伝言ゲームですね。加藤さんの要望を自分が受けて、Claudeに渡している。ここをなくすのが次の課題です
-->

---

# まとめ

<div class="grid grid-cols-3 gap-8 mt-14">
  <div v-click="1" class="pop node !p-5 flex flex-col items-center gap-3" style="--node-color: var(--c-violet)">
    <mdi-shield-check class="text-5xl" style="color: var(--node-color)" />
    <div class="text-lg font-bold">少しずつ任せて、<br>信頼を築く</div>
  </div>
  <div v-click="2" class="pop node !p-5 flex flex-col items-center gap-3" style="--node-color: var(--c-green)">
    <mdi-sprout class="text-5xl" style="color: var(--node-color)" />
    <div class="text-lg font-bold">庭のように<br>継続的な手入れが大事</div>
  </div>
  <div v-click="3" class="pop node !p-5 flex flex-col items-center gap-3" style="--node-color: var(--c-orange)">
    <mdi-magnify-scan class="text-5xl" style="color: var(--node-color)" />
    <div class="text-lg font-bold">検証を<br>めちゃくちゃやる</div>
  </div>
</div>

<!--
最後に、AIでの開発で学んだことを3つお伝えします

[click] いきなりAIに全部任せず、少しずつ任せて信頼を築く

[click] 庭のように継続的な手入れが大事。古い情報や悪いパターンは、放っておくとAIがどんどん広げます

[click] 信頼はしつつ、検証はたくさんする。トークンは書くより検証の方に使いましょう

ご清聴ありがとうございました
-->

---
src: ../slides/end.md
---
