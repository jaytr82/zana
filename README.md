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

The website is available at `http://localhost:3000` and the chart also has the `/chart` route. Expo can open the app on Android, iOS, or web using its interactive prompts, or use `pnpm --filter @zana/mobile android`, `ios`, or `web`.

## Supabase environment

The public chart currently has no backend dependency. When Supabase is configured, copy `.env.example` to `.env.local` and provide the project URL and public anon/publishable key. These public values are intended for client use and do not grant administrative access. Never put a Supabase service-role key or other private credential in a `NEXT_PUBLIC_` variable or committed file. Add server-only secrets to the deployment environment, not source control.

Validate configuration with `pnpm check:env`. It succeeds when both values are unset (the chart does not yet use Supabase), and exits with an actionable error if only one is set or the URL is invalid. CI checks the example file and does not need credentials.

## Checks

```sh
pnpm lint
pnpm typecheck
pnpm test
```

The same checks run in `.github/workflows/checks.yml` for pushes and pull requests.
