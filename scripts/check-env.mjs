import { readFileSync } from 'node:fs';

const pairs = [
  ['NEXT_PUBLIC_SUPABASE_URL', 'NEXT_PUBLIC_SUPABASE_ANON_KEY'],
  ['EXPO_PUBLIC_SUPABASE_URL', 'EXPO_PUBLIC_SUPABASE_ANON_KEY'],
];
for (const [urlKey, anonKey] of pairs) {
  const configured = [urlKey, anonKey].filter((key) => process.env[key]?.trim());
  if (configured.length === 1) {
    console.error(`Supabase configuration is incomplete. Set both ${urlKey} and ${anonKey} or leave both unset.`);
    process.exitCode = 1;
  } else if (configured.length === 2) {
    try {
      const url = new URL(process.env[urlKey]);
      if (url.protocol !== 'https:' && !['localhost', '127.0.0.1', '[::1]'].includes(url.hostname)) throw new Error();
    } catch {
      console.error(`${urlKey} must be a valid HTTPS URL (localhost is allowed for development).`);
      process.exitCode = 1;
    }
  }
}

if (process.argv.includes('--check-example')) {
  const example = readFileSync(new URL('../.env.example', import.meta.url), 'utf8');
  for (const key of pairs.flat()) {
    if (!new RegExp(`^${key}=`, 'm').test(example)) {
      console.error(`.env.example must document ${key}.`);
      process.exitCode = 1;
    }
  }
}
