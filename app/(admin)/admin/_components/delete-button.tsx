"use client";

// A one-button form that asks "are you sure?" before running the delete Server Action
export default function DeleteButton({ action, title }: { action: () => Promise<void>; title: string }) {
  return (
    <form
      action={action}
      onSubmit={(e) => {
        if (!confirm(`Delete "${title}" forever? This cannot be undone.`)) e.preventDefault();
      }}
    >
      <button type="submit" className="text-sm font-semibold text-[#ff6b7a] transition hover:text-white">
        Delete
      </button>
    </form>
  );
}
