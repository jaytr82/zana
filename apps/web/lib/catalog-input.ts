export type ArtistInput = {
  name: string;
  slug: string;
  countryCode: string;
  bio: string;
  imageUrl: string | null;
};

export type SongInput = {
  title: string;
  slug: string;
  primaryArtistId: string;
  collaborators: string[];
  genre: string;
  releaseDate: string;
  coverArtUrl: string;
  listeningUrl: string;
  producer: string | null;
  label: string | null;
  rightsConfirmed: true;
};

function record(value: unknown): Record<string, unknown> | null {
  return value !== null && typeof value === 'object' && !Array.isArray(value) ? value as Record<string, unknown> : null;
}

function text(value: unknown, minLength: number, maxLength: number): string | null {
  if (typeof value !== 'string') return null;
  const result = value.trim();
  return result.length >= minLength && result.length <= maxLength ? result : null;
}

function optionalText(value: unknown, maxLength: number): string | null | undefined {
  if (value === undefined || value === null || value === '') return null;
  return text(value, 1, maxLength) ?? undefined;
}

function validSlug(value: unknown): string | null {
  const slug = text(value, 1, 160);
  return slug && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) ? slug : null;
}

function validHttpUrl(value: unknown, maxLength = 2048): string | null {
  const url = text(value, 1, maxLength);
  if (!url) return null;
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:' ? url : null;
  } catch {
    return null;
  }
}

export function parseArtistInput(value: unknown): ArtistInput | null {
  const input = record(value);
  if (!input || Object.keys(input).some((key) => !['name', 'slug', 'countryCode', 'bio', 'imageUrl'].includes(key))) return null;
  const name = text(input.name, 1, 160);
  const slug = validSlug(input.slug);
  const countryCode = text(input.countryCode, 2, 2);
  const bio = input.bio === undefined ? '' : text(input.bio, 0, 4000);
  const imageUrl = optionalText(input.imageUrl, 2048);
  if (!name || !slug || !countryCode || !/^[A-Z]{2}$/.test(countryCode) || bio === null || imageUrl === undefined) return null;
  if (input.imageUrl !== undefined && input.imageUrl !== null && input.imageUrl !== '' && !validHttpUrl(input.imageUrl)) return null;
  return { name, slug, countryCode, bio, imageUrl: imageUrl ?? null };
}

export function parseSongInput(value: unknown): SongInput | null {
  const input = record(value);
  const keys = ['title', 'slug', 'primaryArtistId', 'collaborators', 'genre', 'releaseDate', 'coverArtUrl', 'listeningUrl', 'producer', 'label', 'rightsConfirmed'];
  if (!input || Object.keys(input).some((key) => !keys.includes(key))) return null;

  const title = text(input.title, 1, 200);
  const slug = validSlug(input.slug);
  const primaryArtistId = text(input.primaryArtistId, 1, 80);
  const genre = text(input.genre, 1, 120);
  const releaseDate = text(input.releaseDate, 10, 10);
  const coverArtUrl = validHttpUrl(input.coverArtUrl);
  const listeningUrl = validHttpUrl(input.listeningUrl);
  const producer = optionalText(input.producer, 160);
  const label = optionalText(input.label, 160);
  const collaborators = input.collaborators === undefined ? [] : input.collaborators;
  if (!title || !slug || !primaryArtistId || !/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(primaryArtistId) || !genre || !releaseDate || !/^\d{4}-\d{2}-\d{2}$/.test(releaseDate) ||
      !coverArtUrl || !listeningUrl || producer === undefined || label === undefined || input.rightsConfirmed !== true ||
      !Array.isArray(collaborators) || collaborators.length > 20 || collaborators.some((item) => !text(item, 1, 160))) return null;
  const date = new Date(`${releaseDate}T00:00:00.000Z`);
  if (Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== releaseDate) return null;

  return { title, slug, primaryArtistId, collaborators: collaborators.map((item) => (item as string).trim()), genre, releaseDate, coverArtUrl, listeningUrl, producer: producer ?? null, label: label ?? null, rightsConfirmed: true };
}
