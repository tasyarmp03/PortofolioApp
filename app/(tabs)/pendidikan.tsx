import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

import Header from '@/components/Header';
import TimelineItem from '@/components/TimelineItem';
import { COLOR } from '../constans/color';
import { useGlobal } from '@/context/GlobalContext';

export default function PendidikanScreen() {
  const { educationList, deleteEducation } = useGlobal();
  const router = useRouter();

  return (
    <LinearGradient
      colors={[COLOR.softBlue, '#7BADE0', '#C8DFF5']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 0.5 }}
      style={styles.flex}
    >
      {/* Header */}
      <Header
        title="Riwayat Pendidikan"
        subtitle="Education Timeline"
        showBack={false}
      />

      {/* Top stats */}
      <View style={styles.statsCard}>
        <View style={styles.statItem}>
          <Text style={styles.statNum}>{educationList.length}</Text>
          <Text style={styles.statLabel}>Jenjang</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statItem}>
          <Text style={styles.statNum}>
            {educationList.length > 0 ? educationList[0].year.split(' ')[0] : '-'}
          </Text>
          <Text style={styles.statLabel}>Mulai</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statItem}>
          <Text style={styles.statNum}>Now</Text>
          <Text style={styles.statLabel}>Status</Text>
        </View>
      </View>

      {/* White scrollable body */}
      <View style={styles.body}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scroll}
        >
          {/* Section title & Add button */}
          <View style={styles.sectionHeader}>
            <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
              <Ionicons name="time-outline" size={16} color={COLOR.darkText} />
              <Text style={styles.sectionTitle}> Perjalanan Pendidikan</Text>
            </View>
            <TouchableOpacity
              style={styles.addBtn}
              onPress={() => router.push('/form-education')}
            >
              <Ionicons name="add" size={16} color={COLOR.white} />
              <Text style={styles.addBtnText}>Tambah</Text>
            </TouchableOpacity>
          </View>

          {/* Timeline */}
          {educationList.length === 0 ? (
            <View style={styles.emptyBox}>
              <Text style={styles.emptyText}>Belum ada riwayat pendidikan.</Text>
            </View>
          ) : (
            educationList.map((edu, index) => (
              <View key={edu.id} style={styles.timelineRow}>
                <View style={styles.timelineContent}>
                  <TimelineItem
                    year={edu.year}
                    level={edu.level}
                    institution={edu.institution}
                    location={edu.location}
                    description={edu.description}
                    icon={edu.icon as any}
                    isLast={index === educationList.length - 1}
                    index={index}
                  />
                </View>
                <View style={styles.actionCol}>
                  <TouchableOpacity
                    style={styles.iconBtnEdit}
                    onPress={() => router.push(`/form-education?id=${edu.id}` as any)}
                  >
                    <Ionicons name="pencil" size={14} color={COLOR.softBlue} />
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.iconBtnDelete}
                    onPress={() => deleteEducation(edu.id)}
                  >
                    <Ionicons name="trash" size={14} color={COLOR.error} />
                  </TouchableOpacity>
                </View>
              </View>
            ))
          )}


          <View style={{ height: 30 }} />
        </ScrollView>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  statsCard: {
    flexDirection: 'row',
    marginHorizontal: 16,
    marginBottom: 16,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statNum: {
    fontSize: 22,
    fontWeight: '900',
    color: COLOR.white,
    marginBottom: 2,
  },
  statLabel: {
    fontSize: 11,
    color: 'rgba(255,255,255,0.8)',
    fontWeight: '500',
  },
  statDivider: {
    width: 1,
    backgroundColor: 'rgba(255,255,255,0.3)',
    marginVertical: 4,
  },
  body: {
    flex: 1,
    backgroundColor: '#F8F6F3',
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
  },
  scroll: {
    padding: 16,
    paddingBottom: 100,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    marginTop: 4,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: COLOR.darkText,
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
  emptyBox: {
    padding: 20,
    alignItems: 'center',
  },
  emptyText: {
    color: COLOR.textMuted,
  },
  timelineRow: {
    flexDirection: 'row',
    overflow: 'visible',
    alignItems: 'flex-start',
  },
  timelineContent: {
    flex: 1,
    minWidth: 0,
    overflow: 'visible',
  },
  actionCol: {
    width: 32,
    alignItems: 'center',
    paddingTop: 16,
    gap: 12,
  },
  iconBtnEdit: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: `${COLOR.softBlue}20`,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconBtnDelete: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: `${COLOR.error}20`,
    alignItems: 'center',
    justifyContent: 'center',
  },
  currentCard: {
    borderRadius: 18,
    overflow: 'hidden',
    marginTop: 8,
    elevation: 4,
    shadowColor: COLOR.sageGreen,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
  },
  currentGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 18,
  },
  currentIcon: {
    width: 46,
    height: 46,
    borderRadius: 14,
    backgroundColor: 'rgba(255,255,255,0.25)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  currentInfo: {
    flex: 1,
  },
  currentLabel: {
    fontSize: 10,
    color: 'rgba(255,255,255,0.8)',
    fontWeight: '600',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
    marginBottom: 3,
  },
  currentTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: COLOR.white,
    marginBottom: 3,
  },
  currentSub: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.85)',
  },
});
