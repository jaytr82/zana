# 06: Submit and review music with rights permissions

**What to build:** Artists and record labels can submit music for catalog review, and administrators can accept or reject submissions with permission details recorded.

**Blocked by:** 02: Create and sign into an account; 03: Securely provision administrators and curate the initial catalog.

**Status:** ready-for-agent

## Acceptance criteria

- [ ] A submission captures title, primary artist, collaborators, genre, release date, cover artwork, audio file or external link, producer and label where applicable, and rights confirmation.
- [ ] The submitter records explicit permissions for each applicable use, such as display, preview, full playback, promotion, or distribution.
- [ ] Submission permission does not transfer copyright or imply permissions that were not granted.
- [ ] Administrators can review and accept or reject a submission; the submitter can see its status.
- [ ] Audio and artwork are stored and made available only for uses that are authorized.

## Testing expectations

- Test required metadata, artist/label submission permissions, and review state transitions.
- Test that missing or insufficient permissions prevent the corresponding use and storage access.
