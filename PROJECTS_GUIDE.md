# Projectsの追加方法

新しい作品が完成したら、`app/page.tsx` の上部にある `projects` 配列へデータを1件追加します。

## 追加例

```ts
{
  year: "2026",
  type: "WEB / DEVELOPMENT",
  title: "PROJECT TITLE",
  description: "作品の目的と、どのような機能を作ったかを書きます。",
  stack: ["JAVA", "SPRING BOOT", "MYSQL"],
  learning: "制作を通して工夫したことや学んだことを書きます。",
  href: "https://github.com/w25001-ux/repository-name",
  live: "https://example.com",
  image: "/project-image.png",
  imageAlt: "プロジェクト画面の説明",
},
```

## 各項目について

- `year`: 制作した年
- `type`: 作品の種類。例：`WEB / FRONTEND`、`TEAM / FULL STACK`
- `title`: サイトに表示する作品名
- `description`: 作品の目的、機能、自分の担当内容
- `stack`: 使用した言語、フレームワーク、ツール
- `learning`: 工夫した点、苦労した点、学んだこと
- `href`: GitHubリポジトリのURL
- `live`: 公開サイトのURL。公開していない場合は省略可能
- `image`: `public` フォルダーに保存した画像のパス。画像がない場合は省略可能
- `imageAlt`: 画像の内容を説明する文章。画像を使う場合は必ず記入

## 画像の追加

作品画像は `public` フォルダーに保存します。例えば `public/project-sample.png` を追加した場合、`image` には `/project-sample.png` と書きます。

追加した順番でProjectsセクションへ自動表示されます。追加後は、パソコンとスマートフォンの両方で画像、文章、リンクを確認してください。
