import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

import Header from '@/components/Header';
import ActivityCard from '@/components/ActivityCard';
import { COLOR } from '../constans/color';
import { useGlobal } from '@/context/GlobalContext';

type Category = 'kuliah' | 'kerja' | 'organisasi' | 'hobby';

const CATEGORIES: { id: Category | 'all'; label: string; icon: string; color: string }[] = [
  { id: 'all', label: 'Semua', icon: 'apps-outline', color: COLOR.darkText },
  { id: 'kuliah', label: 'Kuliah', icon: 'school-outline', color: COLOR.softBlue },
  { id: 'kerja', label: 'Kerja', icon: 'briefcase-outline', color: '#E8A445' },
  { id: 'organisasi', label: 'Organisasi', icon: 'people-outline', color: '#9B7ED4' },
  { id: 'hobby', label: 'Hobby', icon: 'heart-outline', color: COLOR.sageGreen },
];

const WEEK_DAYS = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'];

export default function ActivityScreen() {
  const router = useRouter();
  const { activityList, toggleActivityDone, deleteActivity } = useGlobal();
  const [activeCategory, setActiveCategory] = useState<Category | 'all'>('all');

  const today = new Date().getDay(); // 0 = Sunday
  const todayIndex = today === 0 ? 6 : today - 1;

  const filtered =
    activeCategory === 'all'
      ? activityList
      : activityList.filter((a) => a.category === activeCategory);

  const doneCount = activityList.filter((a) => a.done).length;
  const totalCount = activityList.length;
  const progress = totalCount > 0 ? doneCount / totalCount : 0;

  return (
    <LinearGradient
      colors={['#C8B4E8', '#9B7ED4']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 0.4 }}
      style={styles.flex}
    >
      <Header title="Aktivitas Harian" subtitle="Daily Schedule & Planner" />

      {/* Progress card */}
      <View style={styles.progressCard}>
        <View style={styles.progressInfo}>
          <Text style={styles.progressLabel}>Progress Hari Ini</Text>
          <Text style={styles.progressValue}>
            {doneCount}/{totalCount} aktivitas selesai
          </Text>
        </View>
        <View style={styles.progressBarBg}>
          <View style={[styles.progressBarFill, { width: `${progress * 100}%` }]} />
        </View>

        {/* Mini week calendar */}
        <View style={styles.weekRow}>
          {WEEK_DAYS.map((day, i) => (
            <View
              key={day}
              style={[
                styles.dayCircle,
                i === todayIndex && styles.dayCircleActive,
              ]}
            >
              <Text
                style={[
                  styles.dayText,
                  i === todayIndex && styles.dayTextActive,
                ]}
              >
                {day}
              </Text>
            </View>
          ))}
        </View>
      </View>

      {/* White body */}
      <View style={styles.body}>
        {/* Category filter */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.filterScroll}
          contentContainerStyle={styles.filterContent}
        >
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <TouchableOpacity
                key={cat.id}
                onPress={() => setActiveCategory(cat.id)}
                style={[
                  styles.filterBtn,
                  isActive && { backgroundColor: cat.color, borderColor: cat.color },
                ]}
                activeOpacity={0.8}
              >
                <Ionicons
                  name={cat.icon as any}
                  size={14}
                  color={isActive ? COLOR.white : cat.color}
                />
                <Text style={[styles.filterText, isActive && styles.filterTextActive]}>
                  {cat.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Activity count & Add button */}
        <View style={styles.countRow}>
          <Text style={styles.countText}>
            {filtered.length} aktivitas
          </Text>
          
          <TouchableOpacity
            style={styles.addBtn}
            onPress={() => router.push('/form-activity')}
          >
            <Ionicons name="add" size={14} color={COLOR.white} />
            <Text style={styles.addBtnText}>Tambah</Text>
          </TouchableOpacity>
        </View>

        {/* Activity list */}
        <FlatList
          data={filtered}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <ActivityCard
              time={item.time}
              title={item.title}
              subtitle={item.subtitle}
              category={item.category}
              icon={item.icon as any}
              done={item.done}
              day={item.day}
              onToggle={() => toggleActivityDone(item.id)}
              onEdit={() => router.push(`/form-activity?id=${item.id}` as any)}
              onDelete={() => deleteActivity(item.id)}
            />
          )}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <Ionicons name="calendar-outline" size={48} color={COLOR.border} />
              <Text style={styles.emptyTitle}>Tidak ada aktivitas</Text>
              <Text style={styles.emptySubtitle}>
                Pilih kategori lain untuk melihat aktivitas
              </Text>
            </View>
          }
        />
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  progressCard: {
    marginHorizontal: 16,
    marginBottom: 16,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  progressInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  progressLabel: {
    fontSize: 13,
    color: COLOR.white,
    fontWeight: '600',
  },
  progressValue: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.85)',
  },
  progressBarBg: {
    height: 6,
    backgroundColor: 'rgba(255,255,255,0.25)',
    borderRadius: 3,
    marginBottom: 16,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: COLOR.white,
    borderRadius: 3,
  },
  weekRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  dayCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.15)',
  },
  dayCircleActive: {
    backgroundColor: COLOR.white,
  },
  dayText: {
    fontSize: 11,
    color: 'rgba(255,255,255,0.8)',
    fontWeight: '600',
  },
  dayTextActive: {
    color: '#9B7ED4',
    fontWeight: '800',
  },
  body: {
    flex: 1,
    backgroundColor: '#F8F6F3',
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
  },
  filterScroll: {
    flexGrow: 0,
    flexShrink: 0,
    marginTop: 16,
  },
  filterContent: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    gap: 8,
    alignItems: 'center',
    flexDirection: 'row',
  },
  filterBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 22,
    borderWidth: 1.5,
    borderColor: COLOR.border,
    backgroundColor: COLOR.white,
    gap: 5,
  },
  filterText: {
    fontSize: 12,
    color: COLOR.textSecondary,
    fontWeight: '600',
  },
  filterTextActive: {
    color: COLOR.white,
  },
  countRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  countText: {
    fontSize: 13,
    color: COLOR.textSecondary,
    fontWeight: '500',
  },
  addBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLOR.sageGreen,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    gap: 4,
  },
  addBtnText: {
    color: COLOR.white,
    fontSize: 12,
    fontWeight: '600',
  },
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 100,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: COLOR.textSecondary,
    marginTop: 12,
    marginBottom: 6,
  },
  emptySubtitle: {
    fontSize: 13,
    color: COLOR.textMuted,
    textAlign: 'center',
  },
});
