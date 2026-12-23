# 08: Cast free, eligible votes

**What to build:** An eligible listener can cast a free vote for a song and see that the vote was accepted or rejected.

**Blocked by:** 02: Create and sign into an account; 04: Browse music and artist profiles.

**Status:** ready-for-agent

## Acceptance criteria

- [ ] Voting is free and is available only to accounts that satisfy the configured verification policy.
- [ ] Votes are accepted only for eligible songs and are subject to configurable rate and duplicate controls.
- [ ] A listener receives a clear result for an accepted or rejected vote without exposing anti-manipulation thresholds.
- [ ] Accepted vote events retain the source and verification information needed by chart calculations and audit.

## Testing expectations

- Test eligible votes and rejection of anonymous, unverified, duplicate, ineligible, and rate-limited requests.
- Verify clients cannot bypass server-side vote acceptance rules.
