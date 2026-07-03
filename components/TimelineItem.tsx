import React, { FC } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLOR } from '@/app/constans/color';

interface TimelineItemProps {
  year: string;
  level: string;
  institution: string;
  location: string;
  description: string;
  icon: keyof typeof Ionicons.glyphMap;
  isLast?: boolean;
  index: number;
}

const ACCENT_COLORS = [
  COLOR.sageGreen,
  COLOR.softBlue,
  '#C8B4E8',
  '#F5A623',
];

const TimelineItem: FC<TimelineItemProps> = ({
  year,
  level,
  institution,
  location,
  description,
  icon,
  isLast = false,
  index,
}) => {
  const accentColor = ACCENT_COLORS[index % ACCENT_COLORS.length];

  return (
    <View style={styles.container}>
      {/* Left side: line + dot */}
      <View style={styles.timeline}>
        <View style={[styles.dot, { backgroundColor: accentColor, borderColor: accentColor + '40' }]}>
          <Ionicons name={icon} size={14} color={COLOR.white} />
        </View>
        {!isLast && <View style={[styles.line, { backgroundColor: accentColor + '40' }]} />}
      </View>

      {/* Right side: content */}
      <View style={[styles.card, { borderLeftColor: accentColor }]}>
        <View style={styles.header}>
          <View style={[styles.yearBadge, { backgroundColor: accentColor + '20' }]}>
            <Text style={[styles.year, { color: accentColor }]}>{year}</Text>
          </View>
        </View>
        <Text style={styles.level}>{level}</Text>
        <Text style={styles.institution}>{institution}</Text>
        <View style={styles.locationRow}>
          <Ionicons name="location-outline" size={12} color={COLOR.textSecondary} />
          <Text style={styles.location}> {location}</Text>
        </View>
        <Text style={styles.description}>{description}</Text>
      </View>
    </View>
  );
};

export default TimelineItem;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    marginBottom: 8,
    overflow: 'visible',
  },
  timeline: {
    alignItems: 'center',
    width: 40,
    paddingTop: 4,
    flexShrink: 0,
  },
  dot: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 3,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1,
  },
  line: {
    width: 2,
    flex: 1,
    marginTop: 4,
    marginBottom: -8,
    borderRadius: 1,
  },
  card: {
    flex: 1,
    minWidth: 0,
    backgroundColor: COLOR.white,
    borderRadius: 16,
    padding: 14,
    marginLeft: 10,
    marginBottom: 16,
    borderLeftWidth: 4,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    overflow: 'visible',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  yearBadge: {
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 20,
  },
  year: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.3,
    flexShrink: 1,
  },
  level: {
    fontSize: 11,
    color: COLOR.textSecondary,
    marginBottom: 3,
    fontWeight: '500',
    textTransform: 'uppercase',
    letterSpacing: 0.4,
    flexShrink: 1,
  },
  institution: {
    fontSize: 14,
    fontWeight: '700',
    color: COLOR.darkText,
    marginBottom: 4,
    flexShrink: 1,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 8,
    flexShrink: 1,
  },
  location: {
    fontSize: 12,
    color: COLOR.textSecondary,
    flex: 1,
    flexWrap: 'wrap',
  },
  description: {
    fontSize: 12,
    color: COLOR.textSecondary,
    lineHeight: 18,
    flexShrink: 1,
  },
});
