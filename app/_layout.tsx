import { AppProvider } from "@/context/AppContext";
import { ThemeProvider } from "@/context/ThemeContext";
import SafeAreaProviderRoot from "@/providers/SafeAreaProvider";
import { Slot } from "expo-router";

export default function RootLayout() {
  return (
    <SafeAreaProviderRoot>
      <ThemeProvider>
        <AppProvider>
          <Slot />
        </AppProvider>
      </ThemeProvider>
    </SafeAreaProviderRoot>
  );
}
