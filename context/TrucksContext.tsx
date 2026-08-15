import { createContext, ReactNode, useContext, useState } from "react";

import { initialTrucks } from "../data/data";
import { Truck, TruckStatus } from "../types/truck";

interface TrucksContextType {
  trucks: Truck[];

  addTruck: (truck: Omit<Truck, "id">) => void;

  updateTruck: (id: string, updatedData: Partial<Omit<Truck, "id">>) => void;

  deleteTruck: (id: string) => void;

  changeStatus: (id: string, newStatus: TruckStatus) => void;
}

const TrucksContext = createContext<TrucksContextType | undefined>(undefined);

export function TrucksProvider({ children }: { children: ReactNode }) {
  const [trucks, setTrucks] = useState<Truck[]>(initialTrucks);

  const addTruck = (truck: Omit<Truck, "id">) => {
    const newTruck: Truck = {
      ...truck,
      id: Date.now().toString(),
    };

    setTrucks((current) => [...current, newTruck]);
  };

  const updateTruck = (id: string, updatedData: Partial<Omit<Truck, "id">>) => {
    setTrucks((current) =>
      current.map((truck) =>
        truck.id === id
          ? {
              ...truck,
              ...updatedData,
            }
          : truck,
      ),
    );
  };

  const deleteTruck = (id: string) => {
    setTrucks((current) => current.filter((truck) => truck.id !== id));
  };

  const changeStatus = (id: string, newStatus: TruckStatus) => {
    setTrucks((current) =>
      current.map((truck) =>
        truck.id === id
          ? {
              ...truck,
              status: newStatus,
            }
          : truck,
      ),
    );
  };

  return (
    <TrucksContext.Provider
      value={{
        trucks,
        addTruck,
        updateTruck,
        deleteTruck,
        changeStatus,
      }}
    >
      {children}
    </TrucksContext.Provider>
  );
}

export function useTrucks() {
  const context = useContext(TrucksContext);

  if (!context) {
    throw new Error("useTrucks must be used inside TrucksProvider");
  }

  return context;
}
