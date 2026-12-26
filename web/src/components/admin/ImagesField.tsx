"use client";

import { useId, useState } from "react";
import { uploadImage } from "@/app/admin/(panel)/upload";

const MAX_SIDE = 1600;

/**
 * Phone photos are 5–10 MB, so they are made smaller in the browser first. Redrawing
 * also drops the hidden data in a photo, such as the place it was taken.
 */
async function shrink(file: File): Promise<Blob> {
  const image = await createImageBitmap(file);
  const scale = Math.min(1, MAX_SIDE / Math.max(image.width, image.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(image.width * scale);
  canvas.height = Math.round(image.height * scale);
  canvas.getContext("2d")!.drawImage(image, 0, 0, canvas.width, canvas.height);
  const type = file.type === "image/jpeg" ? "image/jpeg" : "image/png"; // PNG keeps a logo's transparency
  const blob = await new Promise<Blob | null>((ok) => canvas.toBlob(ok, type, 0.85));
  // a photo saved as PNG gets huge: fall back to JPEG
  if (blob && blob.size > 3_500_000) return (await new Promise<Blob | null>((ok) => canvas.toBlob(ok, "image/jpeg", 0.85))) ?? blob;
  return blob ?? file;
}

/** Pictures are uploaded when chosen; the form then saves only their addresses (one per line). */
export function ImagesField({ name, label, max, kind, storeId, defaultValue }: { name: string; label: string; max: number; kind: "stores" | "promotions"; storeId?: string | null; defaultValue: string[] }) {
  const id = useId();
  const [urls, setUrls] = useState(defaultValue);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const free = max - urls.length;

  async function add(files: FileList | null) {
    if (!files?.length) return;
    setBusy(true);
    setError("");
    for (const file of [...files].slice(0, max === 1 ? 1 : free)) {
      try {
        const form = new FormData();
        form.set("file", await shrink(file));
        const r = await uploadImage({ kind, storeId: storeId ?? null }, form);
        if (r.url) setUrls((u) => (max === 1 ? [r.url!] : [...u, r.url!]));
        else setError(r.error ?? "Rasm yuklanmadi.");
      } catch {
        setError("Bu faylni rasm sifatida ochib bo'lmadi. JPG yoki PNG tanlang.");
      }
    }
    setBusy(false);
  }

  return (
    <div>
      <p id={`${id}-l`} className="mb-1.5 font-medium">
        {label}
      </p>
      <input type="hidden" name={name} value={urls.join("\n")} />
      <ul className="flex flex-wrap gap-4">
        {urls.map((url, i) => (
          <li key={url} className="w-32">
            {/* eslint-disable-next-line @next/next/no-img-element -- a small preview in the admin form */}
            <img src={url} alt={`${label}, ${i + 1}-rasm`} className="h-32 w-32 rounded-xl bg-mist object-contain ring-1 ring-line" />
            <button type="button" onClick={() => setUrls((u) => u.filter((x) => x !== url))} className="mt-2 text-sm font-medium text-promo underline underline-offset-4">
              Olib tashlash
            </button>
          </li>
        ))}
        {(free > 0 || max === 1) && (
          <li>
            <label className={`flex h-32 w-32 cursor-pointer items-center justify-center rounded-xl border-2 border-dashed border-line px-3 text-center font-medium hover:border-floor-1 focus-within:border-floor-1 ${busy ? "opacity-60" : ""}`}>
              {busy ? "Yuklanmoqda…" : max === 1 && urls.length ? "Almashtirish" : "Rasm tanlash"}
              <input type="file" accept="image/jpeg,image/png,image/webp" multiple={max > 1} disabled={busy} aria-labelledby={`${id}-l`} aria-describedby={`${id}-h`} className="sr-only" onChange={(e) => { void add(e.target.files); e.target.value = ""; }} />
            </label>
          </li>
        )}
      </ul>
      <p id={`${id}-h`} className="mt-2 text-sm text-muted">
        {max > 1 ? `Ko'pi bilan ${max} ta. ` : ""}JPG, PNG yoki WebP. Rasm saqlash tugmasidan keyin saytda chiqadi.
      </p>
      {error && <p role="alert" className="mt-2 text-sm font-medium text-promo">{error}</p>}
    </div>
  );
}
