export const languages = ['en', 'sn', 'nd'] as const;
export type Language = (typeof languages)[number];
export const languageNames: Record<Language, string> = { en: 'English', sn: 'Shona', nd: 'Ndebele' };

export const messages = {
  en: { title: 'ZANA Top 100', unpublished: 'The first official chart has not been published yet.', emptyTitle: 'No chart entries yet', emptyBody: 'Check back after the first official chart is published.', language: 'Language', account: 'Account' },
  sn: { title: 'ZANA Pamusoro pezana', unpublished: 'Chati yekutanga yepamutemo haisati yaburitswa.', emptyTitle: 'Hapana nziyo pachati parizvino', emptyBody: 'Dzoka kana chati yekutanga yepamutemo yaburitswa.', language: 'Mutauro', account: 'Akaundi' },
  nd: { title: 'ZANA Phezulu kwekhulu', unpublished: 'Ishadi lokuqala elisemthethweni kalikakhutshwa.', emptyTitle: 'Akukabi lengoma eshadini', emptyBody: 'Phenduka ngemva kokukhutshwa kweshadi lokuqala elisemthethweni.', language: 'Ulimi', account: 'I-akhawunti' },
} as const;

export const languageStorageKey = 'zana.language';
export { authErrorKey } from './auth';

export const authText = {
  en: { account: 'Your ZANA account', email: 'Email', password: 'Password', phone: 'Phone number', code: 'Verification code', signIn: 'Sign in', signUp: 'Create account', useCode: 'Send phone code', verifyCode: 'Verify code', google: 'Continue with Google', apple: 'Continue with Apple', signOut: 'Sign out', loading: 'Please wait…', confirmation: 'Check your email to confirm your account.', signedIn: 'You are signed in.', missingConfig: 'Authentication is not configured yet. Add the Supabase project URL and public key.', invalid: 'The email, phone number, password, or code was not accepted.', expired: 'That verification code expired. Request a new one.', exists: 'An account already exists for those details.', weak: 'Choose a stronger password.', rate: 'Too many attempts. Please wait and try again.', generic: 'We could not complete that request. Please try again.', providerUnavailable: 'That sign-in provider is not configured for this ZANA project.', otpSent: 'A verification code has been sent.', linkError: 'This sign-in link is invalid or has expired. Return to ZANA and try again.', securityInfo: 'Authentication is handled by Supabase Auth. Account access to data is enforced by server-verified sessions and database policies.' },
  sn: { account: 'Akaundi yako yeZANA', email: 'Email', password: 'Pasiwedhi', phone: 'Nhamba yefoni', code: 'Kodhi yekusimbisa', signIn: 'Pinda', signUp: 'Gadzira akaundi', useCode: 'Tumira kodhi yefoni', verifyCode: 'Simbisa kodhi', google: 'Enderera neGoogle', apple: 'Enderera neApple', signOut: 'Buda', loading: 'Mira zvishoma…', confirmation: 'Tarisa email yako kuti usimbise akaundi.', signedIn: 'Wapinda muakaundi yako.', missingConfig: 'Kupinda muakaundi hakuna kugadzirwa. Isa Supabase URL nekiyi yeruzhinji.', invalid: 'Email, nhamba yefoni, pasiwedhi kana kodhi hazvina kugamuchirwa.', expired: 'Kodhi iyi yapera. Kumbira imwe itsva.', exists: 'Akaundi ine ruzivo urwu yatovapo.', weak: 'Sarudza pasiwedhi yakasimba.', rate: 'Waedza kakawanda. Mira woedza zvakare.', generic: 'Hatina kukwanisa kupedza chikumbiro ichi. Edza zvakare.', providerUnavailable: 'Nzira iyi yekupinda haisati yagadzirwa.', otpSent: 'Kodhi yekusimbisa yatumirwa.', linkError: 'Link yekupinda yapera kana kuti haina kushanda. Dzokera kuZANA woedza zvakare.', securityInfo: 'Supabase Auth ndiyo inobata kupinda. Mitemo yedatabase inoongorora kodzero dzekuwana mashoko.' },
  nd: { account: 'I-akhawunti yakho yeZANA', email: 'I-email', password: 'Iphasiwedi', phone: 'Inombolo yocingo', code: 'Ikhodi yokuqinisekisa', signIn: 'Ngena', signUp: 'Vula i-akhawunti', useCode: 'Thumela ikhodi yocingo', verifyCode: 'Qinisekisa ikhodi', google: 'Qhubeka ngeGoogle', apple: 'Qhubeka ngeApple', signOut: 'Phuma', loading: 'Sicela ulinde…', confirmation: 'Hlola i-email yakho ukuze uqinisekise i-akhawunti.', signedIn: 'Usungenile.', missingConfig: 'Ukuvula i-akhawunti akukalungiswa. Faka i-Supabase URL lokhiye womphakathi.', invalid: 'I-email, inombolo yocingo, iphasiwedi kumbe ikhodi kayamukelwanga.', expired: 'Ikhodi le isiphelelwe yisikhathi. Cela entsha.', exists: 'I-akhawunti yalolu lwazi isikhona.', weak: 'Khetha iphasiwedi eqinileyo.', rate: 'Uzamile kanengi. Linda uzame futhi.', generic: 'Asenelanga ukuqedisa isicelo. Zama futhi.', providerUnavailable: 'Indlela le yokungena ayikalungiswa.', otpSent: 'Ikhodi yokuqinisekisa isithunyelwe.', linkError: 'Ilinki yokungena iphelelwe kumbe ayisebenzi. Buyela kuZANA uzame njalo.', securityInfo: 'I-Supabase Auth iphethe ukungena. Imithetho yedathabheyisi iqinisekisa imvumo yokusebenzisa ulwazi.' },
} as const;

export function readLanguage(storage: Pick<Storage, 'getItem'>): Language {
  const value = storage.getItem(languageStorageKey);
  return languages.find((language) => language === value) ?? 'en';
}

export function saveLanguage(storage: Pick<Storage, 'setItem'>, language: Language): void {
  storage.setItem(languageStorageKey, language);
}
