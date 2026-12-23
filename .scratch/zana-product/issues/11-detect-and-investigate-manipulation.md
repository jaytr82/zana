# 11: Detect and investigate suspicious chart activity

**What to build:** Administrators can review suspicious internal listening and voting activity identified by configurable anti-manipulation controls.

**Blocked by:** 07: Play authorized music and record verified internal listens; 08: Cast free, eligible votes.

**Status:** ready-for-agent

## Acceptance criteria

- [ ] Detection can flag fake or automated listening, duplicate accounts, and coordinated voting patterns using internal listening and vote activity.
- [ ] Detection works without any external listening integration.
- [ ] Authorized administrators can inspect a flagged case and record an investigation outcome.
- [ ] A flag alone is not silently treated as proven fraud; confirmed exclusions and their reasons are auditable.
- [ ] Detection thresholds are configurable and are not exposed in a way that invites circumvention.

## Testing expectations

- Test representative duplicate, automated, and coordinated internal event patterns.
- Verify investigation permissions, audit records, and that an unreviewed flag does not silently alter a published chart.
