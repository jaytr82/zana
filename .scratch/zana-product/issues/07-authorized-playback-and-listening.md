# 07: Play authorized music and record verified internal listens

**What to build:** Listeners can play music ZANA is authorized to host or play, follow an external link for other songs, and produce attributable internal listening events.

**Blocked by:** 04: Browse music and artist profiles; 06: Submit and review music with rights permissions.

**Status:** ready-for-agent

## Acceptance criteria

- [ ] In-app playback is available only when the required permission is recorded and active.
- [ ] Where in-app playback is not authorized, the song can link to an available external listening service instead.
- [ ] Accepted internal listening events retain source and verification provenance and follow the configured listening qualification policy.
- [ ] A client cannot create a trusted listening event merely by claiming one; acceptance is enforced at a trusted boundary.

## Testing expectations

- Test allowed playback, denied playback, expired/revoked permission, and external-link fallback.
- Test valid, invalid, and tampered listening event requests and their provenance.
