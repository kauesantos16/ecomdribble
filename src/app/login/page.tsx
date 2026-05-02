"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

export default function LoginPage() {
  const [email, setEmail]   = useState("");
  const [sent, setSent]     = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError]   = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const supabase = createClient();
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: { emailRedirectTo: `${window.location.origin}/auth/callback` },
    });

    if (error) setError(error.message);
    else setSent(true);
    setLoading(false);
  }

  return (
    <div className="min-h-screen bg-[#f8f8f8] flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        {/* Logo */}
        <div className="mb-10 text-center">
          <span className="text-2xl font-bold tracking-tight text-neutral-900">
            UI<span className="text-[#ea4c89]">Vault</span>
          </span>
          <p className="mt-2 text-sm text-neutral-400">
            Galeria fechada de referências de UI
          </p>
        </div>

        {sent ? (
          <div className="rounded-2xl border border-neutral-200 bg-white p-8 text-center shadow-sm">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#ea4c89]/10">
              <svg className="h-6 w-6 text-[#ea4c89]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <h2 className="text-base font-semibold text-neutral-900">Verifique seu email</h2>
            <p className="mt-2 text-sm text-neutral-500">
              Enviamos um link de acesso para{" "}
              <span className="font-medium text-neutral-800">{email}</span>
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="rounded-2xl border border-neutral-200 bg-white p-8 shadow-sm">
            <h1 className="mb-6 text-lg font-semibold text-neutral-900">Entrar no UIVault</h1>

            <div className="mb-4">
              <label htmlFor="email" className="mb-1.5 block text-xs font-medium text-neutral-500">
                Email
              </label>
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="seu@email.com"
                className="w-full rounded-xl border border-neutral-200 bg-neutral-50 px-3.5 py-2.5 text-sm text-neutral-900 placeholder-neutral-400 outline-none transition focus:border-[#ea4c89] focus:ring-1 focus:ring-[#ea4c89]"
              />
            </div>

            {error && <p className="mb-4 text-xs text-red-500">{error}</p>}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-[#ea4c89] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#d44478] disabled:opacity-50"
            >
              {loading ? "Enviando..." : "Enviar link de acesso"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
