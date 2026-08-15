import { createNativeStackNavigator } from "@react-navigation/native-stack";

import TruckListScreen from "../screens/TruckListScreen";

import AddTruckScreen from "../screens/AddTruckScreen";
import EditTruckScreen from "../screens/EditTruckScreen";
import TruckDetailScreen from "../screens/TruckDetailScreen";
import { StackParamList } from "./types";

const Stack = createNativeStackNavigator<StackParamList>();

export default function ServiceStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="TruckList">
        {(props) => (
          <TruckListScreen {...props} status="service" title="En service" />
        )}
      </Stack.Screen>

      <Stack.Screen name="TruckDetail" component={TruckDetailScreen} />

      <Stack.Screen name="AddTruck" component={AddTruckScreen} />

      <Stack.Screen name="EditTruck" component={EditTruckScreen} />
    </Stack.Navigator>
  );
}
