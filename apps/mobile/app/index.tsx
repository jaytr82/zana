import React, { useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { languageNames, languages, languageStorageKey, messages, type Language } from '@zana/core';

export default function ChartScreen() {
  const router = useRouter();
  const [language, setLanguage] = useState<Language>('en');
  const [chooserOpen, setChooserOpen] = useState(false);
  useEffect(() => { AsyncStorage.getItem(languageStorageKey).then((saved) => { if (languages.some((item) => item === saved)) setLanguage(saved as Language); }).catch(() => undefined); }, []);
  const text = messages[language];
  async function selectLanguage(next: Language) { setLanguage(next); setChooserOpen(false); try { await AsyncStorage.setItem(languageStorageKey, next); } catch { /* Current selection remains available for this session. */ } }

  return <ScrollView contentContainerStyle={styles.shell}>
    <View style={styles.header}><Text style={styles.brand}>ZANA<Text style={styles.brandNumber}> 100</Text></Text><View style={{ flexDirection: 'row', alignItems: 'center' }}><Pressable accessibilityRole="button" onPress={() => router.push('/account')} style={styles.language}><Text style={styles.languageText}>{text.account}</Text></Pressable><Pressable accessibilityRole="button" accessibilityLabel={text.language} onPress={() => setChooserOpen(!chooserOpen)} style={styles.language}><Text style={styles.languageText}>{languageNames[language]}⌄</Text></Pressable></View></View>
    {chooserOpen && <View style={styles.options}>{languages.map((item) => <Pressable key={item} onPress={() => selectLanguage(item)} style={styles.option}><Text style={styles.optionText}>{languageNames[item]}</Text></Pressable>)}</View>}
    <View style={styles.intro}><Text style={styles.eyebrow}>ZIMBABWEAN MUSIC · OFFICIAL CHART</Text><Text style={styles.title}>{text.title}</Text><Text style={styles.lede}>{text.unpublished}</Text></View>
    <View accessibilityLiveRegion="polite" style={styles.empty}><View style={styles.disc}><Text style={styles.discText}>Z</Text></View><Text style={styles.emptyTitle}>{text.emptyTitle}</Text><Text style={styles.emptyBody}>{text.emptyBody}</Text></View>
    <Text style={styles.footer}>ZANA · Zimbabwean music, together.</Text>
  </ScrollView>;
}

const styles = StyleSheet.create({ shell: { flexGrow: 1, backgroundColor: '#11120f', paddingHorizontal: 24, paddingTop: 25, paddingBottom: 20 }, header: { minHeight: 48, borderBottomWidth: 1, borderBottomColor: '#32342a', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' }, brand: { color: '#f5f3e9', fontSize: 24, fontWeight: '700', letterSpacing: -1 }, brandNumber: { color: '#d8ed62', fontSize: 13, letterSpacing: 1 }, language: { padding: 8 }, languageText: { color: '#f5f3e9', fontSize: 13 }, options: { alignSelf: 'flex-end', backgroundColor: '#20221b', borderWidth: 1, borderColor: '#32342a', borderRadius: 8, marginTop: 8 }, option: { paddingHorizontal: 18, paddingVertical: 12 }, optionText: { color: '#f5f3e9' }, intro: { paddingTop: 84, paddingBottom: 45 }, eyebrow: { color: '#d8ed62', fontSize: 11, fontWeight: '700', letterSpacing: 2 }, title: { color: '#f5f3e9', fontSize: 48, lineHeight: 53, fontWeight: '700', letterSpacing: -2, marginTop: 18 }, lede: { color: '#a5a598', fontSize: 17, lineHeight: 25, marginTop: 14 }, empty: { minHeight: 255, borderRadius: 14, borderWidth: 1, borderColor: '#32342a', backgroundColor: '#1b1d18', alignItems: 'center', justifyContent: 'center', padding: 28 }, disc: { width: 54, height: 54, borderRadius: 27, borderWidth: 1, borderColor: '#555943', alignItems: 'center', justifyContent: 'center', marginBottom: 18 }, discText: { color: '#d8ed62', fontSize: 22, fontWeight: '600' }, emptyTitle: { color: '#f5f3e9', fontSize: 21, fontWeight: '600', textAlign: 'center' }, emptyBody: { color: '#a5a598', fontSize: 14, lineHeight: 21, textAlign: 'center', marginTop: 8 }, footer: { color: '#73756a', fontSize: 12, marginTop: 27 } });
