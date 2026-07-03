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

const ICONS = [
  { name: 'school-outline', label: 'Sekolah' },
  { name: 'book-outline', label: 'Buku' },
  { name: 'library-outline', label: 'Perpustakaan' },
  { name: 'business-outline', label: 'Gedung / Kampus' },
  { name: 'ribbon-outline', label: 'Sertifikat' },
];

export default function FormEducationScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const { id } = params;
  
  const { educationList, addEducation, updateEducation } = useGlobal();

  const [level, setLevel] = useState('');
  const [institution, setInstitution] = useState('');
  const [location, setLocation] = useState('');
  const [year, setYear] = useState('');
  const [description, setDescription] = useState('');
  const [selectedIcon, setSelectedIcon] = useState('school-outline');

  useEffect(() => {
    if (id) {
      const existing = educationList.find((edu) => edu.id === id);
      if (existing) {
        setLevel(existing.level);
        setInstitution(existing.institution);
        setLocation(existing.location);
        setYear(existing.year);
        setDescription(existing.description);
        setSelectedIcon(existing.icon || 'school-outline');
      }
    }
  }, [id, educationList]);

  const handleSave = () => {
    if (!level.trim() || !institution.trim() || !year.trim()) {
      Alert.alert('Eror', 'Tingkat, Institusi, dan Tahun harus diisi!');
      return;
    }

    const payload = {
      level,
      institution,
      location,
      year,
      description,
      icon: selectedIcon,
    };

    if (id) {
      updateEducation(id as string, payload);
    } else {
      addEducation(payload);
    }
    router.back();
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={{ flex: 1 }}
    >
      <LinearGradient
        colors={[COLOR.softBlue, '#7BADE0', '#C8DFF5']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0.5 }}
        style={styles.flex}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <Ionicons name="close" size={24} color={COLOR.white} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>
            {id ? 'Edit Pendidikan' : 'Tambah Pendidikan'}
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
            {/* Level */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Tingkat Pendidikan (e.g. Sekolah Dasar (SD))</Text>
              <TextInput
                style={styles.input}
                value={level}
                onChangeText={setLevel}
                placeholder="Sekolah Dasar (SD) / SMA / Perguruan Tinggi"
              />
            </View>

            {/* Institution */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Nama Institusi / Sekolah</Text>
              <TextInput
                style={styles.input}
                value={institution}
                onChangeText={setInstitution}
                placeholder="Nama Sekolah atau Universitas"
              />
            </View>

            {/* Year */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Tahun Ajaran / Periode (e.g. 2018 – 2021)</Text>
              <TextInput
                style={styles.input}
                value={year}
                onChangeText={setYear}
                placeholder="Tahun masuk – Tahun lulus"
              />
            </View>

            {/* Location */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Lokasi</Text>
              <TextInput
                style={styles.input}
                value={location}
                onChangeText={setLocation}
                placeholder="Kota, Provinsi"
              />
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
                        isSelected && styles.iconBadgeSelected,
                      ]}
                      onPress={() => setSelectedIcon(ico.name)}
                    >
                      <Ionicons
                        name={ico.name as any}
                        size={20}
                        color={isSelected ? COLOR.white : COLOR.softBlue}
                      />
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>

            {/* Description */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Keterangan / Keterangan Tambahan</Text>
              <TextInput
                style={[styles.input, styles.textArea]}
                value={description}
                onChangeText={setDescription}
                placeholder="Deskripsi pencapaian, ekstrakurikuler, dsb."
                multiline
                numberOfLines={4}
              />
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
    color: COLOR.softBlue,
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
  textArea: {
    minHeight: 80,
    textAlignVertical: 'top',
  },
  iconsRow: {
    flexDirection: 'row',
    gap: 12,
  },
  iconBadge: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: `${COLOR.softBlue}15`,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconBadgeSelected: {
    backgroundColor: COLOR.softBlue,
  },
});
