import { createHash, timingSafeEqual } from "node:crypto";

/**
 * Compare a secret from a request with the expected one in constant time, so the
 * answer time does not reveal how many leading characters were right.
 * Hashing first makes both sides the same length.
 */
export function secretMatches(given: string | null, expected: string): boolean {
  if (!given) return false;
  const a = createHash("sha256").update(given).digest();
  const b = createHash("sha256").update(expected).digest();
  return timingSafeEqual(a, b);
}
