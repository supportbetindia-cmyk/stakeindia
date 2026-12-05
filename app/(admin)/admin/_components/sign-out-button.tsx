"use client";

import { SignOutButton as ClerkSignOut } from "@clerk/nextjs";

export default function SignOutButton() {
  return (
    <ClerkSignOut redirectUrl="/login/">
      <button
        type="button"
        className="rounded-lg border border-line px-5 py-2.5 text-sm font-semibold text-fg transition hover:border-brand"
      >
        Sign out
      </button>
    </ClerkSignOut>
  );
}
