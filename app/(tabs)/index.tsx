import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import {
  Dimensions,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

/** 假数据：热门球场 */
const HOT_COURTS = [
  {
    id: '1',
    name: '洛克公园 · 徐汇西岸',
    distance: '1.2km',
    tags: ['半场', '灯光', '塑胶'],
    rating: 4.8,
    reviews: 326,
    image:
      'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=800&q=80',
  },
  {
    id: '2',
    name: '东单篮球场',
    distance: '3.4km',
    tags: ['全场', '街球', '夜场'],
    rating: 4.9,
    reviews: 1204,
    image:
      'https://images.unsplash.com/photo-1519861531473-93502640277e?w=800&q=80',
  },
  {
    id: '3',
    name: '滨江涂鸦球场',
    distance: '2.0km',
    tags: ['打卡', '彩绘墙'],
    rating: 4.6,
    reviews: 89,
    image:
      'https://images.unsplash.com/photo-1574623452332-aee4f8aab475?w=800&q=80',
  },
];

/** 假数据：附近在打球 */
const NEARBY_PLAYERS = [
  { id: '1', name: '阿杰', avatar: 'https://i.pravatar.cc/150?img=12' },
  { id: '2', name: '小林', avatar: 'https://i.pravatar.cc/150?img=32' },
  { id: '3', name: '橙子', avatar: 'https://i.pravatar.cc/150?img=45' },
  { id: '4', name: '老周', avatar: 'https://i.pravatar.cc/150?img=68' },
  { id: '5', name: '小雨', avatar: 'https://i.pravatar.cc/150?img=9' },
  { id: '6', name: 'KEVIN', avatar: 'https://i.pravatar.cc/150?img=15' },
];

const CITY = '上海市';

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        {/* 顶部：城市 + 搜索（高德式定位条 + 小红书式简洁顶栏） */}
        <View style={styles.topBar}>
          <Pressable style={styles.cityRow} android_ripple={{ color: '#333' }}>
            <Ionicons name="location" size={20} color="#FF6B35" />
            <Text style={styles.cityText}>{CITY}</Text>
            <Ionicons name="chevron-down" size={16} color="#9CA3AF" />
          </Pressable>
          <Pressable style={styles.searchBtn} android_ripple={{ color: '#333' }}>
            <Ionicons name="search" size={18} color="#9CA3AF" />
            <Text style={styles.searchPlaceholder}>搜球场 / 约球 / 教练</Text>
          </Pressable>
        </View>

        {/* 中间 Banner */}
        <View style={styles.bannerWrap}>
          <Image
            source={{
              uri: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=1200&q=80',
            }}
            style={styles.bannerImage}
          />
          <View style={styles.bannerOverlay} />
          <View style={styles.bannerContent}>
            <Text style={styles.bannerKicker}>今晚 · 街头夜赛</Text>
            <Text style={styles.bannerTitle}>JOIN THE GAME</Text>
            <Text style={styles.bannerSub}>附近 12 人正在组局 · 滑动找人上车</Text>
            <Pressable style={styles.bannerCta}>
              <Text style={styles.bannerCtaText}>一键报名</Text>
              <Ionicons name="arrow-forward" size={16} color="#0B0B0C" />
            </Pressable>
          </View>
        </View>

        {/* 附近人在打球 — 横向头像 */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionHeading}>附近人在打球</Text>
            <Pressable hitSlop={8}>
              <Text style={styles.sectionLink}>查看更多</Text>
            </Pressable>
          </View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.avatarRow}>
            {NEARBY_PLAYERS.map((p, i) => (
              <Pressable key={p.id} style={styles.avatarItem}>
                <View style={[styles.avatarRing, i === 0 && styles.avatarRingActive]}>
                  <Image source={{ uri: p.avatar }} style={styles.avatarImg} />
                </View>
                <Text style={styles.avatarName} numberOfLines={1}>
                  {p.name}
                </Text>
              </Pressable>
            ))}
          </ScrollView>
        </View>

        {/* 热门球场卡片 */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionHeading}>热门球场</Text>
            <Pressable hitSlop={8}>
              <Text style={styles.sectionLink}>地图模式</Text>
            </Pressable>
          </View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.cardsRow}
            snapToInterval={SCREEN_WIDTH * 0.72 + 12}
            decelerationRate="fast">
            {HOT_COURTS.map((court) => (
              <Pressable key={court.id} style={styles.courtCard}>
                <Image source={{ uri: court.image }} style={styles.courtImage} />
                <View style={styles.courtBody}>
                  <Text style={styles.courtName} numberOfLines={2}>
                    {court.name}
                  </Text>
                  <View style={styles.courtMeta}>
                    <Ionicons name="navigate-outline" size={14} color="#FF6B35" />
                    <Text style={styles.courtDistance}>{court.distance}</Text>
                    <Text style={styles.courtDot}>·</Text>
                    <Ionicons name="star" size={14} color="#FBBF24" />
                    <Text style={styles.courtRating}>{court.rating}</Text>
                    <Text style={styles.courtReviews}>({court.reviews})</Text>
                  </View>
                  <View style={styles.tagRow}>
                    {court.tags.map((t) => (
                      <View key={t} style={styles.tag}>
                        <Text style={styles.tagText}>{t}</Text>
                      </View>
                    ))}
                  </View>
                </View>
              </Pressable>
            ))}
          </ScrollView>
        </View>

        {/* 信息流占位（小红书式双列留白，可按后续接瀑布流） */}
        <View style={styles.section}>
          <Text style={styles.sectionHeadingStandalone}>精选帖</Text>
          <View style={styles.feedHint}>
            <Ionicons name="basketball-outline" size={28} color="#4B5563" />
            <Text style={styles.feedHintText}>滑动上方卡片探索球场，发帖约球即将上线</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const CARD_WIDTH = SCREEN_WIDTH * 0.72;

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#0B0B0C',
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 24,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 12,
    gap: 12,
  },
  cityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  cityText: {
    color: '#F9FAFB',
    fontSize: 17,
    fontWeight: '700',
  },
  searchBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1A1A1D',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: '#2D2D32',
    gap: 8,
  },
  searchPlaceholder: {
    color: '#6B7280',
    fontSize: 14,
  },
  bannerWrap: {
    marginHorizontal: 16,
    borderRadius: 16,
    overflow: 'hidden',
    height: 168,
    marginBottom: 20,
  },
  bannerImage: {
    ...StyleSheet.absoluteFillObject,
    width: '100%',
    height: '100%',
  },
  bannerOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.45)',
  },
  bannerContent: {
    flex: 1,
    padding: 16,
    justifyContent: 'flex-end',
  },
  bannerKicker: {
    color: '#FF6B35',
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 1,
    marginBottom: 4,
  },
  bannerTitle: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '900',
    letterSpacing: 2,
  },
  bannerSub: {
    color: '#D1D5DB',
    fontSize: 12,
    marginTop: 6,
  },
  bannerCta: {
    marginTop: 12,
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FF6B35',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
    gap: 6,
  },
  bannerCtaText: {
    color: '#0B0B0C',
    fontSize: 13,
    fontWeight: '700',
  },
  section: {
    marginBottom: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  sectionHeading: {
    color: '#F3F4F6',
    fontSize: 17,
    fontWeight: '700',
  },
  sectionHeadingStandalone: {
    color: '#F3F4F6',
    fontSize: 17,
    fontWeight: '700',
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  sectionLink: {
    color: '#FF6B35',
    fontSize: 13,
    fontWeight: '600',
  },
  avatarRow: {
    paddingHorizontal: 12,
    gap: 4,
  },
  avatarItem: {
    alignItems: 'center',
    width: 72,
  },
  avatarRing: {
    width: 56,
    height: 56,
    borderRadius: 28,
    padding: 2,
    borderWidth: 2,
    borderColor: '#2D2D32',
  },
  avatarRingActive: {
    borderColor: '#FF6B35',
  },
  avatarImg: {
    width: '100%',
    height: '100%',
    borderRadius: 26,
  },
  avatarName: {
    color: '#D1D5DB',
    fontSize: 12,
    marginTop: 6,
    maxWidth: 68,
    textAlign: 'center',
  },
  cardsRow: {
    paddingHorizontal: 16,
    gap: 12,
  },
  courtCard: {
    width: CARD_WIDTH,
    backgroundColor: '#141416',
    borderRadius: 14,
    overflow: 'hidden',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: '#26262B',
  },
  courtImage: {
    width: '100%',
    height: 120,
  },
  courtBody: {
    padding: 12,
  },
  courtName: {
    color: '#F9FAFB',
    fontSize: 15,
    fontWeight: '700',
    marginBottom: 8,
  },
  courtMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 4,
    marginBottom: 10,
  },
  courtDistance: {
    color: '#FF6B35',
    fontSize: 13,
    fontWeight: '600',
  },
  courtDot: {
    color: '#6B7280',
    fontSize: 13,
  },
  courtRating: {
    color: '#FBBF24',
    fontSize: 13,
    fontWeight: '700',
  },
  courtReviews: {
    color: '#6B7280',
    fontSize: 12,
  },
  tagRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  tag: {
    backgroundColor: '#1F1F23',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: '#2D2D32',
  },
  tagText: {
    color: '#9CA3AF',
    fontSize: 11,
  },
  feedHint: {
    marginHorizontal: 16,
    padding: 20,
    backgroundColor: '#141416',
    borderRadius: 12,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: '#26262B',
    alignItems: 'center',
    gap: 8,
  },
  feedHintText: {
    color: '#6B7280',
    fontSize: 13,
    textAlign: 'center',
    lineHeight: 20,
  },
});
