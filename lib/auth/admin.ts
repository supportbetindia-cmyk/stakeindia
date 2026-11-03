import { redirect } from "next/navigation";
import { connection } from "next/server";
import { auth } from "@/lib/auth/server";

// The real lock for admin pages and server actions. proxy.ts only redirects; this checks every time.
export async function requireAdmin() {
  await connection(); // wait for a real visitor, so Next.js never tries to pre-build this at build time
  const { data: session } = await auth.getSession();
  if (!session?.user) redirect("/login/");
  const admin = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  if (!admin || session.user.email.toLowerCase() !== admin) redirect("/"); // signed in, but not you
  return session.user;
}
