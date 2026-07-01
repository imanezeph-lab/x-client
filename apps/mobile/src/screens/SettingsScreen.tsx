import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet, Alert } from 'react-native';

interface SettingsProps {
  onCredentialsSaved?: (authToken: string, ct0: string) => void;
}

export default function SettingsScreen({ onCredentialsSaved }: SettingsProps) {
  const [authToken, setAuthToken] = useState('');
  const [ct0, setCt0] = useState('');

  const handleSave = () => {
    if (!authToken || !ct0) {
      Alert.alert('Error', 'Both auth_token and ct0 are required');
      return;
    }
    if (onCredentialsSaved) {
      onCredentialsSaved(authToken, ct0);
    }
    Alert.alert('Saved', 'Credentials saved. Restart app or go to Home to fetch real tweets.');
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Settings</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Twitter Login</Text>
        <Text style={styles.sectionDesc}>
          Paste your session cookies from x.com to connect directly to Twitter's API. No server needed.
        </Text>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>auth_token</Text>
          <TextInput
            style={styles.input}
            placeholder="Paste your auth_token cookie"
            placeholderTextColor="#555"
            value={authToken}
            onChangeText={setAuthToken}
            autoCapitalize="none"
            autoCorrect={false}
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>ct0 (CSRF token)</Text>
          <TextInput
            style={styles.input}
            placeholder="Paste your ct0 cookie"
            placeholderTextColor="#555"
            value={ct0}
            onChangeText={setCt0}
            autoCapitalize="none"
            autoCorrect={false}
          />
        </View>

        <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
          <Text style={styles.saveBtnText}>Save & Connect</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>How to get your cookies</Text>
        <View style={styles.instructions}>
          <Text style={styles.step}>1. Open Safari and go to x.com</Text>
          <Text style={styles.step}>2. Log in to your account</Text>
          <Text style={styles.step}>3. Open Settings → Safari → Advanced → Web Inspector</Text>
          <Text style={styles.step}>4. Or use a cookie manager shortcut from the share sheet</Text>
          <Text style={styles.step}>5. Copy auth_token and ct0 values</Text>
          <Text style={styles.step}>6. Paste above and tap Save</Text>
        </View>
        <Text style={styles.note}>
          Tip: On iOS, use the "EditThisCookie" shortcut or inspect cookies via Developer menu in Safari.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  header: { paddingHorizontal: 16, paddingVertical: 14, borderBottomWidth: 0.5, borderBottomColor: '#333' },
  headerTitle: { fontSize: 20, fontWeight: 'bold', color: '#fff' },
  section: { padding: 16, marginBottom: 8 },
  sectionTitle: { fontSize: 17, fontWeight: 'bold', color: '#fff', marginBottom: 4 },
  sectionDesc: { fontSize: 13, color: '#666', marginBottom: 16, lineHeight: 18 },
  inputGroup: { marginBottom: 12 },
  label: { color: '#888', fontSize: 13, fontWeight: '600', marginBottom: 6 },
  input: { backgroundColor: '#111', borderWidth: 1, borderColor: '#333', borderRadius: 8, padding: 12, color: '#fff', fontSize: 14 },
  saveBtn: { backgroundColor: '#1d9bf0', paddingVertical: 12, borderRadius: 24, alignItems: 'center', marginTop: 8 },
  saveBtnText: { color: '#fff', fontWeight: 'bold', fontSize: 15 },
  instructions: { backgroundColor: '#111', borderRadius: 12, padding: 16, marginTop: 8 },
  step: { color: '#888', fontSize: 13, lineHeight: 24 },
  note: { color: '#555', fontSize: 12, marginTop: 12, lineHeight: 16 },
});
