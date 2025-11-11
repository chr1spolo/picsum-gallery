import Header from "@/components/navigation/Header";
import { useTheme } from "@/context/ThemeContext";
import AntDesign from "@expo/vector-icons/AntDesign";
import FontAwesome5 from "@expo/vector-icons/FontAwesome5";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { BottomTabBarProps } from "@react-navigation/bottom-tabs";
import { Tabs } from "expo-router";
import { useRef } from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const ICON_SIZE = 30;
const ICON_COLOR = "#333";
const FOCUSED_ICON_COLOR = "#15a4fb";

const TabBar = ({ state, descriptors, navigation }: BottomTabBarProps) => {
  return (
    <View style={styles.tabBar}>
      {state.routes.map((route, index) => {
        const { options } = descriptors[route.key];
        const isFocused = state.index === index;

        const onPress = () => {
          const event = navigation.emit({
            type: "tabPress",
            target: route.key,
            canPreventDefault: true,
          });

          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name, {
              screen: route.name,
              params: { logged: true },
            });
          }
        };

        // Interpolated colors
        const iconColor = isFocused ? ICON_COLOR : FOCUSED_ICON_COLOR;

        return (
          <TouchableOpacity
            key={index}
            style={styles.tabButton}
            onPress={onPress}
            activeOpacity={0.7}
          >
            {options.tabBarIcon
              ? options.tabBarIcon({
                  focused: isFocused,
                  color: iconColor,
                  size: ICON_SIZE,
                })
              : null}
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

export default function RootLayout() {
  const tabRef = useRef(null);

  const { colors } = useTheme();

  return (
    <SafeAreaView
      style={{ backgroundColor: colors.background, flex: 1 }}
      edges={["bottom"]}
    >
      <Header tabRef={tabRef} />
      <Tabs
        ref={tabRef}
        screenOptions={{
          headerShown: false,
          animation: "shift",
        }}
        initialRouteName="index"
        tabBar={(props) => <TabBar {...props} />}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: "Gallery",
            tabBarIcon: ({ focused }: { focused: boolean }) => {
              return (
                <AntDesign
                  name="global"
                  size={ICON_SIZE}
                  color={focused ? FOCUSED_ICON_COLOR : ICON_COLOR}
                />
              );
            },
          }}
        />
        <Tabs.Screen
          name="favorites"
          options={{
            title: "Favorites",
            tabBarIcon: ({ focused }: { focused: boolean }) => {
              return (
                <MaterialIcons
                  name="favorite"
                  size={ICON_SIZE}
                  color={focused ? FOCUSED_ICON_COLOR : ICON_COLOR}
                />
              );
            },
          }}
        />
        <Tabs.Screen
          name="search"
          options={{
            title: "Search",
            tabBarIcon: ({ focused }: { focused: boolean }) => {
              return (
                <FontAwesome5
                  name="search"
                  size={ICON_SIZE}
                  color={focused ? FOCUSED_ICON_COLOR : ICON_COLOR}
                />
              );
            },
          }}
        />
      </Tabs>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    flexDirection: "row",
    backgroundColor: "transparent",
    width: "100%",
    height: 60,
    alignItems: "center",
    justifyContent: "space-between",
  },
  tabButton: {
    width: "20%",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 10,
  },
  tabIcon: {
    width: 24,
    height: 24,
  },
});
