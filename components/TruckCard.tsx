import { Pressable, StyleSheet, Text, View } from "react-native";

import { colors } from "../theme/colors";
import { Truck } from "../types/truck";
import { isOilChangeDue } from "../utils/truckUtils";

import OilChangeBadge from "./OilChangeBadge";
import StatusBadge from "./StatusBadge";

interface TruckCardProps {
  truck: Truck;
  onPress: () => void;
}

export default function TruckCard({ truck, onPress }: TruckCardProps) {
  const oilChangeDue = isOilChangeDue(
    truck.mileage,
    truck.nextOilChangeMileage,
  );

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      <View style={styles.topRow}>
        <View>
          <Text style={styles.plate}>{truck.plateNumber}</Text>

          <View style={styles.colorRow}>
            <View
              style={[
                styles.colorDot,
                {
                  backgroundColor: truck.color.toLowerCase(),
                },
              ]}
            />

            <Text style={styles.colorText}>{truck.color}</Text>
          </View>
        </View>

        <StatusBadge status={truck.status} />
      </View>

      <View style={styles.divider} />

      <View style={styles.metrics}>
        <View style={styles.metric}>
          <Text style={styles.label}>CARBURANT</Text>

          <Text style={styles.value}>{truck.fuelType}</Text>
        </View>

        <View style={styles.metric}>
          <Text style={styles.label}>KILOMÉTRAGE</Text>

          <Text style={styles.value}>
            {truck.mileage.toLocaleString("fr-FR")} km
          </Text>
        </View>
      </View>

      <View style={styles.oilSection}>
        <View>
          <Text style={styles.label}>PROCHAINE VIDANGE</Text>

          <Text style={styles.value}>
            {truck.nextOilChangeMileage.toLocaleString("fr-FR")} km
          </Text>
        </View>

        {oilChangeDue && <OilChangeBadge />}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,

    borderWidth: 1,
    borderColor: colors.border,

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.04,
    shadowRadius: 8,

    elevation: 2,
  },

  pressed: {
    opacity: 0.8,
    transform: [{ scale: 0.99 }],
  },

  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },

  plate: {
    fontSize: 18,
    fontWeight: "800",
    color: colors.text,
    letterSpacing: 0.5,
  },

  colorRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 8,
  },

  colorDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: 7,
    borderWidth: 1,
    borderColor: colors.border,
  },

  colorText: {
    fontSize: 13,
    color: colors.textSecondary,
  },

  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: 14,
  },

  metrics: {
    flexDirection: "row",
    gap: 30,
  },

  metric: {
    flex: 1,
  },

  label: {
    fontSize: 10,
    fontWeight: "700",
    color: colors.textMuted,
    letterSpacing: 0.7,
    marginBottom: 5,
  },

  value: {
    fontSize: 14,
    fontWeight: "700",
    color: colors.text,
  },

  oilSection: {
    marginTop: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
    gap: 10,
  },
});
