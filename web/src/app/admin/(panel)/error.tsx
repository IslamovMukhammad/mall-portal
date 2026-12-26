"use client";

export default function AdminError({ error, retry }: { error: Error & { digest?: string }; retry: () => void }) {
  return (
    <div role="alert" className="max-w-xl rounded-2xl bg-paper p-6 ring-1 ring-line sm:p-8">
      <h1 className="font-display text-2xl font-bold">Sahifa ochilmadi</h1>
      <p className="mt-3 text-muted">Baza javob bermadi yoki kutilmagan xato chiqdi. Qayta urinib ko&apos;ring. Takrorlansa, dasturchiga shu kodni ayting: {error.digest ?? "yo'q"}.</p>
      <button type="button" onClick={() => retry()} className="mt-6 rounded-xl bg-[#2350a8] px-6 py-3 font-semibold text-white hover:brightness-110">
        Qayta urinish
      </button>
    </div>
  );
}
