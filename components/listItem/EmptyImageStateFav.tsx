import { useTheme } from "@/context/ThemeContext";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

const EmptyImageStateFav = () => {
  const { colors } = useTheme();

  return (
    <View style={styles.emptyContainer}>
      <Text style={[styles.emptyIcon]}>💔</Text>
      <Text style={[styles.emptyTitle, { color: colors.text }]}>
        No Favorites Found
      </Text>
      <Text style={[styles.emptySubtitle, { color: colors.textSecondary }]}>
        You haven&apos;t added any images to your favorites yet. Start exploring and add some!
      </Text>
    </View>
  );
};

export default EmptyImageStateFav;

const styles = StyleSheet.create({
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 40,
  },
  emptyIcon: {
    fontSize: 80,
    marginBottom: 20,
  },
  emptyTitle: {
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 16,
    textAlign: "center",
  },
});
