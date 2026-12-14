import { Image } from 'expo-image';
import { router } from 'expo-router';
import * as ImagePicker from 'expo-image-picker';
import { SymbolView } from 'expo-symbols';
import { useMemo, useState, type ReactNode } from 'react';
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

import { BrandLockup } from '@/components/brand-lockup';
import { UniversityFilter } from '@/components/feed/university-filter';
import { Colors } from '@/constants/theme';
import { ETHIOPIAN_UNIVERSITIES } from '@/data/universities';
import { useTheme } from '@/hooks/use-theme';
import { useThemedStyles } from '@/hooks/use-themed-styles';

const blue = Colors.light.accent;
const blueSoft = Colors.light.accentSoft;
const ink = '#050505';
const muted = '#65676B';
const line = '#CED0D4';
const canvas = '#F0F2F5';

type LostItem = {
  id: string;
  title: string;
  kind: 'Lost' | 'Found';
  universityId: string;
  place: string;
  zone: string;
  time: string;
  detail: string;
  image: string;
  contact: string;
};

const starter: LostItem[] = [
  {
    id: 'bag',
    title: 'Navy backpack',
    kind: 'Lost',
    universityId: 'aau',
    place: 'Student Union, ground floor',
    zone: 'Union',
    time: 'Today · 10:15',
    detail: 'Small green keychain on the front pocket. Laptop sleeve inside.',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80',
    contact: 'Jordan Davis',
  },
  {
    id: 'id',
    title: 'Student ID card',
    kind: 'Found',
    universityId: 'aau',
    place: 'Main Library, study tables',
    zone: 'Library',
    time: 'Yesterday · 15:40',
    detail: 'Left on a table near the ground-floor windows. Held at the desk.',
    image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=800&q=80',
    contact: 'Library desk',
  },
  {
    id: 'bottle',
    title: 'Silver water bottle',
    kind: 'Lost',
    universityId: 'astu',
    place: 'Sports Centre changing rooms',
    zone: 'Sports',
    time: 'Yesterday · 13:20',
    detail: 'Covered in small blue stickers. Name written under the lid.',
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=800&q=80',
    contact: 'Sam Okafor',
  },
  {
    id: 'keys',
    title: 'Set of keys',
    kind: 'Found',
    universityId: 'ju',
    place: 'West Lecture Hall',
    zone: 'Halls',
    time: 'Monday · 11:05',
    detail: 'Three keys and a round black fob. Handed in at reception.',
    image: 'https://images.unsplash.com/photo-1582139329536-e7284fece509?auto=format&fit=crop&w=800&q=80',
    contact: 'Campus reception',
  },
];

const zones = ['All', 'Library', 'Union', 'Sports', 'Halls'] as const;

type LostFoundProps = {
  switcher: ReactNode;
  reporterName: string;
  selectedUniversityId: string;
  onSelectUniversity: (universityId: string) => void;
};

export function LostFound({ switcher, reporterName, selectedUniversityId, onSelectUniversity }: LostFoundProps) {
  const colors = useTheme();
  const styles = useThemedStyles(baseStyles);
  const insets = useSafeAreaInsets();
  const [items, setItems] = useState(starter);
  const [filter, setFilter] = useState<'All' | 'Lost' | 'Found'>('All');
  const [zone, setZone] = useState<(typeof zones)[number]>('All');
  const [query, setQuery] = useState('');
  const [saved, setSaved] = useState<string[]>([]);
  const [composerOpen, setComposerOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<LostItem | null>(null);
  const [kind, setKind] = useState<'Lost' | 'Found'>('Lost');
  const [title, setTitle] = useState('');
  const [place, setPlace] = useState('');
  const [detail, setDetail] = useState('');
  const [photoUri, setPhotoUri] = useState<string | null>(null);
  const [notice, setNotice] = useState('');

  const visible = useMemo(
    () =>
      items.filter((item) => {
        const matchesKind = filter === 'All' || item.kind === filter;
        const matchesZone = zone === 'All' || item.zone === zone;
        const matchesUniversity = selectedUniversityId === 'all' || item.universityId === selectedUniversityId;
        const haystack = `${item.title} ${item.place} ${item.detail}`.toLowerCase();
        return matchesKind && matchesZone && matchesUniversity && haystack.includes(query.trim().toLowerCase());
      }),
    [filter, items, query, selectedUniversityId, zone]
  );
  const itemCountsByUniversity = useMemo(
    () => items.reduce<Record<string, number>>((counts, item) => {
      counts[item.universityId] = (counts[item.universityId] ?? 0) + 1;
      return counts;
    }, {}),
    [items]
  );

  const publish = () => {
    if (!title.trim() || !place.trim() || !photoUri) {
      setNotice('Add an item name, campus location and photo to continue.');
      return;
    }
    setItems((current) => [
      {
        id: `${Date.now()}`,
        title: title.trim(),
        kind,
        universityId: selectedUniversityId === 'all' ? 'aau' : selectedUniversityId,
        place: place.trim(),
        zone: 'Union',
        time: 'Just now',
        detail: detail.trim() || 'Posted by a student on campus.',
        image: photoUri,
        contact: reporterName,
      },
      ...current,
    ]);
    setTitle('');
    setPlace('');
    setDetail('');
    setPhotoUri(null);
    setComposerOpen(false);
    setNotice('Your post is live for students on campus.');
  };

  if (selectedItem) {
    return (
      <SafeAreaView style={styles.safe} edges={['top']}>
        <View style={styles.detailPageHead}>
          <Pressable accessibilityRole="button" onPress={() => setSelectedItem(null)} style={styles.detailBackButton}>
            <SymbolView name={{ ios: 'chevron.left', android: 'arrow_back', web: 'arrow_back' }} size={18} tintColor={blue} />
            <Text style={styles.detailsLinkText}>Back to lost & found</Text>
          </Pressable>
          <Text style={styles.detailPageLabel}>ITEM DETAILS</Text>
        </View>
        <ScrollView contentContainerStyle={styles.detailContent} showsVerticalScrollIndicator={false}>
          <Image source={{ uri: selectedItem.image }} style={styles.detailPhoto} contentFit="cover" accessibilityLabel={selectedItem.title} />
          <View style={styles.detailStatusRow}>
            <Text style={[styles.badge, selectedItem.kind === 'Found' && styles.badgeFound]}>{selectedItem.kind.toUpperCase()} ITEM</Text>
            <Text style={styles.time}>{selectedItem.time}</Text>
          </View>
          <Text style={styles.detailTitle}>{selectedItem.title}</Text>
          <Text style={styles.detailPlace}>{selectedItem.place}</Text>
          <Text style={styles.detailUniversity}>{ETHIOPIAN_UNIVERSITIES.find((university) => university.id === selectedItem.universityId)?.name ?? 'Campus'}</Text>
          <Text style={styles.detailDescription}>{selectedItem.detail}</Text>
          <View style={styles.reporterCard}>
            <View style={styles.reporterAvatar}><Text style={styles.reporterInitial}>{selectedItem.contact.slice(0, 1).toUpperCase()}</Text></View>
            <View style={styles.reporterCopy}>
              <Text style={styles.reporterLabel}>Reported by</Text>
              <Text style={styles.reporterName}>{selectedItem.contact}</Text>
            </View>
          </View>
          <Pressable accessibilityRole="button" onPress={() => {
            const item = selectedItem;
            setSelectedItem(null);
            router.push({ pathname: '/messages', params: { recipientName: item.contact, context: `Regarding the ${item.kind.toLowerCase()} ${item.title}` } });
          }} style={styles.messageReporter}>
            <SymbolView name={{ ios: 'bubble.left.fill', android: 'chat', web: 'chat' }} size={17} tintColor="#FFFFFF" />
            <Text style={styles.messageReporterText}>Message the reporter</Text>
          </Pressable>
        </ScrollView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          {switcher}
        </View>
        <View pointerEvents="box-none" style={styles.headerBrand}>
          <BrandLockup />
        </View>
        <Pressable accessibilityRole="button" onPress={() => setComposerOpen(true)} style={styles.postChip}>
          <Text style={styles.postChipText}>Post</Text>
        </Pressable>
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.hero}>
          <Text style={styles.kicker}>CAMPUS LOST & FOUND</Text>
          <Text style={styles.heroTitle}>Lost something on campus?</Text>
          <Text style={styles.heroCopy}>Students post what they lost and what they found, in the same place they already talk.</Text>
        </View>

        <View style={styles.search}>
          <SymbolView name={{ ios: 'magnifyingglass', android: 'search', web: 'search' }} size={18} tintColor={colors.textSecondary} />
          <TextInput
            accessibilityLabel="Search lost and found"
            onChangeText={setQuery}
            placeholder="Search items or places"
            placeholderTextColor={colors.textMuted}
            style={styles.searchInput}
            value={query}
          />
        </View>

        <View style={styles.universitySection}>
          <UniversityFilter
            selectedUniversityId={selectedUniversityId}
            onSelectUniversity={onSelectUniversity}
            itemCounts={itemCountsByUniversity}
          />
        </View>

        <View style={styles.filters}>
          {(['All', 'Lost', 'Found'] as const).map((item) => {
            const active = filter === item;
            return (
              <Pressable key={item} accessibilityRole="button" accessibilityState={{ selected: active }} onPress={() => setFilter(item)} style={[styles.pill, active && styles.pillOn]}>
                <Text style={[styles.pillText, active && styles.pillTextOn]}>{item}</Text>
              </Pressable>
            );
          })}
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.zones}>
          {zones.map((item) => {
            const active = zone === item;
            return (
              <Pressable key={item} accessibilityRole="button" onPress={() => setZone(item)} style={[styles.zone, active && styles.zoneOn]}>
                <Text style={[styles.zoneText, active && styles.zoneTextOn]}>{item}</Text>
              </Pressable>
            );
          })}
        </ScrollView>

        {notice ? <Text style={styles.notice}>{notice}</Text> : null}
        <Text style={styles.count}>{visible.length} posts near you</Text>

        {visible.map((item) => {
          const kept = saved.includes(item.id);
          return (
            <View key={item.id} style={styles.card}>
              <Pressable accessibilityRole="button" accessibilityLabel={`View details for ${item.title}`} onPress={() => setSelectedItem(item)}>
                <Image source={{ uri: item.image }} style={styles.photo} contentFit="cover" accessibilityLabel={item.title} />
              </Pressable>
              <View style={styles.cardBody}>
                <View style={styles.cardTop}>
                  <Text style={[styles.badge, item.kind === 'Found' && styles.badgeFound]}>{item.kind.toUpperCase()}</Text>
                  <Text style={styles.time}>{item.time}</Text>
                </View>
                <Pressable accessibilityRole="button" onPress={() => setSelectedItem(item)}>
                  <Text style={styles.title}>{item.title}</Text>
                </Pressable>
                <Text style={styles.place}>{item.place}</Text>
                <Text style={styles.detail}>{item.detail}</Text>
                <Text style={styles.contact}>Posted by {item.contact}</Text>
                <Pressable accessibilityRole="button" onPress={() => setSelectedItem(item)} style={styles.detailsLink}>
                  <Text style={styles.detailsLinkText}>View item details</Text>
                  <SymbolView name={{ ios: 'arrow.right', android: 'arrow_forward', web: 'arrow_forward' }} size={15} tintColor={blue} />
                </Pressable>
                <Pressable
                  accessibilityRole="button"
                  onPress={() => {
                    setSaved((current) => (kept ? current.filter((id) => id !== item.id) : [...current, item.id]));
                    setNotice(kept ? 'Removed from your list.' : item.kind === 'Lost' ? 'Marked as something you can help with.' : 'Marked as possibly yours.');
                  }}
                  style={[styles.action, kept && styles.actionOn]}>
                  <Text style={[styles.actionText, kept && styles.actionTextOn]}>
                    {kept ? 'Saved' : item.kind === 'Lost' ? 'I found this' : 'This is mine'}
                  </Text>
                </Pressable>
              </View>
            </View>
          );
        })}
        {visible.length === 0 ? <Text style={styles.empty}>Nothing matches that search yet.</Text> : null}
      </ScrollView>

      <Modal animationType="slide" visible={composerOpen} onRequestClose={() => setComposerOpen(false)}>
        <SafeAreaView style={styles.modal}>
          <View style={styles.modalHead}>
            <Text style={styles.modalTitle}>Post an item</Text>
            <Pressable accessibilityRole="button" onPress={() => setComposerOpen(false)}>
              <Text style={styles.close}>Close</Text>
            </Pressable>
          </View>
          <ScrollView contentContainerStyle={styles.modalContent} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
          <View style={styles.kindRow}>
            {(['Lost', 'Found'] as const).map((item) => (
              <Pressable key={item} accessibilityRole="button" onPress={() => setKind(item)} style={[styles.pill, kind === item && styles.pillOn]}>
                <Text style={[styles.pillText, kind === item && styles.pillTextOn]}>{item}</Text>
              </Pressable>
            ))}
          </View>
          <Text style={styles.label}>What is it?</Text>
          <TextInput onChangeText={setTitle} placeholder="Navy backpack" placeholderTextColor={colors.textMuted} style={styles.input} value={title} />
          <Text style={styles.label}>Where on campus?</Text>
          <TextInput onChangeText={setPlace} placeholder="Library, second floor" placeholderTextColor={colors.textMuted} style={styles.input} value={place} />
          <Text style={styles.label}>Details</Text>
          <TextInput
            multiline
            onChangeText={setDetail}
            placeholder="Colour, stickers, anything that helps"
            placeholderTextColor={colors.textMuted}
            style={[styles.input, styles.inputTall]}
            value={detail}
          />
          <Text style={styles.label}>Item photo <Text style={styles.required}>Required</Text></Text>
          <Pressable accessibilityRole="button" onPress={async () => {
            const result = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'], allowsEditing: true, aspect: [4, 3], quality: 0.85 });
            if (!result.canceled) setPhotoUri(result.assets[0].uri);
          }} style={styles.photoPicker}>
            <SymbolView name={{ ios: 'camera.fill', android: 'photo_camera', web: 'photo_camera' }} size={20} tintColor={blue} />
            <Text style={styles.photoPickerText}>{photoUri ? 'Change item photo' : 'Choose a clear photo of the item'}</Text>
          </Pressable>
          {photoUri ? <Image source={{ uri: photoUri }} style={styles.photoPreview} contentFit="cover" accessibilityLabel="Selected item photo" /> : null}
          {notice ? <Text style={styles.notice}>{notice}</Text> : null}
          <Pressable accessibilityRole="button" onPress={publish} style={[styles.action, styles.actionOn, { marginBottom: Math.max(insets.bottom, 16) }]}>
            <Text style={styles.actionTextOn}>Publish for students</Text>
          </Pressable>
          </ScrollView>
        </SafeAreaView>
      </Modal>

    </SafeAreaView>
  );
}

const baseStyles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#FFFFFF' },
  header: {
    height: 56,
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: line,
    backgroundColor: '#FFFFFF',
  },
  headerLeft: { flexDirection: 'row', alignItems: 'center', width: 48 },
  headerBrand: { position: 'absolute', left: 0, right: 0, alignItems: 'center' },
  postChip: { minHeight: 34, paddingHorizontal: 14, borderRadius: 8, backgroundColor: blue, alignItems: 'center', justifyContent: 'center' },
  postChipText: { color: '#FFFFFF', fontWeight: '800' },
  content: { padding: 12, gap: 12, backgroundColor: canvas, paddingBottom: 28 },
  hero: { backgroundColor: '#FFFFFF', borderRadius: 12, padding: 18 },
  kicker: { color: blue, fontSize: 11, fontWeight: '800', letterSpacing: 1 },
  heroTitle: { color: ink, fontSize: 26, lineHeight: 32, fontWeight: '800', marginTop: 8 },
  heroCopy: { color: muted, fontSize: 14, lineHeight: 20, marginTop: 8 },
  search: {
    minHeight: 46,
    borderRadius: 23,
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    gap: 8,
  },
  searchInput: { flex: 1, color: ink, fontSize: 15 },
  universitySection: { backgroundColor: '#FFFFFF', borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: line },
  filters: { flexDirection: 'row', gap: 8 },
  pill: { minHeight: 34, paddingHorizontal: 14, borderRadius: 17, backgroundColor: '#FFFFFF', alignItems: 'center', justifyContent: 'center' },
  pillOn: { backgroundColor: blue },
  pillText: { color: muted, fontWeight: '700' },
  pillTextOn: { color: '#FFFFFF' },
  zones: { gap: 8 },
  zone: { minHeight: 32, paddingHorizontal: 12, borderRadius: 8, backgroundColor: '#FFFFFF', alignItems: 'center', justifyContent: 'center' },
  zoneOn: { backgroundColor: blueSoft },
  zoneText: { color: muted, fontWeight: '700', fontSize: 13 },
  zoneTextOn: { color: blue },
  notice: { color: blue, fontSize: 13 },
  count: { color: muted, fontSize: 13, fontWeight: '700' },
  card: { backgroundColor: '#FFFFFF', borderRadius: 12, overflow: 'hidden' },
  photo: { width: '100%', height: 160, backgroundColor: '#E4E6EB' },
  cardBody: { padding: 12 },
  cardTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  badge: { color: blue, fontSize: 12, fontWeight: '800', letterSpacing: 0.6 },
  badgeFound: { color: '#087830' },
  time: { color: muted, fontSize: 12 },
  title: { color: ink, fontSize: 18, fontWeight: '800', marginTop: 6 },
  place: { color: ink, fontSize: 14, marginTop: 4 },
  detail: { color: muted, fontSize: 14, lineHeight: 20, marginTop: 6 },
  contact: { color: muted, fontSize: 12, marginTop: 8 },
  detailsLink: { flexDirection: 'row', alignItems: 'center', gap: 5, marginTop: 10 },
  detailsLinkText: { color: blue, fontSize: 13, fontWeight: '800' },
  action: {
    marginTop: 12,
    minHeight: 40,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: blue,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionOn: { backgroundColor: blue },
  actionText: { color: blue, fontWeight: '800' },
  actionTextOn: { color: '#FFFFFF', fontWeight: '800' },
  empty: { color: muted, textAlign: 'center', marginTop: 20 },
  modal: { flex: 1, backgroundColor: '#FFFFFF', padding: 16 },
  modalContent: { flexGrow: 1 },
  modalHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  modalTitle: { color: ink, fontSize: 22, fontWeight: '800' },
  close: { color: blue, fontWeight: '700', fontSize: 16 },
  kindRow: { flexDirection: 'row', gap: 8, marginBottom: 16 },
  label: { color: ink, fontWeight: '700', marginBottom: 6 },
  input: {
    minHeight: 48,
    borderWidth: 1,
    borderColor: line,
    borderRadius: 8,
    paddingHorizontal: 12,
    color: ink,
    marginBottom: 14,
    fontSize: 16,
  },
  inputTall: { minHeight: 96, textAlignVertical: 'top', paddingTop: 12 },
  required: { color: '#B42318', fontSize: 11, fontWeight: '600' },
  photoPicker: { minHeight: 54, borderWidth: 1, borderStyle: 'dashed', borderColor: blue, borderRadius: 10, backgroundColor: '#F4F8FD', alignItems: 'center', justifyContent: 'center', flexDirection: 'row', gap: 9, marginBottom: 12 },
  photoPickerText: { color: blue, fontWeight: '700', fontSize: 13 },
  photoPreview: { width: '100%', height: 150, borderRadius: 10, marginBottom: 12, backgroundColor: '#E4E6EB' },
  detailContent: { paddingBottom: 30 },
  detailPageHead: { minHeight: 54, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 14, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: line, backgroundColor: '#FFFFFF' },
  detailBackButton: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  detailPageLabel: { color: muted, fontSize: 10, fontWeight: '800', letterSpacing: 1 },
  detailPhoto: { width: '100%', height: 250, borderRadius: 14, backgroundColor: '#E4E6EB', marginBottom: 18 },
  detailStatusRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  detailTitle: { color: ink, fontSize: 26, lineHeight: 32, fontWeight: '800', marginTop: 10 },
  detailPlace: { color: blue, fontSize: 15, fontWeight: '700', marginTop: 8 },
  detailUniversity: { color: muted, fontSize: 13, marginTop: 4 },
  detailDescription: { color: muted, fontSize: 15, lineHeight: 23, marginTop: 15 },
  reporterCard: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14, backgroundColor: '#F5F7FA', borderRadius: 12, marginTop: 24 },
  reporterAvatar: { width: 42, height: 42, borderRadius: 21, alignItems: 'center', justifyContent: 'center', backgroundColor: '#E3ECF8' },
  reporterInitial: { color: blue, fontWeight: '800', fontSize: 16 },
  reporterCopy: { flex: 1 },
  reporterLabel: { color: muted, fontSize: 11 },
  reporterName: { color: ink, fontSize: 14, fontWeight: '800', marginTop: 2 },
  messageReporter: { minHeight: 50, backgroundColor: blue, borderRadius: 12, alignItems: 'center', justifyContent: 'center', flexDirection: 'row', gap: 9, marginTop: 14 },
  messageReporterText: { color: '#FFFFFF', fontSize: 14, fontWeight: '800' },
});
