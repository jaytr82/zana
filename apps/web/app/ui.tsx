'use client';

import React, { useEffect, useState } from 'react';
import { languageNames, languages, messages, readLanguage, saveLanguage, type Language } from '@zana/core';

export function ChartHome() {
  const [language, setLanguage] = useState<Language>('en');
  useEffect(() => setLanguage(readLanguage(window.localStorage)), []);
  const text = messages[language];

  return <main className="shell">
    <header><a className="brand" href="/">ZANA<span>100</span></a><div className="header-actions"><a className="account-link" href="/account">{text.account}</a><label className="language">{text.language}<select aria-label={text.language} value={language} onChange={(event) => { const next = event.target.value as Language; setLanguage(next); saveLanguage(window.localStorage, next); }}>{languages.map((item) => <option key={item} value={item}>{languageNames[item]}</option>)}</select></label></div></header>
    <section className="intro"><p className="eyebrow">ZIMBABWEAN MUSIC · OFFICIAL CHART</p><h1>{text.title}</h1><p className="lede">{text.unpublished}</p></section>
    <section className="empty" aria-live="polite"><div className="disc" aria-hidden="true">Z</div><h2>{text.emptyTitle}</h2><p>{text.emptyBody}</p></section>
    <footer>ZANA · Zimbabwean music, together.</footer>
  </main>;
}
