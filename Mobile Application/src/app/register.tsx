import { Link, router } from 'expo-router';

import { BrandMark } from '@/components/brand-mark';
import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Modal,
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
import { ETHIOPIAN_UNIVERSITIES } from '@/data/universities';
import { setRegisteredProfile } from '@/data/registered-profile';

const navy = '#142D4E';
const blue = Colors.light.accent;
const green = Colors.light.accent;
const muted = '#66758A';

export default function RegisterScreen() {
  const styles = useThemedStyles(baseStyles);
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [universityId, setUniversityId] = useState('aau');
  const [department, setDepartment] = useState('');
  const [universityPickerOpen, setUniversityPickerOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [formError, setFormError] = useState('');

  const handleContinue = () => {
    if (!firstName.trim() || !lastName.trim()) {
      setFormError('Enter your first and last name to continue.');
      return;
    }

    if (!department.trim()) {
      setFormError('Enter your department or field of study.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setFormError('Enter a valid university email address.');
      return;
    }

    if (password.length < 8) {
      setFormError('Your password must be at least 8 characters.');
      return;
    }

    setFormError('');
    setRegisteredProfile({
      name: `${firstName.trim()} ${lastName.trim()}`,
      universityId,
      department: department.trim(),
      email: email.trim(),
    });
    router.replace('/home');
  };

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
              <Text style={styles.eyebrow}>JOIN YOUR CAMPUS</Text>
              <Text style={styles.title}>Create your account</Text>
              <Text style={styles.subtitle}>
                Set up your student profile and find your place in the community.
              </Text>
            </View>

            <View style={styles.formCard}>
              <View style={styles.nameRow}>
                <View style={styles.nameField}>
                  <Text style={styles.label}>First name</Text>
                  <TextInput accessibilityLabel="First name" autoCapitalize="words" autoComplete="given-name" onChangeText={setFirstName} placeholder="First name" placeholderTextColor="#8996A6" returnKeyType="next" style={styles.input} value={firstName} />
                </View>
                <View style={styles.nameField}>
                  <Text style={styles.label}>Last name</Text>
                  <TextInput accessibilityLabel="Last name" autoCapitalize="words" autoComplete="family-name" onChangeText={setLastName} placeholder="Last name" placeholderTextColor="#8996A6" returnKeyType="next" style={styles.input} value={lastName} />
                </View>
              </View>

              <Text style={styles.label}>University</Text>
              <Pressable accessibilityRole="button" accessibilityLabel="Choose university" onPress={() => setUniversityPickerOpen(true)} style={styles.selectInput}>
                <Text style={styles.selectText}>{ETHIOPIAN_UNIVERSITIES.find((university) => university.id === universityId)?.name}</Text>
                <Text style={styles.selectArrow}>⌄</Text>
              </Pressable>

              <Text style={styles.label}>Department</Text>
              <TextInput accessibilityLabel="Department" autoCapitalize="words" onChangeText={setDepartment} placeholder="e.g. Computer Science" placeholderTextColor="#8996A6" returnKeyType="next" style={styles.input} value={department} />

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
                <Text style={styles.label}>Create a password</Text>
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={showPassword ? 'Hide password' : 'Show password'}
                  hitSlop={8}
                  onPress={() => setShowPassword((visible) => !visible)}>
                  <Text style={styles.showPassword}>{showPassword ? 'Hide' : 'Show'}</Text>
                </Pressable>
              </View>
              <TextInput
                accessibilityLabel="Create a password"
                autoCapitalize="none"
                autoComplete="new-password"
                onChangeText={setPassword}
                onSubmitEditing={handleContinue}
                placeholder="At least 8 characters"
                placeholderTextColor="#8996A6"
                returnKeyType="done"
                secureTextEntry={!showPassword}
                style={styles.input}
                value={password}
              />

              <Text style={styles.terms}>
                Use your student email to keep Campuslink a community for students.
              </Text>
              {formError ? <Text style={styles.errorMessage}>{formError}</Text> : null}
              <Pressable
                accessibilityRole="button"
                onPress={handleContinue}
                style={({ pressed }) => [styles.primaryButton, pressed && styles.pressed]}>
                <Text style={styles.primaryButtonText}>Continue to app preview</Text>
                <Text style={styles.buttonArrow}>→</Text>
              </Pressable>
            </View>

            <View style={styles.loginRow}>
              <Text style={styles.loginPrompt}>Already have an account?</Text>
              <Link href="/login" asChild>
                <Pressable accessibilityRole="button" hitSlop={8}>
                  <Text style={styles.loginLink}>Log in</Text>
                </Pressable>
              </Link>
            </View>
            <Text style={styles.previewNote}>
              UI preview only — no account or verification email is created.
            </Text>
            <Text style={styles.footer}>A better kind of campus connection.</Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
      <Modal animationType="slide" transparent visible={universityPickerOpen} onRequestClose={() => setUniversityPickerOpen(false)}>
        <View style={styles.modalBackdrop}>
          <View style={styles.universitySheet}>
            <View style={styles.sheetHeader}>
              <Text style={styles.sheetTitle}>Choose your university</Text>
              <Pressable accessibilityRole="button" onPress={() => setUniversityPickerOpen(false)}><Text style={styles.showPassword}>Done</Text></Pressable>
            </View>
            <ScrollView showsVerticalScrollIndicator={false}>
              {ETHIOPIAN_UNIVERSITIES.map((university) => (
                <Pressable key={university.id} accessibilityRole="button" accessibilityState={{ selected: university.id === universityId }} onPress={() => { setUniversityId(university.id); setUniversityPickerOpen(false); }} style={[styles.universityOption, university.id === universityId && styles.universityOptionSelected]}>
                  <Text style={[styles.universityOptionText, university.id === universityId && styles.universityOptionTextSelected]}>{university.name}</Text>
                  {university.id === universityId ? <Text style={styles.showPassword}>✓</Text> : null}
                </Pressable>
              ))}
            </ScrollView>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const baseStyles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#F6F8FA' },
  keyboardView: { flex: 1 },
  scrollContent: { flexGrow: 1, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 24, paddingVertical: 24 },
  content: { width: '100%', maxWidth: 430 },
  brandRow: { flexDirection: 'row', alignItems: 'center', alignSelf: 'flex-start', gap: 2, marginBottom: 27 },
  brandMark: { width: 36, height: 36, borderRadius: 7, alignItems: 'center', justifyContent: 'center', backgroundColor: green, marginRight: 9 },
  brandMarkText: { color: '#FFFFFF', fontSize: 24, lineHeight: 28, fontWeight: '700' },
  brandName: { color: navy, fontSize: 20, fontWeight: '700', letterSpacing: -0.7 },
  brandAccent: { color: blue },
  heading: { marginBottom: 19 },
  eyebrow: { color: green, fontSize: 10, fontWeight: '700', letterSpacing: 1.3, marginBottom: 8 },
  title: { color: navy, fontSize: 28, lineHeight: 35, fontWeight: '700', letterSpacing: -0.6 },
  subtitle: { color: muted, fontSize: 13, lineHeight: 20, marginTop: 6 },
  formCard: { width: '100%', padding: 20, backgroundColor: '#FFFFFF', borderRadius: 16, borderWidth: 1, borderColor: '#E5EAF0' },
  nameRow: { flexDirection: 'row', gap: 10 },
  nameField: { flex: 1, minWidth: 0 },
  label: { color: navy, fontSize: 12, fontWeight: '700', marginBottom: 7 },
  input: { minHeight: 50, borderWidth: 1, borderColor: '#DCE3EA', borderRadius: 11, paddingHorizontal: 13, color: navy, backgroundColor: '#FFFFFF', fontSize: 14, marginBottom: 14 },
  selectInput: { minHeight: 50, borderWidth: 1, borderColor: '#DCE3EA', borderRadius: 11, paddingHorizontal: 13, color: navy, backgroundColor: '#FFFFFF', marginBottom: 14, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  selectText: { color: navy, fontSize: 14, flex: 1 },
  selectArrow: { color: muted, fontSize: 18, marginLeft: 8 },
  passwordLabelRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  showPassword: { color: green, fontSize: 12, fontWeight: '700', marginBottom: 7 },
  terms: { color: muted, fontSize: 11, lineHeight: 16, marginTop: -1, marginBottom: 14 },
  errorMessage: { color: '#B42318', fontSize: 12, lineHeight: 17, marginTop: -5, marginBottom: 12 },
  primaryButton: { minHeight: 52, borderRadius: 11, backgroundColor: blue, alignItems: 'center', justifyContent: 'center', flexDirection: 'row' },
  primaryButtonText: { color: '#FFFFFF', fontSize: 14, fontWeight: '700' },
  buttonArrow: { color: '#FFFFFF', fontSize: 18, marginLeft: 9, marginTop: -2 },
  pressed: { opacity: 0.84 },
  notice: { color: muted, fontSize: 12, lineHeight: 18, textAlign: 'center', marginTop: 12 },
  loginRow: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 5, marginTop: 20 },
  loginPrompt: { color: muted, fontSize: 12 },
  loginLink: { color: green, fontSize: 12, fontWeight: '700' },
  previewNote: { color: muted, fontSize: 11, lineHeight: 16, textAlign: 'center', marginTop: 16 },
  footer: { color: '#8995A4', textAlign: 'center', fontSize: 10, marginTop: 22 },
  modalBackdrop: { flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(11, 24, 40, 0.42)' },
  universitySheet: { maxHeight: '78%', backgroundColor: '#FFFFFF', borderTopLeftRadius: 20, borderTopRightRadius: 20, paddingHorizontal: 20, paddingTop: 20, paddingBottom: 28 },
  sheetHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingBottom: 14 },
  sheetTitle: { color: navy, fontSize: 18, fontWeight: '700' },
  universityOption: { minHeight: 50, borderTopWidth: 1, borderTopColor: '#EDF0F3', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  universityOptionSelected: { backgroundColor: '#F3F7FC' },
  universityOptionText: { color: navy, fontSize: 14 },
  universityOptionTextSelected: { color: blue, fontWeight: '700' },
});
