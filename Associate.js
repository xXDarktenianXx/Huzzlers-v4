// Pages/Associate.js
// STATUS: Header initials now come from real auth user. Associate list still mock.
// Will be replaced with Firestore queries in a later phase.

import React, { useState } from 'react';
import {
  Image, View, Text, TouchableOpacity, StyleSheet,
  SafeAreaView, StatusBar, FlatList, TextInput,
} from 'react-native';
import { useAuth } from '../AuthContext';

// ── MOCK DATA (remove when Firestore is wired) ────────────────────────────────
const ASSOCIATES = [
  { id: '1', name: 'Ryan David',  initials: 'RD', color: '#E8652A', phone: '+63 906 234 892', email: 'rydvd@gmail.com',      tags: ['Client'] },
  { id: '2', name: 'Light Pearl', initials: 'LP', color: '#7BB3D4', phone: '+63 906 234 892', email: 'elpilxtduh@gmail.com', tags: ['Client', 'Helpmate'] },
  { id: '3', name: 'Blong Rosero', initials: 'BR', color: '#7BA8C4', phone: '+63 906 234 892', email: 'brbrosero@gmail.com', tags: ['Helpmate'] },
];
// ─────────────────────────────────────────────────────────────────────────────

const TABS = ['All', 'Clients', 'Helpmates'];

function Avatar({ initials, color, size = 44 }) {
  return (
    <View style={{ width: size, height: size, borderRadius: size / 2, backgroundColor: color, justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ color: '#fff', fontWeight: '800', fontSize: size * 0.36 }}>{initials}</Text>
    </View>
  );
}

function Tag({ label }) {
  const isClient = label === 'Client';
  return (
    <View style={[styles.tag, isClient ? styles.tagClient : styles.tagHelpmate]}>
      <Text style={[styles.tagText, isClient ? styles.tagTextClient : styles.tagTextHelpmate]}>{label}</Text>
    </View>
  );
}

export default function Associate() {
  const { profile } = useAuth();
  const [activeTab, setActiveTab] = useState('All');

  const initials = profile?.fullName
    ? profile.fullName.split(' ').map(w => w[0]).slice(0, 2).join('').toUpperCase()
    : '?';

  const filtered = ASSOCIATES.filter(a => {
    if (activeTab === 'All') return true;
    if (activeTab === 'Clients') return a.tags.includes('Client');
    if (activeTab === 'Helpmates') return a.tags.includes('Helpmate');
    return true;
  });

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />

      <View style={styles.header}>
        <Image source={require('../Assets/HuzzlersLogo2.png')} style={styles.logo} resizeMode="contain" />
        <TouchableOpacity style={styles.profileCircle}>
          <Text style={styles.profileInitials}>{initials}</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.titleRow}>
        <Text style={styles.pageTitle}>Associates</Text>
        <Text style={styles.pageSubtitle}>People you've worked with</Text>
      </View>

      <View style={styles.tabRow}>
        {TABS.map(tab => (
          <TouchableOpacity
            key={tab}
            style={[styles.tab, activeTab === tab && styles.tabActive]}
            onPress={() => setActiveTab(tab)}
          >
            <Text style={[styles.tabText, activeTab === tab && styles.tabTextActive]}>{tab}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.searchBar}>
        <TextInput style={styles.searchInput} placeholder="Search associates" placeholderTextColor="#bbb" />
        <Text style={styles.searchIcon}>🔍</Text>
      </View>

      <Text style={styles.countLabel}>ALL ({filtered.length})</Text>

      <FlatList
        data={filtered}
        keyExtractor={item => item.id}
        contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 20 }}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.cardRow}>
              <Avatar initials={item.initials} color={item.color} />
              <View style={styles.cardInfo}>
                <Text style={styles.cardName}>{item.name}</Text>
                <View style={styles.tagsRow}>
                  {item.tags.map(t => <Tag key={t} label={t} />)}
                </View>
              </View>
              <TouchableOpacity style={styles.chatIconBtn}>
                <Text style={styles.chatIcon}>💬</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.divider} />
            <View style={styles.contactRow}>
              <Text style={styles.contactIcon}>📞</Text>
              <Text style={styles.contactText}>{item.phone}</Text>
            </View>
            <View style={styles.contactRow}>
              <Text style={styles.contactIcon}>✉️</Text>
              <Text style={styles.contactText}>{item.email}</Text>
            </View>
          </View>
        )}
        ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Text style={styles.emptyIcon}>👥</Text>
            <Text style={styles.emptyText}>No associates yet</Text>
            <Text style={styles.emptySubtext}>People you work with will appear here</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#fff' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingVertical: 14 },
  logo: { width: 130, height: 40 },
  profileCircle: { width: 38, height: 38, borderRadius: 19, backgroundColor: '#f0f0f0', justifyContent: 'center', alignItems: 'center', borderWidth: 1.5, borderColor: '#ddd' },
  profileInitials: { fontSize: 13, fontWeight: '800', color: '#1B2B4B' },
  titleRow: { paddingHorizontal: 20, paddingBottom: 12 },
  pageTitle: { fontSize: 22, fontWeight: '900', color: '#1B2B4B' },
  pageSubtitle: { fontSize: 13, color: '#999', marginTop: 2 },
  tabRow: { flexDirection: 'row', paddingHorizontal: 20, gap: 8, marginBottom: 12 },
  tab: { paddingHorizontal: 16, paddingVertical: 7, borderRadius: 20, backgroundColor: '#f0f0f0' },
  tabActive: { backgroundColor: '#1B2B4B' },
  tabText: { fontSize: 13, fontWeight: '700', color: '#888' },
  tabTextActive: { color: '#fff' },
  searchBar: { flexDirection: 'row', alignItems: 'center', marginHorizontal: 20, marginBottom: 10, backgroundColor: '#f5f5f5', borderRadius: 12, paddingHorizontal: 14, paddingVertical: 10, borderWidth: 1, borderColor: '#ececec' },
  searchInput: { flex: 1, fontSize: 14, color: '#222' },
  searchIcon: { fontSize: 15 },
  countLabel: { fontSize: 11, fontWeight: '800', color: '#aaa', paddingHorizontal: 20, marginBottom: 8, letterSpacing: 0.5 },
  card: { backgroundColor: '#fff', borderRadius: 14, padding: 14, borderWidth: 1, borderColor: '#f0f0f0', shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 6, elevation: 2 },
  cardRow: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 10 },
  cardInfo: { flex: 1 },
  cardName: { fontSize: 15, fontWeight: '800', color: '#1B2B4B', marginBottom: 4 },
  tagsRow: { flexDirection: 'row', gap: 6 },
  tag: { paddingHorizontal: 10, paddingVertical: 3, borderRadius: 20 },
  tagClient: { backgroundColor: '#EEF2FF' },
  tagHelpmate: { backgroundColor: '#E8F5E9' },
  tagText: { fontSize: 11, fontWeight: '700' },
  tagTextClient: { color: '#1B2B4B' },
  tagTextHelpmate: { color: '#2A9D4E' },
  chatIconBtn: { padding: 6 },
  chatIcon: { fontSize: 20 },
  divider: { height: 1, backgroundColor: '#f3f3f3', marginBottom: 10 },
  contactRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 4 },
  contactIcon: { fontSize: 14 },
  contactText: { fontSize: 13, color: '#555' },
  emptyState: { alignItems: 'center', paddingVertical: 60 },
  emptyIcon: { fontSize: 48, marginBottom: 12 },
  emptyText: { fontSize: 17, fontWeight: '700', color: '#333', marginBottom: 6 },
  emptySubtext: { fontSize: 13, color: '#aaa' },
});
