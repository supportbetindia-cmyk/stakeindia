import type { Metadata } from "next";
import LoginForm from "./login-form";

export const metadata: Metadata = {
  title: "Admin Login | Stake India",
  robots: { index: false, follow: false }, // never show this page in Google
};

export default function LoginPage() {
  return (
    <main className="flex flex-1 items-center justify-center bg-navy px-6 py-16">
      <div className="w-full max-w-sm rounded-2xl bg-soft p-8 ring-1 ring-line">
        <h1 className="font-display text-3xl font-extrabold text-fg">Admin login</h1>
        <p className="mt-2 text-sm text-ink">Sign in to manage blog posts.</p>
        <LoginForm />
      </div>
    </main>
  );
}
