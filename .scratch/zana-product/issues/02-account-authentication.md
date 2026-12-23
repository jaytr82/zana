# 02: Create and sign into an account

**What to build:** A listener, artist, or administrator can create an account and sign in across ZANA clients using the agreed authentication methods.

**Blocked by:** 01: Open ZANA across web and mobile.

**Status:** ready-for-agent

## Acceptance criteria

- [ ] Users can register and sign in with email/password, phone OTP, Google, or Apple where the provider is supported.
- [ ] A signed-in user can sign out and restore a valid session on return.
- [ ] Authentication errors and user-facing labels are available in English, Shona, and Ndebele.
- [ ] Authentication state is enforced by trusted backend policies, not only by client navigation.

## Testing expectations

- Test sign-up, sign-in, sign-out, session restoration, and rejected/expired credentials.
- Exercise external providers through sandbox or contract tests.
- Verify unauthenticated requests cannot use authenticated operations.
