# 14: Show daily activity and weekly chart transparency

**What to build:** Listeners can view daily activity separately from the official ranked weekly ZANA Top 100 and understand weekly chart movement from published history.

**Blocked by:** 13: Calculate and publish the official Friday Top 100.

**Status:** ready-for-agent

## Acceptance criteria

- [ ] The official ranked chart is the weekly ZANA Top 100; daily activity is never presented as an unofficial or unverified daily Top 100.
- [ ] Daily activity is clearly labelled by metric and data verification/source status and is not assigned unofficial daily ranks.
- [ ] Weekly chart entries show current position, previous position, highest position, weeks on chart, new-entry status, biggest climber, and biggest faller.
- [ ] Movement indicators are derived from immutable published chart snapshots and cannot be editorially assigned.
- [ ] Public transparency views are available across web, Android, and iOS in English, Shona, and Ndebele.

## Testing expectations

- Test movement calculations across multiple immutable snapshots, including new entries and ties/missing history as applicable.
- Verify daily activity is clearly distinct from ranked weekly results and never produces a daily Top 100.
- Smoke-test rendering and localization on all clients.
