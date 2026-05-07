import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

/** 地图 Tab：高德式顶部搜索 + 深色占位（可与 react-native-maps 后续对接） */
export default function MapScreen() {
  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.searchBar}>
        <Ionicons name="search" size={18} color="#6B7280" />
        <Text style={styles.searchPlaceholder}>搜球场、路线、停车场</Text>
      </View>
      <View style={styles.mapPlaceholder}>
        <Ionicons name="map-outline" size={48} color="#374151" />
        <Text style={styles.mapTitle}>地图</Text>
        <Text style={styles.mapSub}>接入地图 SDK 后可展示球场与导航</Text>
        <Pressable style={styles.chip}>
          <Text style={styles.chipText}>定位到当前球场</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#0B0B0C',
  },
  searchBar: {
    marginHorizontal: 16,
    marginTop: 8,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1A1A1D',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: '#2D2D32',
    gap: 10,
  },
  searchPlaceholder: {
    color: '#6B7280',
    fontSize: 15,
  },
  mapPlaceholder: {
    flex: 1,
    marginHorizontal: 16,
    marginBottom: 16,
    borderRadius: 16,
    backgroundColor: '#121214',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: '#26262B',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    gap: 8,
  },
  mapTitle: {
    color: '#E5E7EB',
    fontSize: 18,
    fontWeight: '700',
    marginTop: 8,
  },
  mapSub: {
    color: '#6B7280',
    fontSize: 13,
    textAlign: 'center',
  },
  chip: {
    marginTop: 16,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 999,
    backgroundColor: '#FF6B35',
  },
  chipText: {
    color: '#0B0B0C',
    fontSize: 14,
    fontWeight: '700',
  },
});
