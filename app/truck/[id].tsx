import { useLocalSearchParams, useRouter } from "expo-router";
import React from "react";

import TruckDetailScreen from "../../screens/TruckDetailScreen";

export default function TruckDetailRoute() {
  const router = useRouter();
  const params = useLocalSearchParams();

  const navigation = {
    goBack: () => router.back(),
    popToTop: () => router.replace("/"),
    navigate: (name: string, p?: any) => {
      if (name === "EditTruck") {
        router.push(`/truck/edit/${p?.truckId}`);
      } else if (typeof name === "string") {
        router.push(`/${name.toLowerCase()}`);
      }
    },
    getParent: () => ({
      navigate: (name: string) => {
        const n = String(name).toLowerCase();
        router.push(`/${n}`);
      },
    }),
  } as any;

  const route = {
    params: { truckId: (params as any).id || (params as any).truckId },
  } as any;

  return <TruckDetailScreen navigation={navigation} route={route} />;
}
