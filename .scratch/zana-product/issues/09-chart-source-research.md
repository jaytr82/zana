# 09: Validate chart sources and recommend a scoring profile

**What to build:** Research and document reliable chart inputs and a recommendation for an initial configurable scoring profile, using the approved ZANA specification and available source documentation.

**Blocked by:** None (can start immediately).

**Status:** ready-for-agent

## Acceptance criteria

- [ ] The decision record evaluates legitimate access, coverage, reliability, verification, and fraud exposure for internal listening, voting, and candidate external sources.
- [ ] Each candidate source is identified as usable, conditional, or unavailable, with evidence and limitations recorded.
- [ ] The recommendation explains how signal inputs can be configured and normalized without inventing or hardcoding numeric weights.
- [ ] Unsupported or inaccessible metrics are explicitly excluded from chart inputs.
- [ ] The recommendation is ready for authorized administrator review before any production scoring profile is activated.

## Testing expectations

- Review the evidence record against the source-access, coverage, reliability, and fraud-risk criteria in the acceptance list.
- Validate example provenance records and confirm that unavailable data is never presented as measured activity.
