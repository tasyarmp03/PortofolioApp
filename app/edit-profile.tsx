import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Image,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';

import { useGlobal } from '@/context/GlobalContext';
import { COLOR } from './constans/color';

export default function EditProfileScreen() {
  const router = useRouter();
  const { profile, updateProfile } = useGlobal();

  const [name, setName] = useState(profile.name);
  const [nim, setNim] = useState(profile.nim);
  const [university, setUniversity] = useState(profile.university);
  const [faculty, setFaculty] = useState(profile.faculty);
  const [prodi, setProdi] = useState(profile.prodi);
  const [address, setAddress] = useState(profile.address);
  const [email, setEmail] = useState(profile.email);
  const [phone, setPhone] = useState(profile.phone);
  const [bio, setBio] = useState(profile.bio);
  
  // New fields
  const [semester, setSemester] = useState(profile.semester);
  const [skills, setSkills] = useState(profile.skills.join(', '));
  const [linkedin, setLinkedin] = useState(profile.linkedin);
  const [github, setGithub] = useState(profile.github);
  const [instagram, setInstagram] = useState(profile.instagram || '');
  const [photo, setPhoto] = useState<string | undefined>(profile.photo);

  const pickImage = async () => {
    // Request permissions
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Izin Ditolak', 'Aplikasi memerlukan izin galeri untuk memilih foto profil.');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled && result.assets && result.assets.length > 0) {
      setPhoto(result.assets[0].uri);
    }
  };

  const handleSave = () => {
    // Convert comma-separated string back to array of trimmed skills
    const skillsArray = skills
      .split(',')
      .map((s) => s.trim())
      .filter((s) => s.length > 0);

    updateProfile({
      name,
      nim,
      university,
      faculty,
      prodi,
      address,
      email,
      phone,
      bio,
      semester,
      skills: skillsArray,
      linkedin,
      github,
      instagram,
      photo,
    });
    router.back();
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={{ flex: 1 }}
    >
      <LinearGradient
        colors={[COLOR.sageGreen, COLOR.softBlue]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0.4 }}
        style={styles.flex}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <Ionicons name="close" size={24} color={COLOR.white} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Edit Profil</Text>
          <TouchableOpacity onPress={handleSave} style={styles.saveBtn}>
            <Text style={styles.saveBtnText}>Simpan</Text>
          </TouchableOpacity>
        </View>

        {/* Form Body */}
        <View style={styles.body}>
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.scroll}
          >
            {/* Photo Picker */}
            <View style={styles.photoPickerContainer}>
              <TouchableOpacity onPress={pickImage} style={styles.photoFrame}>
                {photo ? (
                  <Image source={{ uri: photo }} style={styles.photoImage} />
                ) : (
                  <View style={styles.photoPlaceholder}>
                    <Ionicons name="camera-outline" size={24} color={COLOR.textMuted} />
                    <Text style={styles.photoText}>Tambah Foto</Text>
                  </View>
                )}
              </TouchableOpacity>
              {photo && (
                <TouchableOpacity onPress={() => setPhoto(undefined)} style={styles.removePhotoBtn}>
                  <Text style={styles.removePhotoText}>Hapus Foto</Text>
                </TouchableOpacity>
              )}
            </View>

            {/* Name */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Nama Lengkap</Text>
              <TextInput
                style={styles.input}
                value={name}
                onChangeText={setName}
                placeholder="Nama Lengkap"
              />
            </View>

            {/* NIM */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>NIM</Text>
              <TextInput
                style={styles.input}
                value={nim}
                onChangeText={setNim}
                placeholder="NIM"
                keyboardType="numeric"
              />
            </View>

            {/* Semester */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Semester (e.g. Semester 5)</Text>
              <TextInput
                style={styles.input}
                value={semester}
                onChangeText={setSemester}
                placeholder="Semester 5"
              />
            </View>

            {/* University */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Universitas</Text>
              <TextInput
                style={styles.input}
                value={university}
                onChangeText={setUniversity}
                placeholder="Universitas"
              />
            </View>

            {/* Faculty */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Fakultas</Text>
              <TextInput
                style={styles.input}
                value={faculty}
                onChangeText={setFaculty}
                placeholder="Fakultas"
              />
            </View>

            {/* Program Studi */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Program Studi</Text>
              <TextInput
                style={styles.input}
                value={prodi}
                onChangeText={setProdi}
                placeholder="Program Studi"
              />
            </View>

            {/* Skills */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Skills (Pisahkan dengan koma)</Text>
              <TextInput
                style={styles.input}
                value={skills}
                onChangeText={setSkills}
                placeholder="React Native, JavaScript, Figma"
              />
            </View>

            {/* LinkedIn */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>LinkedIn Link</Text>
              <TextInput
                style={styles.input}
                value={linkedin}
                onChangeText={setLinkedin}
                placeholder="linkedin.com/in/username"
                autoCapitalize="none"
              />
            </View>

            {/* GitHub */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>GitHub Link</Text>
              <TextInput
                style={styles.input}
                value={github}
                onChangeText={setGithub}
                placeholder="github.com/username"
                autoCapitalize="none"
              />
            </View>

            {/* Instagram */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Instagram Link</Text>
              <TextInput
                style={styles.input}
                value={instagram}
                onChangeText={setInstagram}
                placeholder="instagram.com/username"
                autoCapitalize="none"
              />
            </View>

            {/* Email */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Email</Text>
              <TextInput
                style={styles.input}
                value={email}
                onChangeText={setEmail}
                placeholder="Email"
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>

            {/* Phone */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>No. Telepon</Text>
              <TextInput
                style={styles.input}
                value={phone}
                onChangeText={setPhone}
                placeholder="No. Telepon"
                keyboardType="phone-pad"
              />
            </View>

            {/* Address */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Alamat</Text>
              <TextInput
                style={[styles.input, styles.textArea]}
                value={address}
                onChangeText={setAddress}
                placeholder="Alamat"
                multiline
                numberOfLines={3}
              />
            </View>

            {/* Bio */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Deskripsi Diri (Bio)</Text>
              <TextInput
                style={[styles.input, styles.textArea]}
                value={bio}
                onChangeText={setBio}
                placeholder="Deskripsi Diri"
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
    color: COLOR.sageGreen,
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
  photoPickerContainer: {
    alignItems: 'center',
    marginBottom: 20,
    marginTop: 4,
  },
  photoFrame: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: COLOR.white,
    borderWidth: 2,
    borderColor: COLOR.border,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  photoImage: {
    width: '100%',
    height: '100%',
  },
  photoPlaceholder: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  photoText: {
    fontSize: 11,
    color: COLOR.textMuted,
    fontWeight: '600',
  },
  removePhotoBtn: {
    marginTop: 8,
  },
  removePhotoText: {
    fontSize: 12,
    color: COLOR.error,
    fontWeight: '600',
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
});
