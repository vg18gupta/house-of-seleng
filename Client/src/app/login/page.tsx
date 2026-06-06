import { Suspense } from "react";
import { LoginForm } from "../../components/LoginForm";
import { Logo } from "../../components/Logo";

export const metadata = { title: "Sign in" };

export default function LoginPage() {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center px-4 py-16 sm:px-6">
      <Logo size="md" href="/" circular />
      <h1
        className="mt-8 text-3xl text-maroon"
        style={{ fontFamily: "var(--font-serif)" }}
      >
        Welcome back
      </h1>
      <p className="mt-2 text-center text-sm text-maroon-dark/70">
        Sign in to save your bag and checkout with delivery details.
      </p>
      <div className="mt-8 w-full rounded-sm border border-maroon/10 bg-white p-6 shadow-sm">
        <Suspense fallback={<p className="text-sm text-maroon-dark/60">Loading…</p>}>
          <LoginForm />
        </Suspense>
      </div>
    </div>
  );
}
