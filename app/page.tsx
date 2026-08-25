"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const links = [["01", "ABOUT", "about"], ["02", "PROJECTS", "projects"], ["03", "SKILLS", "skills"], ["04", "STRENGTHS", "strengths"], ["05", "LIFE", "hobby"], ["06", "CONTACT", "contact"]];

type Project = {
  year: string;
  type: string;
  title: string;
  description: string;
  stack: string[];
  learning: string;
  href: string;
  live?: string;
  image?: string;
  imageAlt?: string;
};

const projects: Project[] = [
  { year: "2026", type: "WEB / E-COMMERCE", title: "A&A GUITAR STORE", description: "ギターを選ぶ時間そのものが楽しくなるように設計した、ギター専門ECサイトのデモ。商品検索・絞り込み・比較・お気に入り・カート・注文履歴・日本語／英語切替まで、一連のショッピング体験を実装しました。", stack: ["NEXT.JS", "REACT", "TYPESCRIPT", "CSS MODULES", "LOCAL STORAGE"], learning: "利用者が安心して試せるデモ設計と、複数の機能を分かりやすくつなぐ情報設計を学びました。画像をWebPへ変換し、必要な画像だけを読み込むことで表示速度も改善しました。", image: "/project-guitar-store.webp", imageAlt: "A&A GUITAR STOREのシーフォームグリーンのギター", href: "https://github.com/w25001-ux/Order-project", live: "https://aa-guitar-store.vercel.app" },
  { year: "2026", type: "WEB / DEVELOPMENT", title: "PORTFOLIO WEBSITE", description: "自分の学び、作品、可能性をひとつの体験として伝えるポートフォリオ。情報設計からビジュアル、レスポンシブ実装まで行いました。", stack: ["NEXT.JS", "TYPESCRIPT", "CSS", "GITHUB"], learning: "情報の優先順位を考え、デザインと実装を結びつけること。端末ごとの見え方を確認し、改善を繰り返すこと。", href: "https://github.com/w25001-ux/Portfolio" },
  { year: "2026", type: "WEB / FRONTEND", title: "OMORO HINODEEN WEBSITE", description: "住宅型有料老人ホーム「おもろ日の出園」の施設情報を紹介するWebサイト。施設案内、サービス内容、写真、お問い合わせ先、Googleマップを一つのページに整理しました。", stack: ["HTML", "CSS", "GITHUB PAGES"], learning: "HTMLで情報を意味ごとに構成し、CSSで写真・文章・地図を見やすく配置する基礎を学びました。", image: "/project-care-home.png", imageAlt: "おもろ日の出園の建物", href: "https://github.com/w25001-ux/my-first-project", live: "https://w25001-ux.github.io/my-first-project/" },
  { year: "2026", type: "TEAM / FULL STACK", title: "ZODIAC SIGN FINDER", description: "誕生日から星座を検索できるWebアプリ。12星座の一覧と詳細ページを備え、フロントエンドからSpring BootのREST APIへ接続します。私はUIデザインとフロントエンド、API連携を担当しました。", stack: ["HTML", "CSS", "JAVASCRIPT", "JAVA", "SPRING BOOT", "REST API"], learning: "チームで役割分担し、レスポンシブUIとバックエンドAPIをつないで一つのアプリとして完成させる流れを学びました。", image: "/project-zodiac.png", imageAlt: "Zodiac Sign Finderの星座検索画面", href: "https://github.com/w25001-ux/ZODIAC-SPRING-APP" },
];

const skills = [
  { mark: "01", symbol: "☕", icon: "java", status: "資格・個人学習", name: "Java", note: "基本文法・オブジェクト指向・簡単なプログラム" },
  { mark: "02", symbol: "5 / 3", icon: "web", status: "個人制作", name: "HTML / CSS", note: "構造設計・レスポンシブ・UIスタイリング" },
  { mark: "03", symbol: "N", icon: "next", status: "本サイトで使用", name: "Next.js", note: "App Router・コンポーネント・ルーティング" },
  { mark: "04", symbol: "DB", icon: "mysql", status: "CRUD学習", name: "MySQL", note: "基本的なデータ操作・簡単なテーブル設計" },
  { mark: "05", symbol: "GH", icon: "github", status: "制作・公開", name: "GitHub", note: "リポジトリ・バージョン管理" },
  { mark: "06", symbol: "〈〉", icon: "vscode", status: "日常利用", name: "VS Code", note: "開発環境・拡張機能・コーディング" },
];

const strengths = [
  { title: "新しい環境への適応力", note: "ミャンマーから日本へ移り、日本語とITを同時に学びながら、前向きに挑戦してきました。" },
  { title: "継続して努力できる粘り強さ", note: "難しいことでもすぐに諦めず、学習と改善を続け、少しずつ成果につなげます。" },
  { title: "コミュニケーションを大切にする協調性", note: "周囲との対話を大切にし、協力しながら学び、チームと一緒に成長できます。" },
  { title: "新しいことに挑戦する行動力", note: "変化の多いIT分野に魅力を感じ、自分から新しい知識と技術を学び始めました。" },
  { title: "成長のために環境を選べる判断力", note: "より成長できる環境を求めて日本へ来た経験を、自分の可能性を広げる力にしています。" },
];
const hobbies = [
  { name: "FISHING", note: "自然の中でリラックスする時間", visual: "fishing" },
  { name: "MUSIC", note: "気分転換と集中のために", visual: "music" },
  { name: "TRAVEL", note: "人との交流と新しい体験", visual: "travel" },
  { name: "LEARNING", note: "知らないことに出会う楽しさ", visual: "learning" },
];

export default function Home() {
  const [open, setOpen] = useState(false);
  useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; return () => { document.body.style.overflow = ""; }; }, [open]);
  const close = () => setOpen(false);

  return <main>
    <a className="skip-link" href="#content">本文へ移動</a>
    <aside className="rail">
      <a href="#top" className="brand" aria-label="トップへ"><Image src="/aung-signature.png" alt="aung" width={260} height={140} priority /></a>
      <nav id="main-navigation" className={open ? "rail-nav open" : "rail-nav"} aria-label="メインナビゲーション">{links.map(([n, label, id]) => <a key={id} href={`#${id}`} onClick={close}><small>{n}</small><span>{label}</span></a>)}</nav>
      <div className="rail-foot"><span>JPN</span><i /><span>2026</span></div>
      <button className={open ? "menu open" : "menu"} aria-label="メニュー" aria-controls="main-navigation" aria-expanded={open} onClick={() => setOpen(!open)}><i /><i /></button>
    </aside>

    <div className="canvas" id="content" tabIndex={-1}>
      <section className="hero" id="top">
        <div className="hero-top"><span>PORTFOLIO / 2026</span><span>MYANMAR → JAPAN</span></div>
        <div className="hero-title"><h1>AUNG<br />THI <em>HA</em></h1></div>
        <div className="hero-photo"><Image src="/profile-enhanced.png" alt="青空の下に立つAUNG THI HA" fill priority sizes="(max-width: 800px) 100vw, 44vw" /><span className="photo-index">PORTRAIT—001</span></div>
        <div className="hero-intro"><p>システムエンジニアを目指し、<br />プログラミングを学び続ける。</p><a href="#projects">VIEW MY WORK <b>↘</b></a></div>
        <div className="hero-stamp"><span>OPEN TO</span><strong>NEW<br />IDEAS</strong></div>
      </section>

      <div className="ticker"><div>LEARN / CREATE / IMPROVE / REPEAT / LEARN / CREATE / IMPROVE / REPEAT /</div></div>

      <section className="about panel" id="about">
        <div className="kicker"><span>01</span><p>WHO I AM</p></div>
        <div className="about-head"><h2>変化を恐れず、<br /><i>前へ進む。</i></h2><p className="lead">私はミャンマー出身の<br /><strong>AUNG THI HA</strong>です。</p></div>
        <div className="about-body"><p>現在は日本で生活しながら、日本語とIT技術の両方を学んでいます。新しい環境でも前向きに挑戦できることが私の強みです。</p><p>難しいことでもすぐに諦めず、学び、試し、改善することを大切にしています。これから知識と技術をさらに身につけ、会社と社会に貢献できるエンジニアを目指します。</p></div>
        <div className="about-facts"><div><small>FROM</small><b>MYANMAR</b></div><div><small>BASED</small><b>JAPAN</b></div><div><small>FOCUS</small><b>PROGRAMMING</b></div></div>
      </section>

      <section className="projects panel dark" id="projects">
        <div className="kicker"><span>02</span><p>SELECTED PROJECTS</p></div>
        <h2 className="giant">WORK<span>.</span></h2>
        <div className="project-list">{projects.map((p, i) => <article className="project" key={p.title}>
          <div className="project-meta"><span>0{i + 1}</span><span>{p.year}</span><span>{p.type}</span></div>
          <div className={`project-visual ${p.image ? "has-image" : ""}`}>{p.image ? <Image src={p.image} alt={p.imageAlt ?? p.title} width={1200} height={900} sizes="(max-width: 900px) 100vw, 40vw" /> : <div className="screen"><span className="screen-logo">aung.</span><strong>MAKE<br />IT REAL.</strong><i>PORTFOLIO EXPERIENCE</i></div>}</div>
          <div className="project-copy"><h3>{p.title}</h3><p>{p.description}</p><div className="tags">{p.stack.map(x => <span key={x}>{x}</span>)}</div><div className="project-note"><b>学んだこと</b><p>{p.learning}</p></div><div className="project-actions"><a href={p.href} target="_blank" rel="noreferrer">VIEW ON GITHUB ↗</a>{p.live && <a href={p.live} target="_blank" rel="noreferrer">LIVE SITE ↗</a>}</div></div>
        </article>)}</div>
        <p className="add-note">次の挑戦と作品も、ここに少しずつ加えていきます。</p>
      </section>

      <section className="skills panel" id="skills">
        <div className="kicker"><span>03</span><p>TECHNICAL SKILLS</p></div>
        <div className="skills-heading"><h2>TOOLS I USE<br />TO <i>CREATE.</i></h2><p>今できることを確実に。<br />次にできることを、もっと大きく。</p></div>
        <div className="skill-board">{skills.map(s => <article key={s.name}><div className="skill-orbit"><span className={`tech-logo ${s.icon}`} aria-hidden="true">{s.symbol}</span></div><div className="skill-data"><small>{s.mark} / {s.status}</small><h3>{s.name}</h3><p>{s.note}</p></div></article>)}</div>
        <div className="certs"><div className="cert-intro"><small>PROFESSIONAL &amp; LANGUAGE</small><p>CERTIFICATIONS</p><b>資格・認定</b></div><article className="cert-card comptia"><span className="cert-badge">ITF<span>+</span></span><div><small>COMPTIA CERTIFIED</small><h3>CompTIA ITF+</h3><p>ネットワーク・セキュリティ・データ管理など、ITの基礎知識を習得。</p></div></article><article className="cert-card oracle"><span className="cert-badge">J<span>♨</span></span><div><small>ORACLE CERTIFIED</small><h3>Java Bronze</h3><p>Javaの基本構文と、オブジェクト指向プログラミングの基礎を習得。</p></div></article><article className="cert-card jlpt"><span className="cert-badge">N<span>2</span></span><div><small>JAPANESE LANGUAGE</small><h3>JLPT N2</h3><p>日本語能力試験N2に合格。幅広い場面で使われる日本語を理解できます。</p></div></article></div>
      </section>

      <section className="strengths panel coral" id="strengths">
        <div className="kicker"><span>04</span><p>HOW I WORK</p></div>
        <h2>MY<br />STRENGTHS<span>:</span></h2>
        <div className="strength-list">{strengths.map((s, i) => <div key={s.title}><span>0{i + 1}</span><div className="strength-copy"><h3>{s.title}</h3><p>{s.note}</p></div><b>↗</b></div>)}</div>
      </section>

      <section className="hobby panel" id="hobby">
        <div className="kicker"><span>05</span><p>BEYOND THE SCREEN</p></div>
        <div className="hobby-layout"><h2>OFF<br /><i>LINE.</i></h2><div className="hobby-cards">{hobbies.map(h => <article key={h.name}><div className={`hobby-visual ${h.visual}`} aria-hidden="true"><span /><span /><span /><span /></div><h3>{h.name}</h3><p>{h.note}</p></article>)}</div></div>
      </section>

      <section className="contact panel dark" id="contact">
        <div className="kicker"><span>06</span><p>GET IN TOUCH</p></div>
        <p className="availability"><i /> AVAILABLE FOR OPPORTUNITIES</p>
        <h2>LET&apos;S MAKE<br /><i>SOMETHING</i><br />GOOD.</h2>
        <div className="contact-links"><a href="mailto:w25001@osfl.ac.jp"><small>EMAIL ME</small><strong>w25001@osfl.ac.jp</strong><b>↗</b></a><a href="https://github.com/w25001-ux" target="_blank" rel="noreferrer"><small>SEE MY CODE</small><strong>github.com/w25001-ux</strong><b>↗</b></a></div>
        <footer><Image src="/aung-signature.png" alt="aung" width={280} height={150} /><span>© 2026 AUNG THI HA</span><a href="#top">BACK TO TOP ↑</a></footer>
      </section>
    </div>
  </main>;
}
