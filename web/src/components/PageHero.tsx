import Image from "next/image";
import Link from "next/link";

/** Photo header for the information pages: image, dark gradient, title and a short lead. */
export function PageHero({
  image,
  alt,
  title,
  lead,
  crumb,
}: {
  image: string;
  alt: string;
  title: string;
  lead?: string;
  crumb?: string;
}) {
  return (
    <section className="relative isolate overflow-hidden">
      <Image src={image} alt={alt} fill priority sizes="100vw" className="-z-10 object-cover" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#0d1525]/90 via-[#0d1525]/45 to-[#0d1525]/10" />
      <div className="mx-auto flex min-h-[360px] max-w-5xl flex-col justify-end px-4 pb-10 pt-24 text-white sm:min-h-[440px] sm:px-6">
        {crumb && (
          <nav aria-label="Yo'l" className="text-sm opacity-85">
            <Link href="/" className="hover:underline">
              Bosh sahifa
            </Link>{" "}
            / {crumb}
          </nav>
        )}
        <h1 className="mt-2 max-w-[20ch] font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl">{title}</h1>
        {lead && <p className="mt-4 max-w-[56ch] text-lg opacity-90">{lead}</p>}
      </div>
    </section>
  );
}

/** A large number with a short label (TCM-style "2500 parking spaces"). */
export function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <p className="font-display text-4xl font-bold tracking-tight sm:text-5xl">{value}</p>
      <p className="mt-1 text-muted">{label}</p>
    </div>
  );
}

export const fmt = (n: number) => n.toLocaleString("ru-RU").replace(/\u00a0/g, " ");
