# AGENTS.md

Guidance for AI agents working in this repository.

## This repository is public

`acevedomiguel.com` is a **public** GitHub repository. Everything committed here is
visible to anyone, forever.

**Never commit or upload sensitive data.** This includes:

- Credentials, API keys, tokens, private keys, and certificates
- `.env` files or any file holding secrets (use environment variables / a secret manager)
- Personal or private information that is not intentionally published (home address,
  date of birth, government IDs, private contact details, customer or client data)
- Confidential documents, contracts, internal infrastructure details (hostnames, IPs,
  account IDs, internal URLs)
- Editor/OS artifacts that leak local paths, usernames, or machine names
  (`.DS_Store`, `.vscode/`, `.idea/`, absolute paths in configs or metadata)

## Deletion does not undo exposure

Git keeps every committed version. Removing a file in a later commit does **not** remove
it from history — it stays reachable on the public remote. If sensitive data is committed
by accident:

1. Rotate/revoke the exposed credential immediately.
2. Remove the data from the entire history (e.g. `git filter-repo`), then force-push.
3. Treat anything that was public as compromised.

## Before committing

- Review `git diff --staged` for secrets, personal data, and local paths.
- Keep the ignore rules in `.gitignore` current.
- Prefer placeholders (`YOUR_TOKEN_HERE`) in committed examples, never real values.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
