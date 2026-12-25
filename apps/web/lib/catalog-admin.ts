import { NextResponse } from 'next/server';
import { getAuthenticatedClient } from './authenticated-client';

export async function getCatalogAdminClient() {
  const auth = await getAuthenticatedClient();
  if ('response' in auth) return auth;

  const appMetadata = auth.claims.app_metadata;
  if (!appMetadata || typeof appMetadata !== 'object' || appMetadata.role !== 'admin') {
    return { response: NextResponse.json({ error: 'Catalog administrator access required.' }, { status: 403 }) };
  }

  return auth;
}
