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
]

const benefits = [
  ["▤", "Koleksi Terorganisir", "Akses ribuan buku dalam berbagai kategori."],
  ["▦", "Reservasi Buku Mudah", "Pesan buku favorit Anda kapan saja."],
  ["⬟", "Koleksi Transparan", "Pantau ketersediaan buku secara real-time."],
  ["◖", "Layanan Terpadu", "Untuk pengalaman membaca yang lebih baik."],

]