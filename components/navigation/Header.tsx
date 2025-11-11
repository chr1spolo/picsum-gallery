import AntDesign from "@expo/vector-icons/AntDesign";
import Feather from "@expo/vector-icons/Feather";

import { usePathname, useRouter } from "expo-router";
import React from "react";
import { Text, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useTheme } from "@/context/ThemeContext";

const Header = () => {
  const { colors } = useTheme();
  const router = useRouter();
  const path = usePathname();


  return (
    <SafeAreaView
      style={{
        backgroundColor: colors.bgHeader,
        borderBottomWidth: 1,
        borderColor: colors.borderHeader,
        padding: 16,
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
      }}
      edges={["top"]}
    >
      <Text
        style={{
          color: colors.primary,
          fontSize: 20,
          fontWeight: "bold",
          width: "25%",
        }}
      >
        Imaggie
      </Text>

      <TouchableOpacity
        style={{ width: "20%", alignItems: "center" }}
        onPress={() => router.push("/favorites")}
      >
        <AntDesign
          name="heart"
          size={30}
          color={path.includes("favorites") ? colors.primary : "#b5cee5"}
        />
      </TouchableOpacity>

      <TouchableOpacity style={{ width: "20%", alignItems: "center" }}>
        <Feather name="more-horizontal" size={30} color={colors.primary} />
      </TouchableOpacity>
    </SafeAreaView>
  );
};

export default Header;
