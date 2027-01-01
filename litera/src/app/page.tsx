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

]