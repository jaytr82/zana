# 01: Open ZANA across web and mobile

**What to build:** A visitor can open ZANA on the website, Android, or iOS, choose a language, and reach the public chart route. Establish the missing application/repository foundation, safe environment configuration, and automated testing baseline as part of this usable first slice.

**Blocked by:** None (can start immediately).

**Status:** ready-for-agent

## Acceptance criteria

- [ ] The workspace supports the Next.js website and React Native/Expo Android and iOS applications.
- [ ] Supabase environment configuration is documented and validated; committed files contain no runtime secrets.
- [ ] The public chart route opens in all three clients. Until an official chart is published, it shows a truthful empty state and no ranked or fabricated entries.
- [ ] A visitor can select English, Shona, or Ndebele; the selection updates visible interface text and is retained for the next visit.
- [ ] An automated test baseline for linting, type checking, and relevant unit/client smoke tests is wired into the GitHub Actions workflow.

## Testing expectations

- Verify required/missing environment configuration and ensure secrets are not required in source control.
- Run the automated checks in CI and locally.
- Smoke-test the chart route, empty state, and language selection on web, Android, and iOS.
