"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

type AuthResponse = {
    error?: string;
    user?: { role: "member" | "staff" | "admin" };
};


export function AuthForm({ mode }: { mode: "login" | "register" }) {
    const router = useRouter();
    const isRegister = mode === "register";
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [error, setError] = useState("");
    const [submitting, setSubmitting] = useState(false);

    async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

     if (isRegister && password !== confirmPassword) {
      setError("Konfirmasi kata sandi belum sama.");
      return;
    }

     setSubmitting(true);
    try {
        const response = await fetch(
             `/api/v1/auth/${isRegister ? "register" : "login"}`,
        {
            method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(
            isRegister ? { name, email, password } : { email, password },
          ),
        },
      );
      const data = (await response.json()) as AuthResponse;

      if (!response.ok || !data.user) {
        setError(data.error ?? "Permintaan tidak berhasil. Silakan coba lagi.");
        return;
      }
      const destination =
        data.user.role === "admin"
          ? "/admin"
          : data.user.role === "staff"
            ? "/staff"
            : "/member/dashboard";
      router.replace(destination);
      router.refresh();
       } catch (cause) {
      console.error("Authentication request failed:", cause);
      setError("Tidak dapat terhubung ke server. Coba lagi sebentar.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="auth-page">
      <header className="auth-header">
        <Link className="workspace-brand" href="/">LITERA</Link>
        <Link href="/">Kembali ke beranda</Link>
      </header>
      <section className="auth-card">
        <p className="workspace-eyebrow">LITERA DIGITAL LIBRARY</p>
        <h1>{isRegister ? "Buat akun anggota" : "Selamat datang kembali"}</h1>
        <p className="auth-intro">
          {isRegister
            ? "Daftar untuk menjelajahi koleksi dan mengelola aktivitas membaca Anda."
            : "Masuk untuk melanjutkan perjalanan membaca Anda."}
        </p>
        <form className="auth-form" onSubmit={submit}>
          {isRegister && (
            <label>
              Nama lengkap
              <input
                autoComplete="name"
                maxLength={80}
                minLength={2}
                onChange={(event) => setName(event.target.value)}
                required
                value={name}
              />
            </label>
          )}
          <label>
            Email
            <input
              autoComplete="email"
              onChange={(event) => setEmail(event.target.value)}
              required
              type="email"
              value={email}
            />
          </label>
          <label>
            Kata sandi
            <input
              autoComplete={isRegister ? "new-password" : "current-password"}
              maxLength={72}
              minLength={8}
              onChange={(event) => setPassword(event.target.value)}
              required
              type="password"
              value={password}
            />
            {isRegister && <small>Gunakan minimal 8 karakter.</small>}
          </label>
          {isRegister && (
            <label>
              Konfirmasi kata sandi
              <input
                autoComplete="new-password"
                maxLength={72}
                minLength={8}
                onChange={(event) => setConfirmPassword(event.target.value)}
                required
                type="password"
                value={confirmPassword}
              />
            </label>
          )}
          {error && <p className="auth-error" role="alert">{error}</p>}
          <button className="workspace-primary-button auth-submit" disabled={submitting} type="submit">
            {submitting
              ? "Memproses..."
              : isRegister
                ? "Daftar sebagai anggota"
                : "Masuk"}
          </button>
        </form>
        <p className="auth-switch">
          {isRegister ? "Sudah punya akun?" : "Belum punya akun?"}{" "}
          <Link href={`/auth?mode=${isRegister ? "login" : "register"}`}>
            {isRegister ? "Masuk" : "Daftar sekarang"}
          </Link>
        </p>
      </section>
    </main>
  );
}
  