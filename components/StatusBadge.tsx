import { StyleSheet, Text, View } from "react-native";

import {
  getStatusColor,
  getStatusLabel,
  getStatusLightColor,
} from "../utils/truckUtils";

import { TruckStatus } from "../types/truck";

interface StatusBadgeProps {
  status: TruckStatus;
}

export default function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: getStatusLightColor(status),
        },
      ]}
    >
      <View
        style={[
          styles.dot,
          {
            backgroundColor: getStatusColor(status),
          },
        ]}
      />

      <Text
        style={[
          styles.text,
          {
            color: getStatusColor(status),
          },
        ]}
      >
        {getStatusLabel(status)}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
  },

  dot: {
    width: 7,
    height: 7,
    borderRadius: 7,
    marginRight: 6,
  },

  text: {
    fontSize: 12,
    fontWeight: "700",
  },
});
