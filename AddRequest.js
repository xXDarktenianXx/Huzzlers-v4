// Pages/AddRequest.js
// STATUS: Header initials now come from real auth user. Form UI unchanged.
// handleConfirm will be wired to Firestore addDoc in the next phase.

import React, { useState } from 'react';
import {
  Image, View, Text, TextInput, TouchableOpacity,
  StyleSheet, SafeAreaView, StatusBar, ScrollView, Alert, Platform,
} from 'react-native';
import { useAuth } from '../AuthContext';

export default function AddRequest({ navigation }) {
  const { profile } = useAuth();

  const initials = profile?.fullName
    ? profile.fullName.split(' ').map(w => w[0]).slice(0, 2).join('').toUpperCase()
    : '?';

  const [requestType, setRequestType] = useState('Basic');
  const [address, setAddress]         = useState('');
  const [task, setTask]               = useState('');
  const [rate, setRate]               = useState('');
  const [dateReq, setDateReq]         = useState('');
  const [timeReq, setTimeReq]         = useState('');
  const [dateExp, setDateExp]         = useState('');
  const [timeExp, setTimeExp]         = useState('');
  const [description, setDescription] = useState('');

  const handleConfirm = () => {
    if (!address || !task || !rate || !description) {
      Alert.alert('Missing Fields', 'Please fill in Address, Task, Rate, and Description.');
      return;
    }
    // TODO (next phase): save to Firestore
    // await addDoc(collection(db, 'requests'), {
    //   clientId: user.uid, clientName: profile.fullName,
    //   type: requestType, address, task, rate: Number(rate),
    //   dateReq, timeReq, dateExp, timeExp, description,
    //   status: 'open', createdAt: serverTimestamp(),
    // });
    Alert.alert('Request Posted!', 'Your request has been added to the list.', [
      { text: 'OK', onPress: () => navigation.goBack() },
    ]);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />

      <View style={styles.header}>
        <Image source={require('../Assets/HuzzlersLogo2.png')} style={styles.logo} resizeMode="contain" />
        <TouchableOpacity style={styles.profileCircle}>
          <Text style={styles.profileInitials}>{initials}</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        <Text style={styles.pageTitle}>Add a Request</Text>
        <Text style={styles.pageSubtitle}>Fill in the details below to post your task.</Text>

        <Text style={styles.label}>TYPE OF REQUEST</Text>
        <View style={styles.toggleRow}>
          {['Basic', 'Professional'].map(type => (
            <TouchableOpacity
              key={type}
              style={[styles.toggleBtn, requestType === type && styles.toggleBtnActive]}
              onPress={() => setRequestType(type)}
            >
              <Text style={[styles.toggleText, requestType === type && styles.toggleTextActive]}>{type}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.label}>ADDRESS</Text>
        <TextInput style={styles.input} placeholder="e.g. 101-A Sambag Uno, Cebu City" value={address} onChangeText={setAddress} placeholderTextColor="#bbb" />

        <Text style={styles.label}>TASK</Text>
        <TextInput style={styles.input} placeholder="e.g. Help with Engineering project" value={task} onChangeText={setTask} placeholderTextColor="#bbb" />

        <Text style={styles.label}>RATE (PHP)</Text>
        <TextInput style={styles.input} placeholder="e.g. 500" value={rate} onChangeText={setRate} keyboardType="numeric" placeholderTextColor="#bbb" />

        <Text style={styles.label}>DATE AND TIME OF REQUEST</Text>
        <View style={styles.dateTimeRow}>
          <TextInput style={[styles.input, styles.dateInput]} placeholder="dd/mm/yyyy" value={dateReq} onChangeText={setDateReq} placeholderTextColor="#bbb" />
          <TextInput style={[styles.input, styles.timeInput]} placeholder="-- : --" value={timeReq} onChangeText={setTimeReq} placeholderTextColor="#bbb" />
        </View>

        <Text style={styles.label}>EXPIRATION</Text>
        <View style={styles.dateTimeRow}>
          <TextInput style={[styles.input, styles.dateInput]} placeholder="dd/mm/yyyy" value={dateExp} onChangeText={setDateExp} placeholderTextColor="#bbb" />
          <TextInput style={[styles.input, styles.timeInput]} placeholder="-- : --" value={timeExp} onChangeText={setTimeExp} placeholderTextColor="#bbb" />
        </View>

        <Text style={styles.label}>DESCRIPTION</Text>
        <TextInput
          style={[styles.input, styles.textarea]}
          placeholder="Describe what you need in detail..."
          value={description}
          onChangeText={setDescription}
          multiline
          numberOfLines={4}
          textAlignVertical="top"
          placeholderTextColor="#bbb"
          maxLength={300}
        />
        <Text style={styles.charCount}>{description.length}/300</Text>

        <View style={styles.warningBox}>
          <Text style={styles.warningText}>
            ⚠️  Only one active request at a time. You cannot post another until your current one is completed or cancelled.
          </Text>
        </View>

        <View style={styles.btnRow}>
          <TouchableOpacity style={styles.cancelBtn} onPress={() => navigation.goBack()}>
            <Text style={styles.cancelText}>Cancel</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.confirmBtn} onPress={handleConfirm}>
            <Text style={styles.confirmText}>Confirm</Text>
          </TouchableOpacity>
        </View>

        <View style={{ height: 30 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#fff' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingVertical: 14 },
  logo: { width: 130, height: 40 },
  profileCircle: { width: 38, height: 38, borderRadius: 19, backgroundColor: '#f0f0f0', justifyContent: 'center', alignItems: 'center', borderWidth: 1.5, borderColor: '#ddd' },
  profileInitials: { fontSize: 13, fontWeight: '800', color: '#1B2B4B' },
  scroll: { flex: 1, paddingHorizontal: 20 },
  pageTitle: { fontSize: 22, fontWeight: '900', color: '#1B2B4B', marginBottom: 4 },
  pageSubtitle: { fontSize: 13, color: '#888', marginBottom: 20 },
  label: { fontSize: 11, fontWeight: '800', color: '#888', marginTop: 16, marginBottom: 6, letterSpacing: 0.5 },
  input: { borderWidth: 1.5, borderColor: '#e8e8e8', borderRadius: 10, paddingHorizontal: 14, paddingVertical: 12, fontSize: 14, color: '#222', backgroundColor: '#fafafa' },
  textarea: { height: 110, paddingTop: 12 },
  charCount: { fontSize: 11, color: '#bbb', textAlign: 'right', marginTop: 4 },
  toggleRow: { flexDirection: 'row', gap: 10 },
  toggleBtn: { flex: 1, paddingVertical: 11, borderRadius: 10, borderWidth: 1.5, borderColor: '#e8e8e8', alignItems: 'center', backgroundColor: '#fafafa' },
  toggleBtnActive: { backgroundColor: '#1B2B4B', borderColor: '#1B2B4B' },
  toggleText: { fontWeight: '700', color: '#888', fontSize: 14 },
  toggleTextActive: { color: '#fff' },
  dateTimeRow: { flexDirection: 'row', gap: 10 },
  dateInput: { flex: 2 },
  timeInput: { flex: 1.5 },
  warningBox: { backgroundColor: '#FFFBEA', borderRadius: 10, padding: 12, borderWidth: 1, borderColor: '#FFD700', marginTop: 16 },
  warningText: { fontSize: 12, color: '#7A6000', lineHeight: 18 },
  btnRow: { flexDirection: 'row', gap: 12, marginTop: 20 },
  cancelBtn: { flex: 1, borderWidth: 1.5, borderColor: '#ddd', borderRadius: 12, paddingVertical: 14, alignItems: 'center', backgroundColor: '#fafafa' },
  cancelText: { color: '#555', fontWeight: '700', fontSize: 15 },
  confirmBtn: { flex: 1, backgroundColor: '#1B2B4B', borderRadius: 12, paddingVertical: 14, alignItems: 'center' },
  confirmText: { color: '#fff', fontWeight: '800', fontSize: 15 },
});
