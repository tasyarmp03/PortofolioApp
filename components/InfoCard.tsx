import React, { FC } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLOR } from '@/app/constans/color';

interface InfoCardProps {
  label: string;
  value: string;
  icon?: keyof typeof Ionicons.glyphMap;
  fullWidth?: boolean;
}

const InfoCard: FC<InfoCardProps> = ({ label, value, icon, fullWidth = false }) => {
  return (
    <View style={[styles.card, fullWidth && styles.fullWidth]}>
      <View style={styles.iconWrap}>
        {icon ? (
          <Ionicons name={icon} size={18} color={COLOR.sageGreen} />
        ) : (
          <View style={styles.dot} />
        )}
      </View>
      <View style={styles.content}>
        <Text style={styles.label}>{label}</Text>
        <Text style={styles.value} numberOfLines={fullWidth ? 0 : 2}>{value}</Text>
      </View>
    </View>
  );
};

export default InfoCard;

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: COLOR.white,
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
    flex: 1,
    borderWidth: 1,
    borderColor: COLOR.borderLight,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  fullWidth: {
    flex: undefined,
    marginHorizontal: 0,
  },
  iconWrap: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: `${COLOR.sageGreen}18`,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLOR.sageGreen,
  },
  content: {
    flex: 1,
  },
  label: {
    fontSize: 11,
    color: COLOR.textSecondary,
    marginBottom: 3,
    letterSpacing: 0.3,
    fontWeight: '500',
    textTransform: 'uppercase',
  },
  value: {
    fontSize: 13,
    color: COLOR.darkText,
    fontWeight: '600',
    lineHeight: 18,
  },
});
