---
title: "7 Security Holes in Lovable, Bolt & Cursor Apps"
description: "Shipped a prototype in Lovable, Bolt.new, Cursor, or v0? Check these 7 production security holes — open Supabase RLS, leaked client keys, missing auth checks & unvalidated webhooks — before real users arrive."
slug: "vibe-code-security-checklist-cursor-lovable-bolt"
date: "Dec 24, 2026"
keywords:
  - vibe code security checklist
  - lovable security issues
  - bolt.new production checklist
  - cursor app security
  - supabase rls checklist
  - ai code cleanup services
  - harden ai generated app
---

# 7 Security Holes in Lovable, Bolt & Cursor Apps

Most AI-generated apps fail security review for the same seven reasons: open database rules, API keys exposed in the browser bundle, auth checks that only run in the UI, unprotected server routes, unverified webhooks, missing rate limits, and no test guardrails on billing or data mutations. None of these break the demo. All of them break production.

Tools like Lovable, Bolt.new, v0, Replit, and Cursor are genuinely great at getting a working interface on screen in a weekend. What they optimize for is a happy path that looks done. Security lives on the unhappy path — what happens when a signed-out visitor calls your API directly, tampers with a user ID in a request body, or hits a webhook twice.

Here is the exact checklist to run before putting real customer data or Stripe keys behind a vibe-coded app.

## 1. Open Supabase or Firebase rules (missing RLS)

This is the single most common issue in AI-generated SaaS apps. The app works seamlessly because tables are created with Row Level Security (RLS) disabled or with a permissive policy like `using (true)`. Anyone who opens browser DevTools can grab the public anon key and project URL, query the REST endpoint directly, and dump every user's rows.

What to check:
- Confirm RLS is **enabled** on every table in `public` — not just the `users` table.
- Audit `SELECT`, `INSERT`, `UPDATE`, and `DELETE` policies separately; an open `INSERT` or `UPDATE` policy lets attackers overwrite other tenants' data.
- Never trust a `user_id` or `organization_id` sent from the client body; always derive ownership from `auth.uid()` inside the policy or verified server session.

## 2. Private API keys leaked in client bundles

When an AI coding tool wants a quick fix, it will often place an OpenAI, Anthropic, Stripe secret, Twilio, or Supabase `service_role` key inside a file prefixed with `NEXT_PUBLIC_` or `VITE_` — or import a helper inside a `"use client"` component. Once bundled, that key is readable by anyone who views source.

What to check:
- Search your entire repo for `service_role`, `sk-`, `sk_live_`, `TWILIO_`, and any third-party token name.
- Inspect the built client bundle (`.next/static` or `dist/`) — not just `.env.local` — for secret values.
- If a real key was ever committed to Git history or shipped publicly, **rotate it immediately**; deleting the line from HEAD does not revoke it.

## 3. UI-only auth checks (broken API authorization)

Hiding a button or redirecting inside a React layout does not secure the endpoint behind it. Vibe-coded apps routinely protect the `/admin` page visually while leaving `/api/admin/users` or `/api/invoices/[id]` completely open to any authenticated (or unauthenticated) request.

What to check:
- Verify every API route handler and Server Action independently checks the session **and** role/tenant ownership before reading or writing data.
- Test insecure direct object reference (IDOR): log in as User A and request User B's record ID directly with `curl`. It should return `403` or `404`, never User B's payload.

## 4. Unverified payment and messaging webhooks

AI generators frequently write `/api/webhooks/stripe` or Twilio handlers that parse `req.json()` and immediately upgrade a user's plan, grant credits, or send SMS messages without verifying the cryptographic signature header. Worse, they often lack idempotency checks, so retried webhook deliveries charge or grant credits twice.

What to check:
- Verify the raw request body signature (`stripe-signature`, `X-Twilio-Signature`, etc.) before trusting any event payload.
- Store processed event IDs with a unique database constraint so retries are safely ignored.
- Grant entitlements strictly from verified webhook events — never from a client redirect URL like `/checkout/success?paid=true`.

## 5. Missing input validation and rate limiting

A prompt that asks for a form or AI chat endpoint rarely asks for schema validation, payload size caps, or per-user throttling. That leaves your OpenAI/Anthropic bill wide open to abuse and lets malformed payloads crash downstream database writes.

What to check:
- Validate every API input with a strict schema (e.g., Zod or Pydantic) on the server, rejecting unexpected fields and oversized payloads.
- Add rate limiting on login, signup, password reset, contact forms, and any LLM-backed endpoint.
- Cap `max_tokens` and add spend alerts on your AI provider accounts so a loop cannot run up a surprise bill overnight.

## 6. Unindexed queries and N+1 loops hiding behind 10 test rows

Everything feels instant with five mock accounts. The moment 50 real users load a dashboard simultaneously, unindexed foreign-key lookups, client-side `useEffect` fetch waterfalls, and missing connection pooling stall the database and trigger timeouts.

What to check:
- Run `EXPLAIN ANALYZE` on your five heaviest queries and add indexes on columns used in `WHERE`, `JOIN`, and `ORDER BY` clauses — especially `tenant_id`, `user_id`, and `created_at`.
- Replace sequential fetches inside loops with batched SQL queries or joins.
- Use a transaction pooler (such as Supavisor or PgBouncer) in serverless deployments so concurrent requests do not exhaust PostgreSQL connections.

## 7. Zero automated checks on revenue paths

When you iterate by prompting, a small change in a 1,500-line component can silently break signup, checkout, or permissions. Without strict TypeScript (`"no any"`), linting, and basic integration tests, the first person to find the regression is a paying customer.

What to check:
- Turn on TypeScript `strict: true` and remove silent `@ts-ignore` / `any` escape hatches around database types.
- Add even 5–10 focused integration tests covering signup/login, tenant isolation, checkout webhook handling, and your core mutation.
- Run type-checking, lint, and tests automatically in CI before merging to `main`.

## Summary checklist before launch

| Area | Minimum production bar |
| :--- | :--- |
| Database access | RLS enabled on every table; tested with User A vs. User B |
| Secrets | Zero private keys in client bundle or Git history; leaked keys rotated |
| Endpoints | Server-side session + ownership check on every API route & Server Action |
| Webhooks | Signature verified on raw body; idempotency key stored in DB |
| Inputs & AI routes | Zod/Pydantic validation, rate limits, `max_tokens` cap, spend alerts |
| Performance | Indexes on filter/join keys; connection pooling enabled |
| Guardrails | `strict: true`, CI checks, integration tests on auth & billing |

If you already built on a platform you do not own, first check whether you can export and self-host your code — we covered that trap in our piece on the [Google Opal shutdown and code ownership](https://www.acumoai.com/articles/google-opal-shutdown-code-ownership). If you are deciding whether to fix what you have or start fresh, read our [refactor vs. rebuild cost guide for vibe-coded apps](https://www.acumoai.com/articles/refactor-vs-rebuild-ai-generated-codebase).

## FAQ

### Are Lovable and Bolt.new apps safe to launch without a security audit?

They are safe for quick demos and validation with throwaway test data, but rarely safe for real customer data or live payments straight out of the generator. AI builders routinely leave Supabase RLS policies open, mix client and server logic, or omit webhook verification. Run a structured audit — RLS, secrets, API authorization, and billing webhooks — before opening to paying users.

### What is the most common security flaw in AI-generated SaaS apps?

Open or missing Row Level Security (RLS) in Supabase and Firebase, closely followed by private API keys placed inside client-side bundles (`NEXT_PUBLIC_` / `VITE_`). Both allow anyone with browser DevTools to read or modify database records or abuse paid third-party APIs.

### Can non-technical founders keep using Cursor after a codebase cleanup?

Yes — Cursor and similar AI coding tools actually work much better on a cleaned-up repo. Breaking 1,500-line god files into small typed modules, syncing database types, and adding concise `.cursorrules` instructions drastically reduces hallucinations and prevents one prompt from breaking unrelated features.

### How long does it take to harden a vibe-coded prototype for production?

For most Next.js, React, Supabase, Node.js, or Python apps built in Cursor, Lovable, Bolt.new, or v0, a focused hardening sprint takes 1 to 2 weeks: week one closes security, RLS, secrets, and auth gaps; week two modularizes brittle components, adds database indexes, and installs CI and revenue-path tests.

---

Already have traction on a Cursor, Lovable, Bolt.new, or v0 prototype and need it hardened without starting over? Our [AI code cleanup and hardening service](https://www.acumoai.com/services/codebase-cleanup) preserves your UI and product logic while locking down security, RLS, types, and tests in 1–2 weeks — or [book a free 30-minute System Blueprint call](https://calendly.com/teamacumo/30min) to review your repo under NDA.
