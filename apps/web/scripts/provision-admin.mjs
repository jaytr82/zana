import { createClient } from '@supabase/supabase-js';

const email = process.argv[2]?.trim().toLowerCase();
const supabaseUrl = process.env.SUPABASE_URL ?? process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!email || !supabaseUrl || !serviceRoleKey) {
  console.error('Usage: set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY, then run provision:admin with an existing account email.');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, serviceRoleKey, {
  auth: { autoRefreshToken: false, persistSession: false },
});

let page = 1;
let user;
while (!user) {
  const { data, error } = await supabase.auth.admin.listUsers({ page, perPage: 1000 });
  if (error) throw new Error(`Could not list Supabase users: ${error.message}`);
  user = data.users.find((candidate) => candidate.email?.toLowerCase() === email);
  if (user || data.users.length < 1000) break;
  page += 1;
}

if (!user) throw new Error(`No Supabase account exists for ${email}. Create the email/password account before provisioning it.`);
if (!user.email_confirmed_at) throw new Error(`Confirm the email for ${email} before provisioning it as a catalog administrator.`);

const { error } = await supabase.auth.admin.updateUserById(user.id, {
  app_metadata: { ...user.app_metadata, role: 'admin' },
});
if (error) throw new Error(`Could not provision ${email} as a catalog administrator: ${error.message}`);

console.log(`Provisioned ${email} as a catalog administrator. Sign out and back in to refresh its JWT role claim.`);
