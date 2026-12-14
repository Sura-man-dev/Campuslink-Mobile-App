import { Image } from 'expo-image';
import { SymbolView } from 'expo-symbols';
import { Link, Redirect } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { useThemedStyles } from '@/hooks/use-themed-styles';
import { BrandMark } from '@/components/brand-mark';

const navy = '#142D4E';
const blue = Colors.light.accent;
const green = Colors.light.accent;
const muted = '#66758A';

const features = [
  {
    title: 'Community',
    detail: 'Meet your people',
    icon: { ios: 'person.2.fill', android: 'groups', web: 'groups' },
    image:
      'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=800&q=80',
    imageLabel: 'Students connecting on campus',
  },
  {
    title: 'Marketplace',
    detail: 'Find nearby deals',
    icon: { ios: 'storefront.fill', android: 'storefront', web: 'storefront' },
    image:
      'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=800&q=80',
    imageLabel: 'Books available at the student marketplace',
  },
  {
    title: 'Lost & found',
    detail: 'Help things find their way',
    icon: { ios: 'magnifyingglass', android: 'search', web: 'search' },
    image:
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80',
    imageLabel: 'A backpack ready for campus',
  },
] as const;

export function WelcomeScreen() {
  const styles = useThemedStyles(baseStyles);
  const colors = useTheme();

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          <View style={styles.brandRow}>
            <BrandMark size={38} />
            <Text style={[styles.brandName, styles.brandAccent]}>ampuslink</Text>
            <Text style={styles.brandCaption}>STUDENT COMMUNITY</Text>
          </View>

          <View style={styles.photoWrap}>
            <Image
              source={{
                uri: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=85',
              }}
              style={styles.photo}
              contentFit="cover"
              transition={250}
              accessibilityLabel="University students spending time together on campus"
            />
            <View style={styles.photoShade} />
            <View style={styles.heroCopy}>
              <View style={styles.heroEyebrowRow}>
                <View style={styles.captionDot} />
                <Text style={styles.heroEyebrow}>YOUR CAMPUS, CONNECTED</Text>
              </View>
              <Text style={styles.heroTitle}>Find your people. Make campus yours.</Text>
              <Text style={styles.heroDescription}>
                Community, local finds, events and more — all in one place.
              </Text>
            </View>
          </View>

          <View style={styles.servicesHeading}>
            <Text style={styles.sectionTitle}>Everything campus, in one place</Text>
            <Text style={styles.sectionDescription}>A few ways Campuslink brings students together.</Text>
          </View>

          <View style={styles.features}>
            {features.map((feature) => (
              <View key={feature.title} style={styles.featureCard}>
                <Image
                  source={{ uri: feature.image }}
                  style={styles.featureImage}
                  contentFit="cover"
                  transition={200}
                  accessibilityLabel={feature.imageLabel}
                />
                <View style={styles.featureContent}>
                  <View style={styles.featureHeading}>
                    <View style={styles.featureIcon}>
                      <SymbolView name={feature.icon} size={16} tintColor={colors.accent} />
                    </View>
                    <Text style={styles.featureTitle}>{feature.title}</Text>
                  </View>
                  <Text style={styles.featureDetail}>{feature.detail}</Text>
                </View>
              </View>
            ))}
          </View>

          <View style={styles.actions}>
            <Link href="/register" asChild>
              <Pressable
                accessibilityRole="button"
                style={({ pressed }) => [styles.primaryButton, pressed && styles.pressed]}>
                <Text style={styles.primaryButtonText}>Get started</Text>
                <Text style={styles.buttonArrow}>→</Text>
              </Pressable>
            </Link>
            <View style={styles.loginRow}>
              <Text style={styles.loginPrompt}>Already joined?</Text>
              <Link href="/login" asChild>
                <Pressable accessibilityRole="button" hitSlop={8}>
                  <Text style={styles.loginLink}>Log in / preview the app</Text>
                </Pressable>
              </Link>
            </View>
          </View>
          <Text style={styles.footer}>A better kind of campus connection.</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

export default function IndexScreen() {
  return <Redirect href="/home" />;
}

const baseStyles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#F6F8FA' },
  scrollContent: {
    flexGrow: 1,
    alignItems: 'center',
    paddingHorizontal: 22,
    paddingTop: 12,
    paddingBottom: 28,
  },
  content: { width: '100%', maxWidth: 480 },
  brandRow: { minHeight: 42, flexDirection: 'row', alignItems: 'center', marginBottom: 16 },
  brandMark: {
    width: 34,
    height: 34,
    borderRadius: 7,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.light.accent,
    marginRight: 9,
  },
  brandMarkText: { color: '#FFFFFF', fontSize: 24, lineHeight: 28, fontWeight: '700' },
  brandName: { color: navy, fontSize: 20, fontWeight: '700', letterSpacing: -0.7 },
  brandAccent: { color: blue },
  brandCaption: { color: muted, fontSize: 9, fontWeight: '700', letterSpacing: 0.8, marginLeft: 'auto' },
  photoWrap: {
    height: 380,
    marginHorizontal: -22,
    overflow: 'hidden',
    backgroundColor: '#DDE5EC',
  },
  photo: { width: '100%', height: '100%' },
  photoShade: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: 'rgba(10, 27, 48, 0.42)',
  },
  heroCopy: {
    position: 'absolute',
    left: 24,
    right: 24,
    top: 30,
  },
  heroEyebrowRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 11 },
  captionDot: { width: 7, height: 7, borderRadius: 4, backgroundColor: green, marginRight: 7 },
  heroEyebrow: { color: '#FFFFFF', fontSize: 10, fontWeight: '700', letterSpacing: 1.1 },
  heroTitle: { color: '#FFFFFF', fontSize: 31, lineHeight: 37, fontWeight: '700', letterSpacing: -0.7 },
  heroDescription: { color: '#F0F4F8', fontSize: 13, lineHeight: 20, marginTop: 9, maxWidth: 360 },
  servicesHeading: { marginTop: 23, marginBottom: 13 },
  sectionTitle: { color: navy, fontSize: 19, lineHeight: 25, fontWeight: '700', letterSpacing: -0.3 },
  sectionDescription: { color: muted, fontSize: 12, lineHeight: 18, marginTop: 4 },
  features: { gap: 11 },
  featureCard: {
    height: 112,
    flexDirection: 'row',
    overflow: 'hidden',
    borderRadius: 9,
    borderWidth: 1,
    borderColor: '#E3E9EF',
    backgroundColor: '#FFFFFF',
  },
  featureImage: { width: 108, height: '100%', backgroundColor: '#E7EDF2' },
  featureContent: { flex: 1, justifyContent: 'center', paddingHorizontal: 12, paddingVertical: 10 },
  featureHeading: { flexDirection: 'row', alignItems: 'center', gap: 7 },
  featureIcon: {
    width: 27,
    height: 27,
    borderRadius: 6,
    backgroundColor: '#EAF3ED',
    alignItems: 'center',
    justifyContent: 'center',
  },
  featureTitle: { flexShrink: 1, color: navy, fontSize: 11, lineHeight: 15, fontWeight: '700' },
  featureDetail: { color: muted, fontSize: 10, lineHeight: 14, marginTop: 5, marginLeft: 34 },
  actions: { marginTop: 21 },
  primaryButton: {
    minHeight: 52,
    borderRadius: 7,
    backgroundColor: blue,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  primaryButtonText: { color: '#FFFFFF', fontSize: 14, fontWeight: '700' },
  buttonArrow: { color: '#FFFFFF', fontSize: 18, marginLeft: 10, marginTop: -2 },
  pressed: { opacity: 0.84 },
  loginRow: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 5, marginTop: 14 },
  loginPrompt: { color: muted, fontSize: 11 },
  loginLink: { color: blue, fontSize: 11, fontWeight: '700' },
  footer: { color: '#8995A4', textAlign: 'center', fontSize: 10, marginTop: 20 },
});
