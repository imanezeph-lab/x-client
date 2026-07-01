import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';

export default function ProfileScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Profile</Text>
      </View>
      <ScrollView>
        <View style={styles.banner} />
        <View style={styles.profileSection}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>U</Text>
          </View>
          <View style={styles.names}>
            <Text style={styles.name}>User</Text>
            <Text style={styles.handle}>@username</Text>
          </View>
          <TouchableOpacity style={styles.editBtn}>
            <Text style={styles.editBtnText}>Edit profile</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.bio}>
          <Text style={styles.bioText}>No bio yet</Text>
        </View>
        <View style={styles.stats}>
          <Text style={styles.stat}><Text style={styles.statNum}>0</Text> Following</Text>
          <Text style={styles.stat}><Text style={styles.statNum}>0</Text> Followers</Text>
        </View>
        <View style={styles.tabs}>
          <Text style={[styles.tab, styles.activeTab]}>Posts</Text>
          <Text style={styles.tab}>Replies</Text>
          <Text style={styles.tab}>Media</Text>
          <Text style={styles.tab}>Likes</Text>
        </View>
        <View style={styles.emptyState}>
          <Text style={styles.emptyText}>No posts yet</Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  header: { paddingHorizontal: 16, paddingVertical: 14, borderBottomWidth: 0.5, borderBottomColor: '#333' },
  headerTitle: { fontSize: 20, fontWeight: 'bold', color: '#fff' },
  banner: { height: 120, backgroundColor: '#1d9bf0', opacity: 0.5 },
  profileSection: { paddingHorizontal: 16, marginTop: -30, flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between' },
  avatar: { width: 72, height: 72, borderRadius: 36, backgroundColor: '#333', borderWidth: 4, borderColor: '#000', alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: '#fff', fontSize: 28, fontWeight: 'bold' },
  names: { flex: 1, marginLeft: 12, marginBottom: 4 },
  name: { color: '#fff', fontSize: 17, fontWeight: 'bold' },
  handle: { color: '#555', fontSize: 14 },
  editBtn: { borderWidth: 1, borderColor: '#333', borderRadius: 20, paddingHorizontal: 16, paddingVertical: 6, marginBottom: 4 },
  editBtnText: { color: '#fff', fontWeight: 'bold', fontSize: 13 },
  bio: { paddingHorizontal: 16, marginTop: 12 },
  bioText: { color: '#e7e9ea', fontSize: 14 },
  stats: { flexDirection: 'row', paddingHorizontal: 16, marginTop: 12, gap: 20 },
  stat: { color: '#555', fontSize: 13 },
  statNum: { color: '#fff', fontWeight: 'bold' },
  tabs: { flexDirection: 'row', borderBottomWidth: 0.5, borderBottomColor: '#333', marginTop: 16 },
  tab: { flex: 1, textAlign: 'center', color: '#555', fontSize: 13, fontWeight: '600', paddingVertical: 14 },
  activeTab: { color: '#fff', borderBottomWidth: 3, borderBottomColor: '#1d9bf0' },
  emptyState: { alignItems: 'center', paddingVertical: 40 },
  emptyText: { color: '#555', fontSize: 14 },
});
