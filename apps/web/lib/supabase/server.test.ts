import { beforeEach, describe, expect, it, vi } from 'vitest';

const { mockGetClaims, mockFrom } = vi.hoisted(() => ({ mockGetClaims: vi.fn(), mockFrom: vi.fn() }));
vi.mock('./server', () => ({ getSupabaseServerClient: vi.fn(async () => ({ auth: { getClaims: mockGetClaims }, from: mockFrom })) }));

function assertResponse(response: Response | undefined): asserts response is Response {
  expect(response).toBeDefined();
}

describe('server authenticated boundary', () => {
  beforeEach(() => vi.clearAllMocks());
  it('rejects a request without a verified subject claim', async () => {
    mockGetClaims.mockResolvedValueOnce({ data: { claims: {} }, error: null });
    const { GET } = await import('../../app/api/auth/session/route');
    const response = await GET();
    assertResponse(response);
    expect(response.status).toBe(401);
  });

  it('accepts a verified claim and prevents shared caching', async () => {
    mockGetClaims.mockResolvedValueOnce({ data: { claims: { sub: 'user-123' } }, error: null });
    const { GET } = await import('../../app/api/auth/session/route');
    const response = await GET();
    assertResponse(response);
    expect(response.status).toBe(200);
    expect(response.headers.get('cache-control')).toBe('private, no-store');
    await expect(response.json()).resolves.toEqual({ userId: 'user-123' });
  });

  it('rejects anonymous profile reads before querying the database', async () => {
    mockGetClaims.mockResolvedValueOnce({ data: { claims: {} }, error: null });
    const { GET } = await import('../../app/api/profile/route');
    const response = await GET();
    assertResponse(response);
    expect(response.status).toBe(401);
    expect(mockFrom).not.toHaveBeenCalled();
  });

  it('queries a profile using only the subject from verified claims', async () => {
    mockGetClaims.mockResolvedValueOnce({ data: { claims: { sub: 'user-123' } }, error: null });
    const maybeSingle = vi.fn().mockResolvedValue({ data: { id: 'user-123', display_name: 'Listener' }, error: null });
    const eq = vi.fn(() => ({ maybeSingle }));
    const select = vi.fn(() => ({ eq }));
    mockFrom.mockReturnValueOnce({ select });
    const { GET } = await import('../../app/api/profile/route');
    const response = await GET();
    assertResponse(response);
    expect(mockFrom).toHaveBeenCalledWith('profiles');
    expect(eq).toHaveBeenCalledWith('id', 'user-123');
    expect(response.status).toBe(200);
  });

  it('rejects an anonymous profile update', async () => {
    mockGetClaims.mockResolvedValueOnce({ data: { claims: {} }, error: null });
    const { PATCH } = await import('../../app/api/profile/route');
    const response = await PATCH(new Request('http://localhost/api/profile', { method: 'PATCH', body: JSON.stringify({ displayName: 'Listener' }) }));
    assertResponse(response);
    expect(response.status).toBe(401);
    expect(mockFrom).not.toHaveBeenCalled();
  });

  it('saves only the display name against the verified account id', async () => {
    mockGetClaims.mockResolvedValueOnce({ data: { claims: { sub: 'user-123' } }, error: null });
    const single = vi.fn().mockResolvedValue({ data: { id: 'user-123', display_name: 'Listener' }, error: null });
    const select = vi.fn(() => ({ single }));
    const upsert = vi.fn(() => ({ select }));
    mockFrom.mockReturnValueOnce({ upsert });
    const { PATCH } = await import('../../app/api/profile/route');
    const response = await PATCH(new Request('http://localhost/api/profile', { method: 'PATCH', body: JSON.stringify({ displayName: 'Listener', id: 'someone-else' }) }));
    assertResponse(response);
    expect(upsert).toHaveBeenCalledWith({ id: 'user-123', display_name: 'Listener' });
    expect(response.status).toBe(200);
  });
});
