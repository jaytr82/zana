# 02: Create and sign into an account

**What to build:** A listener, artist, or administrator can create an account and sign in across ZANA clients with Supabase email/password authentication. Phone OTP and Google/Apple sign-in are deferred.

**Blocked by:** 01: Open ZANA across web and mobile.

**Status:** ready-for-human

## Acceptance criteria

- [x] Users can register and sign in with email/password.
- [x] A signed-in user can sign out and restore a valid session on return.
- [x] Authentication errors and user-facing labels are available in English, Shona, and Ndebele.
- [x] Authentication state is enforced by trusted backend policies, not only by client navigation.

## Testing expectations

- Test sign-up, sign-in, sign-out, session restoration, and rejected/expired credentials.
- Verify email confirmation links return to the correct web and mobile callback routes.
- Verify unauthenticated requests cannot use authenticated operations.

## Comments

- Implemented email/password authentication on web and mobile, localized account labels and errors, and added account-flow tests. Phone OTP and Google/Apple sign-in are deferred. A live Supabase email confirmation check remains for project setup; status is `ready-for-human` for that check.
