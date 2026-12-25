# Catalog administration

The catalog editor is available at `/admin/catalog`. It requires an existing Supabase email/password account whose verified JWT contains `app_metadata.role = "admin"`.

## Provision the first catalog administrator

1. Create and confirm the operator's email/password account through ZANA.
2. Apply the committed database migration with `supabase db reset` for local development, or deploy the migration to the Supabase project.
3. In an operator-controlled PowerShell session, set `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` to the project URL and service-role secret. Then run:

   ```powershell
   pnpm --filter @zana/web provision:admin -- operator@example.com
   ```

4. Remove the service-role environment variable from the session and sign out of ZANA, then sign back in so Supabase issues a JWT with the new app metadata.

The provisioning command finds an existing user by email and updates only that user's Supabase `app_metadata`. It does not create a public role-assignment endpoint. The service-role key is used only by this operator-run script; never put it in a `NEXT_PUBLIC_` variable, source file, or committed environment file.

## Catalog behavior

Catalog administrators can create and update artists and songs. Song genres are free-form so Zimbabwean genres are not restricted to a fixed list. Song entry requires a primary artist, collaborators where applicable, release date, artwork and listening URLs, producer and label where applicable, and an explicit rights confirmation.

Public catalog reads use `/api/catalog`. The catalog schema has no chart-position fields. A song receives a rank only when a separate official chart snapshot is published.

Public reads are permitted by RLS. Writes require the administrator role both in the API's verified JWT check and in PostgreSQL row-level security. Role checks use Supabase `app_metadata`, which users cannot change through public profile updates.
