---
description: Generate a commit message from staged changes
---

Inspect the current Git repository and propose a commit message using only staged changes.

- Verify that the current directory is inside a Git work tree.
- Check that staged changes exist. If none exist, stop and ask the user to stage files first.
- Never stage, amend, squash, push, or include unstaged/untracked changes.
- Inspect `git diff --cached --name-status`, `git diff --cached --stat`, and the relevant staged diff.
- Generate one Conventional Commits message in English using `<type>(<scope>): <subject>`.
- Allowed types: `feat`, `fix`, `refactor`, `chore`, `docs`, `test`, `ci`, `build`, `perf`, `style`.
- Keep the subject imperative and at or below 72 characters. Add a body only when it materially improves clarity.
- After proposing the message, ask for confirmation using exactly this Korean prompt without paraphrasing:

다음 커밋 메시지로 커밋할까요? 답변: yes / regenerate / edit / cancel

- Commit only after the user explicitly replies `yes` to the proposed message. Re-check the staged file list before committing and stop if it changed since the proposal.
- On `regenerate`, propose another message from the same staged diff. On `edit`, revise it as requested. On `cancel`, do not commit.
- After a commit, report the short hash and final subject.

Additional user context: $ARGUMENTS
