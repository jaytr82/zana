'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { authErrorKey, authText, languageNames, readLanguage, saveLanguage, type Language } from '@zana/core';
import { getSupabaseBrowserClient } from '../../lib/supabase/browser';

export default function AccountPage() {
  const [language, setLanguage] = useState<Language>('en');
  const [client] = useState(() => getSupabaseBrowserClient());
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState('');
  const [errorKey, setErrorKey] = useState<ReturnType<typeof authErrorKey> | null>(null);
  useEffect(() => {
    setLanguage(readLanguage(window.localStorage));
    if (new URLSearchParams(window.location.search).get('auth') === 'error') setErrorKey('generic');
    if (!client) return;
    client.auth.getSession().then(({ data }) => setUserEmail(data.session?.user.email ?? null));
    const { data } = client.auth.onAuthStateChange((_event, session) => setUserEmail(session?.user.email ?? null));
    return () => data.subscription.unsubscribe();
  }, [client]);
  const text = authText[language];
  function showError(codeValue?: string) { setNotice(''); setErrorKey(authErrorKey(codeValue)); }
  async function run(action: () => Promise<{ error: { code?: string } | null; confirmation?: boolean }>) {
    if (!client) return;
    setBusy(true); setNotice(''); setErrorKey(null);
    try {
      const result = await action();
      if (result.error) showError(result.error.code);
      else if (result.confirmation) setNotice(text.confirmation);
    } catch { showError(); }
    finally { setBusy(false); }
  }
  async function signUp() {
    if (!client) return;
    await run(async () => { const { data, error } = await client.auth.signUp({ email, password, options: { emailRedirectTo: `${window.location.origin}/auth/callback` } }); return { error, confirmation: !error && !data.session }; });
  }
  async function signIn() {
    if (!client) return;
    await run(async () => { const { error } = await client.auth.signInWithPassword({ email, password }); return { error }; });
  }
  return <main className="shell">
    <header><Link className="brand" href="/">ZANA<span>100</span></Link><label className="language">{languageNames[language]}<select aria-label="Language" value={language} onChange={(event) => { const next = event.target.value as Language; setLanguage(next); saveLanguage(window.localStorage, next); }}>{Object.keys(languageNames).map((item) => <option key={item} value={item}>{languageNames[item as Language]}</option>)}</select></label></header>
    <section className="intro"><p className="eyebrow">ZANA LISTENER · ARTIST · ADMIN</p><h1>{text.account}</h1></section>
    <section className="account-card" aria-live="polite">
      {!client ? <p>{text.missingConfig}</p> : userEmail ? <><p>{text.signedIn}</p><p className="account-email">{userEmail}</p><button disabled={busy} onClick={() => void run(async () => { const { error } = await client.auth.signOut(); return { error }; })}>{text.signOut}</button></> : <>
        <label>{text.email}<input autoComplete="email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} /></label>
        <label>{text.password}<input autoComplete="current-password" type="password" value={password} onChange={(event) => setPassword(event.target.value)} /></label>
        <div className="account-actions"><button disabled={busy || !email || !password} onClick={() => void signIn()}>{text.signIn}</button><button className="secondary" disabled={busy || !email || !password} onClick={() => void signUp()}>{text.signUp}</button></div>
      </>}
      {busy && <p role="status">{text.loading}</p>}{notice && <p role="status">{notice}</p>}{errorKey && <p className="auth-error" role="alert">{text[errorKey]}</p>}
    </section>
    <footer>{text.securityInfo}</footer>
  </main>;
}
