import { colors } from "../theme/colors";
import { TruckStatus } from "../types/truck";

export function isOilChangeDue(mileage: number, nextOilChangeMileage: number) {
  return mileage >= nextOilChangeMileage;
}

export function getStatusLabel(status: TruckStatus) {
  switch (status) {
    case "service":
      return "En service";

    case "stopped":
      return "À l'arrêt";

    case "maintenance":
      return "En maintenance";
  }
}

export function getStatusColor(status: TruckStatus) {
  switch (status) {
    case "service":
      return colors.service;

    case "stopped":
      return colors.stopped;

    case "maintenance":
      return colors.maintenance;
  }
}

export function getStatusLightColor(status: TruckStatus) {
  switch (status) {
    case "service":
      return colors.serviceLight;

    case "stopped":
      return colors.stoppedLight;

    case "maintenance":
      return colors.maintenanceLight;
  }
}
