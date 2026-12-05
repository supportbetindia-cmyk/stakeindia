import type { Metadata } from "next";

// Applies to every page under /admin: never show them in Google
export const metadata: Metadata = {
  title: "Admin | Stake India",
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  return <main className="mx-auto w-full max-w-5xl flex-1 px-6 py-12">{children}</main>;
}
