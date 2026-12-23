import { readFileSync } from 'node:fs';

const required = ['NEXT_PUBLIC_SUPABASE_URL', 'NEXT_PUBLIC_SUPABASE_ANON_KEY'];
const missing = required.filter((key) => !process.env[key]?.trim());
if (missing.length) {
  console.error(`Missing required environment variables: ${missing.join(', ')}`);
  process.exitCode = 1;
} else {
  try {
    const url = new URL(process.env.NEXT_PUBLIC_SUPABASE_URL);
    if (url.protocol !== 'https:' && url.hostname !== 'localhost') throw new Error();
  } catch {
    console.error('NEXT_PUBLIC_SUPABASE_URL must be a valid HTTPS URL (localhost is allowed for development).');
    process.exitCode = 1;
  }
}

if (process.argv.includes('--check-example')) {
  const example = readFileSync(new URL('../.env.example', import.meta.url), 'utf8');
  for (const key of required) {
    if (!new RegExp(`^${key}=`, 'm').test(example)) {
      console.error(`.env.example must document ${key}.`);
      process.exitCode = 1;
    }
  }
}
