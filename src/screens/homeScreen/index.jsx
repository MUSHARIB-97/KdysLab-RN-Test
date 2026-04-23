import React, { useRef, useState, useCallback } from 'react';
import {
  View,
  FlatList,
  Image,
  Dimensions,
  Text,
  TouchableOpacity,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import MainLayout from './../../layout/MainLayout';
import { IMAGES } from '../../assets/images/images';
import styles, { ITEM_WIDTH, SPACING } from './styles';
import { categories, PRODUCTS } from '../../constants/data';
import ItemCard from '../../components/ItemCard';
import { COLORS } from '../../assets/colors';

const { width } = Dimensions.get('window');

const Banner = () => {
  const data = [
    { id: 1, image: IMAGES.d1 },
    { id: 2, image: IMAGES.d2 },
    { id: 3, image: IMAGES.d3 },
    { id: 4, image: IMAGES.d2 },
  ];
  const flatListRef = useRef(null);
  const [index, setIndex] = useState(0);

  const onViewableItemsChanged = useRef(({ viewableItems }) => {
    if (viewableItems.length > 0) {
      setIndex(viewableItems[0].index);
    }
  }).current;
  return (
    <View style={styles.sliderWrapper}>
      <FlatList
        ref={flatListRef}
        data={data}
        horizontal
        showsHorizontalScrollIndicator={false}
        snapToInterval={ITEM_WIDTH + SPACING}
        decelerationRate="fast"
        contentContainerStyle={{
          paddingHorizontal: (width - ITEM_WIDTH) / 2,
        }}
        keyExtractor={item => String(item.id)}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={{ viewAreaCoveragePercentThreshold: 50 }}
        initialNumToRender={3}
        maxToRenderPerBatch={5}
        windowSize={5}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image source={item.image} style={styles.image} />
          </View>
        )}
      />

      {/* Pagination */}
      <View style={styles.pagination}>
        {data.map((_, i) => (
          <View
            key={i}
            style={[
              styles.dot,
              {
                opacity: i === index ? 1 : 0.3,
                transform: [{ scale: i === index ? 1.2 : 1 }],
              },
            ]}
          />
        ))}
      </View>
    </View>
  );
};

const Catgories = () => {
  const renderCategory = useCallback(({ item }) => {
    return (
      <TouchableOpacity style={styles.CatCard}>
        <Image source={item.img} style={styles.CatCardImage} />
        <LinearGradient
          colors={['#004B45', '#007F77']}
          style={styles.catGradient}
        >
          <Text style={styles.CatCardText}>{item.title}</Text>
        </LinearGradient>
      </TouchableOpacity>
    );
  }, []);
  return (
    <View style={styles.categoryWrapper}>
      <LinearGradient
        colors={['#004B45', '#007F77']}
        style={styles.categoryContainer}
      >
        <Text style={styles.categoryText}>Top Categories</Text>
      </LinearGradient>

      <View style={styles.categoryList}>
        <FlatList
          data={categories}
          renderItem={renderCategory}
          keyExtractor={item => String(item.id)}
          horizontal
          showsHorizontalScrollIndicator={false}
        />
      </View>
    </View>
  );
};

const ExclusiveDeals = () => {
  return (
    <View style={[styles.exclusiveWrapper, { marginTop: 15 }]}>
      <LinearGradient
        colors={['#004B45', '#007F77']}
        style={styles.categoryContainer}
      >
        <Text style={styles.categoryText}>
          Online Exclusive Deals upto 60% Off
        </Text>
      </LinearGradient>

      <View style={styles.exclusiveList}>
        <FlatList
          data={PRODUCTS}
          keyExtractor={item => String(item.id)}
          horizontal
          showsHorizontalScrollIndicator={false}
          renderItem={({ item }) => (
            <ItemCard
              image={item.image}
              title={item.title}
              price={item.price}
              rating={item.rating}
              discount={item.discount}
              category={item.category}
              color={item.color}
              tags={item.tags}
              onPress={() => console.log('Open', item.id)}
              onAddToCart={() => console.log('Cart', item.id)}
              onFavorite={() => console.log('Fav', item.id)}
            />
          )}
        />
      </View>
    </View>
  );
};

const Home = () => {
  return (
    <MainLayout>
      <View style={styles.container}>
        <Banner />
        <Catgories />
        <View style={styles.bottomBannerWrapper}>
          <Image source={IMAGES.banner} style={styles.bottomBanner} />
        </View>
        <ExclusiveDeals />
      </View>
    </MainLayout>
  );
};

export default Home;
