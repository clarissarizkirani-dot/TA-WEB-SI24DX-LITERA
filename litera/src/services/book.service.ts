export type Book = {
  id: number;
  title: string;
  author: string;
  category: string;
  tags?: string[];
  cover: string;
  featured?: boolean;
  badge?: string;
};

export const books: Book[] = [
  {
    id: 1,
    title: "Atomic Habits",
    author: "James Clear",
    category: "Pengembangan Diri",
    tags: ["Pendidikan", "Kesehatan", "Lainnya"],
    cover: "habits",
    featured: true,
  },
  {
    id: 2,
    title: "Dune",
    author: "Frank Herbert",
    category: "Fiksi Ilmiah",
    tags: ["Fiksi & Sastra", "Sains & Teknologi", "Lainnya"],
    cover: "dune",
    featured: true,
  },
  {
    id: 3,
    title: "Laut Bercerita",
    author: "Leila S. Chudori",
    category: "Sastra",
    tags: ["Fiksi & Sastra", "Seni & Budaya", "Sosial & Politik", "Sejarah", "Bahasa & Linguistik", "Lainnya"],
    cover: "laut",
    featured: true,
  },
  {
    id: 4,
    title: "Filosofi Teras",
    author: "Henry Manampiring",
    category: "Filsafat",
    tags: ["Pendidikan", "Kesehatan", "Lainnya"],
    cover: "filosofi",
    featured: true,
  },
  {
    id: 5,
    title: "Bumi Manusia",
    author: "Pramoedya Ananta Toer",
    category: "Sastra",
    tags: ["Fiksi & Sastra", "Seni & Budaya", "Sosial & Politik", "Sejarah", "Bahasa & Linguistik", "Lainnya"],
    cover: "bumi",
    featured: true,
  },
  {
    id: 6,
    title: "The Let Them Theory",
    author: "Mel Robbins",
    category: "Pengembangan Diri",
    tags: ["Pendidikan", "Kesehatan", "Lainnya"],
    cover: "let-them",
    badge: "Baru",
  },
  {
    id: 7,
    title: "Kebahagiaan Sederhana",
    author: "Andrea Hirata",
    category: "Sastra",
    tags: ["Fiksi & Sastra", "Seni & Budaya", "Lainnya"],
    cover: "bahagia",
    badge: "Baru",
  },
  {
    id: 8,
    title: "Ruang dan Waktu",
    author: "Fiersa Besari",
    category: "Sastra",
    tags: ["Fiksi & Sastra", "Seni & Budaya", "Lainnya"],
    cover: "ruang",
    badge: "Baru",
  },
  {
    id: 9,
    title: "Pulang",
    author: "Tere Liye",
    category: "Fiksi",
    tags: ["Fiksi & Sastra", "Seni & Budaya", "Lainnya"],
    cover: "pulang",
    badge: "Baru",
  },
  {
    id: 10,
    title: "99 Cahaya di Langit Eropa",
    author: "Hanum Salsabiela Rais",
    category: "Perjalanan",
    tags: ["Agama", "Sejarah", "Lainnya"],
    cover: "eropa",
    badge: "Baru",
  },
  {
    id: 11,
    title: "Clean Code",
    author: "Robert C. Martin",
    category: "Teknologi Informasi",
    tags: ["Sains & Teknologi", "Pendidikan", "Lainnya"],
    cover: "clean-code",
  },
  {
    id: 12,
    title: "The Psychology of Money",
    author: "Morgan Housel",
    category: "Ekonomi & Bisnis",
    tags: ["Pendidikan", "Lainnya"],
    cover: "psychology-money",
  },
];

export function searchBooks(query?: string | null, category?: string | null) {
  const normalizedQuery = query?.trim().toLocaleLowerCase("id");
  const normalizedCategory = category?.trim().toLocaleLowerCase("id");

  return books.filter((book) => {
    const matchesQuery =
      !normalizedQuery ||
      `${book.title} ${book.author} ${book.category} ${(book.tags ?? []).join(" ")}`
        .toLocaleLowerCase("id")
        .includes(normalizedQuery);
    const matchesCategory =
      !normalizedCategory ||
      book.category.toLocaleLowerCase("id") === normalizedCategory ||
      book.tags?.some((tag) => tag.toLocaleLowerCase("id") === normalizedCategory);
    return matchesQuery && matchesCategory;
  });
}
