import { NextResponse } from 'next/server';
import { getSupabaseServerClient } from '../../../../lib/supabase/server';

export async function GET() {
  const supabase = await getSupabaseServerClient();
  if (!supabase) return NextResponse.json({ error: 'Authentication is not configured.' }, { status: 503 });
  const { data, error } = await supabase.auth.getClaims();
  if (error || !data?.claims?.sub) return NextResponse.json({ error: 'Authentication required.' }, { status: 401 });
  return NextResponse.json({ userId: data.claims.sub }, { headers: { 'Cache-Control': 'private, no-store' } });
}
