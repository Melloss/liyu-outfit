"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Brand } from "@/components/layout/Brand";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const supabase = createClient();
    const { error: signInError } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });

    setLoading(false);

    if (signInError) {
      setError("Invalid email or password.");
      return;
    }

    router.push("/admin");
    router.refresh();
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-teal-950 px-4">
      <Image
        src="/images/hero/hero-1.jpg"
        alt=""
        fill
        priority
        className="object-cover object-top opacity-30"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-teal-950/70 via-teal-950/80 to-teal-950" />
      <div className="pointer-events-none absolute -top-24 left-1/4 h-72 w-72 rounded-full bg-gold-500/20 blur-3xl" />

      <div className="glass relative w-full max-w-sm rounded-2xl p-8 shadow-2xl">
        <div className="flex flex-col items-center">
          <Brand tone="light" size="lg" />
          <p className="mt-4 text-sm text-teal-200">
            Sign in to manage your store
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-teal-100">
              Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 w-full rounded-lg border border-white/20 bg-white/10 px-3 py-2 text-sm text-white outline-none placeholder:text-teal-300 focus:border-gold-400 focus:ring-2 focus:ring-gold-400/40"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-teal-100">
              Password
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 w-full rounded-lg border border-white/20 bg-white/10 px-3 py-2 text-sm text-white outline-none placeholder:text-teal-300 focus:border-gold-400 focus:ring-2 focus:ring-gold-400/40"
            />
          </div>

          {error && <p className="text-sm text-red-300">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-gold-500 px-4 py-2.5 text-sm font-semibold text-teal-950 transition-colors hover:bg-gold-400 disabled:opacity-60"
          >
            {loading ? "Signing in..." : "Sign in"}
          </button>
        </form>
      </div>
    </div>
  );
}
