import { useState } from "react";

import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

import { colors } from "../theme/colors";
import { FuelType, Truck, TruckStatus } from "../types/truck";

interface TruckFormProps {
  initialValues?: Partial<Truck>;

  submitLabel: string;

  onSubmit: (data: Omit<Truck, "id">) => void;
}

export default function TruckForm({
  initialValues,
  submitLabel,
  onSubmit,
}: TruckFormProps) {
  const [plateNumber, setPlateNumber] = useState(
    initialValues?.plateNumber ?? "",
  );

  const [color, setColor] = useState(initialValues?.color ?? "");

  const [fuelType, setFuelType] = useState<FuelType | "">(
    initialValues?.fuelType ?? "",
  );

  const [mileage, setMileage] = useState(
    initialValues?.mileage?.toString() ?? "",
  );

  const [status, setStatus] = useState<TruckStatus>(
    initialValues?.status ?? "service",
  );

  const [nextOilChangeMileage, setNextOilChangeMileage] = useState(
    initialValues?.nextOilChangeMileage?.toString() ?? "",
  );

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};

    const mileageNumber = Number(mileage);

    const oilMileageNumber = Number(nextOilChangeMileage);

    if (!plateNumber.trim()) {
      newErrors.plateNumber = "L'immatriculation est obligatoire.";
    }

    if (!color.trim()) {
      newErrors.color = "La couleur est obligatoire.";
    }

    if (!fuelType) {
      newErrors.fuelType = "Sélectionnez un carburant.";
    }

    if (
      !mileage.trim() ||
      !Number.isFinite(mileageNumber) ||
      mileageNumber < 0
    ) {
      newErrors.mileage = "Entrez un kilométrage valide.";
    }

    if (
      !nextOilChangeMileage.trim() ||
      !Number.isFinite(oilMileageNumber) ||
      oilMileageNumber < 0
    ) {
      newErrors.nextOilChangeMileage = "Entrez un kilométrage valide.";
    }

    if (
      Number.isFinite(mileageNumber) &&
      Number.isFinite(oilMileageNumber) &&
      oilMileageNumber < mileageNumber
    ) {
      newErrors.nextOilChangeMileage =
        "La prochaine vidange doit être supérieure ou égale au kilométrage actuel.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) {
      return;
    }

    onSubmit({
      plateNumber: plateNumber.trim(),
      color: color.trim(),
      fuelType: fuelType as FuelType,
      mileage: Number(mileage),
      status,
      nextOilChangeMileage: Number(nextOilChangeMileage),
    });
  };

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.container}
    >
      <Field
        label="Immatriculation"
        value={plateNumber}
        onChangeText={setPlateNumber}
        placeholder="Ex. 12345-A-6"
        error={errors.plateNumber}
      />

      <Field
        label="Couleur"
        value={color}
        onChangeText={setColor}
        placeholder="Ex. Blanc"
        error={errors.color}
      />

      <View style={styles.field}>
        <Text style={styles.label}>Type de carburant</Text>

        <View style={styles.options}>
          {(["Diesel", "Essence", "Électrique", "Hybride"] as FuelType[]).map(
            (fuel) => (
              <Option
                key={fuel}
                label={fuel}
                selected={fuelType === fuel}
                onPress={() => setFuelType(fuel)}
              />
            ),
          )}
        </View>

        {errors.fuelType && <Text style={styles.error}>{errors.fuelType}</Text>}
      </View>

      <Field
        label="Kilométrage initial"
        value={mileage}
        onChangeText={setMileage}
        placeholder="Ex. 124500"
        keyboardType="numeric"
        error={errors.mileage}
      />

      <View style={styles.field}>
        <Text style={styles.label}>Statut</Text>

        <View style={styles.options}>
          <Option
            label="En service"
            selected={status === "service"}
            onPress={() => setStatus("service")}
          />

          <Option
            label="À l'arrêt"
            selected={status === "stopped"}
            onPress={() => setStatus("stopped")}
          />

          <Option
            label="Maintenance"
            selected={status === "maintenance"}
            onPress={() => setStatus("maintenance")}
          />
        </View>
      </View>

      <Field
        label="Prochaine vidange"
        value={nextOilChangeMileage}
        onChangeText={setNextOilChangeMileage}
        placeholder="Ex. 125000"
        keyboardType="numeric"
        error={errors.nextOilChangeMileage}
      />

      <Pressable onPress={handleSubmit} style={styles.submitButton}>
        <Text style={styles.submitText}>{submitLabel}</Text>
      </Pressable>
    </ScrollView>
  );
}

interface FieldProps {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  placeholder: string;
  error?: string;
  keyboardType?: "default" | "numeric";
}

function Field({
  label,
  value,
  onChangeText,
  placeholder,
  error,
  keyboardType = "default",
}: FieldProps) {
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>

      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.textMuted}
        keyboardType={keyboardType}
        style={[styles.input, error && styles.inputError]}
      />

      {error && <Text style={styles.error}>{error}</Text>}
    </View>
  );
}

interface OptionProps {
  label: string;
  selected: boolean;
  onPress: () => void;
}

function Option({ label, selected, onPress }: OptionProps) {
  return (
    <Pressable
      onPress={onPress}
      style={[styles.option, selected && styles.selectedOption]}
    >
      <Text style={[styles.optionText, selected && styles.selectedOptionText]}>
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    paddingBottom: 40,
  },

  field: {
    marginBottom: 20,
  },

  label: {
    fontSize: 13,
    fontWeight: "700",
    color: colors.text,
    marginBottom: 8,
  },

  input: {
    height: 48,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 9,
    backgroundColor: colors.white,
    paddingHorizontal: 14,
    color: colors.text,
    fontSize: 14,
  },

  inputError: {
    borderColor: colors.maintenance,
  },

  error: {
    marginTop: 5,
    color: colors.maintenance,
    fontSize: 12,
    lineHeight: 17,
  },

  options: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },

  option: {
    paddingHorizontal: 13,
    paddingVertical: 10,
    borderRadius: 9,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.white,
  },

  selectedOption: {
    backgroundColor: colors.primaryLight,
    borderColor: colors.primary,
  },

  optionText: {
    fontSize: 13,
    fontWeight: "600",
    color: colors.textSecondary,
  },

  selectedOptionText: {
    color: colors.primary,
  },

  submitButton: {
    height: 50,
    borderRadius: 9,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 8,
  },

  submitText: {
    color: colors.white,
    fontSize: 14,
    fontWeight: "700",
  },
});
