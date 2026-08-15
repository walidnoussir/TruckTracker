import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

import { Ionicons } from "@expo/vector-icons";

import MaintenanceStack from "./MaintenanceStack";
import ServiceStack from "./ServiceStack";
import StoppedStack from "./StoppedStack";

import { colors } from "../theme/colors";
import { TabParamList } from "./types";

const Tab = createBottomTabNavigator<TabParamList>();

export default function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,

        tabBarActiveTintColor: colors.primary,

        tabBarInactiveTintColor: colors.textMuted,

        tabBarStyle: {
          height: 70,
          paddingTop: 8,
          paddingBottom: 8,
          backgroundColor: colors.white,
          borderTopColor: colors.border,
        },

        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: "600",
        },

        tabBarIcon: ({ color, size }) => {
          let icon: keyof typeof Ionicons.glyphMap;

          if (route.name === "Service") {
            icon = "checkmark-circle-outline";
          } else if (route.name === "Stopped") {
            icon = "pause-circle-outline";
          } else {
            icon = "construct-outline";
          }

          return <Ionicons name={icon} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen
        name="Service"
        component={ServiceStack}
        options={{
          title: "En service",
        }}
      />

      <Tab.Screen
        name="Stopped"
        component={StoppedStack}
        options={{
          title: "À l'arrêt",
        }}
      />

      <Tab.Screen
        name="Maintenance"
        component={MaintenanceStack}
        options={{
          title: "Maintenance",
        }}
      />
    </Tab.Navigator>
  );
}
