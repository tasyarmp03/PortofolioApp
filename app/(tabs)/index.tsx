import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import axios from 'axios';

import Header from '@/components/Header';
import ProfileCard from '@/components/ProfileCard';
import MenuCard from '@/components/MenuCard';
import RecipeItem from '@/components/RecipeItem';
import { COLOR } from '../constans/color';
import { useGlobal } from '@/context/GlobalContext';

export interface recipeData {
  id: number;
  name: string;
  cookTimeMinutes: number;
  image: string;
  tags?: string[];
  mealType?: string[];
}

const { width } = Dimensions.get('window');

const MENUS = [
  {
    id: 'biodata',
    title: 'Biodata / CV',
    subtitle: 'Informasi pribadi & kontak',
    icon: 'person-circle-outline' as const,
    gradientColors: [COLOR.sageGreen, '#6B9E8B'] as [string, string],
    route: '/profile',
  },
  {
    id: 'pendidikan',
    title: 'Riwayat Pendidikan',
    subtitle: 'SD, SMP, SMA, Perguruan Tinggi',
    icon: 'school-outline' as const,
    gradientColors: [COLOR.softBlue, '#7BADE0'] as [string, string],
    route: '/pendidikan',
  },
  {
    id: 'aktivitas',
    title: 'Aktivitas Harian',
    subtitle: 'Kuliah, kerja, organisasi & hobby',
    icon: 'calendar-outline' as const,
    gradientColors: ['#C8B4E8', '#9B7ED4'] as [string, string],
    route: '/activity',
  },
  {
    id: 'recipe',
    title: 'Recipe',
    subtitle: 'Koleksi resep masakan favorit',
    icon: 'restaurant-outline' as const,
    gradientColors: ['#F5A623', '#E8884A'] as [string, string],
    route: '/recipe',
  },
];

const Index = () => {
  const router = useRouter();
  const { profile } = useGlobal();
  const [randomRecipe, setRandomRecipe] = useState<recipeData[]>([]);
  const [featuredRecipe, setFeaturedRecipe] = useState<Record<string, any>>({});
  const [loadingRecipe, setLoadingRecipe] = useState(true);

  const random = Math.floor(Math.random() * 30) + 1;

  const getRandomRecipe = async () => {
    try {
      const { data } = await axios.get(
        `https://dummyjson.com/recipes?limit=8&skip=${random}&select=id,name,image,cookTimeMinutes,tags,mealType`
      );
      setRandomRecipe(data.recipes);

      const featured = await axios.get(`https://dummyjson.com/recipes/${random}`);
      setFeaturedRecipe(featured.data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoadingRecipe(false);
    }
  };

  useEffect(() => {
    getRandomRecipe();
  }, []);

  const greeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Selamat Pagi';
    if (hour < 17) return 'Selamat Siang';
    return 'Selamat Malam';
  };

  return (
    <LinearGradient
      colors={[COLOR.sageGreen, COLOR.softBlue]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 0.4 }}
      style={styles.flex}
    >
      {/* Fixed gradient header area */}
      <Header
        title="Persona"
        subtitle={`${greeting()}, ${profile.name}!`}
      />

      <ProfileCard
        name={profile.name}
        nim={profile.nim}
        university={profile.university}
        status={profile.status}
        semester={profile.semester}
        initials={profile.initials}
        prodi={profile.prodi}
        photo={profile.photo}
      />

      {/* White scrollable body */}
      <View style={styles.body}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scroll}
        >
          {/* Menu cards */}
          <View style={styles.sectionHeader}>
            <Ionicons name="grid-outline" size={16} color={COLOR.darkText} />
            <Text style={styles.sectionTitle}> Menu Utama</Text>
          </View>

          {MENUS.map((menu) => (
            <MenuCard
              key={menu.id}
              title={menu.title}
              subtitle={menu.subtitle}
              icon={menu.icon}
              gradientColors={menu.gradientColors}
              onPress={() => router.push(menu.route as any)}
            />
          ))}

          {/* Random Recipe */}
          <View style={[styles.sectionHeader, { marginTop: 20 }]}>
            <Ionicons name="restaurant-outline" size={16} color={COLOR.darkText} />
            <Text style={styles.sectionTitle}> Recipe Pilihan</Text>
            <TouchableOpacity onPress={() => router.push('/recipe')} style={styles.seeAll}>
              <Text style={styles.seeAllText}>Lihat semua</Text>
              <Ionicons name="chevron-forward" size={12} color={COLOR.sageGreen} />
            </TouchableOpacity>
          </View>

          <FlatList
            data={randomRecipe}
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
            keyExtractor={(item) => item.id.toString()}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.recipeList}
            scrollEnabled={true}
            ListEmptyComponent={
              loadingRecipe ? (
                <View style={styles.loadingBox}>
                  <Ionicons name="restaurant-outline" size={32} color={COLOR.border} />
                  <Text style={styles.loadingText}>Memuat resep...</Text>
                </View>
              ) : null
            }
          />

          <View style={{ height: 20 }} />
        </ScrollView>
      </View>
    </LinearGradient>
  );
};

export default Index;

const styles = StyleSheet.create({
  flex: { flex: 1 },
  body: {
    flex: 1,
    backgroundColor: '#F8F6F3',
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    marginTop: -4,
  },
  scroll: {
    padding: 16,
    paddingBottom: 100,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: COLOR.darkText,
    flex: 1,
  },
  seeAll: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  seeAllText: {
    fontSize: 12,
    color: COLOR.sageGreen,
    fontWeight: '600',
  },
  recipeList: {
    gap: 12,
    paddingBottom: 20,
  },
  loadingBox: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 30,
    width: 200,
  },
  loadingText: {
    marginTop: 8,
    color: COLOR.textMuted,
    fontSize: 13,
  },
});