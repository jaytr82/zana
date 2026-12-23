import { describe, expect, it } from 'vitest';
import { authErrorKey } from '../src/auth';

describe('authentication error translation', () => {
  it('maps expired OTP and rate-limited requests to localized error categories', () => {
    expect(authErrorKey('otp_expired')).toBe('expired');
    expect(authErrorKey('over_sms_send_rate_limit')).toBe('rate');
  });

  it('uses a safe generic error for unknown backend details', () => {
    expect(authErrorKey('new_internal_error')).toBe('generic');
  });
});
