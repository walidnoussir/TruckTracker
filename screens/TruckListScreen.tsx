import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";

import { router } from "expo-router";

import { useTrucks } from "../context/TrucksContext";
import { colors } from "../theme/colors";
import { TruckStatus } from "../types/truck";

import EmptyState from "../components/EmptyState";
import Header from "../components/Header";
import TruckCard from "../components/TruckCard";

interface TruckListScreenProps {
  status: TruckStatus;
  title: string;
}

export default function TruckListScreen({
  status,
  title,
}: TruckListScreenProps) {
  const { trucks } = useTrucks();

  const filteredTrucks = trucks.filter((truck) => truck.status === status);

  const handleAddTruck = () => {
    router.push("/truck/add" as any);
  };

  const handleTruckPress = (truckId: string) => {
    router.push(`/truck/${truckId}` as any);
  };

  return (
    <View style={styles.container}>
      <Header title={title} />

      <View style={styles.content}>
        <View style={styles.sectionHeader}>
          <View>
            <Text style={styles.count}>{filteredTrucks.length}</Text>

            <Text style={styles.countLabel}>
              camion{filteredTrucks.length !== 1 ? "s" : ""}
            </Text>
          </View>

          <Pressable onPress={handleAddTruck} style={styles.addButton}>
            <Text style={styles.plus}>+</Text>

            <Text style={styles.addText}>Ajouter</Text>
          </Pressable>
        </View>

        <FlatList
          data={filteredTrucks}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={
            filteredTrucks.length === 0 ? styles.emptyList : styles.list
          }
          renderItem={({ item }) => (
            <TruckCard truck={item} onPress={() => handleTruckPress(item.id)} />
          )}
          ListEmptyComponent={
            <EmptyState
              title="Aucun camion"
              description={`Aucun camion n'est actuellement ${title.toLowerCase()}.`}
            />
          }
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },

  content: {
    flex: 1,
    paddingHorizontal: 16,
  },

  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 14,
  },

  count: {
    fontSize: 22,
    fontWeight: "800",
    color: colors.text,
  },

  countLabel: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: -2,
  },

  addButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.primary,
    borderRadius: 9,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },

  plus: {
    color: colors.white,
    fontSize: 20,
    fontWeight: "400",
    marginRight: 5,
    lineHeight: 20,
  },

  addText: {
    color: colors.white,
    fontSize: 13,
    fontWeight: "700",
  },

  list: {
    paddingBottom: 24,
  },

  emptyList: {
    flexGrow: 1,
  },
});
