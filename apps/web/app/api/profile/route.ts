import { NextResponse } from 'next/server';
import { getAuthenticatedClient } from '../../../lib/authenticated-client';

export async function GET() {
  const auth = await getAuthenticatedClient();
  if ('response' in auth) return auth.response;
  const { data, error } = await auth.supabase.from('profiles').select('id, display_name').eq('id', auth.userId).maybeSingle();
  if (error) return NextResponse.json({ error: 'Could not load your profile.' }, { status: 500 });
  return NextResponse.json({ profile: data }, { headers: { 'Cache-Control': 'private, no-store' } });
}

export async function PATCH(request: Request) {
  const auth = await getAuthenticatedClient();
  if ('response' in auth) return auth.response;
  let body: unknown;
  try { body = await request.json(); } catch { return NextResponse.json({ error: 'Invalid profile request.' }, { status: 400 }); }
  if (!body || typeof body !== 'object' || !('displayName' in body) || typeof body.displayName !== 'string') return NextResponse.json({ error: 'Invalid profile request.' }, { status: 400 });
  const displayName = body.displayName.trim();
  if (displayName.length < 1 || displayName.length > 80) return NextResponse.json({ error: 'Display name must be between 1 and 80 characters.' }, { status: 400 });

  const { data, error } = await auth.supabase.from('profiles').upsert({ id: auth.userId, display_name: displayName }).select('id, display_name').single();
  if (error) return NextResponse.json({ error: 'Could not save your profile.' }, { status: 500 });
  return NextResponse.json({ profile: data }, { headers: { 'Cache-Control': 'private, no-store' } });
}
