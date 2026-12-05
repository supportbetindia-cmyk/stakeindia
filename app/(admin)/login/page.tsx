import { SignIn } from "@clerk/nextjs";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admin Login | Stake India",
  robots: { index: false, follow: false }, // never show this page in Google
};

// Clerk's ready-made sign-in box: email + password, "Forgot password?", and the email code step.
// routing="hash" keeps every step on /login/, so no catch-all route is needed.
export default function LoginPage() {
  return (
    <main className="flex flex-1 items-center justify-center bg-navy px-6 py-16">
      <SignIn routing="hash" fallbackRedirectUrl="/admin/" />
    </main>
  );
}
