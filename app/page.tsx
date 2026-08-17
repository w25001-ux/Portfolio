"use client";

import { useEffect, useState } from "react";

const navItems = [["About", "about"], ["Work", "work"], ["Skills", "skills"], ["Strengths", "strengths"], ["Hobby", "hobby"], ["Contact", "contact"]];

const strengths = [
  ["01", "新しい環境への適応力", "ミャンマーから日本へ移り、日本語とITを同時に学びながら、前向きに挑戦してきた経験があります。"],
  ["02", "継続して努力できる粘り強さ", "難しいことでもすぐに諦めず、学習を続けて成果につなげる姿勢があります。"],
  ["03", "コミュニケーションを大切にする協調性", "周囲と協力しながら学び、成長していくことを意識して行動できます。"],
  ["04", "新しいことに挑戦する行動力", "変化の多いIT分野に魅力を感じ、自ら学び始めた主体性があります。"],
  ["05", "成長のために環境を選べる判断力", "より成長できる環境を求めて日本に来た経験から、自分の可能性を広げる選択ができます。"],
];

const skillGroups = [
  { title: "Languages", items: [["Java", "基本的な文法理解と簡単なプログラム作成"], ["HTML", "Webページの基本構造を作成"], ["CSS", "レイアウト調整やシンプルなデザイン"]] },
  { title: "Framework", items: [["Next.js", "ページ作成・ルーティング・コンポーネント構築の基礎"]] },
  { title: "Database", items: [["MySQL", "基本的なデータ操作（CRUD）と簡単なテーブル設計"]] },
  { title: "Tools", items: [["GitHub", "リポジトリ管理・バージョン管理"], ["Visual Studio Code", "コーディング・開発環境構築"]] },
  { title: "Certifications", items: [["CompTIA ITF+", "ネットワーク・セキュリティ・データ管理などのIT基礎知識"], ["Oracle Java Bronze", "Javaの基本構文とオブジェクト指向の基礎"]] },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);
  const closeMenu = () => setMenuOpen(false);

  return (
    <main>
      <header className="site-header">
        <a className="logo" href="#top" onClick={closeMenu} aria-label="ページ上部へ"><span>A</span>TH</a>
        <nav id="mobile-menu" className={menuOpen ? "nav open" : "nav"} aria-label="メインナビゲーション">
          {navItems.map(([label, id]) => <a key={id} href={`#${id}`} onClick={closeMenu}>{label}</a>)}
        </nav>
        <button className={menuOpen ? "menu-button active" : "menu-button"} onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-controls="mobile-menu" aria-label={menuOpen ? "メニューを閉じる" : "メニューを開く"}><span /><span /><span /></button>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy reveal">
          <p className="eyebrow">PORTFOLIO — 2026</p>
          <h1>学びを、<br /><em>かたち</em>にする。</h1>
          <p className="hero-lead">デザインとテクノロジーを通して、<br />一歩ずつ成長を続けています。</p>
          <div className="hero-actions"><a className="button primary" href="#work">作品を見る <span>↗</span></a><a className="text-link" href="#about">私について <span>↓</span></a></div>
        </div>
        <div className="hero-visual reveal delay-1">
          <div className="photo-frame"><div className="photo-placeholder" role="img" aria-label="後からプロフィール写真に差し替える仮画像"><span className="portrait-head" /><span className="portrait-body" /><small>YOUR PHOTO</small></div></div>
          <div className="hero-note"><span>Based in</span><strong>JAPAN</strong></div><div className="orbit-text">LEARN • CREATE • GROW •</div>
        </div>
        <div className="scroll-hint">SCROLL <span /></div>
      </section>

      <section className="section about" id="about">
        <div className="section-heading reveal"><span>01</span><p>ABOUT</p><h2>未完成だからこそ、<br />成長を楽しめる。</h2></div>
        <div className="about-grid">
          <div className="about-intro reveal"><p>私は現在、デザインと制作の勉強をしながら、少しずつ自分の作品を形にしています。</p><p>このサイトでは、簡単な自己紹介と、これまでに制作した小さなオブジェクトを中心に紹介しています。まだ勉強中で、足りない部分や未熟なところもたくさんあります。</p><p>しかし、その足りない部分も含めて、これから少しずつ成長していきたいと考えています。学びながら、試しながら、改善しながら、自分らしい作品を積み重ねていくことが目標です。</p></div>
          <article className="profile-card reveal delay-1"><p className="card-label">PROFILE</p><h3>AUNG THI HA</h3><p className="origin">From Myanmar · Living in Japan</p><div className="profile-text"><p>私はミャンマー出身の AUNG THI HA です。新しい環境でも前向きに挑戦できることが私の強みです。現在は日本で生活しながら、日本語とIT技術の両方を学んでいます。</p><p>難しいことでもすぐに諦めず、継続して努力する姿勢と、周囲とのコミュニケーションを大切にしています。</p><p>日本には、進路の選択肢が多く、努力した分だけ成長できる環境だと感じて来ました。今後はさらに知識と技術を身につけ、会社に貢献できるエンジニアを目指します。</p></div></article>
        </div>
      </section>

      <section className="section work-section" id="work">
        <div className="section-heading light reveal"><span>02</span><p>SELECTED WORK</p><h2>考えて、つくって、<br />次へつなげる。</h2></div>
        <article className="work-card reveal"><div className="work-preview"><div className="browser-mock"><div className="browser-top"><i /><i /><i /></div><div className="mock-content"><span>PORTFOLIO</span><strong>My Creative<br />Journey.</strong><b>VIEW PROJECT →</b></div></div></div><div className="work-info"><p className="card-label">WEB DESIGN / DEVELOPMENT</p><h3>Portfolio Website</h3><p>自分の学びと成長を伝えるためのポートフォリオサイト。情報を整理し、初めて見る人にも分かりやすい構成と、レスポンシブなデザインを意識して制作しました。</p><dl><div><dt>PROCESS</dt><dd>企画 / 構成 / デザイン / 実装 / 改善</dd></div><div><dt>LANGUAGES</dt><dd>HTML / CSS / JavaScript</dd></div><div><dt>FRAMEWORK</dt><dd>Next.js</dd></div><div><dt>TOOLS</dt><dd>GitHub / Visual Studio Code</dd></div></dl><div className="learning"><strong>学んだこと</strong><p>伝えたい内容の優先順位を考え、デザインと実装を結びつける大切さを学びました。また、端末ごとの見え方を確認しながら改善する経験ができました。</p></div></div></article>
      </section>

      <section className="section" id="skills">
        <div className="section-heading reveal"><span>03</span><p>SKILLS</p><h2>今できることと、<br />これから伸ばすこと。</h2></div>
        <div className="skills-grid">{skillGroups.map((group, index) => <article className="skill-card reveal" style={{ animationDelay: `${index * .08}s` }} key={group.title}><p className="skill-index">0{index + 1}</p><h3>{group.title}</h3>{group.items.map(([name, description]) => <div className="skill-item" key={name}><strong>{name}</strong><p>{description}</p></div>)}</article>)}</div>
      </section>

      <section className="section strengths-section" id="strengths">
        <div className="section-heading reveal"><span>04</span><p>STRENGTHS</p><h2>私らしさをつくる、<br />5つの強み。</h2></div>
        <div className="strength-list">{strengths.map(([number, title, description]) => <article className="strength reveal" key={number}><span>{number}</span><h3>{title}</h3><p>{description}</p></article>)}</div>
      </section>

      <section className="section hobby-section" id="hobby">
        <div className="section-heading light reveal"><span>05</span><p>OFF THE CLOCK</p><h2>好きな時間が、<br />新しい視点をくれる。</h2></div>
        <div className="hobby-grid">{[["釣り", "自然の中でリラックスできる時間", "〰"], ["音楽", "気分転換や集中したいときに", "♫"], ["団体旅行", "人との交流や新しい体験が好き", "↗"], ["学ぶこと", "知らなかったことに出会う楽しさ", "+"], ["ものづくり", "デザインを考え、形にする時間", "◇"]].map(([title, desc, icon]) => <article className="hobby-card reveal" key={title}><span>{icon}</span><h3>{title}</h3><p>{desc}</p></article>)}</div>
      </section>

      <section className="contact-section" id="contact"><p className="eyebrow reveal">LET&apos;S CONNECT</p><h2 className="reveal">一緒に、新しいものを<br /><em>つくりませんか？</em></h2><p className="contact-lead reveal">ご覧いただき、ありがとうございます。<br />ご連絡はこちらからお気軽にどうぞ。</p><a className="button primary reveal" href="mailto:your-email@example.com">メールを送る <span>↗</span></a><p className="email-note">※ your-email@example.com をご自身のメールアドレスへ変更してください</p></section>
      <footer><a className="logo" href="#top"><span>A</span>TH</a><p>© 2026 AUNG THI HA</p><a href="#top">BACK TO TOP ↑</a></footer>
    </main>
  );
}
