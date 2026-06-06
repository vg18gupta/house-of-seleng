"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { signIn } from "next-auth/react";
import { useState } from "react";

export function RegisterForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") ?? "/shop";
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, phone, password }),
    });

    const data = await res.json();
    if (!res.ok) {
      setLoading(false);
      setError(data.error ?? "Registration failed");
      return;
    }

    const signInResult = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });

    setLoading(false);

    if (signInResult?.error) {
      router.push(`/login?callbackUrl=${encodeURIComponent(callbackUrl)}`);
      return;
    }

    window.location.href = callbackUrl;
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {error && (
        <p className="rounded-sm bg-maroon/10 px-4 py-3 text-sm text-maroon">{error}</p>
      )}
      <div>
        <label htmlFor="name" className="text-xs font-medium tracking-wide text-maroon uppercase">
          Full name
        </label>
        <input
          id="name"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="mt-1.5 w-full rounded-sm border border-maroon/20 bg-white px-4 py-2.5 text-sm outline-none focus:border-maroon"
        />
      </div>
      <div>
        <label htmlFor="email" className="text-xs font-medium tracking-wide text-maroon uppercase">
          Email
        </label>
        <input
          id="email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="mt-1.5 w-full rounded-sm border border-maroon/20 bg-white px-4 py-2.5 text-sm outline-none focus:border-maroon"
        />
      </div>
      <div>
        <label htmlFor="phone" className="text-xs font-medium tracking-wide text-maroon uppercase">
          Mobile (optional)
        </label>
        <input
          id="phone"
          type="tel"
          pattern="[6-9][0-9]{9}"
          placeholder="10-digit number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="mt-1.5 w-full rounded-sm border border-maroon/20 bg-white px-4 py-2.5 text-sm outline-none focus:border-maroon"
        />
      </div>
      <div>
        <label htmlFor="password" className="text-xs font-medium tracking-wide text-maroon uppercase">
          Password
        </label>
        <input
          id="password"
          type="password"
          required
          minLength={8}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="mt-1.5 w-full rounded-sm border border-maroon/20 bg-white px-4 py-2.5 text-sm outline-none focus:border-maroon"
        />
        <p className="mt-1 text-xs text-maroon-dark/50">At least 8 characters</p>
      </div>
      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-sm bg-maroon py-3 text-sm font-medium text-cream hover:bg-maroon-dark disabled:opacity-60"
      >
        {loading ? "Creating account…" : "Create account"}
      </button>
      <p className="text-center text-sm text-maroon-dark/70">
        Already have an account?{" "}
        <Link
          href={`/login?callbackUrl=${encodeURIComponent(callbackUrl)}`}
          className="font-medium text-maroon hover:underline"
        >
          Sign in
        </Link>
      </p>
    </form>
  );
}
