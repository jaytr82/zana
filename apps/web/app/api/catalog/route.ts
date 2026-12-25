import { NextResponse } from 'next/server';
import { getSupabaseServerClient } from '../../../lib/supabase/server';

export async function GET() {
  const supabase = await getSupabaseServerClient();
  if (!supabase) return NextResponse.json({ error: 'Catalog is not configured.' }, { status: 503 });

  const [artistsResult, songsResult] = await Promise.all([
    supabase.from('artists').select('id, name, slug, country_code, bio, image_url').order('name'),
    supabase.from('songs').select('id, title, slug, primary_artist_id, collaborators, genre, release_date, cover_art_url, listening_url, producer, label').order('title'),
  ]);
  if (artistsResult.error || songsResult.error) return NextResponse.json({ error: 'Could not load the catalog.' }, { status: 500 });

  return NextResponse.json({ artists: artistsResult.data, songs: songsResult.data }, { headers: { 'Cache-Control': 'public, max-age=60' } });
}
