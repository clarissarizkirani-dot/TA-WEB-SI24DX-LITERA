"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import type { Book } from "@/services/book.service";

const categories = [

]

const benefits = [

]

const covers: Record<string, string> = {
}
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

  return (
  <main id="beranda">
  <header className="site-header">
 <div className="header-inner"></div>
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
  </header>
  <section className="hero">
<div className="hero-inner">
<div className="hero-copy">
  <p className="eyebrow">RUANG BACA UNTUK SEMUA</p>
  <h1>Temukan Pengetahuan.<br />Jelajahi Dunia.</h1>
</div>
  <p className="hero-description">
    LITERA adalah platform perpustakaan digital yang mempermudah<br className="desktop-break" />
    Anda mencari katalog buku dan mengakses berbagai sumber ilmu.
  </p>

  <button type="submit">Cari Buku</button>
  <div className="hero-buttons">
  <a className="button button-primary" href="/katalog">Jelajahi Katalog <span>→</span></a>
  <a className="button button-outline" href="/auth?mode=register"><span>♙</span> Daftar sebagai Anggota</a>

