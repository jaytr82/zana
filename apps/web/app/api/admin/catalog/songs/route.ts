import { NextResponse } from 'next/server';
import { getCatalogAdminClient } from '../../../../../lib/catalog-admin';
import { parseSongInput } from '../../../../../lib/catalog-input';

function songRow(song: NonNullable<ReturnType<typeof parseSongInput>>) {
  return {
    title: song.title,
    slug: song.slug,
    primary_artist_id: song.primaryArtistId,
    collaborators: song.collaborators,
    genre: song.genre,
    release_date: song.releaseDate,
    cover_art_url: song.coverArtUrl,
    listening_url: song.listeningUrl,
    producer: song.producer,
    label: song.label,
    rights_confirmed: song.rightsConfirmed,
  };
}

export async function POST(request: Request) {
  const auth = await getCatalogAdminClient();
  if ('response' in auth) return auth.response;
  let body: unknown;
  try { body = await request.json(); } catch { return NextResponse.json({ error: 'Invalid song request.' }, { status: 400 }); }
  const song = parseSongInput(body);
  if (!song) return NextResponse.json({ error: 'Enter all required song details and confirm the rights information.' }, { status: 400 });

  const { data, error } = await auth.supabase.from('songs').insert(songRow(song)).select('*').single();
  if (error?.code === '23505') return NextResponse.json({ error: 'A song with that slug already exists.' }, { status: 409 });
  if (error?.code === '23503') return NextResponse.json({ error: 'The selected primary artist was not found.' }, { status: 400 });
  if (error) return NextResponse.json({ error: 'Could not create the song.' }, { status: 500 });
  return NextResponse.json({ song: data }, { status: 201, headers: { 'Cache-Control': 'private, no-store' } });
}

export async function PATCH(request: Request) {
  const auth = await getCatalogAdminClient();
  if ('response' in auth) return auth.response;
  let body: unknown;
  try { body = await request.json(); } catch { return NextResponse.json({ error: 'Invalid song request.' }, { status: 400 }); }
  if (!body || typeof body !== 'object' || Array.isArray(body)) return NextResponse.json({ error: 'Invalid song request.' }, { status: 400 });
  const { id, ...fields } = body as Record<string, unknown>;
  if (typeof id !== 'string' || !/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(id)) return NextResponse.json({ error: 'Invalid song id.' }, { status: 400 });
  const song = parseSongInput(fields);
  if (!song) return NextResponse.json({ error: 'Enter all required song details and confirm the rights information.' }, { status: 400 });

  const { data, error } = await auth.supabase.from('songs').update({ ...songRow(song), updated_at: new Date().toISOString() }).eq('id', id).select('*').maybeSingle();
  if (error?.code === '23505') return NextResponse.json({ error: 'A song with that slug already exists.' }, { status: 409 });
  if (error?.code === '23503') return NextResponse.json({ error: 'The selected primary artist was not found.' }, { status: 400 });
  if (error) return NextResponse.json({ error: 'Could not update the song.' }, { status: 500 });
  if (!data) return NextResponse.json({ error: 'Song not found.' }, { status: 404 });
  return NextResponse.json({ song: data }, { headers: { 'Cache-Control': 'private, no-store' } });
}
