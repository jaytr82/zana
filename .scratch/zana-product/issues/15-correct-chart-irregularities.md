# 15: Correct chart irregularities with an audit trail

**What to build:** An authorized administrator can correct a proven data or integrity issue and recalculate the affected chart without manually selecting positions or erasing published history.

**Blocked by:** 11: Detect and investigate suspicious chart activity; 13: Calculate and publish the official Friday Top 100.

**Status:** ready-for-agent

## Acceptance criteria

- [ ] Only an authorized administrator can initiate and approve a chart correction.
- [ ] A correction requires a reason and records actor, time, affected period, and before-and-after results.
- [ ] The original published snapshot remains immutable; recalculation creates a new, auditable superseding snapshot.
- [ ] Corrected results are recalculated from eligible inputs and the applicable approved scoring configuration.
- [ ] The correction workflow cannot be used to hand-pick or silently override chart positions.

## Testing expectations

- Test administrator authorization and rejection of unauthorized correction attempts.
- Verify append-only audit history, original snapshot immutability, and corrected snapshot calculations.
