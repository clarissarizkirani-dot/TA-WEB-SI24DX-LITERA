"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import type { Book } from "@/services/book.service";

const categories = [
  ["Fiksi & Sastra", "▤"],
  ["Pendidikan", "◆"],
  ["Sains & Teknologi", "⚗"],
  ["Kesehatan", "♥"],
  ["Ekonomi & Bisnis", "▥"],
  ["Seni & Budaya", "◉"],
  ["Teknologi Informasi", "⚙"],
  ["Sosial & Politik", "♟"],
  ["Sejarah", "⚘"],
  ["Agama", "✧"],
  ["Bahasa & Linguistik", "◎"],
  ["Lainnya", "•••"],
];

const benefits = [
  ["▤", "Koleksi Terorganisir", "Akses ribuan buku dalam berbagai kategori."],
  ["▦", "Reservasi Buku Mudah", "Pesan buku favorit Anda kapan saja."],
  ["⬟", "Koleksi Transparan", "Pantau ketersediaan buku secara real-time."],
  ["◖", "Layanan Terpadu", "Untuk pengalaman membaca yang lebih baik."],
];

const covers: Record<string, string> = {
  habits: "cover-habits",
  dune: "cover-dune",
  laut: "cover-laut",
  filosofi: "cover-filosofi",
  bumi: "cover-bumi",
  "let-them": "cover-let-them",
  bahagia: "cover-bahagia",
  ruang: "cover-ruang",
  pulang: "cover-pulang",
  eropa: "cover-eropa",
  "clean-code": "cover-clean-code",
  "psychology-money": "cover-psychology-money",
};

function BookCover({ book, compact = false }: { book: Book; compact?: boolean }) {
  return (
    <Image
      className={`book-cover ${covers[book.cover] ?? "cover-default"}${compact ? " compact" : ""}`}
      src={`/images/books/${book.cover}.svg`}
      alt={`Sampul buku ${book.title}`}
      width={240}
      height={320}
      unoptimized
    />
  );
}

function Logo({ light = false }: { light?: boolean }) {
  return (
    <a className={`brand${light ? " brand-light" : ""}`} href="#beranda" aria-label="LITERA Beranda">
      <svg className="brand-icon" viewBox="0 0 48 36" aria-hidden="true">
        <path d="M4 5c7-2 14 0 20 5v21c-6-5-13-7-20-5V5Zm40 0c-7-2-14 0-20 5v21c6-5 13-7 20-5V5Z" fill="currentColor" />
        <path d="M24 10v21M8 9v12m32-12v12" fill="none" stroke="#fbfaf7" strokeWidth="1.5" />
      </svg>
      <span className="brand-name">LITERA</span>
    </a>
  );
}

export default function Home() {
  const [books, setBooks] = useState<Book[]>([]);
  const [allBooks, setAllBooks] = useState<Book[]>([]);
  const [query, setQuery] = useState("");
  const [submittedQuery, setSubmittedQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const params = new URLSearchParams();
    if (submittedQuery) params.set("q", submittedQuery);
    if (selectedCategory) params.set("category", selectedCategory);
    setLoading(true);
    fetch(`/api/v1/books?${params.toString()}`)
      .then((response) => {
        if (!response.ok) throw new Error("Gagal memuat katalog buku.");
        return response.json();
      })
      .then((data: { books: Book[] }) => {
        setBooks(data.books);
        if (!submittedQuery && !selectedCategory) setAllBooks(data.books);
      })
      .catch((error: unknown) => {
        console.error(error);
        setBooks([]);
      })
      .finally(() => setLoading(false));
  }, [submittedQuery, selectedCategory]);

  const displayedBooks = useMemo(
    () =>
      submittedQuery || selectedCategory
        ? books
        : books.filter((book) => book.featured),
    [books, selectedCategory, submittedQuery],
  );
  const newBooks = useMemo(() => allBooks.filter((book) => book.badge), [allBooks]);

  function searchBooks(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSelectedCategory("");
    setSubmittedQuery(query.trim());
    document.getElementById("koleksi")?.scrollIntoView({ behavior: "smooth" });
  }

  function selectCategory(category: string) {
    setSelectedCategory((current) => (current === category ? "" : category));
    setSubmittedQuery("");
    setQuery("");
    document.getElementById("koleksi")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <main id="beranda">
      <header className="site-header">
        <div className="header-inner">
          <Logo />
          <nav className="main-nav" aria-label="Navigasi utama">
            <a className="active" href="#beranda">Beranda</a>
            <a href="/katalog">Katalog Buku</a>
            <a href="/tentang">Tentang LITERA</a>
          </nav>
          <div className="header-actions">
            <a className="search-icon" href="#pencarian" aria-label="Cari buku">⌕</a>
            <a className="button button-outline button-small" href="/auth?mode=login">Login</a>
            <a className="button button-primary button-small" href="/auth?mode=register">Daftar</a>
          </div>
        </div>
      </header>

      <section className="hero">
        <div className="hero-inner">
          <div className="hero-copy">
            <p className="eyebrow">RUANG BACA UNTUK SEMUA</p>
            <h1>Temukan Pengetahuan.<br />Jelajahi Dunia.</h1>
            <p className="hero-description">
              LITERA adalah platform perpustakaan digital yang mempermudah<br className="desktop-break" />
              Anda mencari katalog buku dan mengakses berbagai sumber ilmu.
            </p>
            <form className="search-form" id="pencarian" onSubmit={searchBooks}>
              <span aria-hidden="true">⌕</span>
              <input
                aria-label="Cari judul buku, penulis, atau ISBN"
                placeholder="Cari judul buku, penulis, atau ISBN..."
                value={query}
                onChange={(event) => setQuery(event.target.value)}
              />
              <button type="submit">Cari Buku</button>
            </form>
            <div className="hero-buttons">
              <a className="button button-primary" href="/katalog">Jelajahi Katalog <span>→</span></a>
              <a className="button button-outline" href="/auth?mode=register"><span>♙</span> Daftar sebagai Anggota</a>
            </div>
          </div>
          <div className="hero-art" aria-label="Pilihan buku LITERA">
            <span className="hero-orbit" />
            <div className="hero-book hero-book-one"><b>Atomic<br />Habits</b><small>James Clear</small></div>
            <div className="hero-book hero-book-two"><small>THE</small><b>MIDNIGHT<br />LIBRARY</b><i>Matt Haig</i></div>
            <div className="hero-book hero-book-three"><b>Laut<br />Bercerita</b><i>Leila S. Chudori</i></div>
            <span className="sparkle">✦</span>
          </div>
        </div>
      </section>

      <section className="benefit-row content-width" aria-label="Keunggulan LITERA">
        {benefits.map(([icon, title, description]) => (
          <article className="benefit-card" key={title}>
            <span className="benefit-icon" aria-hidden="true">{icon}</span>
            <div><h2>{title}</h2><p>{description}</p></div>
          </article>
        ))}
      </section>

      <section className="content-section content-width" id="koleksi">
        <div className="section-heading">
          <h2>{submittedQuery ? `Hasil pencarian: ${submittedQuery}` : selectedCategory || "Koleksi Pilihan"}</h2>
          <span className="heading-rule" />
          <a href="/katalog">Lihat Semua <span>→</span></a>
        </div>
        {loading ? (
          <p className="loading-message">Memuat katalog buku...</p>
        ) : displayedBooks.length ? (
          <div className="featured-grid">
            {displayedBooks.map((book) => (
              <article className="featured-card" key={book.id}>
                <BookCover book={book} />
                <h3>{book.title}</h3>
                <p>{book.author}</p>
                <span className="category-pill">{book.category}</span>
              </article>
            ))}
          </div>
        ) : (
          <p className="loading-message">Belum ada buku yang cocok. Coba kata kunci lain.</p>
        )}
      </section>

      <section className="content-section category-section content-width">
        <div className="section-heading">
          <h2>Jelajahi Berdasarkan Kategori</h2><span className="heading-rule" /><a href="#koleksi">Lihat Semua <span>→</span></a>
        </div>
        <div className="category-grid">
          {categories.map(([name, icon]) => (
            <button
              className={`category-card${selectedCategory === name ? " selected" : ""}`}
              key={name}
              onClick={() => selectCategory(name)}
              type="button"
            >
              <span aria-hidden="true">{icon}</span>{name}
            </button>
          ))}
        </div>
      </section>

      <section className="content-section latest-section content-width" id="buku-terbaru">
        <div className="section-heading">
          <h2>Buku Terbaru</h2><span className="heading-rule" /><a href="/katalog">Lihat Semua <span>→</span></a>
        </div>
        <div className="latest-grid">
          {newBooks.map((book) => (
            <article className="latest-card" key={book.id}>
              <BookCover book={book} compact />
              <div><h3>{book.title}</h3><p>{book.author}</p></div>
              <span className="latest-badge">{book.badge}</span>
            </article>
          ))}
          {!loading && newBooks.length === 0 && <p className="loading-message">Buku terbaru akan segera hadir.</p>}
        </div>
      </section>

      <section className="stats-bar content-width" aria-label="Statistik perpustakaan">
        <div><span>▤</span><p><strong>2.450+</strong>Judul Buku</p></div>
        <div><span>▰</span><p><strong>5.800+</strong>Eksemplar</p></div>
        <div><span>♟</span><p><strong>1.200+</strong>Anggota Aktif</p></div>
        <div><span>▦</span><p><strong>18</strong>Kategori Induk</p></div>
      </section>

      <section className="join-banner" id="daftar">
        <div className="join-inner content-width">
          <svg className="join-icon" viewBox="0 0 48 36" aria-hidden="true">
            <path d="M4 5c7-2 14 0 20 5v21c-6-5-13-7-20-5V5Zm40 0c-7-2-14 0-20 5v21c6-5 13-7 20-5V5Z" fill="currentColor" />
            <path d="M24 10v21M8 9v12m32-12v12" fill="none" stroke="#163b63" strokeWidth="1.5" />
          </svg>
          <div><h2>Mulai Perjalanan Pengetahuan Anda</h2><p>Bergabunglah dengan ribuan pembaca lainnya di LITERA.</p></div>
          <a className="button button-white" href="/auth?mode=register">Daftar Sekarang <span>→</span></a>
          <span className="banner-decoration" aria-hidden="true">⌁</span>
        </div>
      </section>

      <footer className="site-footer" id="footer">
        <div className="footer-inner content-width">
          <div className="footer-brand"><Logo /><p>Membaca. Belajar. Berkembang.</p></div>
          <nav aria-label="Navigasi footer">
            <a href="#beranda">Beranda</a><a href="/katalog">Katalog Buku</a><a href="/tentang">Tentang LITERA</a><a href="/auth?mode=register">Daftar</a>
          </nav>
          <div className="social-links" aria-label="Media sosial"><a href="#instagram" aria-label="Instagram">◎</a><a href="#youtube" aria-label="YouTube">▣</a><a href="#sosial" aria-label="Media sosial">◉</a></div>
          <small>© 2025 LITERA. Semua hak dilindungi.</small>
        </div>
      </footer>
    </main>
  );
}
