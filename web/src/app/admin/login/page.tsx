import type { Metadata } from "next";
import Link from "next/link";
import { LoginForm } from "./LoginForm";

export const metadata: Metadata = { title: "Kirish" };

export default function AdminLoginPage() {
  return (
    <div className="grid min-h-dvh place-items-center px-4 py-12">
      <div className="w-full max-w-md">
        <Link href="/" className="font-display text-xl font-bold tracking-tight">
          Infinity Mall
        </Link>
        <div className="mt-6 rounded-3xl bg-paper p-6 ring-1 ring-line sm:p-8">
          <h1 className="font-display text-3xl font-bold tracking-tight">Admin panelga kirish</h1>
          <p className="mt-2 text-muted">Do&apos;konlar, aksiyalar va hisobotlar uchun. Hisobni superadmin beradi.</p>
          <div className="mt-8">
            <LoginForm />
          </div>
        </div>
      </div>
    </div>
  );
}
