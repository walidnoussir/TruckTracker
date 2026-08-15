import { StyleSheet, Text, View } from "react-native";

import { colors } from "../theme/colors";

interface HeaderProps {
  title: string;
  showBack?: boolean;
}

export default function Header({ title }: HeaderProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.appName}>TruckTracker</Text>

      <Text style={styles.title}>{title}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 18,
    backgroundColor: colors.background,
  },

  appName: {
    fontSize: 13,
    fontWeight: "700",
    color: colors.primary,
    marginBottom: 4,
    letterSpacing: 0.4,
  },

  title: {
    fontSize: 24,
    fontWeight: "800",
    color: colors.text,
  },
});
