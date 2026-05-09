---
name: vibe-frontend-deploy
description: Use when a user wants to deploy, publish, integrate, or iterate a frontend app in a shared React/Vite monorepo, especially when they mention "help me deploy", an internal preview, MR/PR handoff, non-technical teammates, Trae, IDE agents, or company deployment.
---

# Vibe Frontend Deploy

## Overview

Help non-technical users get frontend tools into a shared React/Vite monorepo without making them reason about Git, routing, workspaces, or deployment handoff. Keep public skill content generic: discover target-specific rules from the user's local monorepo instead of relying on hardcoded internal URLs.

## Operating Boundary

- Default deliverable: code integrated into the target monorepo, validated locally, committed on a feature branch, and prepared for MR/PR review.
- Do not directly deploy production, click release buttons, edit secrets, or change production configuration unless the user explicitly requests it and the repository rules allow it.
- Do not commit to `main`, `master`, or another protected/default branch. Create or use a feature branch.
- Do not add private company URLs, internal repository names, deployment links, tokens, or personal identifiers to public artifacts.
- If the target repository has its own `AGENTS.md`, README, or equivalent rules, those override this skill.

## Workflow

1. **Orient in the target monorepo**
   - Read `AGENTS.md`, README, root `package.json`, app `package.json`, Vite config, and route entrypoints.
   - Run the bundled inspector when useful:
     ```bash
     node <skill-dir>/scripts/inspect-vite-monorepo.mjs <target-monorepo> --json
     ```
   - For details, read `references/monorepo-discovery.md`.

2. **Confirm the user intent**
   - Determine whether this is a new tool, an iteration of an existing tool, or a deployment handoff for already-written code.
   - Identify the expected audience, source project path, and acceptance checks.
   - Do not require non-technical users to provide a route suffix up front. Infer it from the app name, existing repository conventions, or previous deployment records; ask in plain language only if multiple names are equally plausible.
   - Ask only for missing information that cannot be discovered from the repository or the user's files.

3. **Plan the integration**
   - Reuse the target app's existing stack, router, layout, authentication wrapper, aliases, and scripts.
   - For a new frontend tool, add one isolated page/module and one public entry path. Avoid broad refactors.
   - For an existing tool, locate the current route/page and make the smallest maintainable change.

4. **Implement safely**
   - Work on a feature branch.
   - Keep dependencies inside the monorepo's package management policy. Ask before adding a new third-party dependency.
   - Do not rewrite unrelated tools, shared components, or global configuration unless required by repository rules.

5. **Validate and hand off**
   - Run the target repo's relevant tests, lint, and build scripts. If a command is missing, explain what was checked instead.
   - Start the dev server and verify the route when feasible.
   - Prepare a clear MR/PR summary and deployment handoff. Use `references/mr-handoff.md`.

## Non-Technical User Communication

- Translate Git and deployment steps into simple status updates: "I created a separate work branch", "I checked the page locally", "This is ready for review".
- After the user says "help me deploy", continue autonomously through discovery, integration, validation, and handoff. Do not ask the user to provide a numbered third or fourth step.
- In the final handoff, clearly state where the link, branch, MR/PR description, and deployment notes are located. Include a short chat message the user can send to the reviewer or deployment owner.
- Do not hardcode a person's name in the public skill. Use placeholders such as `@reviewer` or `@deployment owner` unless the target repository or user explicitly provides the internal reviewer.
- If a link cannot be produced because deployment requires another owner, say exactly who or what needs to happen next.
- When blocked by permissions or network access, stop and provide a handoff message the user can send to the repository owner or deployer.
- Never say production is live unless the deployment platform or repository evidence confirms it.

## Handoff Standard

End with:
- What changed.
- Which route or app was affected.
- Which checks passed or could not run.
- Branch and commit information when available.
- MR/PR link if created, otherwise exact next step for the user.

## Resources

- `scripts/inspect-vite-monorepo.mjs`: read-only repository inspection for Vite/npm workspace apps.
- `references/monorepo-discovery.md`: how to discover routes, app structure, and deployment-relevant config.
- `references/mr-handoff.md`: MR/PR and deployment handoff templates.
