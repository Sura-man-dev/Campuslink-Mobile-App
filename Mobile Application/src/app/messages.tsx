import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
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
import { SymbolView } from 'expo-symbols';
import { Colors } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { useThemedStyles } from '@/hooks/use-themed-styles';

const navy = '#142D4E';
const blue = Colors.light.accent;
const muted = '#66758A';
const border = '#E3E9EF';

const conversations = [
  { id: 'maya', initials: 'MC', name: 'Maya Chen', course: 'Computer Science · Year 2', preview: 'Could you share the society room details?', time: '2m', unread: true },
  { id: 'ella', initials: 'EM', name: 'Ella Morgan', course: 'Biology · Year 2', preview: 'Yes, the textbooks are still available.', time: '1h', unread: true },
  { id: 'noah', initials: 'NW', name: 'Noah Williams', course: 'Engineering · Year 1', preview: 'Thanks, that works for me!', time: 'Yesterday', unread: false },
];

type ChatMessage = { id: string; from: 'me' | 'them'; text: string };

export default function MessagesScreen() {
  const params = useLocalSearchParams<{ recipientName?: string; context?: string }>();
  const recipientName = typeof params.recipientName === 'string' ? params.recipientName : undefined;
  const recipientContext = typeof params.context === 'string' ? params.context : undefined;
  const itemConversation = recipientName ? {
    id: 'item-reporter',
    initials: recipientName.split(/\s+/).map((part) => part[0]).join('').slice(0, 2).toUpperCase(),
    name: recipientName,
    course: 'Lost & Found reporter',
    preview: recipientContext || 'Message about a campus item',
    time: 'Now',
    unread: false,
  } : null;
  const conversationList = itemConversation ? [itemConversation, ...conversations] : conversations;
  const colors = useTheme();
  const styles = useThemedStyles(baseStyles);
  const [activeId, setActiveId] = useState<string | null>(() => itemConversation ? itemConversation.id : null);
  const [search, setSearch] = useState('');
  const [draft, setDraft] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>(() => itemConversation ? [] : [
    { id: '1', from: 'them', text: 'Hi Jordan! Are you going to the coding society meetup today?' },
    { id: '2', from: 'me', text: 'Yes, I am. Do you know which room it is in?' },
    { id: '3', from: 'them', text: 'It is in the library project room at 4. Hope to see you there!' },
  ]);
  const activeConversation = conversationList.find((conversation) => conversation.id === activeId);

  useEffect(() => {
    if (recipientName) {
      setActiveId('item-reporter');
      setMessages([]);
    }
  }, [recipientName]);

  const sendMessage = () => {
    const text = draft.trim();
    if (!text) return;
    setMessages((current) => [...current, { id: `${Date.now()}`, from: 'me', text }]);
    setDraft('');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView style={styles.keyboard} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <View style={styles.header}>
          {activeConversation ? (
            <Pressable accessibilityRole="button" accessibilityLabel="Back to messages" onPress={() => setActiveId(null)} style={styles.backButton}>
              <SymbolView name={{ ios: 'chevron.left', android: 'arrow_back', web: 'arrow_back' }} size={20} tintColor={colors.text} />
            </Pressable>
          ) : (
            <Pressable accessibilityRole="button" accessibilityLabel="Back to Campuslink" onPress={() => router.back()} style={styles.backButton}>
              <SymbolView name={{ ios: 'chevron.left', android: 'arrow_back', web: 'arrow_back' }} size={20} tintColor={colors.text} />
            </Pressable>
          )}
          {activeConversation ? (
            <>
              <View style={styles.avatar}><Text style={styles.avatarText}>{activeConversation.initials}</Text></View>
              <View style={styles.headerTitleBlock}>
                <Text style={styles.headerTitle}>{activeConversation.name}</Text>
                <Text style={styles.onlineLabel}>Campus student</Text>
              </View>
            </>
          ) : (
            <View style={styles.headerTitleBlock}>
              <Text style={styles.headerTitle}>Messages</Text>
              <Text style={styles.onlineLabel}>Connect with students on your campus</Text>
            </View>
          )}
          <Pressable accessibilityRole="button" accessibilityLabel="Message options" style={styles.moreButton}>
            <SymbolView name={{ ios: 'ellipsis', android: 'more_horiz', web: 'more_horiz' }} size={20} tintColor={colors.textSecondary} />
          </Pressable>
        </View>

        {!activeConversation ? (
          <ScrollView contentContainerStyle={styles.inboxContent} keyboardShouldPersistTaps="handled">
            <Text style={styles.inboxTitle}>Your conversations</Text>
            <View style={styles.searchBox}>
              <SymbolView name={{ ios: 'magnifyingglass', android: 'search', web: 'search' }} size={17} tintColor={colors.textSecondary} />
              <TextInput
                accessibilityLabel="Search conversations"
                onChangeText={setSearch}
                placeholder="Search students"
                placeholderTextColor={colors.textMuted}
                style={styles.searchInput}
                value={search}
              />
            </View>
            <View style={styles.studentOnlyNote}>
              <SymbolView name={{ ios: 'checkmark.seal.fill', android: 'verified', web: 'verified' }} size={17} tintColor={blue} />
              <Text style={styles.studentOnlyText}>Student community chats</Text>
            </View>
            {conversationList
              .filter((conversation) => `${conversation.name} ${conversation.course}`.toLowerCase().includes(search.trim().toLowerCase()))
              .map((conversation) => (
                <Pressable
                  key={conversation.id}
                  accessibilityRole="button"
                  onPress={() => setActiveId(conversation.id)}
                  style={styles.conversationRow}>
                  <View style={styles.avatar}><Text style={styles.avatarText}>{conversation.initials}</Text></View>
                  <View style={styles.conversationText}>
                    <View style={styles.conversationTopLine}>
                      <Text style={styles.personName}>{conversation.name}</Text>
                      <Text style={styles.time}>{conversation.time}</Text>
                    </View>
                    <Text style={styles.course}>{conversation.course}</Text>
                    <Text numberOfLines={1} style={styles.preview}>{conversation.preview}</Text>
                  </View>
                  {conversation.unread ? <View style={styles.unreadDot} /> : null}
                </Pressable>
              ))}
          </ScrollView>
        ) : (
          <>
            <ScrollView contentContainerStyle={styles.chatContent} showsVerticalScrollIndicator={false}>
              <Text style={styles.dayLabel}>TODAY</Text>
              {messages.map((message) => (
                <View key={message.id} style={[styles.bubbleRow, message.from === 'me' && styles.myBubbleRow]}>
                  {message.from === 'them' ? <View style={styles.smallAvatar}><Text style={styles.smallAvatarText}>{activeConversation.initials}</Text></View> : null}
                  <View style={[styles.bubble, message.from === 'me' ? styles.myBubble : styles.theirBubble]}>
                    <Text style={[styles.bubbleText, message.from === 'me' && styles.myBubbleText]}>{message.text}</Text>
                  </View>
                </View>
              ))}
              {messages.length === 0 ? <Text style={styles.chatSafetyNote}>You’re starting a conversation with this item’s reporter.</Text> : null}
              <Text style={styles.chatSafetyNote}>Keep your conversations kind and campus-friendly.</Text>
            </ScrollView>
            <View style={styles.composerBar}>
              <TextInput
                accessibilityLabel="Write a message"
                onChangeText={setDraft}
                onSubmitEditing={sendMessage}
                placeholder="Write a message…"
                placeholderTextColor={colors.textMuted}
                returnKeyType="send"
                style={styles.messageInput}
                value={draft}
              />
              <Pressable accessibilityRole="button" accessibilityLabel="Send message" onPress={sendMessage} style={styles.sendButton}>
                <SymbolView name={{ ios: 'paperplane.fill', android: 'send', web: 'send' }} size={17} tintColor="#FFFFFF" />
              </Pressable>
            </View>
          </>
        )}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const baseStyles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#F5F7FA' },
  keyboard: { flex: 1, width: '100%', maxWidth: 640, alignSelf: 'center' },
  header: { minHeight: 64, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 15, gap: 10, backgroundColor: '#FFFFFF', borderBottomWidth: 1, borderBottomColor: border },
  backButton: { width: 32, height: 38, alignItems: 'center', justifyContent: 'center' },
  avatar: { width: 42, height: 42, borderRadius: 21, alignItems: 'center', justifyContent: 'center', backgroundColor: '#E7EEF8' },
  avatarText: { color: blue, fontSize: 12, fontWeight: '800' },
  headerTitleBlock: { flex: 1 },
  headerTitle: { color: navy, fontSize: 15, fontWeight: '800' },
  onlineLabel: { color: muted, fontSize: 10, marginTop: 3 },
  moreButton: { width: 34, height: 36, alignItems: 'center', justifyContent: 'center' },
  inboxContent: { paddingHorizontal: 16, paddingTop: 20, paddingBottom: 30 },
  inboxTitle: { color: navy, fontSize: 22, fontWeight: '800', marginBottom: 15 },
  searchBox: { minHeight: 44, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, gap: 8, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: border, borderRadius: 7 },
  searchInput: { flex: 1, color: navy, fontSize: 12 },
  studentOnlyNote: { flexDirection: 'row', alignItems: 'center', gap: 7, paddingVertical: 13, borderBottomWidth: 1, borderBottomColor: border },
  studentOnlyText: { color: muted, fontSize: 10, fontWeight: '700' },
  conversationRow: { minHeight: 78, flexDirection: 'row', alignItems: 'center', paddingVertical: 12, gap: 11, borderBottomWidth: 1, borderBottomColor: '#E9EDF2' },
  conversationText: { flex: 1 },
  conversationTopLine: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  personName: { color: navy, fontSize: 12, fontWeight: '800' },
  time: { color: '#8996A6', fontSize: 9 },
  course: { color: muted, fontSize: 9, marginTop: 2 },
  preview: { color: '#536276', fontSize: 11, marginTop: 5 },
  unreadDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: blue, marginLeft: 3 },
  chatContent: { flexGrow: 1, justifyContent: 'flex-end', paddingHorizontal: 15, paddingTop: 22, paddingBottom: 18, gap: 12 },
  dayLabel: { color: '#8996A6', textAlign: 'center', fontSize: 9, fontWeight: '800', letterSpacing: 0.8, marginBottom: 8 },
  bubbleRow: { flexDirection: 'row', alignItems: 'flex-end', gap: 7 },
  myBubbleRow: { justifyContent: 'flex-end' },
  smallAvatar: { width: 25, height: 25, borderRadius: 13, alignItems: 'center', justifyContent: 'center', backgroundColor: '#E7EEF8' },
  smallAvatarText: { color: blue, fontSize: 8, fontWeight: '800' },
  bubble: { maxWidth: '78%', paddingHorizontal: 12, paddingVertical: 9, borderRadius: 14 },
  theirBubble: { backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: border, borderBottomLeftRadius: 4 },
  myBubble: { backgroundColor: blue, borderBottomRightRadius: 4 },
  bubbleText: { color: navy, fontSize: 12, lineHeight: 18 },
  myBubbleText: { color: '#FFFFFF' },
  chatSafetyNote: { color: '#8996A6', textAlign: 'center', fontSize: 9, marginTop: 12 },
  composerBar: { minHeight: 62, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 13, paddingVertical: 9, gap: 9, backgroundColor: '#FFFFFF', borderTopWidth: 1, borderTopColor: border },
  messageInput: { flex: 1, minHeight: 41, paddingHorizontal: 13, color: navy, fontSize: 12, backgroundColor: '#F5F7FA', borderRadius: 21 },
  sendButton: { width: 39, height: 39, alignItems: 'center', justifyContent: 'center', borderRadius: 20, backgroundColor: blue },
});
