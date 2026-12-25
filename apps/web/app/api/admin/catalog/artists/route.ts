import { NextResponse } from 'next/server';
import { getCatalogAdminClient } from '../../../../../lib/catalog-admin';
import { parseArtistInput } from '../../../../../lib/catalog-input';

export async function POST(request: Request) {
  const auth = await getCatalogAdminClient();
  if ('response' in auth) return auth.response;
  let body: unknown;
  try { body = await request.json(); } catch { return NextResponse.json({ error: 'Invalid artist request.' }, { status: 400 }); }
  const artist = parseArtistInput(body);
  if (!artist) return NextResponse.json({ error: 'Enter a valid artist name, slug, country code, bio, and image URL.' }, { status: 400 });

  const { data, error } = await auth.supabase.from('artists').insert({
    name: artist.name,
    slug: artist.slug,
    country_code: artist.countryCode,
    bio: artist.bio,
    image_url: artist.imageUrl,
  }).select('id, name, slug, country_code, bio, image_url').single();
  if (error?.code === '23505') return NextResponse.json({ error: 'An artist with that slug already exists.' }, { status: 409 });
  if (error) return NextResponse.json({ error: 'Could not create the artist.' }, { status: 500 });
  return NextResponse.json({ artist: data }, { status: 201, headers: { 'Cache-Control': 'private, no-store' } });
}

export async function PATCH(request: Request) {
  const auth = await getCatalogAdminClient();
  if ('response' in auth) return auth.response;
  let body: unknown;
  try { body = await request.json(); } catch { return NextResponse.json({ error: 'Invalid artist request.' }, { status: 400 }); }
  if (!body || typeof body !== 'object' || Array.isArray(body)) return NextResponse.json({ error: 'Invalid artist request.' }, { status: 400 });
  const { id, ...fields } = body as Record<string, unknown>;
  if (typeof id !== 'string' || !/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(id)) return NextResponse.json({ error: 'Invalid artist id.' }, { status: 400 });
  const artist = parseArtistInput(fields);
  if (!artist) return NextResponse.json({ error: 'Enter a valid artist name, slug, country code, bio, and image URL.' }, { status: 400 });

  const { data, error } = await auth.supabase.from('artists').update({
    name: artist.name,
    slug: artist.slug,
    country_code: artist.countryCode,
    bio: artist.bio,
    image_url: artist.imageUrl,
    updated_at: new Date().toISOString(),
  }).eq('id', id).select('id, name, slug, country_code, bio, image_url').maybeSingle();
  if (error?.code === '23505') return NextResponse.json({ error: 'An artist with that slug already exists.' }, { status: 409 });
  if (error) return NextResponse.json({ error: 'Could not update the artist.' }, { status: 500 });
  if (!data) return NextResponse.json({ error: 'Artist not found.' }, { status: 404 });
  return NextResponse.json({ artist: data }, { headers: { 'Cache-Control': 'private, no-store' } });
}
