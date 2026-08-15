import { StyleSheet, Text, View } from "react-native";

import { colors } from "../theme/colors";

export default function OilChangeBadge() {
  return (
    <View style={styles.container}>
      <Text style={styles.icon}>!</Text>

      <Text style={styles.text}>Vidange à effectuer</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.maintenanceLight,
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 7,
    alignSelf: "flex-start",
  },

  icon: {
    width: 16,
    height: 16,
    borderRadius: 8,
    textAlign: "center",
    lineHeight: 16,
    backgroundColor: colors.maintenance,
    color: colors.white,
    fontSize: 11,
    fontWeight: "800",
    marginRight: 7,
  },

  text: {
    color: colors.maintenance,
    fontSize: 12,
    fontWeight: "700",
  },
});
