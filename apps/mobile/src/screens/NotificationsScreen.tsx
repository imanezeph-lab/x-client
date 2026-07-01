import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';

export default function NotificationsScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Notifications</Text>
      </View>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.placeholder}>
          <Text style={styles.bellIcon}>🔔</Text>
          <Text style={styles.title}>Nothing yet</Text>
          <Text style={styles.subtitle}>When you get notifications, they'll show up here.</Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  header: { paddingHorizontal: 16, paddingVertical: 14, borderBottomWidth: 0.5, borderBottomColor: '#333' },
  headerTitle: { fontSize: 20, fontWeight: 'bold', color: '#fff' },
  content: { flex: 1, justifyContent: 'center' },
  placeholder: { alignItems: 'center', padding: 40 },
  bellIcon: { fontSize: 40, marginBottom: 12 },
  title: { fontSize: 20, fontWeight: 'bold', color: '#fff', marginBottom: 8 },
  subtitle: { color: '#555', fontSize: 14, textAlign: 'center' },
});
