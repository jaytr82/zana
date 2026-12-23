import { describe, expect, it, vi } from 'vitest';

const { mockGetClaims } = vi.hoisted(() => ({ mockGetClaims: vi.fn() }));
vi.mock('./server', () => ({ getSupabaseServerClient: vi.fn(async () => ({ auth: { getClaims: mockGetClaims } })) }));

describe('server authenticated boundary', () => {
  it('rejects a request without a verified subject claim', async () => {
    mockGetClaims.mockResolvedValueOnce({ data: { claims: {} }, error: null });
    const { GET } = await import('../../app/api/auth/session/route');
    const response = await GET();
    expect(response.status).toBe(401);
  });

  it('accepts a verified claim and prevents shared caching', async () => {
    mockGetClaims.mockResolvedValueOnce({ data: { claims: { sub: 'user-123' } }, error: null });
    const { GET } = await import('../../app/api/auth/session/route');
    const response = await GET();
    expect(response.status).toBe(200);
    expect(response.headers.get('cache-control')).toBe('private, no-store');
    await expect(response.json()).resolves.toEqual({ userId: 'user-123' });
  });
});
