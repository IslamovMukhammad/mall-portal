"use client";

export function PrintButton() {
  return (
    <button type="button" onClick={() => window.print()} className="rounded-xl bg-paper px-5 py-3 font-medium ring-1 ring-line hover:ring-ink">
      Chop etish
    </button>
  );
}
