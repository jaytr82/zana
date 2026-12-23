# 10: Integrate an approved external listening source

**What to build:** Import verified external listening metrics from a source approved by the chart source research, when a legitimate and reliable integration is available.

**Blocked by:** 09: Validate chart sources and recommend a scoring profile.

**Status:** ready-for-agent

## Acceptance criteria

- [ ] An approved source is integrated with source, retrieval, and verification provenance recorded for imported metrics.
- [ ] Only metrics that can be legitimately and reliably verified are accepted; estimates and inaccessible counts are not ingested.
- [ ] If no candidate source qualifies, external metrics remain disabled and are excluded from chart calculations; the absence is visible to administrators.
- [ ] The first official chart can be calculated and published without this integration.

## Testing expectations

- Test the adapter against provider fixtures or a sandbox, including invalid, stale, duplicated, and unavailable responses.
- Verify that the no-approved-provider path excludes external values and does not block chart calculation.
