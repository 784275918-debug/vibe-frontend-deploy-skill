# MR and Deployment Handoff

Use this reference when preparing the final message, commit, MR/PR body, or deployment handoff.

## MR/PR Body Template

```markdown
## What changed
- Added or updated the frontend tool at `<route>`.
- Reused the existing monorepo app structure and shared configuration.

## Why
- Makes the tool available through the shared frontend app after review and deployment.

## Validation
- `<command>`: passed
- `<command>`: passed

## Deployment handoff
- Merge target: `<branch>`
- Route to verify after deployment: `<full route from repository docs>`
- Deployment owner: repository/deployment maintainer
```

## User-Facing Final Summary

Keep the wording simple:

- "I created a separate branch for this work."
- "I verified the app locally at the configured route."
- "This is ready for review. After the MR is merged, the deployment owner can publish it through the team's normal deployment flow."
- "You can send this in the group: `@reviewer I have pushed the branch. Please help review it. Thank you.`"

## Blocker Message Template

```text
I reached the point where repository or deployment permission is required.

What is ready:
- Code changes are prepared locally.
- Validation completed: <checks>.

What needs someone with access:
- Push branch or open MR: <branch name>.
- Merge and deploy through the team's normal deployment platform.
```
