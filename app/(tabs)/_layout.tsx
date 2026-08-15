import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";

import { colors } from "../../theme/colors";

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={({ route }) => ({
        headerShown: false,

        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textMuted,

        tabBarStyle: {
          height: 70,
          paddingTop: 8,
          paddingBottom: 8,
          backgroundColor: colors.white,
          borderTopWidth: 1,
          borderTopColor: colors.border,
        },

        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: "600",
        },

        tabBarIcon: ({ color, size }) => {
          let icon: keyof typeof Ionicons.glyphMap;

          switch (route.name) {
            case "service":
              icon = "checkmark-circle-outline";
              break;

            case "stopped":
              icon = "pause-circle-outline";
              break;

            case "maintenance":
              icon = "construct-outline";
              break;

            default:
              icon = "ellipse-outline";
          }

          return <Ionicons name={icon} size={size} color={color} />;
        },
      })}
    >
      <Tabs.Screen
        name="service"
        options={{
          title: "En service",
        }}
      />

      <Tabs.Screen
        name="stopped"
        options={{
          title: "À l'arrêt",
        }}
      />

      <Tabs.Screen
        name="maintenance"
        options={{
          title: "Maintenance",
        }}
      />
    </Tabs>
  );
}
