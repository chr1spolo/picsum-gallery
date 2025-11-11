import React, { useCallback, useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from "react-native";

import EmptyImageState from "@/components/listItem/EmptyImageState";
import ListItemImage from "@/components/listItem/ListItemImage";
import { useApp } from "@/context/AppContext";
import { useTheme } from "@/context/ThemeContext";
import PicsumAPI from "@/services/ApiService";
import { Image } from "@/types/Images";

const HomeScreen = () => {
  const { colors, isDark } = useTheme();
  const { favorites, addFavorite, images, setImages } = useApp();

  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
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
    const newImages = await PicsumAPI.fetchImages(pageNum, 30);

    if (pageNum === 1) {
      setImages(newImages);
    } else {
      setImages([...images, ...newImages]);
    }

    setLoading(false);
    setRefreshing(false);
  };

  const handleLoadMore = () => {
    if (images.length === 0) return;

    const nextPage = page + 1;
    setPage(nextPage);
    loadImages(nextPage);
  };

  const handleRefresh = () => {
    setRefreshing(true);
    setPage(1);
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

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar
        barStyle={isDark ? "light-content" : "dark-content"}
        backgroundColor={colors.borderHeader}
      />
      <Text style={styles.title}>Choose your favorite image</Text>
      {images.length === 0 && !loading ? (
        <EmptyImageState />
      ) : (
        <FlatList
          data={images}
          renderItem={renderItem}
          keyExtractor={(item) => item.url}
          numColumns={3}
          contentContainerStyle={styles.grid}
          onEndReached={handleLoadMore}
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

export default HomeScreen;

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
