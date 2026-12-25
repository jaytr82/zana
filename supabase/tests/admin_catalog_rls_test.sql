BEGIN;
SELECT plan(14);

SELECT ok((SELECT relrowsecurity FROM pg_class WHERE oid = 'public.artists'::regclass), 'artist catalog has row-level security enabled');
SELECT ok((SELECT relrowsecurity FROM pg_class WHERE oid = 'public.songs'::regclass), 'song catalog has row-level security enabled');
SELECT ok(has_table_privilege('anon', 'public.artists', 'select'), 'anonymous visitors can read artist catalog rows');
SELECT ok(has_table_privilege('anon', 'public.songs', 'select'), 'anonymous visitors can read song catalog rows');
SELECT ok(NOT has_table_privilege('anon', 'public.artists', 'insert'), 'anonymous visitors cannot write artists');
SELECT ok(NOT has_table_privilege('authenticated', 'auth.users', 'update'), 'authenticated users cannot update Supabase app metadata directly');
SELECT ok(EXISTS (
  SELECT 1 FROM pg_policies WHERE schemaname = 'public' AND tablename = 'artists'
    AND policyname = 'Catalog administrators can create artists'
    AND with_check LIKE '%is_catalog_admin%'
), 'artist creation policy requires the catalog administrator check');
SELECT ok(EXISTS (
  SELECT 1 FROM pg_policies WHERE schemaname = 'public' AND tablename = 'songs'
    AND policyname = 'Catalog administrators can update songs'
    AND qual LIKE '%is_catalog_admin%' AND with_check LIKE '%is_catalog_admin%'
), 'song update policy checks administrator status before and after the update');

SELECT set_config('request.jwt.claims', '{"sub":"listener-1","app_metadata":{"role":"listener"},"user_metadata":{"role":"admin"}}', true);
SELECT ok(NOT public.is_catalog_admin(), 'a user-editable metadata role cannot grant catalog administrator access');
SELECT set_config('request.jwt.claims', '{"sub":"operator-1","app_metadata":{"role":"admin"}}', true);
SELECT ok(public.is_catalog_admin(), 'trusted app metadata grants catalog administrator access');

SET LOCAL ROLE authenticated;
SELECT set_config('request.jwt.claims', '{"sub":"listener-1","app_metadata":{"role":"listener"}}', true);
SELECT throws_ok(
  $$INSERT INTO public.artists (name, slug) VALUES ('Listener Attempt', 'listener-attempt')$$,
  '42501', NULL,
  'ordinary authenticated users cannot create catalog artists'
);
RESET ROLE;

SET LOCAL ROLE authenticated;
SELECT set_config('request.jwt.claims', '{"sub":"operator-1","app_metadata":{"role":"admin"}}', true);
SELECT lives_ok(
  $$INSERT INTO public.artists (name, slug) VALUES ('Catalog Test Artist', 'catalog-test-artist')$$,
  'catalog administrators can create catalog artists'
);
RESET ROLE;

SET LOCAL ROLE authenticated;
SELECT set_config('request.jwt.claims', '{"sub":"listener-1","app_metadata":{"role":"listener"}}', true);
UPDATE public.artists SET name = 'Changed by listener' WHERE slug = 'catalog-test-artist';
RESET ROLE;
SELECT is((SELECT name FROM public.artists WHERE slug = 'catalog-test-artist'), 'Catalog Test Artist', 'ordinary users cannot update catalog artists');

SET LOCAL ROLE authenticated;
SELECT set_config('request.jwt.claims', '{"sub":"operator-1","app_metadata":{"role":"admin"}}', true);
UPDATE public.artists SET name = 'Updated by admin' WHERE slug = 'catalog-test-artist';
RESET ROLE;
SELECT is((SELECT name FROM public.artists WHERE slug = 'catalog-test-artist'), 'Updated by admin', 'catalog administrators can update catalog artists');

SELECT * FROM finish();
ROLLBACK;
