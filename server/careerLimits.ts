import { createHash } from "node:crypto";
import { TRPCError } from "@trpc/server";

/** Uses the network peer, never a caller-supplied header or workspace identifier.
 * Behind an ingress this intentionally shares a conservative peer limit.
 * Limits are per server instance; provider allowance remains the account-wide cap.
 */
export function createCareerLimiter({
  peerPerMinute = 24,
  globalPerDay = 240,
  maxConcurrent = 3,
} = {}) {
  const peers = new Map<string, { count: number; reset: number }>();
  let day = "";
  let total = 0;
  let active = 0;
  return {
    acquire(peer: string) {
      const now = Date.now();
      const today = new Date(now).toISOString().slice(0, 10);
      if (day !== today) {
        day = today;
        total = 0;
      }
      if (total >= globalPerDay)
        throw new TRPCError({
          code: "TOO_MANY_REQUESTS",
          message:
            "Orbit has reached today's safety limit. Your workspace is still available. Please try again tomorrow.",
        });
      if (active >= maxConcurrent)
        throw new TRPCError({
          code: "TOO_MANY_REQUESTS",
          message:
            "Orbit is helping a few students right now. Please try again in a moment.",
        });
      const key = createHash("sha256").update(peer).digest("hex");
      const bucket = peers.get(key);
      if (bucket && bucket.reset > now && bucket.count >= peerPerMinute)
        throw new TRPCError({
          code: "TOO_MANY_REQUESTS",
          message:
            "A few too many requests from this connection. Please try again in a minute.",
        });
      if (peers.size > 1000)
        for (const [id, value] of Array.from(peers))
          if (value.reset < now) peers.delete(id);
      peers.set(key, {
        count: bucket && bucket.reset > now ? bucket.count + 1 : 1,
        reset: bucket && bucket.reset > now ? bucket.reset : now + 60_000,
      });
      total += 1;
      active += 1;
      let released = false;
      return () => {
        if (!released) {
          released = true;
          active -= 1;
        }
      };
    },
  };
}

/** Lightweight fixed-window limiter for non-AI public API requests. */
export function createPeerRateLimiter({
  peerPerMinute = 180,
  maxEntries = 5000,
} = {}) {
  const peers = new Map<string, { count: number; reset: number }>();

  return {
    check(peer: string) {
      const now = Date.now();
      if (peers.size >= maxEntries) {
        for (const [id, value] of Array.from(peers)) {
          if (value.reset < now) peers.delete(id);
        }
      }

      const key = createHash("sha256").update(peer).digest("hex");
      const bucket = peers.get(key);
      if (bucket && bucket.reset > now && bucket.count >= peerPerMinute)
        throw new TRPCError({
          code: "TOO_MANY_REQUESTS",
          message: "Too many workspace requests. Please try again in a minute.",
        });

      if (!bucket && peers.size >= maxEntries)
        throw new TRPCError({
          code: "TOO_MANY_REQUESTS",
          message: "The service is busy. Please try again in a minute.",
        });

      peers.set(key, {
        count: bucket && bucket.reset > now ? bucket.count + 1 : 1,
        reset: bucket && bucket.reset > now ? bucket.reset : now + 60_000,
      });
    },
  };
}
export const careerLimiter = createCareerLimiter();
