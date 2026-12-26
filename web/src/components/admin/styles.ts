import type { Tone } from "@/components/admin/ui";
import type { ContractState, Tier } from "@/lib/admin/commerce";
import type { PromoState, StoreStatus } from "@/lib/admin/validate";

export const inputClass =
  "w-full rounded-xl border border-line bg-paper px-4 py-3 text-base text-ink outline-none placeholder:text-muted focus:border-floor-1 focus:ring-2 focus:ring-floor-1/25 aria-[invalid=true]:border-[#b2304a]";

/** Selects get their own arrow: the browser's sits against the rounded edge. */
export const selectClass = `${inputClass} appearance-none bg-[url('data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20width=%2218%22%20height=%2218%22%20viewBox=%220%200%2024%2024%22%20fill=%22none%22%20stroke=%22%238892a6%22%20stroke-width=%222%22%3E%3Cpath%20d=%22m6%209%206%206%206-6%22/%3E%3C/svg%3E')] bg-[length:18px] bg-[right_1rem_center] bg-no-repeat pr-11`;

export const STATUS_TONE: Record<StoreStatus, Tone> = { active: "good", renovation: "wait", closed: "wait", vacant: "idle" };
export const PROMO_TONE: Record<PromoState, Tone> = { pending: "wait", active: "good", planned: "good", hidden: "idle", ended: "idle" };
export const CONTRACT_TONE: Record<ContractState, Tone> = { none: "idle", running: "good", ending: "wait", over: "bad" };
export const TIER_TONE: Record<Tier, Tone> = { silver: "idle", gold: "wait", platinum: "strong" };
