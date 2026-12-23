import React, { useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Linking from 'expo-linking';
import * as WebBrowser from 'expo-web-browser';
import { authErrorKey, authText, languageStorageKey, languages, type Language } from '@zana/core';
import { supabase } from '../lib/supabase';

WebBrowser.maybeCompleteAuthSession();

export default function AccountScreen() {
  const [language, setLanguage] = useState<Language>('en');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [code, setCode] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [identity, setIdentity] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState('');
  const [errorKey, setErrorKey] = useState<ReturnType<typeof authErrorKey> | null>(null);
  const client = supabase;
  useEffect(() => {
    AsyncStorage.getItem(languageStorageKey).then((value) => { if (languages.some((item) => item === value)) setLanguage(value as Language); }).catch(() => undefined);
    if (!client) return;
    client.auth.getSession().then(({ data }) => setIdentity(data.session?.user.email ?? data.session?.user.phone ?? null));
    const { data } = client.auth.onAuthStateChange((_event, session) => setIdentity(session?.user.email ?? session?.user.phone ?? null));
    return () => data.subscription.unsubscribe();
  }, [client]);
  const text = authText[language];
  function showError(codeValue?: string) { setNotice(''); setErrorKey(authErrorKey(codeValue)); }
  async function run(action: () => Promise<{ error: { code?: string } | null; confirmation?: boolean; otp?: boolean }>) {
    if (!client) return;
    setBusy(true); setNotice(''); setErrorKey(null);
    try { const result = await action(); if (result.error) showError(result.error.code); else if (result.confirmation) setNotice(text.confirmation); else if (result.otp) { setOtpSent(true); setNotice(text.otpSent); } }
    catch { showError(); }
    finally { setBusy(false); }
  }
  async function signUp() {
    if (!client) return;
    await run(async () => { const { data, error } = await client.auth.signUp({ email, password, options: { emailRedirectTo: Linking.createURL('auth/callback') } }); return { error, confirmation: !error && !data.session }; });
  }
  async function signIn() {
    if (!client) return;
    await run(async () => { const { error } = await client.auth.signInWithPassword({ email, password }); return { error }; });
  }
  async function sendCode() {
    if (!client) return;
    await run(async () => { const { error } = await client.auth.signInWithOtp({ phone, options: { shouldCreateUser: true } }); return { error, otp: !error }; });
  }
  async function verifyCode() {
    if (!client) return;
    await run(async () => { const { error } = await client.auth.verifyOtp({ phone, token: code, type: 'sms' }); return { error }; });
  }
  async function oauth(provider: 'google' | 'apple') {
    if (!client) return;
    await run(async () => {
      const redirectTo = Linking.createURL('auth/callback');
      const { data, error } = await client.auth.signInWithOAuth({ provider, options: { redirectTo, skipBrowserRedirect: true } });
      if (error || !data.url) return { error: error ?? { code: 'provider_disabled' } };
      const result = await WebBrowser.openAuthSessionAsync(data.url, redirectTo);
      if (result.type !== 'success' || !result.url) return { error: { code: 'invalid_grant' } };
      const authCode = Linking.parse(result.url).queryParams?.code;
      if (typeof authCode !== 'string') return { error: { code: 'invalid_grant' } };
      const exchanged = await client.auth.exchangeCodeForSession(authCode);
      return { error: exchanged.error };
    });
  }
  const field = (label: string, value: string, setValue: (value: string) => void, props: { secureTextEntry?: boolean; keyboardType?: 'email-address' | 'phone-pad' | 'number-pad'; autoComplete?: 'email' | 'password' | 'tel' | 'one-time-code' } = {}) => <View style={styles.field}><Text style={styles.label}>{label}</Text><TextInput accessibilityLabel={label} value={value} onChangeText={setValue} placeholderTextColor="#73756a" style={styles.input} autoCapitalize="none" {...props} /></View>;
  const button = (label: string, action: () => void, secondary = false, disabled = false) => <Pressable accessibilityRole="button" disabled={busy || disabled} onPress={action} style={[styles.button, secondary && styles.secondary, (busy || disabled) && styles.disabled]}><Text style={secondary ? styles.secondaryText : styles.buttonText}>{label}</Text></Pressable>;

  return <ScrollView contentContainerStyle={styles.shell}><Text style={styles.brand}>ZANA · 100</Text><Text style={styles.title}>{text.account}</Text>
    <View style={styles.card}>
      {!client ? <Text style={styles.body}>{text.missingConfig}</Text> : identity ? <><Text style={styles.body}>{text.signedIn}</Text><Text style={styles.identity}>{identity}</Text>{button(text.signOut, () => void run(async () => { const { error } = await client.auth.signOut(); return { error }; }))}</> : <>
        {field(text.email, email, setEmail, { keyboardType: 'email-address', autoComplete: 'email' })}{field(text.password, password, setPassword, { secureTextEntry: true, autoComplete: 'password' })}
        {button(text.signIn, () => void signIn(), false, !email || !password)}{button(text.signUp, () => void signUp(), true, !email || !password)}
        <View style={styles.rule} />{field(text.phone, phone, setPhone, { keyboardType: 'phone-pad', autoComplete: 'tel' })}{otpSent && field(text.code, code, setCode, { keyboardType: 'number-pad', autoComplete: 'one-time-code' })}{button(otpSent ? text.verifyCode : text.useCode, () => void (otpSent ? verifyCode() : sendCode()), true, !phone || (otpSent && !code))}
        <View style={styles.rule} />{button(text.google, () => void oauth('google'), true)}{button(text.apple, () => void oauth('apple'), true)}
      </>}
      {busy && <Text accessibilityRole="alert" style={styles.body}>{text.loading}</Text>}{notice ? <Text accessibilityRole="alert" style={styles.body}>{notice}</Text> : null}{errorKey && <Text accessibilityRole="alert" style={styles.error}>{text[errorKey]}</Text>}
    </View>
    <Text style={styles.footer}>{text.securityInfo}</Text>
  </ScrollView>;
}

const styles = StyleSheet.create({ shell: { flexGrow: 1, backgroundColor: '#11120f', padding: 24, paddingTop: 35 }, brand: { color: '#d8ed62', fontSize: 15, fontWeight: '700', letterSpacing: 2 }, title: { color: '#f5f3e9', fontSize: 36, lineHeight: 42, fontWeight: '700', marginTop: 45, marginBottom: 24 }, card: { backgroundColor: '#1b1d18', borderColor: '#32342a', borderWidth: 1, borderRadius: 14, padding: 20 }, field: { marginBottom: 16 }, label: { color: '#a5a598', fontSize: 13, marginBottom: 7 }, input: { color: '#f5f3e9', backgroundColor: '#11120f', borderColor: '#32342a', borderWidth: 1, borderRadius: 7, padding: 12, fontSize: 15 }, button: { alignItems: 'center', backgroundColor: '#d8ed62', borderRadius: 7, paddingVertical: 13, paddingHorizontal: 12, marginTop: 9 }, secondary: { backgroundColor: '#24261f', borderWidth: 1, borderColor: '#32342a' }, buttonText: { color: '#151610', fontSize: 14, fontWeight: '700' }, secondaryText: { color: '#f5f3e9', fontSize: 14, fontWeight: '600' }, disabled: { opacity: 0.5 }, body: { color: '#a5a598', fontSize: 15, lineHeight: 22 }, identity: { color: '#d8ed62', fontSize: 15, marginVertical: 16 }, error: { color: '#ff9d8b', fontSize: 14, marginTop: 16 }, rule: { borderTopWidth: 1, borderTopColor: '#32342a', marginVertical: 20 }, footer: { color: '#73756a', fontSize: 12, lineHeight: 19, marginTop: 22 } });
