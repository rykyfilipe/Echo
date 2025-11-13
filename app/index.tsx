import { StyleSheet, Text, View, Pressable, useColorScheme, ScrollView, Dimensions, NativeSyntheticEvent, NativeScrollEvent } from 'react-native';
import { typography } from '../theme/topography';
import { theme } from '../theme/colors';
import { useState, useRef, useEffect } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const carouselData = [
  {
    id: 1,
    title: 'QuickVoice',
    description: 'Record, Tag, and Find Your Thoughts Instantly',
    icon: 'mic-outline' as const,
  },
  {
    id: 2,
    title: 'Fast Recording',
    description: 'Capture your thoughts with a single tap',
    icon: 'flash-outline' as const,
  },
  {
    id: 3,
    title: 'Smart Tags',
    description: 'Organize your recordings with intelligent tagging',
    icon: 'pricetags-outline' as const,
  },
  {
    id: 4,
    title: 'Easy Search',
    description: 'Find any recording in seconds',
    icon: 'search-outline' as const,
  },
];

const Index = () => {
  const scheme = useColorScheme();
  const colors = scheme === 'dark' ? theme.dark : theme.light;
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollViewRef = useRef<ScrollView>(null);

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const scrollPosition = event.nativeEvent.contentOffset.x;
    const index = Math.round(scrollPosition / SCREEN_WIDTH);
    setActiveIndex(index);
  };

  const router = useRouter();

  useEffect(() => {

    const loadUserData = async () => {
      try {
        const userData = await AsyncStorage.getItem('user');
        if (userData) {
          router.replace('/home');
        }
      } catch (error) {
        console.error('Error loading user data:', error);
      }
    };

    loadUserData();
  },[])

  return (
      <View style={[styles.container,{backgroundColor: colors.background}]}>
        {/* --- Carousel orizontal --- */}
        <View style={styles.carouselContainer}>
          <ScrollView
            ref={scrollViewRef}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onScroll={handleScroll}
            scrollEventThrottle={16}
          >
            {carouselData.map((item) => (
              <View key={item.id} style={[styles.carouselItem, { width: SCREEN_WIDTH }]}>
                <View style={[
                  styles.iconContainer,
                  { 
                    backgroundColor: colors.card,
                    shadowColor: scheme === 'light' ? '#000' : colors.accent,
                  }
                ]}>
                  <Ionicons 
                    name={item.icon} 
                    size={80} 
                    color={scheme === 'light' ? '#000' : '#fff'}
                  />
                </View>
                <Text style={[styles.title, { color: colors.textPrimary }]}>{item.title}</Text>
                <Text style={[styles.paragraph, { color: colors.textSecondary }]}>
                  {item.description}
                </Text>
              </View>
            ))}
          </ScrollView>

          {/* --- Pagination dots --- */}
          <View style={styles.pagination}>
            {carouselData.map((_, index) => (
              <View
                key={index}
                style={[
                  styles.dot,
                  {
                    backgroundColor: activeIndex === index ? colors.accent : colors.textSecondary,
                    opacity: activeIndex === index ? 1 : 0.3,
                  },
                ]}
              />
            ))}
          </View>
        </View>

        <Pressable
          style={({ pressed }) => [
            styles.button,
            { backgroundColor: colors.accent, opacity: pressed ? 0.7 : 1 },
          ]}
          onPress={() => router.push('/auth/register')}
        >
          <Text style={[styles.text, { color: colors.buttonText }]}>Get Started</Text>
        </Pressable>
      </View>
  );
};

export default Index;

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  container: {
    flex: 1,
    justifyContent: 'space-between',
    paddingBottom: 40,
  },
  carouselContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  carouselItem: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  iconContainer: {
    width: 140,
    height: 140,
    borderRadius: 70,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 30,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  title: {
    fontSize: typography.heading1.fontSize,
    fontWeight: 'bold',
    fontFamily: typography.fontFamily.primary,
    textAlign: 'center',
  },
  paragraph: {
    fontSize: typography.body.fontSize,
    textAlign: 'center',
    fontFamily: typography.fontFamily.primary,
    marginTop: 10,
    paddingHorizontal: 20,
  },
  pagination: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 20,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginHorizontal: 5,
  },
  button: {
    alignSelf: 'center',
    paddingVertical: 15,
    paddingHorizontal: 80,
    borderRadius: 30,
    marginBottom: 20,
  },
  text: {
    fontSize: 20,
    fontWeight: '600',
  },
});
