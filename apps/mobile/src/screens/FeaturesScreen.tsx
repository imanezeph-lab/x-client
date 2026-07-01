import React from 'react';
import { View, Text, ScrollView, Switch, StyleSheet } from 'react-native';
import { useFeatures, FEATURE_CATEGORIES } from '../context/FeatureContext';

export default function FeaturesScreen() {
  const { features, toggleFeature } = useFeatures();

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Features</Text>
        <Text style={styles.headerSub}>Toggle custom features on and off</Text>
      </View>

      {FEATURE_CATEGORIES.map(cat => {
        const catFeatures = features.filter(f => f.category === cat.key);
        if (catFeatures.length === 0) return null;

        return (
          <View key={cat.key} style={styles.category}>
            <View style={styles.categoryHeader}>
              <Text style={styles.categoryIcon}>{cat.icon}</Text>
              <Text style={styles.categoryTitle}>{cat.label}</Text>
              <Text style={styles.categoryCount}>
                {catFeatures.filter(f => f.enabled).length}/{catFeatures.length}
              </Text>
            </View>
            {catFeatures.map(feature => (
              <View key={feature.id} style={styles.featureRow}>
                <Switch
                  value={feature.enabled}
                  onValueChange={() => toggleFeature(feature.id)}
                  trackColor={{ false: '#333', true: '#1d9bf0' }}
                  thumbColor={feature.enabled ? '#fff' : '#666'}
                />
                <View style={styles.featureInfo}>
                  <Text style={styles.featureLabel}>{feature.label}</Text>
                  <Text style={styles.featureDesc}>{feature.description}</Text>
                </View>
              </View>
            ))}
          </View>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  header: { paddingHorizontal: 16, paddingVertical: 14, borderBottomWidth: 0.5, borderBottomColor: '#333' },
  headerTitle: { fontSize: 20, fontWeight: 'bold', color: '#fff' },
  headerSub: { fontSize: 13, color: '#666', marginTop: 2 },
  category: { paddingHorizontal: 16, paddingTop: 16 },
  categoryHeader: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 8 },
  categoryIcon: { fontSize: 16 },
  categoryTitle: { fontSize: 15, fontWeight: 'bold', color: '#fff', flex: 1 },
  categoryCount: { fontSize: 12, color: '#666' },
  featureRow: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 10, paddingHorizontal: 4 },
  featureInfo: { flex: 1 },
  featureLabel: { color: '#fff', fontSize: 14, fontWeight: '500' },
  featureDesc: { color: '#666', fontSize: 12, marginTop: 1 },
});
