# Security Review Context — Annura Website

Use this file as repository context during security reviews. Re-check current implementation and deployment configuration before treating any listed control as effective.

## Scope and sensitive assets

- Waitlist submissions and recipient email addresses handled by the Resend integration.
- Server-side Resend credentials, deployment secrets, analytics configuration, and any environment variables used by route handlers.
- User-provided URL parameters, referral/redeem codes, campaign attribution values, legal/document content, and generated HTML.
- Public-site integrity, account deletion guidance, links to the mobile app, and availability of the waitlist and referral flows.

## Trust boundaries

- Treat all query parameters, form fields, headers, cookies/local storage values, referral codes, and remote requests as attacker-controlled.
- Server route handlers are privileged boundaries. Validate input, restrict methods and payload sizes, avoid leaking provider errors, and apply abuse protection where appropriate.
- The browser is untrusted. Consent and client-side checks are not authorization controls; do not place secrets or privileged decisions in client components.
- Resend, Vercel/hosting, analytics providers, and the mobile app are external trust boundaries. Send only the fields needed for the requested operation.
- Markdown rendered by legal routes is content input; verify source constraints and rendering behavior before assuming it is safe.

## Review priorities

1. `src/app/api/**` handlers, especially waitlist and IndexNow: validation, method handling, rate/abuse controls, secret use, error responses, and server-side request forgery risks.
2. Referral/redeem routes and deep-link construction: code validation, open redirects, URL scheme handling, and avoiding disclosure or enumeration of sensitive codes.
3. XSS and injection through search/query values, campaign parameters, markdown/legal content, metadata, and any use of raw HTML.
4. Secret exposure through `NEXT_PUBLIC_*`, serialized props, client bundles, source maps, logs, or error messages. Only intentionally public values belong in client-side configuration.
5. Consent-aware analytics and attribution: do not collect or transmit additional identifiers; preserve the documented consent gate and avoid putting sensitive values into URLs or analytics events.
6. Security headers and CSP in `next.config.ts`: confirm the deployed response matches the intended policy and that script/style exceptions are necessary.
7. Dependency, image, and redirect configuration; review external destinations and any future remote image or embed allowlists.
8. Deployment and container behavior, including environment separation and least-privilege runtime configuration.

## Repository-specific constraints

- Follow `AGENTS.md`, including the Next.js 16 guidance and the documented static-site and integration boundaries.
- This site has no database. Do not introduce persistence or server-side campaign collection unless there is a clear product requirement.
- Campaign attribution is client-side, consent-gated, and intentionally excludes click IDs and web-to-install tokens. Keep this boundary intact.
- The waitlist route should return an unavailable response when its required Resend configuration is missing; never expose configuration values in responses.
- Keep the documented security headers aligned with actual hosting behavior. A source config declaration alone does not prove the deployed site applies them.

## Reporting and validation

- Report reproducible issues with route/component, attacker-controlled input, prerequisites, impact, and a minimal safe reproduction. Do not include real email addresses or live credentials.
- Validate fixes with focused tests and inspect the built/deployed response when headers or runtime behavior are involved.
- This file is review context. It does not certify compliance or define a public vulnerability disclosure channel.
