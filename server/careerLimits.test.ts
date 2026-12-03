import { describe, expect, it } from "vitest";
import { createCareerLimiter } from "./careerLimits";

describe("server-controlled career AI limits", () => {
  it("cannot be bypassed by changing workspace identifiers", () => {
    const limiter = createCareerLimiter({ peerPerMinute: 2 });
    limiter.acquire("same-server-peer")();
    limiter.acquire("same-server-peer")();
    expect(() => limiter.acquire("same-server-peer")).toThrow(/connection/);
    expect(() => limiter.acquire("different-peer")).not.toThrow();
  });
  it("limits concurrent requests and safely releases a slot once", () => {
    const limiter = createCareerLimiter({ maxConcurrent: 1 });
    const release = limiter.acquire("peer-a");
    expect(() => limiter.acquire("peer-b")).toThrow(/helping/);
    release();
    release();
    expect(() => limiter.acquire("peer-b")).not.toThrow();
  });
  it("enforces an overall daily safety cap", () => {
    const limiter = createCareerLimiter({ globalPerDay: 2 });
    limiter.acquire("peer-a")();
    limiter.acquire("peer-b")();
    expect(() => limiter.acquire("new-peer")).toThrow(/today/);
  });
});
