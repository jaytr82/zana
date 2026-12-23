# 13: Calculate and publish the official Friday Top 100

**What to build:** ZANA calculates and publishes an official weekly Top 100 from eligible verified signals using the approved scoring configuration.

**Blocked by:** 07: Play authorized music and record verified internal listens; 08: Cast free, eligible votes; 11: Detect and investigate suspicious chart activity; 12: Configure and audit chart scoring weights.

**Status:** ready-for-agent

## Acceptance criteria

- [ ] Chart calculations use the active approved scoring configuration and eligible internal listening and vote signals; external metrics are optional.
- [ ] Measurement periods use Zimbabwe local time, close before Friday publication, and use explicitly configured boundaries.
- [ ] Duplicate events cannot inflate a song's result.
- [ ] Given the same eligible inputs and configuration, calculation produces the same result and can be reproduced.
- [ ] Scheduled publication creates an immutable official chart snapshot; later corrections create a superseding snapshot rather than editing the published one.
- [ ] If no valid approved scoring configuration exists, ZANA does not publish a fabricated chart.

## Testing expectations

- Test deterministic calculations, duplicate-event protection, period boundaries, scheduled Friday publication, and reproducibility.
- Verify snapshot immutability and behavior when configuration or required inputs are unavailable.
