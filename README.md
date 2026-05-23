# AI 5K for Construction Insurance Brokers

Static, Cloudflare Pages-ready website personalized for Joshua Snyder, CRIS CLCS.

## Local preview

```bash
cd /Users/openclaw/.openclaw/workspace/projects/josh-snyder-ai-5k/site
python3 -m http.server 8787
```

Open: http://localhost:8787

## Cloudflare Pages deploy options

### Option A — Wrangler direct upload

```bash
cd /Users/openclaw/.openclaw/workspace/projects/josh-snyder-ai-5k/site
npx wrangler pages deploy . --project-name josh-snyder-ai-5k
```

### Option B — Connect repo

Push this folder to a repo and create a Cloudflare Pages project with:
- Framework preset: None
- Build command: empty
- Output directory: `/`

## Safety note

This site is a learning/workflow guide, not legal, insurance, or coverage advice. Human review is required for any client-facing, contractual, compliance-sensitive, claim-sensitive, or coverage-sensitive output.
