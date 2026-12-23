export const languages = ['en', 'sn', 'nd'] as const;
export type Language = (typeof languages)[number];
export const languageNames: Record<Language, string> = { en: 'English', sn: 'Shona', nd: 'Ndebele' };

export const messages = {
  en: { title: 'ZANA Top 100', unpublished: 'The first official chart has not been published yet.', emptyTitle: 'No chart entries yet', emptyBody: 'Check back after the first official chart is published.', language: 'Language' },
  sn: { title: 'ZANA Pamusoro pezana', unpublished: 'Chati yekutanga yepamutemo haisati yaburitswa.', emptyTitle: 'Hapana nziyo pachati parizvino', emptyBody: 'Dzoka kana chati yekutanga yepamutemo yaburitswa.', language: 'Mutauro' },
  nd: { title: 'ZANA Phezulu kwekhulu', unpublished: 'Ishadi lokuqala elisemthethweni kalikakhutshwa.', emptyTitle: 'Akukabi lengoma eshadini', emptyBody: 'Phenduka ngemva kokukhutshwa kweshadi lokuqala elisemthethweni.', language: 'Ulimi' },
} as const;

export const languageStorageKey = 'zana.language';

export function readLanguage(storage: Pick<Storage, 'getItem'>): Language {
  const value = storage.getItem(languageStorageKey);
  return languages.find((language) => language === value) ?? 'en';
}

export function saveLanguage(storage: Pick<Storage, 'setItem'>, language: Language): void {
  storage.setItem(languageStorageKey, language);
}
