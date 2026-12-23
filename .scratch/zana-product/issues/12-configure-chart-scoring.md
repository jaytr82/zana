# 12: Configure and audit chart scoring weights

**What to build:** An authorized administrator can create and activate a versioned chart scoring configuration based on approved source research.

**Blocked by:** 03: Securely provision administrators and curate the initial catalog; 09: Validate chart sources and recommend a scoring profile.

**Status:** ready-for-agent

## Acceptance criteria

- [ ] Scoring configurations support verified internal listening and eligible voting without any external integration.
- [ ] External signals may be added only when an approved source is available and enabled.
- [ ] Administrators can review, version, and activate a configuration; production numeric weights are not hardcoded or invented by this ticket.
- [ ] Each configuration change records the administrator, reason, version, and affected configuration.
- [ ] A chart snapshot can identify the exact scoring configuration used to calculate it.

## Testing expectations

- Test admin authorization, version history, invalid configuration rejection, and activation behavior.
- Apply deterministic test profiles to internal listens and votes and verify their configured influence without external data.
