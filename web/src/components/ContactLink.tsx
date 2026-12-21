"use client";

import { sendEvent } from "@/lib/events";

type Props = {
  kind: "phone" | "telegram" | "instagram";
  href: string;
  storeId: string;
  children: React.ReactNode;
  className?: string;
};

/** A contact link that records a contact_click before leaving the page. */
export function ContactLink({ kind, href, storeId, children, className }: Props) {
  const external = kind !== "phone";
  return (
    <a
      href={href}
      className={className}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      onClick={() => sendEvent({ type: "contact_click", store_id: storeId, query: kind })}
    >
      {children}
    </a>
  );
}
