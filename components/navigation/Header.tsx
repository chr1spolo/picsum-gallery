import { useTheme } from "@/context/ThemeContext";
import React from "react";
import { Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

interface HeaderProps {
  tabRef?: React.RefObject<any>;
}

const Header = ({ tabRef }: HeaderProps) => {
  const { colors } = useTheme();
  return (
    <SafeAreaView
      style={{
        backgroundColor: colors.bgHeader,
        borderBottomWidth: 1,
        borderColor: colors.borderHeader,
        padding: 16,
      }}
      edges={["top"]}
    >
      <Text>Imaggie</Text>
    </SafeAreaView>
  );
};

export default Header;
