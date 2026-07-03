import { COLOR } from '@/app/constans/color';
import { useRouter } from 'expo-router';
import { FC } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Dimensions,
  Image,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

export interface recipeData {
  id: number;
  name: string;
  cookTimeMinutes: number;
  image: string;
  tags?: string[];
  mealType?: string[];
}

const RecipeItem: FC<recipeData> = ({
  id,
  name,
  cookTimeMinutes,
  image,
  tags,
  mealType,
}) => {
  const router = useRouter();

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={() => router.push(`/recipe/${id}`)}
      activeOpacity={0.9}
    >
      <View style={styles.imageContainer}>
        <Image source={{ uri: image }} style={styles.image} />
        <LinearGradient
          colors={['transparent', 'rgba(0,0,0,0.5)']}
          style={styles.imageOverlay}
        />
        <View style={styles.timeBadge}>
          <Ionicons name="time-outline" size={10} color={COLOR.white} />
          <Text style={styles.timeText}> {cookTimeMinutes}m</Text>
        </View>
      </View>
      <View style={styles.content}>
        <Text style={styles.name} numberOfLines={2}>
          {name}
        </Text>
        {mealType && mealType.length > 0 && (
          <View style={styles.tagRow}>
            <View style={styles.tag}>
              <Text style={styles.tagText}>{mealType[0]}</Text>
            </View>
          </View>
        )}
        {tags && tags.length > 0 && !mealType && (
          <View style={styles.tagRow}>
            <View style={styles.tag}>
              <Text style={styles.tagText}>{tags[0]}</Text>
            </View>
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
};

export default RecipeItem;

const { width } = Dimensions.get('window');
const cardWidth = (width - 48) / 2;

const styles = StyleSheet.create({
  container: {
    width: cardWidth,
    backgroundColor: COLOR.white,
    borderRadius: 18,
    marginBottom: 16,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    overflow: 'hidden',
  },
  imageContainer: {
    height: 130,
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  imageOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 60,
  },
  timeBadge: {
    position: 'absolute',
    bottom: 8,
    right: 8,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 20,
  },
  timeText: {
    fontSize: 10,
    color: COLOR.white,
    fontWeight: '600',
  },
  content: {
    padding: 12,
  },
  name: {
    fontSize: 13,
    fontWeight: '700',
    color: COLOR.darkText,
    lineHeight: 18,
    marginBottom: 6,
  },
  tagRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 4,
  },
  tag: {
    backgroundColor: `${COLOR.sageGreen}20`,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 20,
  },
  tagText: {
    fontSize: 10,
    color: COLOR.sageGreen,
    fontWeight: '600',
  },
});
