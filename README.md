# ZANA

ZANA is a Zimbabwean music chart and discovery service. This workspace contains a Next.js web app, an Expo app for Android and iOS (with Expo web support), and shared language and chart content.

## Requirements

- Node.js 22 or later
- pnpm 10.12.4 (use `corepack enable` if pnpm is not installed)

## Run the apps

```sh
pnpm install
pnpm dev:web
pnpm dev:mobile
```

The website is available at `http://localhost:3000`, the chart also has the `/chart` route, and account access is at `/account`. Expo can open the app on Android, iOS, or web using its interactive prompts, or use `pnpm --filter @zana/mobile android`, `ios`, or `web`.

## Supabase environment

Authentication requires a Supabase project. Copy `.env.example` to `.env.local` and set the web `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`, plus the matching `EXPO_PUBLIC_SUPABASE_URL` and `EXPO_PUBLIC_SUPABASE_ANON_KEY` for Expo. The anon key is public and subject to RLS; never put a Supabase service-role key or other private credential in a `NEXT_PUBLIC_`/`EXPO_PUBLIC_` variable or committed file. Add server-only secrets to the deployment environment, not source control.

Run `supabase start` and `supabase db reset` to apply the committed migrations locally. The profiles, artists, and songs tables use row-level security. Profiles are limited to the signed-in user's own row; public catalog reads are allowed and catalog writes require a verified administrator role. Web server routes verify claims using the request's Supabase session; client navigation is only a presentation aid. Account creation and sign-in currently use Supabase email/password authentication. Email confirmation links return to the web callback or the Expo `zana://auth/callback` route. Add your web origin and `zana://auth/callback` to the project's allowed redirect URLs in Supabase Auth. Phone OTP, Google, and Apple sign-in are deferred. Catalog administration setup is documented in [Catalog administration](docs/admin-catalog.md).


Validate configuration with `pnpm check:env`. It succeeds when each platform's URL and key are both unset, and exits with an actionable error if a pair is incomplete or a configured URL is invalid. CI checks the example file and does not need credentials.

## Checks

```sh
pnpm lint
pnpm typecheck
pnpm test
```

The same checks run in `.github/workflows/checks.yml` for pushes and pull requests.
