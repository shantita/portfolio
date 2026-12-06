"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const otherProjects = [
  {
    id: "02",
    title: "LockIn",
    category: "Sistem informasi · Full-stack",
    description:
      "Sistem penyewaan loker kampus: alur transaksi, pengelolaan data, dan antarmuka dalam satu aplikasi tanpa framework.",
    tags: ["HTML", "CSS", "JavaScript", "PHP PDO", "MySQL"],
    href: "https://github.com/shantita/LockIn",
    preview: "/images/preview-lockin.svg",
  },
  {
    id: "03",
    title: "Poker 5-Card Draw",
    category: "Pemrograman berorientasi objek",
    description:
      "Game dua pemain sebagai latihan pemodelan objek, aturan permainan, GUI, dan pengujian unit.",
    tags: ["Python", "Tkinter", "17 unit tests"],
    href: "https://github.com/shantita/poker-5-card-draw",
    preview: "/images/preview-poker.svg",
  },
  {
    id: "04",
    title: "Toko Buah Hash Table",
    category: "Struktur data · Java",
    description:
      "Simulator hash table dengan separate chaining, pola desain, dan penyimpanan SQLite.",
    tags: ["Java", "JavaFX", "SQLite"],
    href: "https://github.com/shantita/toko-buah-hash-table",
    preview: "/images/preview-tokobuah.svg",
  },
];

const organizations = [
  {
    index: "01",
    period: "2025 — 2026",
    org: "HIMTIKA",
    role: "Public Relation",
    full: "Himpunan Mahasiswa Informatika",
    image: "/images/himtika-group.jpg",
    pos: "center 32%",
    caption: "Kepengurusan HIMTIKA · Public Relation",
    description:
      "Menjaga komunikasi himpunan ke luar: menyebarkan informasi acara, menjembatani panitia dengan peserta, dan memastikan pesan sampai ke audiens yang tepat.",
    items: [
      "Panitia 18th APNG Camp — 6–8 Februari 2026, Pradita University",
      "Seminar GitHub Copilot Dev Days — 24 April 2026",
    ],
  },
  {
    index: "02",
    period: "2025 — 2026",
    org: "CARAKADITA",
    role: "Koordinator Divisi Pelatihan",
    full: "Organisasi Kemahasiswaan Pradita",
    image: "/images/carakadita-sertijab.jpg",
    pos: "center 40%",
    caption: "Serah Terima Jabatan · Koordinator Divisi Pelatihan",
    description:
      "Naik dari anggota Divisi Acara menjadi koordinator. Tugasnya menyusun materi dan alur pelatihan, lalu memastikan tiap program punya panitia, jadwal, dan target yang jelas.",
    items: [
      "2× Ketua Pelaksana seminar — Hands That Speak, Hearts That Listen & Speak Up, Stand Out",
      "1× Wakil Ketua Pelaksana — R.O.I: Return on Identity",
      "Anggota Divisi Acara — seminar Bytes, Bites, and Bussiness",
    ],
  },
];

const gallery = [
  {
    src: "/images/himtika-group.jpg",
    title: "HIMTIKA — Public Relation",
    meta: "Kepengurusan",
    pos: "center 32%",
    span: "half",
  },
  {
    src: "/images/carakadita-sertijab.jpg",
    title: "CARAKADITA — Serah Terima Jabatan",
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
    title: "PKKMB 2026 — Mentor Prodi Informatika",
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
            <a href="#skill">Skill</a>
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
      </header>

      {/* HERO */}
      <section className="hero" id="home" aria-labelledby="hero-title">
        <div className="hero-grid">
          <div>
            <div className="hero-eyebrow" data-hero-meta>
              <span className="hero-tag">INFORMATIKA</span>
              <span className="hero-dot" />
              <span className="hero-tag">UNIVERSITAS PRADITA</span>
              <span className="hero-dot" />
              <span className="hero-tag">ANGKATAN 2025</span>
            </div>

            <h1 className="hero-title" id="hero-title">
              <span className="line-mask">
                <span data-hero-line>
                  Shantita <span className="serif-italic">Prometta</span>
                </span>
              </span>
              <span className="line-mask">
                <span data-hero-line>
                  belajar <span className="serif-italic">memimpin</span>,
                </span>
              </span>
              <span className="line-mask">
                <span data-hero-line>
                  lalu <span className="serif-italic">membangun</span>.
                </span>
              </span>
            </h1>

            <p className="hero-deck" data-hero-meta>
              Mahasiswa Informatika yang mulai dari mengelola orang dan acara — HIMTIKA, CARAKADITA — lalu
              mengubahnya menjadi sistem yang benar-benar bisa dipakai.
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
              <span>PORTOFOLIO / 2026</span>
              <span>01 — 04</span>
            </div>
          </div>
        </div>

        <div className="hero-intro-strip" data-reveal>
          <h2>
            Sebelum menulis kode, saya belajar <span className="serif-italic">mengurus orang</span>.
          </h2>
          <div className="hero-intro-copy">
            <p>
              Satu tahun terakhir saya habiskan di dua organisasi kampus: HIMTIKA sebagai Public Relation, lalu
              CARAKADITA sebagai Koordinator Divisi Pelatihan. Di sana saya mengurus komunikasi, menyusun program,
              dan memimpin tim pelaksana.
            </p>
            <p>
              Urutan cerita di halaman ini mengikuti urutan itu: proyek teknis yang bisa dilihat langsung,
              organisasi yang membentuk cara kerja, lalu keterampilan yang menyertainya.
            </p>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section className="section-wrap" id="proyek" aria-labelledby="proyek-title">
        <div className="section-head" data-reveal>
          <div>
            <p className="section-index">01 / Technical Projects</p>
            <h2 id="proyek-title">
              Proyek yang <span className="serif-italic">jalan</span>, bukan sekadar tampil.
            </h2>
          </div>
          <p>
            Empat repo kampus. Satu dijelaskan sampai dalam karena dipakai orang lain, tiga sisanya ringkas:
            fokus pada konsep yang dilatih, bukan klaim produk.
          </p>
        </div>

        <div className="projects-grid">
          <article className="project-card project-card--featured" data-reveal>
            <div className="project-media">
              <img
                src="/images/budcat-dashboard.jpg"
                alt="Dashboard BudCat menampilkan Daily Spending Limit, total pemasukan, pengeluaran, dan sisa anggaran"
              />
            </div>
            <div className="project-body">
              <div className="project-top">
                <span className="project-cat">Tugas Besar Rekayasa Perangkat Lunak</span>
                <span className="project-num">01</span>
              </div>
              <h3>BudCat — pengelola anggaran bulanan mahasiswa</h3>
              <p className="project-desc">
                Bukan demo tampilan: ada autentikasi, basis data, perhitungan, dan laporan yang benar-benar
                jalan. Uang saku datang sebulan sekali, pengeluaran kecil jarang dicatat, dan total saldo saja
                tidak cukup untuk memutuskan boleh belanja hari ini atau tidak.
              </p>

              <div className="budcat-pillars">
                <div className="budcat-pillar">
                  <span>01 / MASALAH</span>
                  <b>Uang terasa menipis</b>
                  <p>Baru sadar saat masih banyak hari tersisa.</p>
                </div>
                <div className="budcat-pillar">
                  <span>02 / KEPUTUSAN</span>
                  <b>Daily Spending Limit</b>
                  <p>Sisa anggaran dibagi sisa hari, dibulatkan ke bawah.</p>
                </div>
                <div className="budcat-pillar">
                  <span>03 / HASIL</span>
                  <b>Dua tipe, empat status</b>
                  <p>Aman, perlu perhatian, mendekati batas, melewati batas.</p>
                </div>
              </div>

              <div className="budcat-formula">
                <b>Sisa anggaran</b> = total anggaran − total pengeluaran
                <br />
                <b>Sisa hari</b> = hari terakhir bulan − hari ini + 1
                <br />
                <b>Batas harian</b> = floor(sisa anggaran / sisa hari)
              </div>

              <div className="tag-list">
                {["Next.js", "TypeScript", "Prisma", "MySQL", "REST API"].map((t) => (
                  <span className="tag" key={t}>
                    {t}
                  </span>
                ))}
              </div>

              <div className="project-links">
                <a className="inline-link" href="https://budcat.vercel.app/" target="_blank" rel="noreferrer">
                  Buka demo ↗
                </a>
                <a
                  className="inline-link"
                  href="https://github.com/shantita/tugas-rpl"
                  target="_blank"
                  rel="noreferrer"
                >
                  Repo GitHub ↗
                </a>
              </div>
            </div>
          </article>

          {otherProjects.map((p) => (
            <article className="project-card" key={p.id} data-reveal>
              <div className="project-media">
                <img className="project-preview-svg" src={p.preview} alt={`Pratinjau antarmuka ${p.title}`} />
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
                  <a className="inline-link" href={p.href} target="_blank" rel="noreferrer">
                    GitHub ↗
                  </a>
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
            <p className="section-index">02 / Organizations &amp; Gallery</p>
            <h2 id="org-title">
              Dua organisasi, dua cara <span className="serif-italic">belajar memimpin</span>.
            </h2>
          </div>
          <p>
            HIMTIKA mengajarkan menyampaikan pesan ke luar. CARAKADITA mengajarkan menyusun program dan
            menanggung hasilnya.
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
                  {o.role} — <span className="serif-italic">{o.org}</span>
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
          <h3>
            Dokumentasi <span className="serif-italic">kegiatan</span>
          </h3>
          <span>KLIK FOTO UNTUK MEMPERBESAR</span>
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
            <p className="section-index">03 / Skills &amp; Rekam Jejak</p>
            <h2 id="skill-title">
              Yang saya pakai, yang saya <span className="serif-italic">bawa</span>.
            </h2>
          </div>
          <p>
            Dua organisasi, tiga seminar yang saya pimpin, satu proyek yang saya selesaikan. Sisanya
            sertifikasi dan magang yang memperluas cara kerja.
          </p>
        </div>

        <div className="skills-grid">
          <div className="skills-col" data-reveal>
            <p className="section-index">Tech Stack</p>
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
            <p className="section-index">Soft Skills</p>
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
            <p className="section-index">04 / Berikutnya</p>
            <h2>
              Yang saya pelajari di organisasi
              <br />
              ikut menentukan cara saya <span className="serif-italic">membangun</span>.
            </h2>
            <p className="finale-copy">
              Untuk kesempatan belajar dan diskusi seputar Informatika.
            </p>
            <div className="finale-actions">
              <a className="btn-primary" href="https://github.com/shantita" target="_blank" rel="noreferrer">
                Kunjungi GitHub ↗
              </a>
            </div>
          </div>
          <div>
            <p className="section-index">Lokasi</p>
            <p className="finale-copy" style={{ marginTop: "var(--s-3)" }}>
              Universitas Pradita · Tangerang
              <br />
              Informatika · Angkatan 2025
            </p>
          </div>
        </div>

        <div className="finale-bottom">
          <span>SHANTITA PROMETTA · INFORMATIKA · UNIVERSITAS PRADITA</span>
          <span>PORTOFOLIO 2026</span>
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
