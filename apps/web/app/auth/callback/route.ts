import { NextResponse } from 'next/server';
import { getSupabaseServerClient } from '../../../lib/supabase/server';

export async function GET(request: Request) {
  const requestUrl = new URL(request.url);
  const code = requestUrl.searchParams.get('code');
  const supabase = await getSupabaseServerClient();
  if (!code || !supabase) return NextResponse.redirect(new URL('/account?auth=error', requestUrl.origin));
  const { error } = await supabase.auth.exchangeCodeForSession(code);
  return NextResponse.redirect(new URL(error ? '/account?auth=error' : '/account', requestUrl.origin));
}
