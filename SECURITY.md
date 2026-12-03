# Security

CAREER OS is designed as a public student-facing application. The browser keeps a workspace UUID in local storage and uses it to synchronize the workspace with the server; this is intentionally lightweight and is not an account-authentication system.

## Included hardening

- Server-only credentials are never serialized into browser configuration.
- Express disables the `X-Powered-By` fingerprint and applies browser security headers.
- JSON and form request bodies are limited to 1 MB because the app has no file-upload feature.
- Anonymous workspace load/save requests are rate-limited per network peer.
- Orbit AI has server-controlled per-peer, per-workspace, concurrency, and daily limits.
- Workspace state and project links are validated with bounded schemas; credential-bearing project URLs are rejected.
- API responses are marked `no-store` so private workspace data is not cached by intermediaries.
- Vite development hosts are restricted to the Manus preview/local allowlist.

## Deployment guidance

Keep real `.env` files, API keys, database URLs, signing secrets, and OAuth credentials outside GitHub. Use `.env.example` only as a template. GitHub stores the source code; it does not provide the application database or server-side AI runtime.

Because the default experience is public and anonymous, do not use CAREER OS to store passwords, government IDs, financial information, health information, or other highly sensitive data. If the deployment is intended for a private group, enable the website's owner/team access control in the hosting platform before collecting personal student data.

## Reporting

For a suspected vulnerability, do not publish secrets or exploit details in a public issue. Contact the project owner privately with the affected route, reproduction steps, impact, and a minimal proof of concept.
