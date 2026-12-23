import { describe, expect, it } from 'vitest';
import { languageStorageKey, readLanguage, saveLanguage } from '../src/index';

function memoryStorage() {
  const values = new Map<string, string>();
  return { getItem: (key: string) => values.get(key) ?? null, setItem: (key: string, value: string) => values.set(key, value) };
}

describe('language preference', () => {
  it('defaults to English and retains a selected language for the next visit', () => {
    const storage = memoryStorage();
    expect(readLanguage(storage)).toBe('en');
    saveLanguage(storage, 'sn');
    expect(storage.getItem(languageStorageKey)).toBe('sn');
    expect(readLanguage(storage)).toBe('sn');
  });

  it('falls back to English for an unsupported stored value', () => {
    const storage = memoryStorage();
    storage.setItem(languageStorageKey, 'fr');
    expect(readLanguage(storage)).toBe('en');
  });
});
