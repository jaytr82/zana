import React, { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { authText, languageStorageKey, languages, type Language } from '@zana/core';
import { supabase } from '../../lib/supabase';

export default function AuthCallback() {
  const { code } = useLocalSearchParams<{ code?: string }>();
  const router = useRouter();
  const [failed, setFailed] = useState(false);
  const [language, setLanguage] = useState<Language>('en');
  useEffect(() => {
    if (!code || !supabase) { setFailed(true); return; }
    let active = true;
    supabase.auth.exchangeCodeForSession(code).then(({ error }) => {
      if (!active) return;
      if (error) setFailed(true);
      else router.replace('/account');
    });
    return () => { active = false; };
  }, [code, router]);
  useEffect(() => { AsyncStorage.getItem(languageStorageKey).then((value) => { if (languages.some((item) => item === value)) setLanguage(value as Language); }).catch(() => undefined); }, []);
  return <View style={styles.container}>{failed ? <Text style={styles.text}>{authText[language].linkError}</Text> : <ActivityIndicator color="#d8ed62" />}</View>;
}

const styles = StyleSheet.create({ container: { flex: 1, backgroundColor: '#11120f', alignItems: 'center', justifyContent: 'center', padding: 30 }, text: { color: '#f5f3e9', textAlign: 'center', fontSize: 16, lineHeight: 24 } });
