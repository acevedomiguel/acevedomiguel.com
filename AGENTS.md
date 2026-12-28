# AGENTS.md

Guidance for AI agents working in this repository.

## This repository is public

`acevedomiguel.com` is a **public** GitHub repository. Everything committed here is
visible to anyone, forever.

Professional resume and contact details in `public/resume.json`, `public/resume.pdf`,
`pages/contact/`, and `lib/seo/config.ts` are **intentionally public**.

**Never commit or upload sensitive data.** This includes:

- **Secrets, keys, and tokens:** API keys, bearer/OAuth tokens, private keys,
  certificates, webhook secrets, `.env` files, and credentials in code, tests, scripts,
  or workflows.
- **Client-side env var exposure:** `NEXT_PUBLIC_*` variables are baked into the public
  static bundle; only use them for client-safe public write/project keys (e.g., PostHog
  project tokens), never private API keys or admin secrets.
- **AI context, tooling configs, and transcripts:** local AI tool directories or configs
  (`opencode.jsonc`, `.mcp.json`, `.claude/`, `.cursor/`, `.codex/`, `.gemini/`,
  `.superpowers/`, `openspec/`, `*.local.md`, `AGENTS.local.md`, `CLAUDE.local.md`),
  prompt logs, chat transcripts, scratchpads, or memory dumps. Do not push Git notes
  containing AI prompts or transcripts (verify `refs/notes/ai` has no prompts if notes
  are synced).
- **CI/CD & infrastructure details:** keep all CI secrets in `${{ secrets.* }}`; never
  hardcode SSH usernames, hostnames, internal IPs, account IDs, or remote server paths
  in workflows or configs.
- **Private/non-resume PII & unreferenced public files:** home street addresses, dates
  of birth, government IDs, client/confidential data, or stale/unreferenced files under
  `public/` (everything in `public/` is served publicly at the site root).
- **Editor/OS artifacts & local paths:** `.DS_Store`, `.vscode/`, `.idea/`,
  `tsconfig.tsbuildinfo`, or absolute local paths (`/Users/...`, `/home/...`,
  `C:\Users\...`).

## Deletion does not undo exposure

Git keeps every committed version. Removing a file in a later commit does **not** remove
it from history — it stays reachable on the public remote. If sensitive data is committed
by accident:

1. Rotate/revoke the exposed credential immediately.
2. Remove the data from the entire history (e.g. `git filter-repo`), then force-push.
3. Treat anything that was public as compromised.

## Before committing

- The `.githooks/pre-commit` hook automatically runs `node scripts/check-secrets.js --staged`
  before every commit (activated via `npm run prepare` / `git config core.hooksPath .githooks`).
  Never bypass it with `--no-verify`.
- Run `npm run check:secrets` to verify no forbidden files, AI context, secrets, or
  local paths are tracked.
- Review `git status` and `git diff --staged` for untracked AI/local files, secrets,
  and local paths.
- Keep the ignore rules in `.gitignore` current.
- Prefer obvious fake values (`test-token`, `YOUR_TOKEN_HERE`) in tests and committed
  examples, never real values.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
