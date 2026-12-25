# 03: Securely provision administrators and curate the initial catalog

**What to build:** An authorized administrator can securely enter ZANA and create or update the initial Zimbabwean artist and song catalog.

**Blocked by:** 02: Create and sign into an account.

**Status:** ready-for-human

## Acceptance criteria

- [x] The initial administrator is provisioned through a trusted operator-controlled path outside public registration.
- [x] Role assignment and every administrative catalog operation are checked at trusted server and database boundaries.
- [x] Ordinary users cannot grant themselves administrator privileges through the UI, API, or direct database writes.
- [x] Administrators can create and update artist and song catalog records with required credits and metadata; all Zimbabwean genres are allowed.
- [x] Catalog records are not shown as chart-ranked unless an official chart snapshot exists.

## Testing expectations

- Test ordinary-user privilege escalation attempts through client, API, and database policies.
- Test administrator authorization, catalog validation, and public read behavior.
- Verify the bootstrap path does not expose or commit credentials.

## Comments

- Added `/admin/catalog`, admin-only catalog APIs, public unranked catalog reads, and a service-role operator script that assigns `app_metadata.role = "admin"` only to an existing confirmed account. PostgreSQL RLS repeats the administrator check for every catalog write. Route tests and type checks pass. The pgTAP RLS tests could not be run because Docker Desktop is not running; review and run them when the local Supabase database is available. Provisioning details are in `docs/admin-catalog.md`.
