import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";

import { useTrucks } from "../context/TrucksContext";
import { colors } from "../theme/colors";
import { TruckStatus } from "../types/truck";

import {
  getStatusColor,
  getStatusLabel,
  isOilChangeDue,
} from "../utils/truckUtils";

import OilChangeBadge from "../components/OilChangeBadge";
import StatusBadge from "../components/StatusBadge";

import { TruckDetailProps } from "../navigation/types";

export default function TruckDetailScreen({
  navigation,
  route,
}: TruckDetailProps) {
  const { trucks, deleteTruck, changeStatus } = useTrucks();

  const truck = trucks.find((item) => item.id === route.params.truckId);

  if (!truck) {
    return (
      <View style={styles.notFound}>
        <Text style={styles.notFoundTitle}>Camion introuvable</Text>

        <Pressable onPress={() => navigation.goBack()}>
          <Text style={styles.backText}>Retour</Text>
        </Pressable>
      </View>
    );
  }

  const oilChangeDue = isOilChangeDue(
    truck.mileage,
    truck.nextOilChangeMileage,
  );

  const handleDelete = () => {
    Alert.alert(
      "Supprimer le camion ?",
      "Êtes-vous sûr de vouloir supprimer ce camion ?",
      [
        {
          text: "Annuler",
          style: "cancel",
        },
        {
          text: "Supprimer",
          style: "destructive",
          onPress: () => {
            deleteTruck(truck.id);
            navigation.goBack();
          },
        },
      ],
    );
  };

  const handleStatusChange = (status: TruckStatus) => {
    if (status === truck.status) {
      return;
    }

    changeStatus(truck.id, status);

    navigation.popToTop();

    if (status === "service") {
      navigation.getParent()?.navigate("Service");
    } else if (status === "stopped") {
      navigation.getParent()?.navigate("Stopped");
    } else {
      navigation.getParent()?.navigate("Maintenance");
    }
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

        <Text style={styles.headerTitle}>Détail du camion</Text>

        <View style={styles.headerSpacer} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <View style={styles.heroCard}>
          <View style={styles.heroTop}>
            <View>
              <Text style={styles.plate}>{truck.plateNumber}</Text>

              <Text style={styles.subtitle}>Informations du véhicule</Text>
            </View>

            <StatusBadge status={truck.status} />
          </View>
        </View>

        {oilChangeDue && <OilChangeBadge />}

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Informations</Text>

          <View style={styles.infoCard}>
            <InfoRow label="Couleur" value={truck.color} />

            <InfoRow label="Carburant" value={truck.fuelType} />

            <InfoRow
              label="Kilométrage"
              value={`${truck.mileage.toLocaleString("fr-FR")} km`}
            />

            <InfoRow
              label="Prochaine vidange"
              value={`${truck.nextOilChangeMileage.toLocaleString("fr-FR")} km`}
              last
            />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Changer le statut</Text>

          <View style={styles.statusOptions}>
            <StatusOption
              status="service"
              current={truck.status}
              onPress={() => handleStatusChange("service")}
            />

            <StatusOption
              status="stopped"
              current={truck.status}
              onPress={() => handleStatusChange("stopped")}
            />

            <StatusOption
              status="maintenance"
              current={truck.status}
              onPress={() => handleStatusChange("maintenance")}
            />
          </View>
        </View>

        <View style={styles.actions}>
          <Pressable
            onPress={() =>
              navigation.navigate("EditTruck", {
                truckId: truck.id,
              })
            }
            style={styles.editButton}
          >
            <Text style={styles.editText}>Modifier</Text>
          </Pressable>

          <Pressable onPress={handleDelete} style={styles.deleteButton}>
            <Text style={styles.deleteText}>Supprimer</Text>
          </Pressable>
        </View>
      </ScrollView>
    </View>
  );
}

interface InfoRowProps {
  label: string;
  value: string;
  last?: boolean;
}

function InfoRow({ label, value, last }: InfoRowProps) {
  return (
    <View style={[styles.infoRow, !last && styles.infoBorder]}>
      <Text style={styles.infoLabel}>{label}</Text>

      <Text style={styles.infoValue}>{value}</Text>
    </View>
  );
}

interface StatusOptionProps {
  status: TruckStatus;
  current: TruckStatus;
  onPress: () => void;
}

function StatusOption({ status, current, onPress }: StatusOptionProps) {
  const selected = status === current;

  return (
    <Pressable
      onPress={onPress}
      style={[
        styles.statusOption,
        selected && {
          borderColor: getStatusColor(status),
          backgroundColor:
            status === "service"
              ? colors.serviceLight
              : status === "stopped"
                ? colors.stoppedLight
                : colors.maintenanceLight,
        },
      ]}
    >
      <View
        style={[
          styles.statusCircle,
          {
            backgroundColor: getStatusColor(status),
          },
        ]}
      />

      <Text
        style={[
          styles.statusOptionText,
          selected && {
            color: getStatusColor(status),
          },
        ]}
      >
        {getStatusLabel(status)}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },

  header: {
    height: 64,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    backgroundColor: colors.background,
  },

  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },

  headerTitle: {
    flex: 1,
    textAlign: "center",
    fontSize: 17,
    fontWeight: "800",
    color: colors.text,
  },

  headerSpacer: {
    width: 40,
  },

  content: {
    padding: 16,
    paddingBottom: 40,
  },

  heroCard: {
    backgroundColor: colors.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 20,
    marginBottom: 14,
  },

  heroTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },

  plate: {
    fontSize: 24,
    fontWeight: "900",
    color: colors.text,
    letterSpacing: 0.7,
  },

  subtitle: {
    color: colors.textSecondary,
    fontSize: 13,
    marginTop: 5,
  },

  section: {
    marginTop: 24,
  },

  sectionTitle: {
    fontSize: 17,
    fontWeight: "800",
    color: colors.text,
    marginBottom: 10,
  },

  infoCard: {
    backgroundColor: colors.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 16,
  },

  infoRow: {
    minHeight: 56,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  infoBorder: {
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },

  infoLabel: {
    fontSize: 13,
    color: colors.textSecondary,
  },

  infoValue: {
    fontSize: 14,
    fontWeight: "700",
    color: colors.text,
  },

  statusOptions: {
    gap: 8,
  },

  statusOption: {
    minHeight: 52,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    backgroundColor: colors.white,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
  },

  statusCircle: {
    width: 9,
    height: 9,
    borderRadius: 9,
    marginRight: 10,
  },

  statusOptionText: {
    fontSize: 14,
    fontWeight: "600",
    color: colors.textSecondary,
  },

  actions: {
    marginTop: 28,
    gap: 10,
  },

  editButton: {
    height: 50,
    backgroundColor: colors.primary,
    borderRadius: 9,
    alignItems: "center",
    justifyContent: "center",
  },

  editText: {
    color: colors.white,
    fontSize: 14,
    fontWeight: "700",
  },

  deleteButton: {
    height: 50,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.maintenance,
    borderRadius: 9,
    alignItems: "center",
    justifyContent: "center",
  },

  deleteText: {
    color: colors.maintenance,
    fontSize: 14,
    fontWeight: "700",
  },

  notFound: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.background,
  },

  notFoundTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: colors.text,
  },

  backText: {
    color: colors.primary,
    fontWeight: "700",
    marginTop: 10,
  },
});
