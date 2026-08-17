# Projectsの追加方法

新しい作品が完成したら、`app/page.tsx` の上部にある `projects` 配列へ、次の形式をコピーして追加してください。

```ts
{
  category: "WEB APPLICATION",
  title: "新しいプロジェクト名",
  description: "作品の説明を書きます。",
  process: "企画 / デザイン / 実装 / テスト",
  languages: "HTML / CSS / JavaScript / Java",
  framework: "Next.js",
  tools: "GitHub / Visual Studio Code",
  learning: "この作品を通して学んだことを書きます。",
  accent: "blue",
},
```

追加した順番でProjectsセクションへ自動表示されます。偶数番目の作品は画像部分と説明部分が左右反対になり、一覧にリズムが出るデザインです。

作品画像を追加する場合は、画像を `public/projects/` フォルダーへ保存し、プロジェクトデータに画像パスを追加して利用できます。
