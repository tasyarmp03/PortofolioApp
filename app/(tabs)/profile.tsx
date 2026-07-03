import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Linking,
  ScrollView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

import Header from '@/components/Header';
import InfoCard from '@/components/InfoCard';
import { COLOR } from '../constans/color';
import { useGlobal } from '@/context/GlobalContext';

const SKILLS_COLORS: string[] = [
  COLOR.sageGreen,
  COLOR.softBlue,
  '#C8B4E8',
  '#F5A623',
  '#6B9E8B',
];

export default function ProfileScreen() {
  const router = useRouter();
  const { profile } = useGlobal();

  const handleOpenLink = (usernameOrUrl: string, platform: 'linkedin' | 'github' | 'instagram') => {
    if (!usernameOrUrl) return;
    
    let finalUrl = usernameOrUrl.trim();
    
    // Check if user entered just a username instead of a full link (doesn't contain .com or http)
    if (!finalUrl.includes('.com') && !finalUrl.includes('http')) {
      // Remove any leading @ if user typed @username
      if (finalUrl.startsWith('@')) finalUrl = finalUrl.substring(1);
      
      if (platform === 'linkedin') {
        finalUrl = `https://www.linkedin.com/in/${finalUrl}`;
      } else if (platform === 'github') {
        finalUrl = `https://github.com/${finalUrl}`;
      } else if (platform === 'instagram') {
        finalUrl = `https://www.instagram.com/${finalUrl}`;
      }
    } else {
      // User entered a domain, just make sure it has http
      finalUrl = finalUrl.startsWith('http') ? finalUrl : `https://${finalUrl}`;
    }

    Linking.openURL(finalUrl).catch((err) => 
      console.warn("Failed to open URL:", err)
    );
  };

  return (
    <LinearGradient
      colors={[COLOR.sageGreen, COLOR.softBlue]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 0.4 }}
      style={styles.flex}
    >
      {/* Header */}
      <Header title="Biodata / CV" subtitle="Informasi Pribadi Mahasiswa" photo={profile.photo} />

      {/* Avatar section */}
      <View style={styles.avatarSection}>
        <View style={styles.avatarOuter}>
          {profile.photo ? (
            <Image source={{ uri: profile.photo }} style={styles.avatarImage} />
          ) : (
            <View style={styles.avatarInner}>
              <Text style={styles.avatarText}>{profile.initials}</Text>
            </View>
          )}
        </View>
        <Text style={styles.avatarName}>{profile.name}</Text>
        <Text style={styles.avatarNim}>{profile.nim}</Text>
        <View style={styles.statusRow}>
          <View style={styles.statusDot} />
          <Text style={styles.statusText}>{profile.status} · {profile.semester}</Text>
        </View>
        <TouchableOpacity
          style={styles.editBtn}
          onPress={() => router.push('/edit-profile')}
        >
          <Ionicons name="pencil-outline" size={14} color={COLOR.white} />
          <Text style={styles.editBtnText}>Edit Profile</Text>
        </TouchableOpacity>
      </View>

      {/* White body */}
      <View style={styles.body}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scroll}
        >
          {/* Bio description */}
          <View style={styles.bioCard}>
            <View style={styles.bioHeader}>
              <Ionicons name="chatbubble-ellipses-outline" size={18} color={COLOR.sageGreen} />
              <Text style={styles.bioLabel}> Tentang Saya</Text>
            </View>
            <Text style={styles.bioText}>{profile.bio}</Text>
          </View>

          {/* Section: Informasi Pribadi */}
          <View style={styles.sectionHeader}>
            <Ionicons name="person-outline" size={16} color={COLOR.darkText} />
            <Text style={styles.sectionTitle}> Informasi Pribadi</Text>
          </View>

          <View style={styles.row}>
            <InfoCard
              label="Nama Lengkap"
              value={profile.name}
              icon="person-outline"
            />
          </View>
          <View style={styles.row}>
            <InfoCard label="NIM" value={profile.nim} icon="id-card-outline" />
            <View style={{ width: 10 }} />
            <InfoCard label="Semester" value={profile.semester} icon="calendar-outline" />
          </View>

          {/* Section: Akademik */}
          <View style={styles.sectionHeader}>
            <Ionicons name="school-outline" size={16} color={COLOR.darkText} />
            <Text style={styles.sectionTitle}> Akademik</Text>
          </View>

          <View style={styles.col}>
            <InfoCard
              label="Universitas"
              value={profile.university}
              icon="business-outline"
              fullWidth
            />
            <InfoCard
              label="Fakultas"
              value={profile.faculty}
              icon="library-outline"
              fullWidth
            />
            <InfoCard
              label="Program Studi"
              value={profile.prodi}
              icon="book-outline"
              fullWidth
            />
          </View>

          {/* Section: Kontak */}
          <View style={styles.sectionHeader}>
            <Ionicons name="call-outline" size={16} color={COLOR.darkText} />
            <Text style={styles.sectionTitle}> Kontak</Text>
          </View>

          <View style={styles.col}>
            <InfoCard
              label="Email"
              value={profile.email}
              icon="mail-outline"
              fullWidth
            />
            <InfoCard
              label="Nomor HP"
              value={profile.phone}
              icon="phone-portrait-outline"
              fullWidth
            />
            <InfoCard
              label="Alamat"
              value={profile.address}
              icon="location-outline"
              fullWidth
            />
          </View>

          {/* Section: Skills */}
          <View style={styles.sectionHeader}>
            <Ionicons name="code-slash-outline" size={16} color={COLOR.darkText} />
            <Text style={styles.sectionTitle}> Skills</Text>
          </View>

          <View style={styles.skillsContainer}>
            {profile.skills.map((skill, index) => (
              <View
                key={skill}
                style={[
                  styles.skillBadge,
                  { backgroundColor: `${SKILLS_COLORS[index % SKILLS_COLORS.length]}20` },
                ]}
              >
                <View
                  style={[
                    styles.skillDot,
                    { backgroundColor: SKILLS_COLORS[index % SKILLS_COLORS.length] },
                  ]}
                />
                <Text
                  style={[
                    styles.skillText,
                    { color: SKILLS_COLORS[index % SKILLS_COLORS.length] },
                  ]}
                >
                  {skill}
                </Text>
              </View>
            ))}
          </View>

          {/* Social links */}
          <View style={styles.sectionHeader}>
            <Ionicons name="share-social-outline" size={16} color={COLOR.darkText} />
            <Text style={styles.sectionTitle}> Social Links</Text>
          </View>

          <TouchableOpacity
            style={styles.socialBtn}
            onPress={() => handleOpenLink(profile.linkedin, 'linkedin')}
            activeOpacity={0.8}
          >
            <Ionicons name="logo-linkedin" size={20} color="#0077B5" />
            <Text style={styles.socialText}>{profile.linkedin}</Text>
            <Ionicons name="open-outline" size={14} color={COLOR.textMuted} />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.socialBtn}
            onPress={() => handleOpenLink(profile.github, 'github')}
            activeOpacity={0.8}
          >
            <Ionicons name="logo-github" size={20} color={COLOR.darkText} />
            <Text style={styles.socialText}>{profile.github}</Text>
            <Ionicons name="open-outline" size={14} color={COLOR.textMuted} />
          </TouchableOpacity>

          {profile.instagram ? (
            <TouchableOpacity
              style={styles.socialBtn}
              onPress={() => handleOpenLink(profile.instagram || '', 'instagram')}
              activeOpacity={0.8}
            >
              <Ionicons name="logo-instagram" size={20} color="#E1306C" />
              <Text style={styles.socialText}>{profile.instagram}</Text>
              <Ionicons name="open-outline" size={14} color={COLOR.textMuted} />
            </TouchableOpacity>
          ) : null}

          <View style={{ height: 30 }} />
        </ScrollView>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  avatarSection: {
    alignItems: 'center',
    paddingBottom: 24,
    paddingHorizontal: 20,
  },
  avatarOuter: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: 'rgba(255,255,255,0.25)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: 'rgba(255,255,255,0.5)',
    marginBottom: 12,
  },
  avatarImage: {
    width: 84,
    height: 84,
    borderRadius: 42,
  },
  avatarInner: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: 'rgba(255,255,255,0.3)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: 24,
    fontWeight: '900',
    color: COLOR.white,
    letterSpacing: 1,
  },
  avatarName: {
    fontSize: 16,
    fontWeight: '800',
    color: COLOR.white,
    textAlign: 'center',
    marginBottom: 4,
  },
  avatarNim: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.85)',
    marginBottom: 8,
    letterSpacing: 0.5,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 14,
    paddingVertical: 5,
    borderRadius: 20,
    gap: 6,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#4CAF50',
  },
  statusText: {
    fontSize: 12,
    color: COLOR.white,
    fontWeight: '600',
  },
  editBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.25)',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 14,
    marginTop: 12,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.4)',
    gap: 6,
  },
  editBtnText: {
    color: COLOR.white,
    fontSize: 12,
    fontWeight: '700',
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
  bioCard: {
    backgroundColor: COLOR.white,
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: COLOR.borderLight,
    elevation: 1,
  },
  bioHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  bioLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: COLOR.darkText,
  },
  bioText: {
    fontSize: 13,
    color: COLOR.textSecondary,
    lineHeight: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    marginTop: 6,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: COLOR.darkText,
  },
  row: {
    flexDirection: 'row',
    marginBottom: 0,
  },
  col: {
    marginBottom: 0,
  },
  skillsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 16,
  },
  skillBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
    gap: 6,
  },
  skillDot: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
  },
  skillText: {
    fontSize: 13,
    fontWeight: '700',
  },
  socialBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLOR.white,
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: COLOR.borderLight,
    elevation: 1,
    gap: 12,
  },
  socialText: {
    flex: 1,
    fontSize: 13,
    color: COLOR.darkText,
    fontWeight: '500',
  },
  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FF4C4C', // A distinct red color for logout
    borderRadius: 14,
    padding: 16,
    gap: 8,
    elevation: 2,
    shadowColor: '#FF4C4C',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  logoutBtnText: {
    color: COLOR.white,
    fontSize: 15,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
});
