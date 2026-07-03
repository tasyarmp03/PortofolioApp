import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  ScrollView,
  StyleSheet,
  TextInput,
  ActivityIndicator,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import axios from 'axios';

import Header from '@/components/Header';
import RecipeItem from '@/components/RecipeItem';
import TagItem from '@/components/TagItem';
import { COLOR } from '../constans/color';

interface Recipe {
  id: number;
  name: string;
  cookTimeMinutes: number;
  image: string;
  tags?: string[];
  mealType?: string[];
}

export default function RecipeScreen() {
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [tags, setTags] = useState<string[]>([]);
  const [selectedTag, setSelectedTag] = useState<string>('');
  const [search, setSearch] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const getRecipes = async () => {
    setLoading(true);
    setError('');
    try {
      if (!selectedTag) {
        const { data } = await axios.get(
          'https://dummyjson.com/recipes?limit=50&select=id,name,image,cookTimeMinutes,tags,mealType'
        );
        setRecipes(data.recipes);
      } else {
        const { data } = await axios.get(
          `https://dummyjson.com/recipes/tag/${selectedTag}`
        );
        setRecipes(data.recipes);
      }
    } catch (e) {
      setError('Gagal memuat resep. Coba lagi nanti.');
    } finally {
      setLoading(false);
    }
  };

  const getTags = async () => {
    try {
      const { data } = await axios.get('https://dummyjson.com/recipes/tags');
      setTags(data);
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    getRecipes();
    getTags();
  }, [selectedTag]);

  const handleTagChange = (name: string) => {
    setSelectedTag(name === selectedTag ? '' : name);
  };

  const filtered = recipes.filter((r) =>
    r.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <LinearGradient
      colors={['#F5A623', '#E8884A']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 0.4 }}
      style={styles.flex}
    >
      <Header title="Recipe" subtitle="Koleksi Resep Masakan" />

      {/* Stats */}
      <View style={styles.statsRow}>
        <View style={styles.statItem}>
          <Ionicons name="restaurant-outline" size={18} color={COLOR.white} />
          <Text style={styles.statValue}>{filtered.length}</Text>
          <Text style={styles.statLabel}>Resep</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statItem}>
          <Ionicons name="pricetag-outline" size={18} color={COLOR.white} />
          <Text style={styles.statValue}>{tags.length}</Text>
          <Text style={styles.statLabel}>Kategori</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statItem}>
          <Ionicons name="filter-outline" size={18} color={COLOR.white} />
          <Text style={styles.statValue}>{selectedTag || 'Semua'}</Text>
          <Text style={styles.statLabel}>Filter</Text>
        </View>
      </View>

      {/* White body */}
      <View style={styles.body}>
        {/* Search bar */}
        <View style={styles.searchContainer}>
          <Ionicons name="search-outline" size={18} color={COLOR.textMuted} />
          <TextInput
            style={styles.searchInput}
            placeholder="Cari resep..."
            placeholderTextColor={COLOR.textMuted}
            value={search}
            onChangeText={setSearch}
          />
          {search.length > 0 && (
            <Ionicons
              name="close-circle"
              size={16}
              color={COLOR.textMuted}
              onPress={() => setSearch('')}
            />
          )}
        </View>

        {/* Tags filter — ScrollView so tags are never clipped */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.tagsContent}
          style={styles.tagsList}
        >
          {['Semua', ...tags].map((item) => (
            <TagItem
              key={item}
              name={item}
              handleChangeRecipe={(name) => handleTagChange(name === 'Semua' ? '' : name)}
              selectedName={selectedTag === '' ? 'Semua' : selectedTag}
            />
          ))}
        </ScrollView>

        {/* Selected tag info */}
        {selectedTag ? (
          <View style={styles.activeFilterBanner}>
            <Ionicons name="pricetag-outline" size={13} color={COLOR.sageGreen} />
            <Text style={styles.activeFilterText}>
              {' '}Filter: <Text style={styles.activeFilterValue}>{selectedTag}</Text>
              {' '}— {filtered.length} resep ditemukan
            </Text>
          </View>
        ) : null}

        {/* Recipe grid */}
        {loading ? (
          <View style={styles.loadingBox}>
            <ActivityIndicator size="large" color={COLOR.sageGreen} />
            <Text style={styles.loadingText}>Memuat resep...</Text>
          </View>
        ) : error ? (
          <View style={styles.errorBox}>
            <Ionicons name="cloud-offline-outline" size={48} color={COLOR.error} />
            <Text style={styles.errorTitle}>Oops! Ada kesalahan</Text>
            <Text style={styles.errorText}>{error}</Text>
          </View>
        ) : (
          <FlatList
            style={{ flex: 1 }}
            data={filtered}
            numColumns={2}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) => (
              <RecipeItem
                id={item.id}
                name={item.name}
                cookTimeMinutes={item.cookTimeMinutes}
                image={item.image}
                tags={item.tags}
                mealType={item.mealType}
              />
            )}
            contentContainerStyle={styles.recipeGrid}
            columnWrapperStyle={styles.columnWrapper}
            showsVerticalScrollIndicator={false}
            ListEmptyComponent={
              <View style={styles.emptyBox}>
                <Ionicons name="search-outline" size={48} color={COLOR.border} />
                <Text style={styles.emptyTitle}>Resep tidak ditemukan</Text>
                <Text style={styles.emptySubtitle}>
                  Coba kata kunci atau filter lain
                </Text>
              </View>
            }
          />
        )}
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  statsRow: {
    flexDirection: 'row',
    marginHorizontal: 16,
    marginBottom: 16,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
    gap: 4,
  },
  statDivider: {
    width: 1,
    backgroundColor: 'rgba(255,255,255,0.3)',
    marginVertical: 4,
  },
  statValue: {
    fontSize: 14,
    fontWeight: '800',
    color: COLOR.white,
  },
  statLabel: {
    fontSize: 10,
    color: 'rgba(255,255,255,0.8)',
    fontWeight: '500',
  },
  body: {
    flex: 1,
    backgroundColor: '#F8F6F3',
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLOR.white,
    borderRadius: 14,
    marginHorizontal: 16,
    marginTop: 16,
    marginBottom: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: COLOR.borderLight,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
  },
  searchInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 14,
    color: COLOR.darkText,
  },
  tagsList: {
    flexGrow: 0,
    flexShrink: 0,
    marginBottom: 6,
  },
  tagsContent: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    alignItems: 'center',
    flexDirection: 'row',
  },
  activeFilterBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 16,
    marginBottom: 8,
    backgroundColor: `${COLOR.sageGreen}15`,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  activeFilterText: {
    fontSize: 12,
    color: COLOR.textSecondary,
  },
  activeFilterValue: {
    fontWeight: '700',
    color: COLOR.sageGreen,
  },
  recipeGrid: {
    paddingHorizontal: 16,
    paddingBottom: 100,
    paddingTop: 8,
  },
  columnWrapper: {
    justifyContent: 'space-between',
    gap: 16,
  },
  loadingBox: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
    gap: 12,
  },
  loadingText: {
    color: COLOR.textSecondary,
    fontSize: 14,
  },
  errorBox: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
    paddingHorizontal: 32,
  },
  errorTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: COLOR.darkText,
    marginTop: 12,
    marginBottom: 6,
  },
  errorText: {
    fontSize: 13,
    color: COLOR.textSecondary,
    textAlign: 'center',
  },
  emptyBox: {
    alignItems: 'center',
    paddingVertical: 60,
    paddingHorizontal: 32,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: COLOR.textSecondary,
    marginTop: 12,
    marginBottom: 6,
  },
  emptySubtitle: {
    fontSize: 13,
    color: COLOR.textMuted,
    textAlign: 'center',
  },
});