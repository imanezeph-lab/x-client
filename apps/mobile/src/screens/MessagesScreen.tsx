import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';

export default function MessagesScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Messages</Text>
        <TouchableOpacity style={styles.newBtn}>
          <Text style={styles.newBtnText}>New</Text>
        </TouchableOpacity>
      </View>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.placeholder}>
          <Text style={styles.envelopeIcon}>✉️</Text>
          <Text style={styles.title}>No messages yet</Text>
          <Text style={styles.subtitle}>When you send or receive messages, they'll show up here.</Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 14, borderBottomWidth: 0.5, borderBottomColor: '#333' },
  headerTitle: { fontSize: 20, fontWeight: 'bold', color: '#fff' },
  newBtn: { backgroundColor: '#1d9bf0', paddingHorizontal: 16, paddingVertical: 6, borderRadius: 20 },
  newBtnText: { color: '#fff', fontWeight: 'bold', fontSize: 13 },
  content: { flex: 1, justifyContent: 'center' },
  placeholder: { alignItems: 'center', padding: 40 },
  envelopeIcon: { fontSize: 40, marginBottom: 12 },
  title: { fontSize: 20, fontWeight: 'bold', color: '#fff', marginBottom: 8 },
  subtitle: { color: '#555', fontSize: 14, textAlign: 'center' },
});
