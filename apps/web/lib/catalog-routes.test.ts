import { beforeEach, describe, expect, it, vi } from 'vitest';

const { mockGetClaims, mockFrom } = vi.hoisted(() => ({ mockGetClaims: vi.fn(), mockFrom: vi.fn() }));
vi.mock('./supabase/server', () => ({ getSupabaseServerClient: vi.fn(async () => ({ auth: { getClaims: mockGetClaims }, from: mockFrom })) }));

const artistInput = { name: 'Test Artist', slug: 'test-artist', countryCode: 'ZW', bio: 'A Zimbabwean artist.', imageUrl: null };

function assertResponse(response: Response | undefined): asserts response is Response {
  expect(response).toBeDefined();
}

describe('catalog routes', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockGetClaims.mockResolvedValue({ data: { claims: { sub: 'listener-1', app_metadata: { role: 'listener' }, user_metadata: { role: 'admin' } } }, error: null });
  });

  it('does not allow a listener to create an artist, even if the request asks for admin role', async () => {
    const { POST } = await import('../app/api/admin/catalog/artists/route');
    const response = await POST(new Request('http://localhost/api/admin/catalog/artists', {
      method: 'POST',
      body: JSON.stringify({ ...artistInput, role: 'admin' }),
    }));

    assertResponse(response);
    expect(response.status).toBe(403);
    expect(mockFrom).not.toHaveBeenCalled();
  });

  it('creates an artist for a verified catalog administrator', async () => {
    mockGetClaims.mockResolvedValueOnce({ data: { claims: { sub: 'operator-1', app_metadata: { role: 'admin' } } }, error: null });
    const single = vi.fn().mockResolvedValue({ data: { id: 'artist-1', ...artistInput }, error: null });
    const select = vi.fn(() => ({ single }));
    const insert = vi.fn(() => ({ select }));
    mockFrom.mockReturnValueOnce({ insert });

    const { POST } = await import('../app/api/admin/catalog/artists/route');
    const response = await POST(new Request('http://localhost/api/admin/catalog/artists', {
      method: 'POST',
      body: JSON.stringify(artistInput),
    }));

    assertResponse(response);
    expect(response.status).toBe(201);
    expect(insert).toHaveBeenCalledWith({ name: artistInput.name, slug: artistInput.slug, country_code: 'ZW', bio: artistInput.bio, image_url: null });
  });

  it('updates an artist only through the admin route and does not accept role fields', async () => {
    mockGetClaims.mockResolvedValueOnce({ data: { claims: { sub: 'operator-1', app_metadata: { role: 'admin' } } }, error: null });
    const { PATCH } = await import('../app/api/admin/catalog/artists/route');
    const response = await PATCH(new Request('http://localhost/api/admin/catalog/artists', {
      method: 'PATCH',
      body: JSON.stringify({ id: '5b76fbe7-a9f0-49a3-bf41-7f09e5e740f2', ...artistInput, role: 'admin' }),
    }));

    assertResponse(response);
    expect(response.status).toBe(400);
    expect(mockFrom).not.toHaveBeenCalled();
  });

  it('updates an artist for a verified catalog administrator', async () => {
    mockGetClaims.mockResolvedValueOnce({ data: { claims: { sub: 'operator-1', app_metadata: { role: 'admin' } } }, error: null });
    const maybeSingle = vi.fn().mockResolvedValue({ data: { id: '5b76fbe7-a9f0-49a3-bf41-7f09e5e740f2', name: artistInput.name }, error: null });
    const select = vi.fn(() => ({ maybeSingle }));
    const eq = vi.fn(() => ({ select }));
    const update = vi.fn(() => ({ eq }));
    mockFrom.mockReturnValueOnce({ update });
    const { PATCH } = await import('../app/api/admin/catalog/artists/route');
    const response = await PATCH(new Request('http://localhost/api/admin/catalog/artists', {
      method: 'PATCH',
      body: JSON.stringify({ id: '5b76fbe7-a9f0-49a3-bf41-7f09e5e740f2', ...artistInput }),
    }));

    assertResponse(response);
    expect(response.status).toBe(200);
    expect(update).toHaveBeenCalledWith({ name: artistInput.name, slug: artistInput.slug, country_code: 'ZW', bio: artistInput.bio, image_url: null, updated_at: expect.any(String) });
  });

  it('rejects an invalid song without writing it', async () => {
    mockGetClaims.mockResolvedValueOnce({ data: { claims: { sub: 'operator-1', app_metadata: { role: 'admin' } } }, error: null });
    const { POST } = await import('../app/api/admin/catalog/songs/route');
    const response = await POST(new Request('http://localhost/api/admin/catalog/songs', {
      method: 'POST',
      body: JSON.stringify({ title: 'Uncleared song', primaryArtistId: 'artist-1' }),
    }));

    assertResponse(response);
    expect(response.status).toBe(400);
    expect(mockFrom).not.toHaveBeenCalled();
  });

  it('creates a song with a free-form genre and confirmed rights', async () => {
    mockGetClaims.mockResolvedValueOnce({ data: { claims: { sub: 'operator-1', app_metadata: { role: 'admin' } } }, error: null });
    const single = vi.fn().mockResolvedValue({ data: { id: 'song-1', title: 'River Song' }, error: null });
    const select = vi.fn(() => ({ single }));
    const insert = vi.fn(() => ({ select }));
    mockFrom.mockReturnValueOnce({ insert });
    const song = {
      title: 'River Song', slug: 'river-song', primaryArtistId: '5b76fbe7-a9f0-49a3-bf41-7f09e5e740f2', collaborators: ['Guest Artist'],
      genre: 'mbira fusion', releaseDate: '2024-04-02', coverArtUrl: 'https://cdn.example/cover.jpg',
      listeningUrl: 'https://music.example/river-song', producer: 'Producer', label: null, rightsConfirmed: true,
    };
    const { POST } = await import('../app/api/admin/catalog/songs/route');
    const response = await POST(new Request('http://localhost/api/admin/catalog/songs', { method: 'POST', body: JSON.stringify(song) }));

    assertResponse(response);
    expect(response.status).toBe(201);
    expect(insert).toHaveBeenCalledWith({
      title: song.title, slug: song.slug, primary_artist_id: song.primaryArtistId, collaborators: song.collaborators,
      genre: song.genre, release_date: song.releaseDate, cover_art_url: song.coverArtUrl, listening_url: song.listeningUrl,
      producer: song.producer, label: song.label, rights_confirmed: true,
    });
  });

  it('updates a song for a verified catalog administrator', async () => {
    mockGetClaims.mockResolvedValueOnce({ data: { claims: { sub: 'operator-1', app_metadata: { role: 'admin' } } }, error: null });
    const maybeSingle = vi.fn().mockResolvedValue({ data: { id: 'song-1', title: 'River Song' }, error: null });
    const select = vi.fn(() => ({ maybeSingle }));
    const eq = vi.fn(() => ({ select }));
    const update = vi.fn(() => ({ eq }));
    mockFrom.mockReturnValueOnce({ update });
    const song = {
      title: 'River Song', slug: 'river-song', primaryArtistId: '5b76fbe7-a9f0-49a3-bf41-7f09e5e740f2', collaborators: [],
      genre: 'mbira', releaseDate: '2024-04-02', coverArtUrl: 'https://cdn.example/cover.jpg',
      listeningUrl: 'https://music.example/river-song', producer: null, label: null, rightsConfirmed: true,
    };
    const { PATCH } = await import('../app/api/admin/catalog/songs/route');
    const response = await PATCH(new Request('http://localhost/api/admin/catalog/songs', {
      method: 'PATCH', body: JSON.stringify({ id: 'd93fd1ec-61c7-454a-ae02-3080b4ec5d4e', ...song }),
    }));

    assertResponse(response);
    expect(response.status).toBe(200);
    expect(eq).toHaveBeenCalledWith('id', 'd93fd1ec-61c7-454a-ae02-3080b4ec5d4e');
    expect(update).toHaveBeenCalledWith(expect.objectContaining({ title: 'River Song', genre: 'mbira', rights_confirmed: true }));
  });

  it('returns public catalog records without chart positions', async () => {
    const artists = [{ id: 'artist-1', name: 'Test Artist', slug: 'test-artist', bio: '' }];
    const songs = [{ id: 'song-1', title: 'Test Song', primary_artist_id: 'artist-1', genre: 'mbira' }];
    mockFrom
      .mockReturnValueOnce({ select: vi.fn(() => ({ order: vi.fn().mockResolvedValue({ data: artists, error: null }) })) })
      .mockReturnValueOnce({ select: vi.fn(() => ({ order: vi.fn().mockResolvedValue({ data: songs, error: null }) })) });
    const { GET } = await import('../app/api/catalog/route');
    const response = await GET();

    assertResponse(response);
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ artists, songs });
    expect(JSON.stringify({ artists, songs })).not.toContain('chartPosition');
  });
});
