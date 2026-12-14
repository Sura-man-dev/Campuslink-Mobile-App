import { Link, router } from 'expo-router';

import { BrandMark } from '@/components/brand-mark';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '@/constants/theme';
import { useThemedStyles } from '@/hooks/use-themed-styles';

const navy = '#142D4E';
const blue = Colors.light.accent;
const muted = '#66758A';

export default function VerifyScreen() {
  const styles = useThemedStyles(baseStyles);
  const [code, setCode] = useState('');
  const [notice, setNotice] = useState('');

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
        <View style={styles.content}>
          <Link href="/" asChild>
            <Pressable accessibilityRole="button" style={styles.brandRow}>
              <BrandMark />
              <Text style={[styles.brandName, styles.brandAccent]}>ampuslink</Text>
            </Pressable>
          </Link>

          <View style={styles.verifyIcon}>
            <Text style={styles.verifyIconText}>✓</Text>
          </View>
          <Text style={styles.eyebrow}>ONE QUICK STEP</Text>
          <Text style={styles.title}>Verify your email</Text>
          <Text style={styles.subtitle}>
            Enter the 6-digit code sent to your university email to continue to Campuslink.
          </Text>

          <View style={styles.formCard}>
            <Text style={styles.label}>Verification code</Text>
            <TextInput
              accessibilityLabel="Six digit verification code"
              autoCapitalize="none"
              keyboardType="number-pad"
              maxLength={6}
              onChangeText={(value) => setCode(value.replace(/\D/g, ''))}
              placeholder="000000"
              placeholderTextColor="#AAB5C1"
              returnKeyType="done"
              style={styles.input}
              value={code}
            />
            <Pressable
              accessibilityRole="button"
              onPress={() => router.replace('/home')}
              style={({ pressed }) => [styles.primaryButton, pressed && styles.pressed]}>
              <Text style={styles.primaryButtonText}>Verify and continue</Text>
              <Text style={styles.buttonArrow}>→</Text>
            </Pressable>
            <View style={styles.resendRow}>
              <Text style={styles.resendPrompt}>Didn’t receive a code?</Text>
              <Pressable accessibilityRole="button" onPress={() => setNotice('A new code is on its way.') }>
                <Text style={styles.resendLink}>Resend</Text>
              </Pressable>
            </View>
            {notice ? <Text style={styles.notice}>{notice}</Text> : null}
          </View>
          <Text style={styles.previewNote}>Verification is a UI preview and will be connected later.</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const baseStyles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#F6F8FA' },
  scrollContent: { flexGrow: 1, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 24, paddingVertical: 28 },
  content: { width: '100%', maxWidth: 430 },
  brandRow: { flexDirection: 'row', alignItems: 'center', alignSelf: 'flex-start', gap: 2, marginBottom: 54 },
  brandMark: { width: 36, height: 36, borderRadius: 7, alignItems: 'center', justifyContent: 'center', backgroundColor: '#2E8B57', marginRight: 9 },
  brandMarkText: { color: '#FFFFFF', fontSize: 24, lineHeight: 28, fontWeight: '700' },
  brandName: { color: navy, fontSize: 20, fontWeight: '700', letterSpacing: -0.7 },
  brandAccent: { color: blue },
  verifyIcon: { width: 54, height: 54, borderRadius: 8, backgroundColor: '#E8F1FC', alignItems: 'center', justifyContent: 'center', marginBottom: 20 },
  verifyIconText: { color: blue, fontSize: 28, fontWeight: '700' },
  eyebrow: { color: blue, fontSize: 10, fontWeight: '700', letterSpacing: 1.2, marginBottom: 8 },
  title: { color: navy, fontSize: 29, lineHeight: 36, fontWeight: '700', letterSpacing: -0.7 },
  subtitle: { color: muted, fontSize: 13, lineHeight: 20, marginTop: 8, marginBottom: 24 },
  formCard: { width: '100%', padding: 18, backgroundColor: '#FFFFFF', borderRadius: 8, borderWidth: 1, borderColor: '#E5EAF0' },
  label: { color: navy, fontSize: 12, fontWeight: '700', marginBottom: 8 },
  input: { minHeight: 56, borderWidth: 1, borderColor: '#DCE3EA', borderRadius: 5, paddingHorizontal: 14, color: navy, backgroundColor: '#FFFFFF', fontSize: 20, letterSpacing: 8, textAlign: 'center', marginBottom: 17 },
  primaryButton: { minHeight: 50, borderRadius: 5, backgroundColor: blue, alignItems: 'center', justifyContent: 'center', flexDirection: 'row' },
  primaryButtonText: { color: '#FFFFFF', fontSize: 14, fontWeight: '700' },
  buttonArrow: { color: '#FFFFFF', fontSize: 18, marginLeft: 9, marginTop: -2 },
  pressed: { opacity: 0.84 },
  resendRow: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 5, marginTop: 18 },
  resendPrompt: { color: muted, fontSize: 12 },
  resendLink: { color: blue, fontSize: 12, fontWeight: '700' },
  notice: { color: muted, fontSize: 12, textAlign: 'center', marginTop: 12 },
  previewNote: { color: '#8995A4', fontSize: 11, lineHeight: 16, textAlign: 'center', marginTop: 22 },
});
