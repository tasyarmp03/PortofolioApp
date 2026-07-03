import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

import { useGlobal } from '@/context/GlobalContext';
import { COLOR } from './constans/color';

const CATEGORIES = [
  { id: 'kuliah', label: 'Kuliah', color: COLOR.softBlue },
  { id: 'kerja', label: 'Kerja', color: '#E8A445' },
  { id: 'organisasi', label: 'Organisasi', color: '#9B7ED4' },
  { id: 'hobby', label: 'Hobby', color: COLOR.sageGreen },
];

const ICONS = [
  { name: 'school-outline', label: 'Kuliah' },
  { name: 'briefcase-outline', label: 'Kerja' },
  { name: 'people-outline', label: 'Organisasi' },
  { name: 'fitness-outline', label: 'Hobby / Gym' },
  { name: 'book-outline', label: 'Belajar' },
  { name: 'easel-outline', label: 'Desain' },
  { name: 'color-palette-outline', label: 'Seni' },
  { name: 'phone-portrait-outline', label: 'Mobile' },
];

export default function FormActivityScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const { id } = params;

  const { activityList, addActivity, updateActivity } = useGlobal();

  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [time, setTime] = useState('');
  const [day, setDay] = useState('');
  const [category, setCategory] = useState<'kuliah' | 'kerja' | 'organisasi' | 'hobby'>('kuliah');
  const [selectedIcon, setSelectedIcon] = useState('school-outline');

  useEffect(() => {
    if (id) {
      const existing = activityList.find((act) => act.id === id);
      if (existing) {
        setTitle(existing.title);
        setSubtitle(existing.subtitle);
        setTime(existing.time);
        setDay(existing.day || '');
        setCategory(existing.category);
        setSelectedIcon(existing.icon || 'school-outline');
      }
    }
  }, [id, activityList]);

  const handleSave = () => {
    if (!title.trim() || !time.trim()) {
      Alert.alert('Eror', 'Judul kegiatan dan Waktu harus diisi!');
      return;
    }

    const payload = {
      title,
      subtitle,
      time,
      day,
      category,
      icon: selectedIcon,
      done: id ? (activityList.find((a) => a.id === id)?.done || false) : false,
    };

    if (id) {
      updateActivity(id as string, payload);
    } else {
      addActivity(payload);
    }
    router.back();
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={{ flex: 1 }}
    >
      <LinearGradient
        colors={['#C8B4E8', '#9B7ED4']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0.4 }}
        style={styles.flex}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <Ionicons name="close" size={24} color={COLOR.white} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>
            {id ? 'Edit Aktivitas' : 'Tambah Aktivitas'}
          </Text>
          <TouchableOpacity onPress={handleSave} style={styles.saveBtn}>
            <Text style={styles.saveBtnText}>Simpan</Text>
          </TouchableOpacity>
        </View>

        {/* Body */}
        <View style={styles.body}>
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.scroll}
          >
            {/* Title */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Judul Aktivitas / Mata Kuliah</Text>
              <TextInput
                style={styles.input}
                value={title}
                onChangeText={setTitle}
                placeholder="e.g. Pemrograman Mobile"
              />
            </View>

            {/* Subtitle */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Keterangan / Lokasi / Dosen</Text>
              <TextInput
                style={styles.input}
                value={subtitle}
                onChangeText={setSubtitle}
                placeholder="e.g. Ruang Lab – Bpk. Rahman"
              />
            </View>

            {/* Time */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Waktu (e.g. 07.30 – 09.10)</Text>
              <TextInput
                style={styles.input}
                value={time}
                onChangeText={setTime}
                placeholder="e.g. 08:00 - 10:00"
              />
            </View>

            {/* Day */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Hari (e.g. Senin / Setiap Hari)</Text>
              <TextInput
                style={styles.input}
                value={day}
                onChangeText={setDay}
                placeholder="e.g. Senin"
              />
            </View>

            {/* Category selection */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Kategori</Text>
              <View style={styles.categoriesRow}>
                {CATEGORIES.map((cat) => {
                  const isSelected = category === cat.id;
                  return (
                    <TouchableOpacity
                      key={cat.id}
                      style={[
                        styles.catBadge,
                        { borderColor: cat.color },
                        isSelected && { backgroundColor: cat.color },
                      ]}
                      onPress={() => setCategory(cat.id as any)}
                    >
                      <Text
                        style={[
                          styles.catBadgeText,
                          { color: cat.color },
                          isSelected && { color: COLOR.white },
                        ]}
                      >
                        {cat.label}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>

            {/* Icon selection */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Pilih Ikon</Text>
              <View style={styles.iconsRow}>
                {ICONS.map((ico) => {
                  const isSelected = selectedIcon === ico.name;
                  return (
                    <TouchableOpacity
                      key={ico.name}
                      style={[
                        styles.iconBadge,
                        isSelected && { backgroundColor: '#9B7ED4' },
                      ]}
                      onPress={() => setSelectedIcon(ico.name)}
                    >
                      <Ionicons
                        name={ico.name as any}
                        size={20}
                        color={isSelected ? COLOR.white : '#9B7ED4'}
                      />
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>

            <View style={{ height: 40 }} />
          </ScrollView>
        </View>
      </LinearGradient>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 48,
    paddingBottom: 16,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.2)',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: COLOR.white,
  },
  saveBtn: {
    backgroundColor: COLOR.white,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 12,
  },
  saveBtnText: {
    color: '#9B7ED4',
    fontWeight: '700',
    fontSize: 14,
  },
  body: {
    flex: 1,
    backgroundColor: '#F8F6F3',
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
  },
  scroll: {
    padding: 20,
  },
  inputGroup: {
    marginBottom: 16,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: COLOR.darkText,
    marginBottom: 8,
  },
  input: {
    backgroundColor: COLOR.white,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLOR.border,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 14,
    color: COLOR.darkText,
  },
  categoriesRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  catBadge: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 18,
    borderWidth: 1.5,
  },
  catBadgeText: {
    fontSize: 12,
    fontWeight: '700',
  },
  iconsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  iconBadge: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#C8B4E830',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
