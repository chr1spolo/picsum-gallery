import { SafeAreaProvider } from "react-native-safe-area-context";

export default function SafeAreaProviderRoot({
  children,
}: {
  children: React.ReactNode;
}) {
  return <SafeAreaProvider>{children}</SafeAreaProvider>;
}

SafeAreaProviderRoot.displayName = "SafeAreaProviderRoot";
