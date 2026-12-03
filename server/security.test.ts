import { describe, expect, it, vi } from "vitest";
import { applySecurityHeaders } from "./_core/security";

describe("HTTP security headers", () => {
  it("sets browser isolation and transport protections", () => {
    const setHeader = vi.fn();
    const req = {
      protocol: "https",
      get: () => undefined,
    };
    const next = vi.fn();

    applySecurityHeaders(req as never, { setHeader } as never, next);

    expect(setHeader).toHaveBeenCalledWith("X-Content-Type-Options", "nosniff");
    expect(setHeader).toHaveBeenCalledWith("Referrer-Policy", "no-referrer");
    expect(setHeader).toHaveBeenCalledWith(
      "Strict-Transport-Security",
      "max-age=31536000; includeSubDomains"
    );
    expect(next).toHaveBeenCalledOnce();
  });
});
