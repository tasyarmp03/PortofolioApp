import { COLOR } from '@/app/constans/color';
import { useRouter } from 'expo-router';
import { View, Text, StyleSheet, TouchableOpacity, Image, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { FC } from 'react';

interface Props {
  title?: string;
  subtitle?: string;
  showBack?: boolean;
  showAvatar?: boolean;
  initials?: string;
  transparent?: boolean;
  photo?: string;
  showLogout?: boolean;
}

const Header: FC<Props> = ({
  title = 'PortafolioKu',
  subtitle,
  showBack = false,
  showAvatar = false,
  initials = 'TR',
  transparent = false,
  photo,
  showLogout = true,
}) => {
  const router = useRouter();

  const handleLogout = () => {
    Alert.alert(
      'Konfirmasi Logout',
      'Apakah Anda yakin ingin keluar dari sistem?',
      [
        { text: 'Batal', style: 'cancel' },
        { 
          text: 'Keluar', 
          style: 'destructive',
          onPress: () => router.replace('/login')
        },
      ]
    );
  };

  return (
    <View style={[styles.header, transparent && styles.transparent]}>
      {/* Left: back button or avatar */}
      {showBack ? (
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.backBtn}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
        >
          <Ionicons name="arrow-back-outline" color={COLOR.white} size={22} />
        </TouchableOpacity>
      ) : showAvatar ? (
        <View style={styles.avatarSmall}>
          {photo ? (
            <Image source={{ uri: photo }} style={styles.avatarSmallImage} />
          ) : (
            <Text style={styles.avatarText}>{initials}</Text>
          )}
        </View>
      ) : (
        <View style={styles.logoMark}>
          <Image 
            source={require('../assets/images/pp.png')} 
            style={{ width: '100%', height: '100%' }} 
            resizeMode="cover" 
          />
        </View>
      )}

      {/* Center: title */}
      <View style={styles.center}>
        <Text style={styles.title}>{title}</Text>
        {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
      </View>

      {/* Right: logout button or placeholder */}
      {showLogout ? (
        <TouchableOpacity
          onPress={handleLogout}
          style={styles.logoutBtn}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
        >
          <Ionicons name="log-out-outline" size={20} color={COLOR.white} />
        </TouchableOpacity>
      ) : (
        <View style={{ width: 36 }} />
      )}
    </View>
  );
};

export default Header;

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: 'transparent',
  },
  transparent: {
    backgroundColor: 'transparent',
  },
  backBtn: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.25)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarSmall: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.3)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.5)',
  },
  avatarSmallImage: {
    width: '100%',
    height: '100%',
    borderRadius: 17,
  },
  avatarText: {
    fontSize: 12,
    fontWeight: '800',
    color: COLOR.white,
  },
  logoMark: {
    width: 36,
    height: 36,
    borderRadius: 18,
    overflow: 'hidden',
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.5)',
  },
  center: {
    flex: 1,
    alignItems: 'center',
  },
  title: {
    fontSize: 18,
    fontWeight: '800',
    color: COLOR.white,
    letterSpacing: 0.5,
  },
  subtitle: {
    fontSize: 11,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 1,
  },
  logoutBtn: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.25)',
    alignItems: 'center',
    justifyContent: 'center',
  },
});