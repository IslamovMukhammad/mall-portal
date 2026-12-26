import { PageHead, PrimaryLink } from "@/components/admin/ui";

export default function AdminNotFound() {
  return (
    <div className="max-w-xl space-y-6">
      <PageHead title="Topilmadi" lead="Bu yozuv o'chirilgan yoki havola noto'g'ri." />
      <PrimaryLink href="/admin">Bosh panelga</PrimaryLink>
    </div>
  );
}
