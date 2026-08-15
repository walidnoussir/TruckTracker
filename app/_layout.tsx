import { Stack } from "expo-router";

import { TrucksProvider } from "../context/TrucksContext";

export default function RootLayout() {
  return (
    <TrucksProvider>
      <Stack
        screenOptions={{
          headerShown: false,
          animation: "slide_from_right",
        }}
      >
        <Stack.Screen name="(tabs)" />

        <Stack.Screen name="truck/add" />

        <Stack.Screen name="truck/[id]" />

        <Stack.Screen name="truck/edit/[id]" />
      </Stack>
    </TrucksProvider>
  );
}
