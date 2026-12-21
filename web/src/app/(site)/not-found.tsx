import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-20 sm:px-6">
      <h1 className="font-display text-3xl font-bold">Bunday sahifa yo'q</h1>
      <p className="mt-3 text-muted">Havola eskirgan yoki do'kon savdo markazidan chiqib ketgan bo'lishi mumkin.</p>
      <Link href="/stores" className="mt-6 inline-block font-medium underline underline-offset-4">
        Barcha do'konlarni ko'rish
      </Link>
    </div>
  );
}
