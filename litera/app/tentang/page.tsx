import Link from "next/link";
import { LibraryPage } from "@/components/books/library-pages";

export default function TentangPage() {
  return (
    <LibraryPage
      title="Tentang LITERA"
      description="Ruang baca digital yang membuka akses pengetahuan untuk semua."
    >
      <section className="about-section about-page-section">
        <div
          className="library-photo"
          role="img"
          aria-label="Ruang baca perpustakaan yang nyaman"
        />
        <div className="about-copy">
          <h2>Lebih dari Sekadar Perpustakaan</h2>
          <p>
            LITERA hadir untuk mendukung budaya membaca, meningkatkan literasi,
            dan membuka akses ilmu pengetahuan bagi semua kalangan.
          </p>
          <p>
            Jelajahi koleksi, temukan bacaan baru, dan kelola aktivitas membaca
            melalui satu layanan perpustakaan digital.
          </p>
          <Link className="button button-primary" href="/auth?mode=register">
            Bergabung dengan LITERA <span>→</span>
          </Link>
        </div>
      </section>
    </LibraryPage>
  );
}
