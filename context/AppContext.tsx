import StorageManager from "@/managers/StoreManager";
import { Image } from "@/types/Images";
import React, { createContext, useContext, useEffect, useState } from "react";

interface AppContextType {
  favorites: Set<string>;
  images: Image[];
  addFavorite: (id: string) => void;
  removeFavorite: (id: string) => void;
  setImages: (images: Image[]) => void;
}

const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [favorites, setFavorites] = useState<Set<string>>(new Set());
  const [images, setImagesState] = useState<Image[]>([]);

  useEffect(() => {
    loadFavorites();
  }, []);

  const loadFavorites = async () => {
    try {
      await StorageManager.loadFavorites();
      const savedFavorites = StorageManager.getFavorites();
      setFavorites(new Set(savedFavorites));
    } catch (error) {
      console.error("Error loading favorites:", error);
    }
  };

  const addFavorite = async (id: string) => {
    await StorageManager.toggleFavorite(id);
    setFavorites(new Set(StorageManager.getFavorites()));
  };

  const removeFavorite = async (id: string) => {
    await StorageManager.toggleFavorite(id);
    setFavorites(new Set(StorageManager.getFavorites()));
  };

  const setImages = (images: Image[]) => {
    setImagesState(images);
  };

  return (
    <AppContext.Provider
      value={{ favorites, images, addFavorite, removeFavorite, setImages }}
    >
      {children}
    </AppContext.Provider>
  );
}


export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within AppProvider");
  }
  return context;
};
