import React, { useState } from 'react';
import { Image,
  View, Text, TouchableOpacity, StyleSheet,
  SafeAreaView, StatusBar, FlatList, TextInput,
  KeyboardAvoidingView, Platform,
} from 'react-native';

const CONVERSATIONS = [
  { id: '1', name: 'Ryan David',     initials: 'RD', color: '#E8652A', lastMessage: 'I am already near your location', isMe: false, time: '2m ago', unread: 1 },
  { id: '2', name: 'Marianne Yu',    initials: 'MY', color: '#E8652A', lastMessage: "I'll be there by 8am sharp, thank you", isMe: true,  time: '1d ago', unread: 0 },
  { id: '3', name: 'Lourdes Legaspi',initials: 'LL', color: '#1B2B4B', lastMessage: 'Task completed! Thanks again',      isMe: false, time: '5d ago', unread: 0 },
  { id: '4', name: 'Blong Rosero',   initials: 'BR', color: '#1B2B4B', lastMessage: "I'm on my way, maam",                isMe: false, time: '1wk ago', unread: 0 },
  { id: '5', name: 'Dolor Reyes',    initials: 'DR', color: '#1B2B4B', lastMessage: 'Me: Salamat kaayo sa pag salig',    isMe: true,  time: '1wk ago', unread: 0 },
];

const MESSAGES_MAP = {
  '1': [
    { id: 'm1', text: 'Hi! Is the task still available?', isMe: false },
    { id: 'm2', text: 'Yes! Can you come today?', isMe: true },
    { id: 'm3', text: 'I am already near your location', isMe: false },
  ],
  '2': [
    { id: 'm1', text: 'What time should I arrive?', isMe: true },
    { id: 'm2', text: "I'll be there by 8am sharp, thank you", isMe: true },
  ],
  '3': [
    { id: 'm1', text: 'Task completed! Thanks again', isMe: false },
  ],
};

function Avatar({ initials, color, size = 44 }) {
  return (
    <View style={{ width: size, height: size, borderRadius: size / 2, backgroundColor: color, justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ color: '#fff', fontWeight: '800', fontSize: size * 0.35 }}>{initials}</Text>
    </View>
  );
}

export default function Chatbox() {
  const [activeConvo, setActiveConvo] = useState(null);
  const [messages, setMessages] = useState([]);
  const [inputText, setInputText] = useState('');

  const openConversation = (convo) => {
    setActiveConvo(convo);
    setMessages(MESSAGES_MAP[convo.id] || []);
  };

  const sendMessage = () => {
    if (!inputText.trim()) return;
    setMessages(prev => [...prev, { id: `m${Date.now()}`, text: inputText.trim(), isMe: true }]);
    setInputText('');
  };

  // Chat thread screen
  if (activeConvo) {
    return (
      <SafeAreaView style={styles.safe}>
        <StatusBar barStyle="dark-content" backgroundColor="#fff" />
        <View style={styles.chatHeader}>
          <TouchableOpacity onPress={() => setActiveConvo(null)} style={styles.backBtn}>
            <Text style={styles.backArrow}>‹</Text>
          </TouchableOpacity>
          <Avatar initials={activeConvo.initials} color={activeConvo.color} size={36} />
          <Text style={styles.chatHeaderName}>{activeConvo.name}</Text>
        </View>

        <FlatList
          data={messages}
          keyExtractor={item => item.id}
          style={styles.messageList}
          contentContainerStyle={{ padding: 16 }}
          renderItem={({ item }) => (
            <View style={[styles.bubble, item.isMe ? styles.bubbleMe : styles.bubbleThem]}>
              <Text style={[styles.bubbleText, item.isMe ? styles.bubbleTextMe : styles.bubbleTextThem]}>
                {item.text}
              </Text>
            </View>
          )}
        />

        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
          <View style={styles.inputBar}>
            <TextInput
              style={styles.messageInput}
              placeholder="Type a message..."
              value={inputText}
              onChangeText={setInputText}
              placeholderTextColor="#bbb"
              multiline
            />
            <TouchableOpacity style={styles.sendBtn} onPress={sendMessage}>
              <Text style={styles.sendBtnText}>➤</Text>
            </TouchableOpacity>
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    );
  }

  // Conversation list
  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />

      <View style={styles.header}>
        <Image source={require('../Assets/HuzzlersLogo2.png')} style={styles.logo} resizeMode="contain" />
        <TouchableOpacity style={styles.profileCircle}>
          <Text style={styles.profileInitials}>VM</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.pageTitle}>Messages</Text>

      {/* Search bar */}
      <View style={styles.searchBar}>
        <Text style={styles.searchIcon}>🔍</Text>
        <TextInput
          style={styles.searchInput}
          placeholder="Search conversations"
          placeholderTextColor="#bbb"
        />
      </View>

      <FlatList
        data={CONVERSATIONS}
        keyExtractor={item => item.id}
        contentContainerStyle={{ paddingTop: 4 }}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.convoItem} onPress={() => openConversation(item)} activeOpacity={0.7}>
            <View style={styles.avatarWrap}>
              <Avatar initials={item.initials} color={item.color} size={48} />
              {item.unread > 0 && <View style={styles.unreadDot} />}
            </View>
            <View style={styles.convoInfo}>
              <View style={styles.convoTopRow}>
                <Text style={styles.convoName}>{item.name}</Text>
                <Text style={styles.convoTime}>{item.time}</Text>
              </View>
              <Text style={styles.convoLastMsg} numberOfLines={1}>
                {item.isMe ? `Me: ${item.lastMessage}` : item.lastMessage}
              </Text>
            </View>
          </TouchableOpacity>
        )}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#fff' },
  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 20, paddingVertical: 14,
  },
  logo: { width: 130, height: 40 },
  profileCircle: {
    width: 38, height: 38, borderRadius: 19,
    backgroundColor: '#f0f0f0', justifyContent: 'center', alignItems: 'center',
    borderWidth: 1.5, borderColor: '#ddd',
  },
  profileInitials: { fontSize: 13, fontWeight: '800', color: '#1B2B4B' },
  pageTitle: { fontSize: 22, fontWeight: '900', color: '#1B2B4B', paddingHorizontal: 20, marginBottom: 12 },
  searchBar: {
    flexDirection: 'row', alignItems: 'center',
    marginHorizontal: 20, marginBottom: 8,
    backgroundColor: '#f5f5f5', borderRadius: 12, paddingHorizontal: 14, paddingVertical: 10,
    borderWidth: 1, borderColor: '#ececec',
  },
  searchIcon: { fontSize: 15, marginRight: 8 },
  searchInput: { flex: 1, fontSize: 14, color: '#222' },
  convoItem: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20, paddingVertical: 13 },
  avatarWrap: { position: 'relative', marginRight: 14 },
  unreadDot: {
    position: 'absolute', top: 0, right: 0,
    width: 12, height: 12, borderRadius: 6, backgroundColor: '#E8652A',
    borderWidth: 2, borderColor: '#fff',
  },
  convoInfo: { flex: 1 },
  convoTopRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 3 },
  convoName: { fontSize: 15, fontWeight: '800', color: '#1B2B4B' },
  convoTime: { fontSize: 12, color: '#bbb' },
  convoLastMsg: { fontSize: 13, color: '#888' },
  separator: { height: 1, backgroundColor: '#f5f5f5', marginLeft: 82 },
  // Chat thread
  chatHeader: {
    flexDirection: 'row', alignItems: 'center',
    paddingHorizontal: 16, paddingVertical: 12,
    borderBottomWidth: 1, borderBottomColor: '#f0f0f0', gap: 12, backgroundColor: '#fff',
  },
  backBtn: { padding: 4 },
  backArrow: { fontSize: 26, color: '#1B2B4B', fontWeight: '700', lineHeight: 28 },
  chatHeaderName: { fontSize: 16, fontWeight: '800', color: '#1B2B4B' },
  messageList: { flex: 1, backgroundColor: '#f7f8fa' },
  bubble: {
    maxWidth: '76%', paddingHorizontal: 14, paddingVertical: 10,
    borderRadius: 18, marginBottom: 8,
  },
  bubbleMe: { alignSelf: 'flex-end', backgroundColor: '#1B2B4B', borderBottomRightRadius: 4 },
  bubbleThem: {
    alignSelf: 'flex-start', backgroundColor: '#fff', borderBottomLeftRadius: 4,
    shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 3, elevation: 1,
  },
  bubbleText: { fontSize: 14, lineHeight: 20 },
  bubbleTextMe: { color: '#fff' },
  bubbleTextThem: { color: '#222' },
  inputBar: {
    flexDirection: 'row', alignItems: 'flex-end',
    paddingHorizontal: 14, paddingVertical: 10,
    borderTopWidth: 1, borderTopColor: '#eee', backgroundColor: '#fff', gap: 10,
  },
  messageInput: {
    flex: 1, borderWidth: 1.5, borderColor: '#e8e8e8', borderRadius: 24,
    paddingHorizontal: 16, paddingVertical: 10,
    fontSize: 14, color: '#222', maxHeight: 100, backgroundColor: '#fafafa',
  },
  sendBtn: {
    backgroundColor: '#1B2B4B', width: 44, height: 44,
    borderRadius: 22, justifyContent: 'center', alignItems: 'center',
  },
  sendBtnText: { color: '#fff', fontSize: 17 },
});
