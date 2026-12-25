import { NextResponse } from 'next/server';
import { getCatalogAdminClient } from '../../../../lib/catalog-admin';

export async function GET() {
  const auth = await getCatalogAdminClient();
  if ('response' in auth) return auth.response;

  const [artistsResult, songsResult] = await Promise.all([
    auth.supabase.from('artists').select('id, name, slug, country_code, bio, image_url').order('name'),
    auth.supabase.from('songs').select('id, title, slug, primary_artist_id, collaborators, genre, release_date, cover_art_url, listening_url, producer, label, rights_confirmed').order('title'),
  ]);
  if (artistsResult.error || songsResult.error) return NextResponse.json({ error: 'Could not load the catalog.' }, { status: 500, headers: { 'Cache-Control': 'private, no-store' } });

  return NextResponse.json({ artists: artistsResult.data, songs: songsResult.data }, { headers: { 'Cache-Control': 'private, no-store' } });
}
