# Monorepo Discovery

Use this reference after loading the skill when the target repository shape is unknown.

## Files to Read First

- `AGENTS.md`: highest-priority repository rules.
- `README.md`: access paths, deployment notes, branch conventions.
- Root `package.json`: workspace patterns, scripts, engines.
- App `package.json`: dependencies and app-level scripts.
- `vite.config.*`: base path, aliases, dev server assumptions.
- Router entrypoints such as `src/App.tsx`, `src/main.tsx`, or framework-specific route folders.

## Inspector

Run:

```bash
node <skill-dir>/scripts/inspect-vite-monorepo.mjs <target-monorepo> --json
```

Use the output to identify:

- whether repository rules exist;
- workspace app directories;
- app-level scripts;
- Vite `base`;
- route entry file;
- existing public entry paths.

The inspector is read-only. It is safe to run before planning edits.

## Public Entry Path Rules

- Do not make non-technical users provide a path before work can begin.
- Infer the public product path from the app name and target repository conventions.
- If several names are plausible, ask a plain-language question such as: "What short English name should appear in the page link?"
- Combine the chosen product path with the target app's configured base path only after reading repository config.
- Avoid hardcoding a base path from memory. If `vite.config.*` and router disagree, stop and ask or inspect the app behavior.
- For existing apps using React Router, add one route and one navigation entry when the app has a home/index page.

## Dependency Rules

- Use the monorepo's package manager and workspace policy.
- Prefer existing UI libraries, router, auth wrappers, aliases, test runner, and formatting rules.
- Ask before adding a new third-party dependency.

## Branch and Safety Checks

- Do not start implementation on `main`, `master`, or another protected branch.
- Inspect `git status` before editing. Do not overwrite unrelated user changes.
- If the working tree is mixed, stage only files that belong to the requested tool.
