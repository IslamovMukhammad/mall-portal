"use client";

export default function SiteError({ retry }: { error: Error; retry: () => void }) {
  return (
    <div role="alert" className="shell py-20">
      <h1 className="font-display text-3xl font-bold tracking-tight sm:text-5xl">Sahifa ochilmadi</h1>
      <p className="mt-4 max-w-[50ch] text-lg text-muted">Bizda vaqtincha nosozlik. Bir daqiqadan keyin qayta urinib ko&apos;ring.</p>
      <button type="button" onClick={() => retry()} className="mt-8 rounded-xl bg-[#2350a8] px-6 py-3 font-semibold text-white hover:brightness-110">
        Qayta urinish
      </button>
    </div>
  );
}
