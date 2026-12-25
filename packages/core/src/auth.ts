import type { authText } from './index';

export type AuthErrorKey = keyof (typeof authText)['en'];

export function authErrorKey(code: string | undefined): AuthErrorKey {
  switch (code) {
    case 'otp_expired': return 'expired';
    case 'invalid_credentials':
    case 'email_not_confirmed':
    case 'invalid_grant': return 'invalid';
    case 'user_already_exists':
    case 'email_exists':
      return 'exists';
    case 'weak_password': return 'weak';
    case 'over_email_send_rate_limit':
    case 'over_request_rate_limit': return 'rate';
    default: return 'generic';
  }
}
