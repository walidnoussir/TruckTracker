import { useLocalSearchParams, useRouter } from "expo-router";
import React from "react";

import EditTruckScreen from "../../../screens/EditTruckScreen";

export default function EditTruckRoute() {
  const router = useRouter();
  const params = useLocalSearchParams();

  const navigation = {
    goBack: () => router.back(),
  } as any;

  const route = {
    params: { truckId: (params as any).id || (params as any).truckId },
  } as any;

  return <EditTruckScreen navigation={navigation} route={route} />;
}
