"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { Book } from "@/services/book.service";

function CatalogCard({
  book,
  onSelect,
}: {
  book: Book;
  onSelect: (book: Book) => void;
}) {
  return (
    <article className="catalog-card">
      <Image
        className="catalog-art"
        src={`/images/books/${book.cover}.svg`}
        alt={`Sampul buku ${book.title}`}
        width={240}
        height={320}
        unoptimized
      />
      <div className="catalog-card-info">
        <span className="catalog-category">{book.category}</span>
        <h2>{book.title}</h2>
        <p>{book.author}</p>
        <button className="catalog-detail-link" onClick={() => onSelect(book)} type="button">
          Lihat detail <span aria-hidden="true">→</span>
        </button>
      </div>
    </article>
  );
}

export default function KatalogPage() {
  const [books, setBooks] = useState<Book[]>([]);
  const [allBooks, setAllBooks] = useState<Book[]>([]);
  const [query, setQuery] = useState("");
  const [submittedQuery, setSubmittedQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const params = new URLSearchParams();
    if (submittedQuery) params.set("q", submittedQuery);
    if (selectedCategory) params.set("category", selectedCategory);
    setLoading(true);
    setError("");

    fetch(`/api/v1/books?${params.toString()}`)
      .then((response) => {
        if (!response.ok) throw new Error("Katalog buku gagal dimuat.");
        return response.json();
      })
      .then((data: { books: Book[] }) => {
        setBooks(data.books);
        if (!submittedQuery && !selectedCategory) setAllBooks(data.books);
      })
      .catch((cause: unknown) => {
        console.error(cause);
        setError("Katalog buku gagal dimuat. Silakan coba kembali.");
      })
      .finally(() => setLoading(false));
  }, [submittedQuery, selectedCategory]);

  const categories = Array.from(
    new Set(allBooks.flatMap((book) => [book.category, ...(book.tags ?? [])])),
  ).sort();

  return (
    <main className="workspace-page">
      <header className="workspace-header">
        <Link className="workspace-brand" href="/">LITERA</Link>
        <nav aria-label="Navigasi LITERA">
          <Link href="/">Beranda</Link>
          <Link href="/katalog" aria-current="page">Katalog Buku</Link>
          <Link href="/tentang">Tentang LITERA</Link>
          <Link href="/auth?mode=login">Login</Link>
          <Link href="/auth?mode=register">Daftar</Link>
        </nav>
      </header>
      <div className="workspace-content">
        <div className="workspace-heading">
          <p className="workspace-eyebrow">LITERA DIGITAL LIBRARY</p>
          <h1>Katalog Buku</h1>
          <p>Temukan bacaan berikutnya dari koleksi pilihan LITERA.</p>
        </div>
        <form
          className="catalog-search"
          onSubmit={(event) => {
            event.preventDefault();
            setSelectedBook(null);
            setSelectedCategory("");
            setSubmittedQuery(query.trim());
          }}
        >
          <input
            aria-label="Cari buku"
            placeholder="Cari judul, penulis, atau kategori..."
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          <button type="submit">Cari buku</button>
        </form>
        <div className="catalog-filters" aria-label="Filter kategori buku">
          <button
            aria-pressed={!selectedCategory}
            className={!selectedCategory ? "selected" : ""}
            onClick={() => {
              setSelectedBook(null);
              setSelectedCategory("");
              setQuery("");
              setSubmittedQuery("");
            }}
            type="button"
          >
            Semua buku
          </button>
          {categories.map((category) => (
            <button
              aria-pressed={selectedCategory === category}
              className={selectedCategory === category ? "selected" : ""}
              key={category}
              onClick={() => {
                setSelectedBook(null);
                setSelectedCategory(category);
                setQuery("");
                setSubmittedQuery("");
              }}
              type="button"
            >
              {category}
            </button>
          ))}
        </div>
        {selectedCategory && <p className="catalog-result-label">Kategori: {selectedCategory}</p>}
        {loading ? (
          <p className="workspace-message">Memuat koleksi...</p>
        ) : error ? (
          <p className="workspace-message workspace-error">{error}</p>
        ) : books.length ? (
          <div className="catalog-grid">
            {books.map((book) => (
              <CatalogCard book={book} key={book.id} onSelect={setSelectedBook} />
            ))}
          </div>
        ) : (
          <p className="workspace-message">Buku tidak ditemukan. Coba kata kunci lain.</p>
        )}
        {selectedBook && (
          <article className="book-detail catalog-detail-panel" id="detail-buku">
            <Image
              className="catalog-art detail-cover"
              src={`/images/books/${selectedBook.cover}.svg`}
              alt={`Sampul buku ${selectedBook.title}`}
              width={240}
              height={320}
              unoptimized
            />
            <div className="detail-copy">
              <button
                className="catalog-detail-close"
                onClick={() => setSelectedBook(null)}
                type="button"
              >
                Tutup detail
              </button>
              <span className="catalog-category">{selectedBook.category}</span>
              <h2>{selectedBook.title}</h2>
              <p className="detail-author">Oleh {selectedBook.author}</p>
              <p>Buku ini tersedia dalam katalog LITERA. Hubungi petugas untuk informasi ketersediaan dan peminjaman.</p>
              <div className="detail-actions">
                <Link className="workspace-primary-button" href="/auth?mode=login">Masuk sebagai anggota</Link>
                <Link className="workspace-secondary-button" href="/katalog">Kembali ke katalog</Link>
              </div>
            </div>
          </article>
        )}
      </div>
    </main>
  );
}
