import { Suspense } from "react";
import { RegisterForm } from "../../components/RegisterForm";
import { Logo } from "../../components/Logo";

export const metadata = { title: "Create account" };

export default function RegisterPage() {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center px-4 py-16 sm:px-6">
      <Logo size="md" href="/" circular />
      <h1
        className="mt-8 text-3xl text-maroon"
        style={{ fontFamily: "var(--font-serif)" }}
      >
        Create account
      </h1>
      <p className="mt-2 text-center text-sm text-maroon-dark/70">
        Join House of Seleng to shop, save your bag, and track orders.
      </p>
      <div className="mt-8 w-full rounded-sm border border-maroon/10 bg-white p-6 shadow-sm">
        <Suspense fallback={<p className="text-sm text-maroon-dark/60">Loading…</p>}>
          <RegisterForm />
        </Suspense>
      </div>
    </div>
  );
}
