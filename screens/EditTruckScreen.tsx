import { Pressable, StyleSheet, Text, View } from "react-native";

import { Ionicons } from "@expo/vector-icons";

import TruckForm from "../components/TruckForm";

import { useTrucks } from "../context/TrucksContext";
import { colors } from "../theme/colors";

import { EditTruckProps } from "../navigation/types";

export default function EditTruckScreen({ navigation, route }: EditTruckProps) {
  const { trucks, updateTruck } = useTrucks();

  const truck = trucks.find((item) => item.id === route.params.truckId);

  if (!truck) {
    return (
      <View style={styles.center}>
        <Text>Camion introuvable.</Text>
      </View>
    );
  }

  const handleSubmit = (data: Parameters<typeof updateTruck>[1]) => {
    updateTruck(truck.id, data);

    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Pressable
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        >
          <Ionicons name="chevron-back" size={24} color={colors.text} />
        </Pressable>

        <View>
          <Text style={styles.appName}>TruckTracker</Text>

          <Text style={styles.title}>Modifier le camion</Text>
        </View>
      </View>

      <TruckForm
        initialValues={truck}
        submitLabel="Enregistrer"
        onSubmit={handleSubmit}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 12,
  },

  backButton: {
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 8,
  },

  appName: {
    fontSize: 12,
    color: colors.primary,
    fontWeight: "700",
  },

  title: {
    fontSize: 22,
    fontWeight: "800",
    color: colors.text,
    marginTop: 2,
  },

  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
