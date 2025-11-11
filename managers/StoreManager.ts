import AsyncStorage from "@react-native-async-storage/async-storage";

const StorageManager = {
  favorites: new Set<string>(),
  imageCache: new Map<string, string>(),

  async loadFavorites(): Promise<void> {
    try {
      const stored = await AsyncStorage.getItem("favorites");
      this.favorites = stored ? new Set(JSON.parse(stored)) : new Set();
    } catch (e) {
      console.error("Error loading favorites:", e);
    }
  },

  async saveFavorites(): Promise<void> {
    try {
      await AsyncStorage.setItem(
        "favorites",
        JSON.stringify([...this.favorites])
      );
    } catch (e) {
      console.error("Error saving favorites:", e);
    }
  },

  async toggleFavorite(id: string): Promise<void> {
    if (this.favorites.has(id)) {
      this.favorites.delete(id);
    } else {
      this.favorites.add(id);
    }
    this.saveFavorites();
  },

  isFavorite(id: string): boolean {
    return this.favorites.has(id);
  },

  getFavorites(): string[] {
    return [...this.favorites];
  },

  cacheImage(id: string, uri: string): void {
    this.imageCache.set(id, uri);
  },

  getCachedImage(id: string): string | undefined {
    return this.imageCache.get(id);
  },
};

export default StorageManager;
