import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Image,
  ActivityIndicator,
  TouchableOpacity,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import axios from 'axios';
import { COLOR } from '../constans/color';

interface RecipeDetail {
  id: number;
  name: string;
  image: string;
  prepTimeMinutes: number;
  cookTimeMinutes: number;
  servings: number;
  difficulty: string;
  cuisine: string;
  caloriesPerServing: number;
  tags: string[];
  mealType: string[];
  rating: number;
  reviewCount: number;
  ingredients: string[];
  instructions: string[];
}

export default function RecipeDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const [recipe, setRecipe] = useState<RecipeDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchRecipe = async () => {
    try {
      const { data } = await axios.get(`https://dummyjson.com/recipes/${id}`);
      setRecipe(data);
    } catch (e) {
      setError('Gagal memuat detail resep.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRecipe();
  }, [id]);

  if (loading) {
    return (
      <LinearGradient colors={['#F5A623', '#E8884A']} style={styles.centered}>
        <ActivityIndicator size="large" color={COLOR.white} />
        <Text style={styles.loadingText}>Memuat resep...</Text>
      </LinearGradient>
    );
  }

  if (error || !recipe) {
    return (
      <View style={styles.centered}>
        <Ionicons name="cloud-offline-outline" size={64} color={COLOR.border} />
        <Text style={styles.errorTitle}>Oops!</Text>
        <Text style={styles.errorText}>{error}</Text>
        <TouchableOpacity style={styles.retryBtn} onPress={() => { setLoading(true); fetchRecipe(); }}>
          <Text style={styles.retryText}>Coba Lagi</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const difficultyColor =
    recipe.difficulty === 'Easy' ? COLOR.sageGreen :
    recipe.difficulty === 'Medium' ? '#E8A445' : COLOR.error;

  return (
    <View style={styles.flex}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Hero Image */}
        <View style={styles.heroContainer}>
          <Image source={{ uri: recipe.image }} style={styles.heroImage} />
          <LinearGradient
            colors={['rgba(0,0,0,0.0)', 'rgba(0,0,0,0.7)']}
            style={styles.heroOverlay}
          />

          {/* Back button */}
          <TouchableOpacity
            style={styles.backBtn}
            onPress={() => router.back()}
          >
            <Ionicons name="arrow-back-outline" size={20} color={COLOR.white} />
          </TouchableOpacity>

          {/* Hero title overlay */}
          <View style={styles.heroTitle}>
            <View style={styles.tagRow}>
              {recipe.mealType?.map((t) => (
                <View key={t} style={styles.mealBadge}>
                  <Text style={styles.mealBadgeText}>{t}</Text>
                </View>
              ))}
            </View>
            <Text style={styles.recipeName}>{recipe.name}</Text>
            <View style={styles.ratingRow}>
              <Ionicons name="star" size={14} color="#FFD700" />
              <Text style={styles.ratingText}>
                {' '}{recipe.rating.toFixed(1)}
              </Text>
              <Text style={styles.ratingCount}> ({recipe.reviewCount} ulasan)</Text>
            </View>
          </View>
        </View>

        {/* Info cards strip */}
        <View style={styles.infoStrip}>
          <View style={styles.infoItem}>
            <Ionicons name="time-outline" size={18} color={COLOR.sageGreen} />
            <Text style={styles.infoValue}>{recipe.cookTimeMinutes}m</Text>
            <Text style={styles.infoLabel}>Masak</Text>
          </View>
          <View style={styles.infoDivider} />
          <View style={styles.infoItem}>
            <Ionicons name="people-outline" size={18} color={COLOR.softBlue} />
            <Text style={styles.infoValue}>{recipe.servings}</Text>
            <Text style={styles.infoLabel}>Porsi</Text>
          </View>
          <View style={styles.infoDivider} />
          <View style={styles.infoItem}>
            <Ionicons name="flame-outline" size={18} color="#E8A445" />
            <Text style={styles.infoValue}>{recipe.caloriesPerServing}</Text>
            <Text style={styles.infoLabel}>Kalori</Text>
          </View>
          <View style={styles.infoDivider} />
          <View style={styles.infoItem}>
            <Ionicons name="speedometer-outline" size={18} color={difficultyColor} />
            <Text style={[styles.infoValue, { color: difficultyColor }]}>
              {recipe.difficulty}
            </Text>
            <Text style={styles.infoLabel}>Level</Text>
          </View>
        </View>

        {/* Tags */}
        {recipe.tags && recipe.tags.length > 0 && (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Ionicons name="pricetag-outline" size={16} color={COLOR.darkText} />
              <Text style={styles.sectionTitle}> Tags</Text>
            </View>
            <View style={styles.tagsWrap}>
              {recipe.tags.map((tag) => (
                <View key={tag} style={styles.tagBadge}>
                  <Text style={styles.tagText}>#{tag}</Text>
                </View>
              ))}
            </View>
          </View>
        )}

        {/* Ingredients */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Ionicons name="list-outline" size={16} color={COLOR.darkText} />
            <Text style={styles.sectionTitle}> Bahan-bahan</Text>
            <View style={styles.countBadge}>
              <Text style={styles.countText}>{recipe.ingredients.length} bahan</Text>
            </View>
          </View>

          {recipe.ingredients.map((ingredient, index) => (
            <View key={index} style={styles.ingredientRow}>
              <View style={styles.ingredientDot} />
              <Text style={styles.ingredientText}>{ingredient}</Text>
            </View>
          ))}
        </View>

        {/* Instructions */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Ionicons name="document-text-outline" size={16} color={COLOR.darkText} />
            <Text style={styles.sectionTitle}> Cara Membuat</Text>
          </View>

          {recipe.instructions.map((step, index) => (
            <View key={index} style={styles.stepRow}>
              <LinearGradient
                colors={[COLOR.sageGreen, COLOR.softBlue]}
                style={styles.stepNum}
              >
                <Text style={styles.stepNumText}>{index + 1}</Text>
              </LinearGradient>
              <Text style={styles.stepText}>{step}</Text>
            </View>
          ))}
        </View>

        {/* Cuisine info */}
        <View style={styles.cuisineCard}>
          <Ionicons name="globe-outline" size={20} color={COLOR.sageGreen} />
          <Text style={styles.cuisineText}>
            Masakan <Text style={styles.cuisineValue}>{recipe.cuisine}</Text>
          </Text>
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: '#F8F6F3' },
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  scrollContent: {
    paddingBottom: 30,
  },
  // Hero
  heroContainer: {
    height: 320,
    position: 'relative',
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  heroOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  backBtn: {
    position: 'absolute',
    top: 48,
    left: 16,
    width: 40,
    height: 40,
    borderRadius: 14,
    backgroundColor: 'rgba(0,0,0,0.4)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroTitle: {
    position: 'absolute',
    bottom: 20,
    left: 16,
    right: 16,
  },
  tagRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginBottom: 8,
  },
  mealBadge: {
    backgroundColor: 'rgba(255,255,255,0.25)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.4)',
  },
  mealBadgeText: {
    fontSize: 11,
    color: COLOR.white,
    fontWeight: '700',
  },
  recipeName: {
    fontSize: 24,
    fontWeight: '900',
    color: COLOR.white,
    lineHeight: 30,
    marginBottom: 6,
    textShadowColor: 'rgba(0,0,0,0.3)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 4,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingText: {
    fontSize: 13,
    color: COLOR.white,
    fontWeight: '700',
  },
  ratingCount: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.7)',
  },
  // Info strip
  infoStrip: {
    flexDirection: 'row',
    backgroundColor: COLOR.white,
    marginHorizontal: 16,
    marginTop: -20,
    borderRadius: 18,
    padding: 16,
    elevation: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    zIndex: 10,
  },
  infoItem: {
    flex: 1,
    alignItems: 'center',
    gap: 4,
  },
  infoDivider: {
    width: 1,
    backgroundColor: COLOR.borderLight,
    marginVertical: 4,
  },
  infoValue: {
    fontSize: 15,
    fontWeight: '800',
    color: COLOR.darkText,
  },
  infoLabel: {
    fontSize: 10,
    color: COLOR.textMuted,
    fontWeight: '500',
  },
  // Sections
  section: {
    marginHorizontal: 16,
    marginTop: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: COLOR.darkText,
    flex: 1,
  },
  countBadge: {
    backgroundColor: `${COLOR.sageGreen}20`,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },
  countText: {
    fontSize: 11,
    color: COLOR.sageGreen,
    fontWeight: '700',
  },
  tagsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  tagBadge: {
    backgroundColor: `${COLOR.softBlue}20`,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 20,
  },
  tagText: {
    fontSize: 12,
    color: COLOR.softBlue,
    fontWeight: '600',
  },
  ingredientRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: COLOR.white,
    borderRadius: 12,
    padding: 12,
    marginBottom: 6,
    borderWidth: 1,
    borderColor: COLOR.borderLight,
  },
  ingredientDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLOR.sageGreen,
    marginTop: 4,
    marginRight: 10,
  },
  ingredientText: {
    flex: 1,
    fontSize: 13,
    color: COLOR.darkText,
    lineHeight: 20,
  },
  stepRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: COLOR.white,
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: COLOR.borderLight,
    gap: 12,
  },
  stepNum: {
    width: 32,
    height: 32,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepNumText: {
    fontSize: 14,
    fontWeight: '900',
    color: COLOR.white,
  },
  stepText: {
    flex: 1,
    fontSize: 13,
    color: COLOR.darkText,
    lineHeight: 20,
  },
  cuisineCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLOR.white,
    marginHorizontal: 16,
    marginTop: 24,
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: COLOR.borderLight,
    gap: 10,
  },
  cuisineText: {
    fontSize: 14,
    color: COLOR.textSecondary,
  },
  cuisineValue: {
    fontWeight: '700',
    color: COLOR.darkText,
  },
  loadingText: {
    color: COLOR.white,
    fontSize: 14,
    marginTop: 4,
  },
  errorTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: COLOR.darkText,
  },
  errorText: {
    fontSize: 14,
    color: COLOR.textSecondary,
    textAlign: 'center',
    paddingHorizontal: 32,
  },
  retryBtn: {
    backgroundColor: COLOR.sageGreen,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 14,
    marginTop: 8,
  },
  retryText: {
    color: COLOR.white,
    fontWeight: '700',
    fontSize: 14,
  },
});