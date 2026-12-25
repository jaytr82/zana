'use client';

import React, { useEffect, useState } from 'react';

type Artist = { id: string; name: string; slug: string; country_code: string; bio: string; image_url: string | null };
type Song = {
  id: string; title: string; slug: string; primary_artist_id: string; collaborators: string[]; genre: string;
  release_date: string; cover_art_url: string; listening_url: string; producer: string | null; label: string | null;
  rights_confirmed: boolean;
};
type ArtistForm = { name: string; slug: string; countryCode: string; bio: string; imageUrl: string };
type SongForm = {
  title: string; slug: string; primaryArtistId: string; collaborators: string; genre: string; releaseDate: string;
  coverArtUrl: string; listeningUrl: string; producer: string; label: string; rightsConfirmed: boolean;
};

const emptyArtist: ArtistForm = { name: '', slug: '', countryCode: 'ZW', bio: '', imageUrl: '' };
const emptySong: SongForm = { title: '', slug: '', primaryArtistId: '', collaborators: '', genre: '', releaseDate: '', coverArtUrl: '', listeningUrl: '', producer: '', label: '', rightsConfirmed: false };

async function responseBody(response: Response) {
  const body = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(body.error ?? 'The request could not be completed.');
  return body;
}

export default function CatalogAdminPage() {
  const [artists, setArtists] = useState<Artist[]>([]);
  const [songs, setSongs] = useState<Song[]>([]);
  const [artistForm, setArtistForm] = useState<ArtistForm>(emptyArtist);
  const [songForm, setSongForm] = useState<SongForm>(emptySong);
  const [editingArtistId, setEditingArtistId] = useState<string | null>(null);
  const [editingSongId, setEditingSongId] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  async function loadCatalog() {
    try {
      const body = await responseBody(await fetch('/api/admin/catalog', { cache: 'no-store' }));
      setArtists(body.artists);
      setSongs(body.songs);
      setError('');
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Could not load the catalog.');
    }
  }

  useEffect(() => { void loadCatalog(); }, []);

  async function saveRecord(path: string, method: 'POST' | 'PATCH', payload: unknown, successMessage: string) {
    setBusy(true);
    setError('');
    setMessage('');
    try {
      await responseBody(await fetch(path, { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) }));
      setMessage(successMessage);
      await loadCatalog();
      return true;
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'The request could not be completed.');
      return false;
    } finally {
      setBusy(false);
    }
  }

  async function submitArtist(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const payload = editingArtistId ? { id: editingArtistId, ...artistForm, imageUrl: artistForm.imageUrl || null } : { ...artistForm, imageUrl: artistForm.imageUrl || null };
    const saved = await saveRecord('/api/admin/catalog/artists', editingArtistId ? 'PATCH' : 'POST', payload, editingArtistId ? 'Artist updated.' : 'Artist created.');
    if (saved) { setArtistForm(emptyArtist); setEditingArtistId(null); }
  }

  async function submitSong(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const payload = {
      ...songForm,
      collaborators: songForm.collaborators.split(',').map((name) => name.trim()).filter(Boolean),
      producer: songForm.producer || null,
      label: songForm.label || null,
    };
    const saved = await saveRecord('/api/admin/catalog/songs', editingSongId ? 'PATCH' : 'POST', editingSongId ? { id: editingSongId, ...payload } : payload, editingSongId ? 'Song updated.' : 'Song created.');
    if (saved) { setSongForm(emptySong); setEditingSongId(null); }
  }

  const artistName = (id: string) => artists.find((artist) => artist.id === id)?.name ?? 'Unknown artist';

  return <main className="shell catalog-admin">
    <header><a className="brand" href="/">ZANA<span>100</span></a><a className="account-link" href="/account">Account</a></header>
    <section className="intro"><p className="eyebrow">CATALOG ADMINISTRATION</p><h1>Artists and songs</h1><p className="lede">Catalog entries are public discovery records. Chart positions appear only in a published chart.</p></section>
    {message && <p role="status" className="admin-message">{message}</p>}
    {error && <p role="alert" className="auth-error">{error}</p>}

    <div className="admin-grid">
      <section className="admin-card">
        <h2>{editingArtistId ? 'Update artist' : 'Add artist'}</h2>
        <form onSubmit={(event) => void submitArtist(event)}>
          <label>Name<input required maxLength={160} value={artistForm.name} onChange={(event) => setArtistForm({ ...artistForm, name: event.target.value })} /></label>
          <label>Slug<input required pattern="[a-z0-9]+(-[a-z0-9]+)*" maxLength={160} value={artistForm.slug} onChange={(event) => setArtistForm({ ...artistForm, slug: event.target.value })} /></label>
          <label>Country code<input required minLength={2} maxLength={2} pattern="[A-Z]{2}" value={artistForm.countryCode} onChange={(event) => setArtistForm({ ...artistForm, countryCode: event.target.value.toUpperCase() })} /></label>
          <label>Bio<textarea maxLength={4000} value={artistForm.bio} onChange={(event) => setArtistForm({ ...artistForm, bio: event.target.value })} /></label>
          <label>Image URL<input type="url" value={artistForm.imageUrl} onChange={(event) => setArtistForm({ ...artistForm, imageUrl: event.target.value })} /></label>
          <div className="admin-actions"><button disabled={busy}>{editingArtistId ? 'Save artist' : 'Create artist'}</button>{editingArtistId && <button type="button" className="secondary" disabled={busy} onClick={() => { setArtistForm(emptyArtist); setEditingArtistId(null); }}>Cancel</button>}</div>
        </form>
        <ul className="admin-list">{artists.map((artist) => <li key={artist.id}><span><strong>{artist.name}</strong><small>{artist.country_code} · /{artist.slug}</small></span><button type="button" className="secondary" onClick={() => { setArtistForm({ name: artist.name, slug: artist.slug, countryCode: artist.country_code, bio: artist.bio, imageUrl: artist.image_url ?? '' }); setEditingArtistId(artist.id); }}>Edit</button></li>)}</ul>
      </section>

      <section className="admin-card">
        <h2>{editingSongId ? 'Update song' : 'Add song'}</h2>
        <form onSubmit={(event) => void submitSong(event)}>
          <label>Title<input required maxLength={200} value={songForm.title} onChange={(event) => setSongForm({ ...songForm, title: event.target.value })} /></label>
          <label>Slug<input required pattern="[a-z0-9]+(-[a-z0-9]+)*" maxLength={160} value={songForm.slug} onChange={(event) => setSongForm({ ...songForm, slug: event.target.value })} /></label>
          <label>Primary artist<select required value={songForm.primaryArtistId} onChange={(event) => setSongForm({ ...songForm, primaryArtistId: event.target.value })}><option value="">Choose an artist</option>{artists.map((artist) => <option key={artist.id} value={artist.id}>{artist.name}</option>)}</select></label>
          <label>Collaborators, separated by commas<input value={songForm.collaborators} onChange={(event) => setSongForm({ ...songForm, collaborators: event.target.value })} /></label>
          <label>Genre<input required maxLength={120} value={songForm.genre} onChange={(event) => setSongForm({ ...songForm, genre: event.target.value })} /></label>
          <label>Release date<input required type="date" value={songForm.releaseDate} onChange={(event) => setSongForm({ ...songForm, releaseDate: event.target.value })} /></label>
          <label>Cover artwork URL<input required type="url" value={songForm.coverArtUrl} onChange={(event) => setSongForm({ ...songForm, coverArtUrl: event.target.value })} /></label>
          <label>Listening URL<input required type="url" value={songForm.listeningUrl} onChange={(event) => setSongForm({ ...songForm, listeningUrl: event.target.value })} /></label>
          <label>Producer<input maxLength={160} value={songForm.producer} onChange={(event) => setSongForm({ ...songForm, producer: event.target.value })} /></label>
          <label>Label<input maxLength={160} value={songForm.label} onChange={(event) => setSongForm({ ...songForm, label: event.target.value })} /></label>
          <label className="admin-check"><input required type="checkbox" checked={songForm.rightsConfirmed} onChange={(event) => setSongForm({ ...songForm, rightsConfirmed: event.target.checked })} /> I confirm the catalog details and listening link are authorized for display.</label>
          <div className="admin-actions"><button disabled={busy || artists.length === 0}>{editingSongId ? 'Save song' : 'Create song'}</button>{editingSongId && <button type="button" className="secondary" disabled={busy} onClick={() => { setSongForm(emptySong); setEditingSongId(null); }}>Cancel</button>}</div>
        </form>
        <ul className="admin-list">{songs.map((song) => <li key={song.id}><span><strong>{song.title}</strong><small>{artistName(song.primary_artist_id)} · {song.genre}</small></span><button type="button" className="secondary" onClick={() => { setSongForm({ title: song.title, slug: song.slug, primaryArtistId: song.primary_artist_id, collaborators: song.collaborators.join(', '), genre: song.genre, releaseDate: song.release_date, coverArtUrl: song.cover_art_url, listeningUrl: song.listening_url, producer: song.producer ?? '', label: song.label ?? '', rightsConfirmed: song.rights_confirmed }); setEditingSongId(song.id); }}>Edit</button></li>)}</ul>
      </section>
    </div>
  </main>;
}
