import React, { FC } from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { COLOR } from '@/app/constans/color';

interface ProfileCardProps {
  name: string;
  nim: string;
  university: string;
  status: string;
  semester?: string;
  initials: string;
  prodi?: string;
  photo?: string;
}

const ProfileCard: FC<ProfileCardProps> = ({
  name,
  nim,
  university,
  status,
  semester,
  initials,
  prodi,
  photo,
}) => {
  return (
    <LinearGradient
      colors={[COLOR.sageGreen, COLOR.softBlue]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.card}
    >
      {/* Avatar Circle */}
      <View style={styles.avatarContainer}>
        {photo ? (
          <Image source={{ uri: photo }} style={styles.avatarImage} />
        ) : (
          <View style={styles.avatar}>
            <Text style={styles.initials}>{initials}</Text>
          </View>
        )}
        <View style={styles.statusDot} />
      </View>

      {/* Info */}
      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={2}>{name}</Text>
        <View style={styles.row}>
          <Ionicons name="id-card-outline" size={13} color="rgba(255,255,255,0.85)" />
          <Text style={styles.nim}> {nim}</Text>
        </View>
        <View style={styles.row}>
          <Ionicons name="school-outline" size={13} color="rgba(255,255,255,0.85)" />
          <Text style={styles.university} numberOfLines={1}> {university}</Text>
        </View>
        {prodi ? (
          <View style={styles.row}>
            <Ionicons name="book-outline" size={13} color="rgba(255,255,255,0.85)" />
            <Text style={styles.prodi} numberOfLines={1}> {prodi}</Text>
          </View>
        ) : null}
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{status}</Text>
          {semester ? <Text style={styles.semBadge}>{semester}</Text> : null}
        </View>
      </View>
    </LinearGradient>
  );
};

export default ProfileCard;

const styles = StyleSheet.create({
  card: {
    borderRadius: 24,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 16,
    marginBottom: 20,
    elevation: 6,
    shadowColor: COLOR.sageGreen,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
  },
  avatarContainer: {
    position: 'relative',
    marginRight: 16,
  },
  avatar: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: 'rgba(255,255,255,0.3)',
    borderWidth: 3,
    borderColor: 'rgba(255,255,255,0.6)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarImage: {
    width: 72,
    height: 72,
    borderRadius: 36,
    borderWidth: 3,
    borderColor: 'rgba(255,255,255,0.6)',
  },
  initials: {
    fontSize: 22,
    fontWeight: '800',
    color: COLOR.white,
    letterSpacing: 1,
  },
  statusDot: {
    position: 'absolute',
    bottom: 2,
    right: 2,
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: '#4CAF50',
    borderWidth: 2,
    borderColor: COLOR.white,
  },
  info: {
    flex: 1,
  },
  name: {
    fontSize: 16,
    fontWeight: '800',
    color: COLOR.white,
    marginBottom: 4,
    letterSpacing: 0.3,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 3,
  },
  nim: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.9)',
  },
  university: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.9)',
    flex: 1,
  },
  prodi: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.9)',
    flex: 1,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
    gap: 8,
  },
  badgeText: {
    fontSize: 11,
    color: COLOR.white,
    backgroundColor: 'rgba(255,255,255,0.25)',
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 20,
    overflow: 'hidden',
    fontWeight: '600',
  },
  semBadge: {
    fontSize: 11,
    color: COLOR.white,
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 20,
    overflow: 'hidden',
  },
});
