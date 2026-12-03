import type { NextFunction, Request, Response } from "express";

/**
 * Apply headers that reduce common browser-side attack impact without relying on
 * a third-party middleware package. The app intentionally remains public, so
 * this does not change authentication or routing behavior.
 */
export function applySecurityHeaders(
  req: Request,
  res: Response,
  next: NextFunction
) {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Referrer-Policy", "no-referrer");
  res.setHeader(
    "Permissions-Policy",
    "camera=(), microphone=(), geolocation=(), payment=(), usb=()"
  );
  res.setHeader("Cross-Origin-Opener-Policy", "same-origin");
  res.setHeader("Cross-Origin-Resource-Policy", "same-origin");
  res.setHeader("Origin-Agent-Cluster", "?1");

  // Only send HSTS when the public request is already HTTPS. This avoids
  // forcing local HTTP development onto HTTPS while protecting deployments.
  const forwardedProtocol = req.get("x-forwarded-proto");
  if (req.protocol === "https" || forwardedProtocol === "https") {
    res.setHeader(
      "Strict-Transport-Security",
      "max-age=31536000; includeSubDomains"
    );
  }
  next();
}

/** Do not trust caller-supplied forwarding headers for abuse controls. */
export function requestPeer(req: Request) {
  return req.socket?.remoteAddress ?? req.ip ?? "unknown";
}
