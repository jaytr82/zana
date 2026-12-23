import { NextResponse } from 'next/server';
import { getAuthenticatedClient } from '../../../../lib/authenticated-client';

export async function GET() {
  const auth = await getAuthenticatedClient();
  if ('response' in auth) return auth.response;
  return NextResponse.json({ userId: auth.userId }, { headers: { 'Cache-Control': 'private, no-store' } });
}
