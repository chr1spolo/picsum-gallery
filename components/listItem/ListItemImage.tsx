import { useTheme } from "@/context/ThemeContext";
import PicsumAPI from "@/services/ApiService";
import { Image as ImageType } from "@/types/Images";
import React, { useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  Animated,
  Dimensions,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const { width } = Dimensions.get("window");
const imageSize = (width - 40) / 3;
const imageHeight = imageSize * 1.50;

interface ListItemImageProps {
  item: ImageType;
  onToggleFavorite: (id: string) => void;
  isFavorite: boolean;
}

const ListItemImage = ({
  item,
  onToggleFavorite,
  isFavorite,
}: ListItemImageProps) => {
  const { colors } = useTheme();
  const [loaded, setLoaded] = useState(true);
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.9)).current;

  useEffect(() => {
    if (loaded) {
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.spring(scaleAnim, {
          toValue: 1,
          friction: 8,
          tension: 40,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [loaded]);

  const imageUrl = PicsumAPI.getThumbnailUrl(item.id, 300, 400);

  return (
    <Animated.View
      style={[
        styles.imageContainer,
        {
          opacity: fadeAnim,
          transform: [{ scale: scaleAnim }],
        },
      ]}
    >
      <View style={[styles.imageWrapper, { backgroundColor: colors.card }]}>
        {!loaded && (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="small" color={colors.primary} />
          </View>
        )}
        <Image
          source={{ uri: imageUrl }}
          style={styles.image}
          onLoad={() => setLoaded(true)}
          resizeMode="cover"
        />

        <TouchableOpacity
          style={[
            styles.favoriteButton,
            { backgroundColor: "rgba(0,0,0,0.5)" },
          ]}
          onPress={() => onToggleFavorite(item.id)}
        >
          <Text style={styles.heartIcon}>{isFavorite ? "❤️" : "🤍"}</Text>
        </TouchableOpacity>

        <View
          style={[styles.authorBadge, { backgroundColor: "rgba(0,0,0,0.6)" }]}
        >
          <Text style={styles.authorText} numberOfLines={1}>
            {item.author}
          </Text>
        </View>
      </View>
    </Animated.View>
  );
};

export default ListItemImage;

const styles = StyleSheet.create({
  imageContainer: {
    width: imageSize,
    height: imageHeight,
    padding: 5,
  },
  imageWrapper: {
    flex: 1,
    borderRadius: 12,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  image: {
    width: "100%",
    height: "100%",
  },
  loadingContainer: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1,
  },
  favoriteButton: {
    position: "absolute",
    top: 8,
    right: 8,
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    zIndex: 2,
  },
  heartIcon: {
    fontSize: 18,
  },
  authorBadge: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    paddingVertical: 6,
    paddingHorizontal: 8,
  },
  authorText: {
    color: "#FFFFFF",
    fontSize: 10,
    fontWeight: "600",
  },
});
