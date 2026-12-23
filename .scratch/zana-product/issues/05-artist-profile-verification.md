# 05: Claim and verify an artist profile

**What to build:** An artist can claim a ZANA-created profile and an administrator can review the evidence and decide the claim.

**Blocked by:** 02: Create and sign into an account; 03: Securely provision administrators and curate the initial catalog.

**Status:** ready-for-agent

## Acceptance criteria

- [ ] An authenticated artist can submit a profile claim and verification evidence.
- [ ] Claims have pending, approved, and declined outcomes visible to the claimant.
- [ ] Verification evidence is private and is not exposed on public profiles.
- [ ] Only an authorized administrator can approve or decline a claim.
- [ ] Approved claims receive verified status and access only to explicitly configured verification-gated capabilities.

## Testing expectations

- Test claim state transitions, claimant/admin permissions, and denial of unauthorized decisions.
- Verify evidence is protected from public and unrelated user access.
