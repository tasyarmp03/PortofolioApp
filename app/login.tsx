import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Animated,
  Alert,
  TextInput,
  Image,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { COLOR } from './constans/color';
import { STUDENT } from './constans/data';
import InputField from '@/components/InputField';
import CustomButton from '@/components/CustomButton';

// Correct credentials
const VALID_USERNAME = STUDENT.nim;
const VALID_PASSWORD = STUDENT.nim;

export default function LoginScreen() {
  const router = useRouter();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [usernameError, setUsernameError] = useState('');
  const [passwordError, setPasswordError] = useState('');

  const shakeAnim = useRef(new Animated.Value(0)).current;

  const shake = () => {
    Animated.sequence([
      Animated.timing(shakeAnim, { toValue: 10, duration: 80, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: -10, duration: 80, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: 8, duration: 80, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: -8, duration: 80, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: 0, duration: 80, useNativeDriver: true }),
    ]).start();
  };

  const validate = (): boolean => {
    let valid = true;
    setUsernameError('');
    setPasswordError('');

    if (!username.trim()) {
      setUsernameError('Username / NIM tidak boleh kosong');
      valid = false;
    }
    if (!password.trim()) {
      setPasswordError('Password tidak boleh kosong');
      valid = false;
    }
    return valid;
  };

  const handleLogin = async () => {
    if (!validate()) {
      shake();
      return;
    }
    setLoading(true);

    // Simulate network delay
    await new Promise((r) => setTimeout(r, 1000));

    if (username === VALID_USERNAME && password === VALID_PASSWORD) {
      setLoading(false);
      router.replace('/(tabs)');
    } else {
      setLoading(false);
      shake();
      if (username !== VALID_USERNAME) {
        setUsernameError('Username / NIM tidak ditemukan');
      } else {
        setPasswordError('Password salah');
      }
    }
  };

  return (
    <LinearGradient
      colors={[COLOR.sageGreen, COLOR.softBlue, '#C8DFF5']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.gradient}
    >
      {/* Decorative circles */}
      <View style={styles.circle1} pointerEvents="none" />
      <View style={styles.circle2} pointerEvents="none" />

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={styles.scroll}
        keyboardShouldPersistTaps="always"
        showsVerticalScrollIndicator={false}
      >
        {/* Top — App branding */}
        <View style={styles.topSection}>
          <View style={styles.logoSmall}>
            <Image
              source={require('../assets/images/pp.png')}
              style={{ width: '100%', height: '100%' }}
              resizeMode="cover"
            />
          </View>
          <Text style={styles.appName}>Persona</Text>
          <Text style={styles.appTagline}>Your Digital Portfolio</Text>
        </View>

        {/* Card */}
        <View style={styles.card}>
          {/* Card header */}
          <View style={styles.cardHeader}>
            <View style={styles.cardIconBg}>
              <Ionicons name="person-outline" size={24} color={COLOR.sageGreen} />
            </View>
            <View style={styles.cardHeaderText}>
              <Text style={styles.cardTitle}>Selamat Datang 👋</Text>
              <Text style={styles.cardSubtitle}>Masuk ke akun Anda</Text>
            </View>
          </View>

          {/* Divider */}
          <View style={styles.divider} />

          {/* Username Field */}
          <View style={{ marginBottom: 16 }}>
            <Text style={{ fontSize: 13, fontWeight: '600', color: COLOR.darkText, marginBottom: 8 }}>
              Username / NIM
            </Text>
            <View style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: '#F9FAFB', borderRadius: 14, borderWidth: 1.5, borderColor: usernameError ? COLOR.error : '#E5E7EB', paddingHorizontal: 14, minHeight: 52 }}>
              <Ionicons name="person-outline" size={18} color="#9CA3AF" style={{ marginRight: 10 }} />
              <TextInput
                style={{ flex: 1, fontSize: 14, color: COLOR.darkText, paddingVertical: 12 }}
                placeholder="Masukkan NIM Anda"
                placeholderTextColor="#9CA3AF"
                value={username}
                onChangeText={setUsername}
                autoCapitalize="none"
                keyboardType="numeric"
              />
            </View>
            {usernameError ? <Text style={{ fontSize: 11, color: COLOR.error, marginTop: 4, marginLeft: 4 }}>{usernameError}</Text> : null}
          </View>

          {/* Password Field */}
          <View style={{ marginBottom: 16 }}>
            <Text style={{ fontSize: 13, fontWeight: '600', color: COLOR.darkText, marginBottom: 8 }}>
              Password
            </Text>
            <View style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: '#F9FAFB', borderRadius: 14, borderWidth: 1.5, borderColor: passwordError ? COLOR.error : '#E5E7EB', paddingHorizontal: 14, minHeight: 52 }}>
              <Ionicons name="lock-closed-outline" size={18} color="#9CA3AF" style={{ marginRight: 10 }} />
              <TextInput
                style={{ flex: 1, fontSize: 14, color: COLOR.darkText, paddingVertical: 12 }}
                placeholder="Masukkan password Anda"
                placeholderTextColor="#9CA3AF"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
              />
            </View>
            {passwordError ? <Text style={{ fontSize: 11, color: COLOR.error, marginTop: 4, marginLeft: 4 }}>{passwordError}</Text> : null}
          </View>

          {/* Hint */}
          <View style={styles.hintBox}>
            <Ionicons name="information-circle-outline" size={14} color={COLOR.softBlue} />
            <Text style={styles.hintText}>
              {' '}Gunakan NIM sebagai username dan password
            </Text>
          </View>

          {/* Login button */}
          <CustomButton
            title="Masuk"
            onPress={handleLogin}
            loading={loading}
            style={{ marginTop: 8 }}
          />

          {/* Credentials info */}
          <View style={styles.credBox}>
            <Text style={styles.credLabel}>Demo credentials</Text>
            <Text style={styles.credValue}>
              Username & Password: <Text style={styles.credHighlight}>{STUDENT.nim}</Text>
            </Text>
          </View>
        </View>

        {/* Footer */}
        <Text style={styles.footer}>
          {STUDENT.university} • {new Date().getFullYear()}
        </Text>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: {
    flex: 1,
  },
  circle1: {
    position: 'absolute',
    width: 300,
    height: 300,
    borderRadius: 150,
    backgroundColor: 'rgba(255,255,255,0.08)',
    top: -80,
    right: -80,
  },
  circle2: {
    position: 'absolute',
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: 'rgba(255,255,255,0.06)',
    bottom: 100,
    left: -60,
  },
  scroll: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: 20,
    paddingVertical: 40,
  },
  // Top branding
  topSection: {
    alignItems: 'center',
    marginBottom: 32,
  },
  logoSmall: {
    width: 76,
    height: 76,
    borderRadius: 38,
    overflow: 'hidden',
    marginBottom: 12,
    borderWidth: 2.5,
    borderColor: 'rgba(255,255,255,0.6)',
  },
  logoText: {
    fontSize: 22,
    fontWeight: '900',
    color: COLOR.white,
    letterSpacing: 1,
  },
  appName: {
    fontSize: 26,
    fontWeight: '900',
    color: COLOR.white,
    letterSpacing: 1.5,
    marginBottom: 4,
  },
  appTagline: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.8)',
    letterSpacing: 0.5,
  },
  // Card
  card: {
    backgroundColor: COLOR.white,
    borderRadius: 24,
    padding: 24,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.15,
    shadowRadius: 16,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  cardIconBg: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: `${COLOR.sageGreen}15`,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  cardHeaderText: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: COLOR.darkText,
    marginBottom: 2,
  },
  cardSubtitle: {
    fontSize: 13,
    color: COLOR.textSecondary,
  },
  divider: {
    height: 1,
    backgroundColor: COLOR.borderLight,
    marginBottom: 20,
  },
  hintBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: `${COLOR.softBlue}15`,
    borderRadius: 10,
    padding: 10,
    marginBottom: 16,
  },
  hintText: {
    fontSize: 11,
    color: COLOR.textSecondary,
    flex: 1,
  },
  credBox: {
    marginTop: 16,
    alignItems: 'center',
    padding: 12,
    backgroundColor: COLOR.inputBg,
    borderRadius: 12,
  },
  credLabel: {
    fontSize: 11,
    color: COLOR.textMuted,
    marginBottom: 3,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  credValue: {
    fontSize: 12,
    color: COLOR.textSecondary,
  },
  credHighlight: {
    color: COLOR.sageGreen,
    fontWeight: '700',
  },
  // Footer
  footer: {
    textAlign: 'center',
    fontSize: 11,
    color: 'rgba(255,255,255,0.6)',
    marginTop: 24,
    letterSpacing: 0.3,
  },
});
