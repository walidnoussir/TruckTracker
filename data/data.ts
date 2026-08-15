import { Truck } from "../types/truck";

export const initialTrucks: Truck[] = [
  {
    id: "1",
    plateNumber: "12345-A-6",
    color: "Blanc",
    fuelType: "Diesel",
    mileage: 124500,
    status: "service",
    nextOilChangeMileage: 125000,
  },
  {
    id: "2",
    plateNumber: "67890-B-7",
    color: "Bleu",
    fuelType: "Diesel",
    mileage: 98000,
    status: "stopped",
    nextOilChangeMileage: 100000,
  },
  {
    id: "3",
    plateNumber: "45678-C-8",
    color: "Rouge",
    fuelType: "Essence",
    mileage: 151000,
    status: "maintenance",
    nextOilChangeMileage: 150000,
  },
  {
    id: "4",
    plateNumber: "11223-D-9",
    color: "Gris",
    fuelType: "Hybride",
    mileage: 76000,
    status: "service",
    nextOilChangeMileage: 80000,
  },
  {
    id: "5",
    plateNumber: "33445-E-1",
    color: "Noir",
    fuelType: "Diesel",
    mileage: 210000,
    status: "maintenance",
    nextOilChangeMileage: 215000,
  },
];
