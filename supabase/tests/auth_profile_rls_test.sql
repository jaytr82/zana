BEGIN;
SELECT plan(6);

SELECT ok(
  (SELECT relrowsecurity FROM pg_class WHERE oid = 'public.profiles'::regclass),
  'profile rows are protected by row-level security'
);
SELECT ok(
  has_table_privilege('authenticated', 'public.profiles', 'select'),
  'authenticated users can access the profile table subject to RLS'
);
SELECT ok(
  NOT has_table_privilege('anon', 'public.profiles', 'select'),
  'anonymous users cannot read profiles'
);
SELECT ok(EXISTS (
  SELECT 1 FROM pg_policies
  WHERE schemaname = 'public' AND tablename = 'profiles'
    AND policyname = 'Users can read their own profile'
    AND roles = ARRAY['authenticated']::name[]
    AND qual LIKE '%auth.uid()%'
), 'profile reads require the authenticated user id');
SELECT ok(EXISTS (
  SELECT 1 FROM pg_policies
  WHERE schemaname = 'public' AND tablename = 'profiles'
    AND policyname = 'Users can create their own profile'
    AND roles = ARRAY['authenticated']::name[]
    AND with_check LIKE '%auth.uid()%'
), 'profile inserts require the authenticated user id');
SELECT ok(EXISTS (
  SELECT 1 FROM pg_policies
  WHERE schemaname = 'public' AND tablename = 'profiles'
    AND policyname = 'Users can update their own profile'
    AND roles = ARRAY['authenticated']::name[]
    AND qual LIKE '%auth.uid()%'
    AND with_check LIKE '%auth.uid()%'
), 'profile updates check ownership before and after the change');

SELECT * FROM finish();
ROLLBACK;
