import { useRouter } from "expo-router";
import React from "react";

import AddTruckScreen from "../../screens/AddTruckScreen";

export default function AddTruckRoute() {
  const router = useRouter();

  const navigation = {
    goBack: () => router.back(),
  } as any;

  const route = { params: {} } as any;

  return <AddTruckScreen navigation={navigation} route={route} />;
}
