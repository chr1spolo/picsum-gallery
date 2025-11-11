import { Image } from "@/types/Images";
import React, { useCallback, useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from "react-native";

import EmptyImageStateFav from "@/components/listItem/EmptyImageStateFav";
import ListItemImage from "@/components/listItem/ListItemImage";
import { useApp } from "@/context/AppContext";
import { useTheme } from "@/context/ThemeContext";
import PicsumAPI from "@/services/ApiService";

const FavoriteScreen = () => {
  const { colors, isDark } = useTheme();
  const { favorites, addFavorite, images, setImages } = useApp();

  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    initialize();
  }, []);

  const initialize = async () => {
    loadImages(1);
  };

  const loadImages = async (pageNum: number = 1) => {
    if (loading) return;

    setLoading(true);
    const newImages = await PicsumAPI.fetchImages(pageNum, 1000);

    if (pageNum === 1) {
      setImages(newImages);
    } else {
      setImages([...images, ...newImages]);
    }

    setLoading(false);
    setRefreshing(false);
  };

  const handleRefresh = () => {
    setRefreshing(true);
    loadImages(1);
  };

  const toggleFavorite = useCallback((id: string) => {
    addFavorite(id);
  }, []);

  const renderItem = ({ item }: { item: Image }) => (
    <ListItemImage
      item={item}
      onToggleFavorite={toggleFavorite}
      isFavorite={favorites.has(item.id)}
    />
  );

  const renderFooter = () => {
    if (!loading) return null;
    return (
      <View style={styles.footerLoader}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  };

  const filterFavsImages = images.filter((img) => favorites.has(img.id));

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar
        barStyle={isDark ? "light-content" : "dark-content"}
        backgroundColor={colors.borderHeader}
      />
      <Text style={styles.title}>Choose your favorite image</Text>
      {images.length === 0 && !loading ? (
        <EmptyImageStateFav />
      ) : (
        <FlatList
          data={filterFavsImages}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
          numColumns={3}
          contentContainerStyle={styles.grid}
          onEndReachedThreshold={0.5}
          ListFooterComponent={renderFooter}
          refreshing={refreshing}
          onRefresh={handleRefresh}
          showsVerticalScrollIndicator={false}
          initialNumToRender={15}
          maxToRenderPerBatch={15}
          windowSize={10}
          removeClippedSubviews={true}
        />
      )}
    </View>
  );
};

export default FavoriteScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
  },
  footerLoader: {
    paddingVertical: 20,
  },
  grid: {
    padding: 10,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    marginTop: 20,
  },
});
