import React, { FC } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLOR } from '@/app/constans/color';

interface ActivityCardProps {
  time: string;
  title: string;
  subtitle: string;
  category: 'kuliah' | 'kerja' | 'organisasi' | 'hobby';
  icon: keyof typeof Ionicons.glyphMap;
  done?: boolean;
  day?: string;
  onToggle?: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
}

const CATEGORY_COLORS = {
  kuliah: { bg: `${COLOR.softBlue}25`, accent: COLOR.softBlue, label: 'Kuliah' },
  kerja: { bg: '#F5C9A025', accent: '#E8A445', label: 'Kerja' },
  organisasi: { bg: '#C8B4E825', accent: '#9B7ED4', label: 'Organisasi' },
  hobby: { bg: `${COLOR.sageGreen}25`, accent: COLOR.sageGreen, label: 'Hobby' },
};

const ActivityCard: FC<ActivityCardProps> = ({
  time,
  title,
  subtitle,
  category,
  icon,
  done = false,
  day,
  onToggle,
  onEdit,
  onDelete,
}) => {
  const colors = CATEGORY_COLORS[category];

  return (
    <View style={[styles.card, { borderLeftColor: colors.accent }]}>
      {/* Left icon */}
      <View style={[styles.iconBox, { backgroundColor: colors.bg }]}>
        <Ionicons name={icon} size={22} color={colors.accent} />
      </View>

      {/* Content */}
      <View style={styles.content}>
        <View style={styles.topRow}>
          <View style={[styles.categoryBadge, { backgroundColor: colors.bg }]}>
            <Text style={[styles.categoryText, { color: colors.accent }]}>
              {colors.label}
            </Text>
          </View>
          {day && <Text style={styles.dayText}>{day}</Text>}
        </View>
        <Text style={[styles.title, done && styles.doneText]}>{title}</Text>
        <Text style={styles.subtitle} numberOfLines={2}>{subtitle}</Text>
        <View style={styles.timeRow}>
          <Ionicons name="time-outline" size={12} color={COLOR.textSecondary} />
          <Text style={styles.time}> {time}</Text>
        </View>
      </View>

      {/* Actions */}
      <View style={styles.actionCol}>
        <TouchableOpacity
          onPress={onToggle}
          style={[styles.checkBtn, done && { backgroundColor: colors.accent }]}
        >
          <Ionicons
            name={done ? 'checkmark' : 'ellipse-outline'}
            size={18}
            color={done ? COLOR.white : COLOR.textMuted}
          />
        </TouchableOpacity>
        
        <View style={styles.crudRow}>
          {onEdit && (
            <TouchableOpacity onPress={onEdit} style={styles.miniBtn}>
              <Ionicons name="pencil" size={12} color={COLOR.softBlue} />
            </TouchableOpacity>
          )}
          {onDelete && (
            <TouchableOpacity onPress={onDelete} style={styles.miniBtn}>
              <Ionicons name="trash" size={12} color={COLOR.error} />
            </TouchableOpacity>
          )}
        </View>
      </View>
    </View>
  );
};

export default ActivityCard;

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLOR.white,
    borderRadius: 16,
    padding: 14,
    marginBottom: 10,
    borderLeftWidth: 4,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.07,
    shadowRadius: 6,
  },
  iconBox: {
    width: 46,
    height: 46,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  content: {
    flex: 1,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
    gap: 8,
  },
  categoryBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 20,
  },
  categoryText: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.3,
    textTransform: 'uppercase',
  },
  dayText: {
    fontSize: 10,
    color: COLOR.textSecondary,
  },
  title: {
    fontSize: 14,
    fontWeight: '700',
    color: COLOR.darkText,
    marginBottom: 2,
  },
  doneText: {
    textDecorationLine: 'line-through',
    color: COLOR.textSecondary,
  },
  subtitle: {
    fontSize: 11,
    color: COLOR.textSecondary,
    lineHeight: 16,
    marginBottom: 4,
  },
  timeRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  time: {
    fontSize: 11,
    color: COLOR.textSecondary,
  },
  checkBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: `${COLOR.border}50`,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionCol: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginLeft: 8,
  },
  crudRow: {
    flexDirection: 'row',
    gap: 6,
  },
  miniBtn: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: `${COLOR.border}30`,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
