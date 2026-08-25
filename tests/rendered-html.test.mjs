import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const pageUrl = new URL("../app/page.tsx", import.meta.url);
const layoutUrl = new URL("../app/layout.tsx", import.meta.url);

test("portfolio includes its main sections and contact details", async () => {
  const page = await readFile(pageUrl, "utf8");

  for (const id of ["top", "about", "projects", "skills", "strengths", "hobby", "contact"]) {
    assert.match(page, new RegExp(`id=["']${id}["']`));
  }

  assert.match(page, /システムエンジニアを目指し/);
  assert.match(page, /w25001@osfl\.ac\.jp/);
  assert.match(page, /github\.com\/w25001-ux/);
});

test("metadata describes the current portfolio direction", async () => {
  const layout = await readFile(layoutUrl, "utf8");

  assert.match(layout, /System Engineer Portfolio/);
  assert.match(layout, /システムエンジニアを目指してプログラミングを学ぶ/);
  assert.match(layout, /openGraph/);
  assert.match(layout, /twitter/);
  assert.doesNotMatch(layout, /Starter Project|Your site is taking shape/);
});

test("skills use evidence labels instead of unsupported percentages", async () => {
  const page = await readFile(pageUrl, "utf8");

  assert.match(page, /資格・個人学習/);
  assert.match(page, /個人制作/);
  assert.doesNotMatch(page, /level:\s*\d+/);
});

test("portfolio links to the A&A Guitar Store project and live demo", async () => {
  const page = await readFile(pageUrl, "utf8");

  assert.match(page, /A&amp;A GUITAR STORE|A&A GUITAR STORE/);
  assert.match(page, /github\.com\/w25001-ux\/Order-project/);
  assert.match(page, /aa-guitar-store\.vercel\.app/);
  assert.match(page, /project-guitar-store\.webp/);
});
