"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const projects = [
  {
    id: "01",
    title: "BudCat",
    category: "Aplikasi web, manajemen anggaran",
    description:
      "Pencatat pengeluaran mahasiswa. Autentikasi, riwayat transaksi, dan batas belanja harian yang dihitung otomatis.",
    tags: ["Next.js", "TypeScript", "Prisma", "MySQL"],
    preview: "/images/budcat-dashboard.jpg",
    isSvg: false,
    span: "half",
    links: [
      { label: "Buka demo ↗", href: "https://budcat.vercel.app/" },
      { label: "GitHub ↗", href: "https://github.com/shantita/tugas-rpl" },
    ],
  },
  {
    id: "02",
    title: "Sunyi Yang Diusik",
    category: "Blog kelompok, proyek sosial",
    description:
      "Peran saya membangun blognya. Jurnal budaya dan ruang publik soal Nyepi, dari sisi hukum dan hak digital.",
    tags: ["Next.js", "Blog", "Editorial", "Riset"],
    preview: "/images/preview-sunyi.svg",
    isSvg: true,
    span: "half",
    links: [{ label: "Buka blog ↗", href: "https://blog-sunyi-yang-di-usik.vercel.app/" }],
  },
  {
    id: "03",
    title: "LockIn",
    category: "Sistem informasi, full-stack",
    description:
      "Sewa loker kampus: alur transaksi, data, dan antarmuka. Ditulis tanpa framework.",
    tags: ["HTML", "CSS", "JavaScript", "PHP PDO", "MySQL"],
    preview: "/images/preview-lockin.svg",
    isSvg: true,
    span: "third",
    links: [{ label: "GitHub ↗", href: "https://github.com/shantita/LockIn" }],
  },
  {
    id: "04",
    title: "Poker 5-Card Draw",
    category: "Pemrograman berorientasi objek",
    description: "Game dua pemain. Latihan pemodelan kelas, aturan permainan, dan pengujian unit.",
    tags: ["Python", "Tkinter", "17 unit test"],
    preview: "/images/preview-poker.svg",
    isSvg: true,
    span: "third",
    links: [{ label: "GitHub ↗", href: "https://github.com/shantita/poker-5-card-draw" }],
  },
  {
    id: "05",
    title: "Toko Buah Hash Table",
    category: "Struktur data, Java",
    description: "Simulator hash table dengan separate chaining dan penyimpanan SQLite.",
    tags: ["Java", "JavaFX", "SQLite"],
    preview: "/images/preview-tokobuah.svg",
    isSvg: true,
    span: "third",
    links: [{ label: "GitHub ↗", href: "https://github.com/shantita/toko-buah-hash-table" }],
  },
];

const organizations = [
  {
    index: "01",
    period: "2025/2026",
    org: "HIMTIKA",
    role: "Public Relation",
    full: "Himpunan Mahasiswa Informatika",
    image: "/images/himtika-group.jpg",
    pos: "center 32%",
    caption: "Kepengurusan HIMTIKA, Public Relation",
    description:
      "Menjaga komunikasi himpunan ke luar. Menyebarkan info acara dan menjembatani panitia dengan peserta.",
    items: [
      "Panitia 18th APNG Camp, 6-8 Februari 2026",
      "Seminar GitHub Copilot Dev Days, 24 April 2026",
    ],
  },
  {
    index: "02",
    period: "2025/2026",
    org: "CARAKADITA",
    role: "Koordinator Divisi Pelatihan",
    full: "Organisasi Kemahasiswaan Pradita",
    image: "/images/carakadita-sertijab.jpg",
    pos: "center 40%",
    caption: "Serah Terima Jabatan, Koordinator Divisi Pelatihan",
    description:
      "Naik dari anggota Divisi Acara jadi koordinator. Menyusun materi pelatihan dan memastikan tiap program punya panitia, jadwal, dan target.",
    items: [
      "2x Ketua Pelaksana seminar: Hands That Speak & Speak Up, Stand Out",
      "1x Wakil Ketua Pelaksana: R.O.I Return on Identity",
      "Anggota Divisi Acara: seminar Bytes, Bites, and Bussiness",
    ],
  },
];

const gallery = [
  {
    src: "/images/himtika-group.jpg",
    title: "HIMTIKA, Public Relation",
    meta: "Kepengurusan",
    pos: "center 32%",
    span: "half",
  },
  {
    src: "/images/carakadita-sertijab.jpg",
    title: "CARAKADITA, Serah Terima Jabatan",
    meta: "Koord. Pelatihan",
    pos: "center 40%",
    span: "half",
  },
  {
    src: "/images/prog-hts.jpg",
    title: "Hands That Speak, Hearts That Listen",
    meta: "Ketua Pelaksana",
    pos: "center 45%",
    span: "third",
  },
  {
    src: "/images/prog-suo.jpg",
    title: "Speak Up, Stand Out",
    meta: "Ketua Pelaksana",
    pos: "center 45%",
    span: "third",
  },
  {
    src: "/images/prog-roi.jpg",
    title: "R.O.I: Return on Identity",
    meta: "Wakil Ketua Pelaksana",
    pos: "center 45%",
    span: "third",
  },
  {
    src: "/images/apng-camp.jpg",
    title: "18th APNG Camp",
    meta: "Panitia · 6–8 Feb 2026",
    pos: "center 40%",
    span: "half",
  },
  {
    src: "/images/mentor-pkkmb.jpg",
    title: "PKKMB 2026, Mentor Prodi Informatika",
    meta: "Mentor · Pradita University",
    pos: "50% 78%",
    span: "half",
  },
];

const techStack = [
  { name: "HTML · CSS", note: "semantic, tanpa framework" },
  { name: "JavaScript · TypeScript", note: "DOM, GSAP, React" },
  { name: "PHP · MySQL", note: "PDO, skema relasional" },
  { name: "Python", note: "OOP, Tkinter, pengujian" },
  { name: "Java · JavaFX", note: "struktur data, SQLite" },
  { name: "Git · GitHub", note: "branching, review" },
  { name: "Next.js", note: "App Router, Tailwind" },
  { name: "WebGIS", note: "Svelte, GEO MAPID API" },
];

const softSkills = [
  { name: "Kepemimpinan", note: "3 seminar sebagai pelaksana" },
  { name: "Manajemen acara", note: "panitia APNG Camp" },
  { name: "Komunikasi publik", note: "Public Relation HIMTIKA" },
  { name: "Penyusunan materi", note: "Divisi Pelatihan CARAKADITA" },
  { name: "Kolaborasi tim", note: "kerja lintas divisi" },
  { name: "Dokumentasi", note: "laporan & arsip kegiatan" },
  { name: "Administrasi", note: "Unit Kerja Sama Internasional" },
  { name: "Mentoring", note: "PKKMB 2026 Prodi Informatika" },
];

export default function Home() {
  const root = useRef<HTMLElement>(null);
  const [lightbox, setLightbox] = useState<number | null>(null);
  const [activeOrg, setActiveOrg] = useState(0);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      gsap.to(".scroll-progress", {
        scaleX: 1,
        ease: "none",
        scrollTrigger: {
          trigger: document.documentElement,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.3,
        },
      });

      gsap.utils.toArray<HTMLElement>("[data-org-step]").forEach((el, idx) => {
        ScrollTrigger.create({
          trigger: el,
          start: "top 55%",
          end: "bottom 55%",
          onEnter: () => setActiveOrg(idx),
          onEnterBack: () => setActiveOrg(idx),
        });
      });

      if (reduceMotion) return;

      const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
      intro
        .from("[data-hero-line]", { yPercent: 108, duration: 0.9, stagger: 0.1, delay: 0.1 })
        .from("[data-hero-meta]", { autoAlpha: 0, y: 14, duration: 0.55, stagger: 0.08 }, "-=0.4")
        .from("[data-hero-photo]", { autoAlpha: 0, scale: 1.03, duration: 0.9 }, "<0.1");

      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.from(el, {
          y: 26,
          autoAlpha: 0,
          duration: 0.7,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      });
    }, root);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
      if (e.key === "ArrowRight") setLightbox((i) => (i === null ? i : (i + 1) % gallery.length));
      if (e.key === "ArrowLeft")
        setLightbox((i) => (i === null ? i : (i - 1 + gallery.length) % gallery.length));
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [lightbox]);

  useEffect(() => {
    const sections = ["home", "proyek", "organisasi", "skill", "kontak"];

    const go = (dir: number) => {
      const y = window.scrollY + window.innerHeight * 0.35;
      let current = 0;
      sections.forEach((id, i) => {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= y) current = i;
      });
      const next = Math.min(sections.length - 1, Math.max(0, current + dir));
      document.getElementById(sections[next])?.scrollIntoView({ behavior: "smooth", block: "start" });
    };

    const onKey = (e: KeyboardEvent) => {
      if (lightbox !== null) return;
      if (e.key === "ArrowDown" || e.key === "PageDown") {
        e.preventDefault();
        go(1);
      }
      if (e.key === "ArrowUp" || e.key === "PageUp") {
        e.preventDefault();
        go(-1);
      }
      if (e.key === "Home") {
        e.preventDefault();
        document.getElementById("home")?.scrollIntoView({ behavior: "smooth" });
      }
      if (e.key === "End") {
        e.preventDefault();
        document.getElementById("kontak")?.scrollIntoView({ behavior: "smooth" });
      }
    };

    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [lightbox]);

  const active = lightbox === null ? null : gallery[lightbox];

  return (
    <main ref={root}>
      <a className="skip-link" href="#proyek">
        Lewati ke isi
      </a>

      <header className="topbar">
        <div className="topbar-inner">
          <a className="wordmark" href="#home" aria-label="Shantita Prometta, beranda">
            Shantita<span>.</span>
          </a>
          <nav aria-label="Navigasi utama">
            <a href="#proyek">Proyek</a>
            <a href="#organisasi">Organisasi</a>
            <a href="#skill">Keterampilan</a>
            <a href="#kontak">Kontak</a>
          </nav>
          <a
            className="nav-contact"
            href="https://github.com/shantita"
            target="_blank"
            rel="noreferrer"
          >
            GitHub ↗
          </a>
        </div>
        <div className="scroll-progress" aria-hidden="true" />
      </header>

      {/* HERO */}
      <section className="hero" id="home" aria-labelledby="hero-title">
        <div className="hero-grid">
          <div>
            <div className="hero-eyebrow" data-hero-meta>
              <span className="hero-tag">Informatika, Universitas Pradita, angkatan 2025</span>
            </div>

            <h1 className="hero-title" id="hero-title">
              <span className="line-mask">
                <span data-hero-line>Shantita Prometta.</span>
              </span>
              <span className="line-mask">
                <span data-hero-line className="hero-role">
                  Membangun web app dari tugas kuliah sampai dipakai harian.
                </span>
              </span>
            </h1>

            <p className="hero-deck" data-hero-meta>
              Lima proyek dari mata kuliah RPL, Pemrograman Web, PBO, dan Struktur Data.
              BudCat sudah dipakai untuk mencatat pengeluaran harian.
            </p>

            <div className="hero-actions" data-hero-meta>
              <a className="btn-primary" href="#proyek">
                Lihat proyek <span>↗</span>
              </a>
              <a className="btn-outline" href="#organisasi">
                Perjalanan organisasi
              </a>
            </div>

          </div>

          <div className="hero-photo-wrap" data-hero-photo>
            <div className="hero-capsule">
              <img
                src="/images/hero-shantita.jpg"
                alt="Potret Shantita Prometta"
                width={800}
                height={1000}
              />
            </div>
            <div className="hero-photo-caption">
              <span>Pradita University</span>
            </div>
          </div>
        </div>

        <div className="hero-intro-strip" data-reveal>
          <h2>Sebelum menulis kode, saya belajar mengurus orang.</h2>
          <div className="hero-intro-copy">
            <p>
              Satu tahun terakhir di dua organisasi kampus. HIMTIKA sebagai Public Relation,
              CARAKADITA sebagai Koordinator Divisi Pelatihan.
            </p>
            <p>
              Urutan halaman ini mengikuti itu. Proyek yang bisa dilihat langsung, organisasi yang
              membentuk cara kerja, lalu keterampilan yang menyertainya.
            </p>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section className="section-wrap" id="proyek" aria-labelledby="proyek-title">
        <div className="section-head" data-reveal>
          <div>
            <p className="section-index">01 / Proyek</p>
            <h2 id="proyek-title">Lima proyek, lima masalah berbeda.</h2>
          </div>
          <p>
            Masing-masing menyelesaikan masalah berbeda. Yang paling jauh: BudCat, sudah dipakai
            mencatat pengeluaran harian.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((p) => (
            <article className={`project-card project-card--${p.span}`} key={p.id} data-reveal>
              <div className="project-media">
                <img
                  className={p.isSvg ? "project-preview-svg" : undefined}
                  src={p.preview}
                  alt={`Pratinjau ${p.title}`}
                />
              </div>
              <div className="project-body">
                <div className="project-top">
                  <span className="project-cat">{p.category}</span>
                  <span className="project-num">{p.id}</span>
                </div>
                <h3>{p.title}</h3>
                <p className="project-desc">{p.description}</p>
                <div className="tag-list">
                  {p.tags.map((t) => (
                    <span className="tag" key={t}>
                      {t}
                    </span>
                  ))}
                </div>
                <div className="project-links">
                  {p.links.map((link) => (
                    <a
                      className="inline-link"
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ORGANIZATIONS */}
      <section className="section-wrap" id="organisasi" aria-labelledby="org-title">
        <div className="section-head" data-reveal>
          <div>
            <p className="section-index">02 / Organisasi</p>
            <h2 id="org-title">Dua organisasi, dua cara belajar memimpin.</h2>
          </div>
          <p>
            HIMTIKA mengajarkan menyampaikan pesan ke luar. CARAKADITA mengajarkan menyusun program
            dan menanggung hasilnya.
          </p>
        </div>

        <div className="org-scrolly">
          <div className="org-sticky">
            <div className="org-stage-card">
              <div className="org-stage-head">
                <span className="org-stage-index">
                  {organizations[activeOrg].index} / {organizations[activeOrg].org}
                </span>
                <span className="org-stage-period">{organizations[activeOrg].period}</span>
              </div>
              <div className="org-stage-frame">
                {organizations.map((o, i) => (
                  <img
                    key={o.org}
                    src={o.image}
                    alt={o.caption}
                    className={`org-stage-img ${activeOrg === i ? "is-active" : ""}`}
                    style={{ objectPosition: o.pos }}
                  />
                ))}
              </div>
              <div className="org-stage-foot">
                <strong>{organizations[activeOrg].role}</strong>
                <span>{organizations[activeOrg].caption}</span>
              </div>
              <div className="org-progress" role="tablist" aria-label="Tahap organisasi">
                {organizations.map((o, i) => (
                  <button
                    key={o.org}
                    type="button"
                    role="tab"
                    aria-selected={activeOrg === i}
                    className={`org-progress-dot ${activeOrg === i ? "is-active" : ""}`}
                    onClick={() => {
                      setActiveOrg(i);
                      document.querySelectorAll("[data-org-step]")[i]?.scrollIntoView({
                        behavior: "smooth",
                        block: "center",
                      });
                    }}
                  >
                    <span>{o.index}</span>
                    {o.org}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="org-steps">
            {organizations.map((o, i) => (
              <article
                className={`org-step ${activeOrg === i ? "is-active" : ""}`}
                key={o.org}
                data-org-step
              >
                <div className="org-step-meta">
                  <span>{o.index}</span>
                  <span>{o.full}</span>
                  <span>{o.period}</span>
                </div>
                <h3>
                  {o.role}, {o.org}
                </h3>
                <p>{o.description}</p>
                <ul className="timeline-list">
                  {o.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>

        <div className="gallery-head" data-reveal>
          <h3>Dokumentasi kegiatan</h3>
          <span>Klik foto untuk memperbesar</span>
        </div>

        <div className="collage-grid">
          {gallery.map((g, i) => (
            <button
              type="button"
              className={`collage-item collage-item--${g.span}`}
              key={g.src}
              onClick={() => setLightbox(i)}
              data-reveal
              aria-label={`Perbesar foto ${g.title}`}
            >
              <span className="collage-thumb">
                <img src={g.src} alt={g.title} loading="lazy" style={{ objectPosition: g.pos }} />
              </span>
              <span className="collage-caption">
                <b>{g.title}</b>
                <span>{g.meta}</span>
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* SKILLS */}
      <section className="section-wrap" id="skill" aria-labelledby="skill-title">
        <div className="section-head" data-reveal>
          <div>
            <p className="section-index">03 / Keterampilan</p>
            <h2 id="skill-title">Alat kerja dan cara kerja.</h2>
          </div>
          <p>
            Yang saya pakai untuk membangun, dan yang saya bawa dari organisasi ke dalam tim teknis.
          </p>
        </div>

        <div className="skills-grid">
          <div className="skills-col" data-reveal>
            <p className="section-index">Teknis</p>
            <h3>Perangkat kerja</h3>
            <ul className="skills-list">
              {techStack.map((s) => (
                <li key={s.name}>
                  <b>{s.name}</b>
                  <span>{s.note}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="skills-col" data-reveal>
            <p className="section-index">Non-teknis</p>
            <h3>Cara kerja</h3>
            <ul className="skills-list">
              {softSkills.map((s) => (
                <li key={s.name}>
                  <b>{s.name}</b>
                  <span>{s.note}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="finale" id="kontak" data-reveal>
        <div className="finale-box">
          <div>
            <p className="section-index">04 / Kontak</p>
            <h2>Yang saya pelajari di organisasi ikut menentukan cara saya membangun.</h2>
            <p className="finale-copy">
              Untuk kesempatan belajar dan diskusi seputar Informatika.
            </p>
            <div className="finale-actions">
              <a className="btn-primary" href="mailto:shantitapro@gmail.com">
                Kirim email
              </a>
              <a className="btn-outline" href="https://github.com/shantita" target="_blank" rel="noreferrer">
                Kunjungi GitHub ↗
              </a>
            </div>
          </div>
          <div>
            <p className="section-index">Kontak</p>
            <p className="finale-copy" style={{ marginTop: "var(--s-3)" }}>
              <a className="finale-email" href="mailto:shantitapro@gmail.com">
                shantitapro@gmail.com
              </a>
              <br />
              Universitas Pradita, Tangerang
              <br />
              Informatika, Angkatan 2025
            </p>
          </div>
        </div>

        <div className="finale-bottom">
          <span>Shantita Prometta, Informatika, Universitas Pradita</span>
          <span>Portofolio 2026</span>
        </div>
      </footer>

      {active && (
        <div
          className="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={active.title}
          onClick={() => setLightbox(null)}
        >
          <div className="lightbox-dialog" onClick={(e) => e.stopPropagation()}>
            <div className="lightbox-bar">
              <span>
                {String((lightbox ?? 0) + 1).padStart(2, "0")} / {String(gallery.length).padStart(2, "0")}
              </span>
              <div className="lightbox-actions">
                <button
                  type="button"
                  className="lightbox-btn"
                  onClick={() => setLightbox((i) => (i === null ? i : (i - 1 + gallery.length) % gallery.length))}
                >
                  ← Sebelumnya
                </button>
                <button
                  type="button"
                  className="lightbox-btn"
                  onClick={() => setLightbox((i) => (i === null ? i : (i + 1) % gallery.length))}
                >
                  Berikutnya →
                </button>
                <button type="button" className="lightbox-btn" onClick={() => setLightbox(null)}>
                  Tutup ✕
                </button>
              </div>
            </div>
            <div className="lightbox-media">
              <img src={active.src} alt={active.title} />
            </div>
            <div className="lightbox-footer">
              <b>{active.title}</b>
              <span>{active.meta}</span>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
