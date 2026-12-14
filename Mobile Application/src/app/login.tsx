import { Link, router } from 'expo-router';

import { BrandMark } from '@/components/brand-mark';
import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '@/constants/theme';
import { useThemedStyles } from '@/hooks/use-themed-styles';

const navy = '#142D4E';
const blue = Colors.light.accent;
const green = Colors.light.accent;
const muted = '#66758A';

export default function LoginScreen() {
  const styles = useThemedStyles(baseStyles);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState('');

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}>
          <View style={styles.content}>
            <Link href="/" asChild>
              <Pressable accessibilityRole="button" style={styles.brandRow}>
                <BrandMark />
                <Text style={[styles.brandName, styles.brandAccent]}>ampuslink</Text>
              </Pressable>
            </Link>

            <View style={styles.heading}>
              <Text style={styles.eyebrow}>WELCOME BACK</Text>
              <Text style={styles.title}>Log in to Campuslink</Text>
              <Text style={styles.subtitle}>Pick up where you left off on campus.</Text>
            </View>

            <View style={styles.formCard}>
              <Text style={styles.label}>University email</Text>
              <TextInput
                accessibilityLabel="University email"
                autoCapitalize="none"
                autoComplete="email"
                autoCorrect={false}
                keyboardType="email-address"
                onChangeText={setEmail}
                placeholder="you@university.edu"
                placeholderTextColor="#8996A6"
                returnKeyType="next"
                style={styles.input}
                value={email}
              />

              <View style={styles.passwordLabelRow}>
                <Text style={styles.label}>Password</Text>
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={showPassword ? 'Hide password' : 'Show password'}
                  hitSlop={8}
                  onPress={() => setShowPassword((visible) => !visible)}>
                  <Text style={styles.showPassword}>{showPassword ? 'Hide' : 'Show'}</Text>
                </Pressable>
              </View>
              <TextInput
                accessibilityLabel="Password"
                autoCapitalize="none"
                autoComplete="current-password"
                onChangeText={setPassword}
                onSubmitEditing={() => router.push('/verify')}
                placeholder="Enter your password"
                placeholderTextColor="#8996A6"
                returnKeyType="done"
                secureTextEntry={!showPassword}
                style={styles.input}
                value={password}
              />

              <Pressable
                accessibilityRole="button"
                onPress={() => setMessage('Password reset will be available soon.')}
                style={styles.forgotButton}>
                <Text style={styles.forgotText}>Forgot password?</Text>
              </Pressable>

              <Pressable
                accessibilityRole="button"
                onPress={() => router.push('/verify')}
                style={({ pressed }) => [styles.primaryButton, pressed && styles.pressed]}>
                <Text style={styles.primaryButtonText}>Log in</Text>
                <Text style={styles.buttonArrow}>→</Text>
              </Pressable>
              <View style={styles.demoDivider}>
                <View style={styles.demoRule} />
                <Text style={styles.demoDividerText}>OR</Text>
                <View style={styles.demoRule} />
              </View>
              <Pressable
                accessibilityRole="button"
                onPress={() => router.replace('/home')}
                style={({ pressed }) => [styles.demoButton, pressed && styles.pressed]}>
                <Text style={styles.demoButtonText}>Continue as demo student</Text>
              </Pressable>
              {message ? <Text style={styles.notice}>{message}</Text> : null}
            </View>

            <View style={styles.signupRow}>
              <Text style={styles.signupPrompt}>New to Campuslink?</Text>
              <Link href="/register" asChild>
                <Pressable accessibilityRole="button" hitSlop={8}>
                  <Text style={styles.signupLink}>Create an account</Text>
                </Pressable>
              </Link>
            </View>
            <Text style={styles.footer}>A better kind of campus connection.</Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const baseStyles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#F6F8FA' },
  keyboardView: { flex: 1 },
  scrollContent: { flexGrow: 1, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 24, paddingVertical: 28 },
  content: { width: '100%', maxWidth: 430 },
  brandRow: { flexDirection: 'row', alignItems: 'center', alignSelf: 'flex-start', gap: 2, marginBottom: 38 },
  brandMark: { width: 36, height: 36, borderRadius: 7, alignItems: 'center', justifyContent: 'center', backgroundColor: green, marginRight: 9 },
  brandMarkText: { color: '#FFFFFF', fontSize: 24, lineHeight: 28, fontWeight: '700' },
  brandName: { color: navy, fontSize: 20, fontWeight: '700', letterSpacing: -0.7 },
  brandAccent: { color: blue },
  heading: { marginBottom: 22 },
  eyebrow: { color: green, fontSize: 10, fontWeight: '700', letterSpacing: 1.3, marginBottom: 9 },
  title: { color: navy, fontSize: 29, lineHeight: 36, fontWeight: '700', letterSpacing: -0.7 },
  subtitle: { color: muted, fontSize: 13, lineHeight: 20, marginTop: 7 },
  formCard: { width: '100%', padding: 18, backgroundColor: '#FFFFFF', borderRadius: 8, borderWidth: 1, borderColor: '#E5EAF0' },
  label: { color: navy, fontSize: 12, fontWeight: '700', marginBottom: 7 },
  input: { minHeight: 50, borderWidth: 1, borderColor: '#DCE3EA', borderRadius: 5, paddingHorizontal: 13, color: navy, backgroundColor: '#FFFFFF', fontSize: 14, marginBottom: 17 },
  passwordLabelRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  showPassword: { color: green, fontSize: 12, fontWeight: '700', marginBottom: 7 },
  forgotButton: { alignSelf: 'flex-end', marginTop: -5, marginBottom: 19 },
  forgotText: { color: green, fontSize: 12, fontWeight: '700' },
  primaryButton: { minHeight: 50, borderRadius: 5, backgroundColor: blue, alignItems: 'center', justifyContent: 'center', flexDirection: 'row' },
  primaryButtonText: { color: '#FFFFFF', fontSize: 14, fontWeight: '700' },
  buttonArrow: { color: '#FFFFFF', fontSize: 18, marginLeft: 9, marginTop: -2 },
  demoDivider: { flexDirection: 'row', alignItems: 'center', gap: 10, marginVertical: 15 },
  demoRule: { flex: 1, height: 1, backgroundColor: '#E5EAF0' },
  demoDividerText: { color: '#8996A6', fontSize: 9, fontWeight: '700', letterSpacing: 0.8 },
  demoButton: { minHeight: 46, alignItems: 'center', justifyContent: 'center', backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: blue, borderRadius: 5 },
  demoButtonText: { color: blue, fontSize: 13, fontWeight: '700' },
  pressed: { opacity: 0.84 },
  notice: { color: muted, fontSize: 12, lineHeight: 18, textAlign: 'center', marginTop: 12 },
  signupRow: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 5, marginTop: 24 },
  signupPrompt: { color: muted, fontSize: 12 },
  signupLink: { color: green, fontSize: 12, fontWeight: '700' },
  footer: { color: '#8995A4', textAlign: 'center', fontSize: 10, marginTop: 30 },
});
