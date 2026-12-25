import { NextResponse } from 'next/server';
import { getSupabaseServerClient } from './supabase/server';

export async function getAuthenticatedClient() {
  const supabase = await getSupabaseServerClient();
  if (!supabase) return { response: NextResponse.json({ error: 'Authentication is not configured.' }, { status: 503 }) };
  const { data, error } = await supabase.auth.getClaims();
  if (error || !data?.claims?.sub) return { response: NextResponse.json({ error: 'Authentication required.' }, { status: 401 }) };
  return { supabase, userId: data.claims.sub, claims: data.claims };
}
