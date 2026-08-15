import type { BottomTabScreenProps } from "@react-navigation/bottom-tabs";

import type { CompositeScreenProps } from "@react-navigation/native";

import type { NativeStackScreenProps } from "@react-navigation/native-stack";

export type StackParamList = {
  TruckList: undefined;

  TruckDetail: {
    truckId: string;
  };

  AddTruck: undefined;

  EditTruck: {
    truckId: string;
  };
};

export type TabParamList = {
  Service: undefined;
  Stopped: undefined;
  Maintenance: undefined;
};

export type TruckListProps = CompositeScreenProps<
  NativeStackScreenProps<StackParamList, "TruckList">,
  BottomTabScreenProps<TabParamList>
>;

export type TruckDetailProps = CompositeScreenProps<
  NativeStackScreenProps<StackParamList, "TruckDetail">,
  BottomTabScreenProps<TabParamList>
>;

export type AddTruckProps = CompositeScreenProps<
  NativeStackScreenProps<StackParamList, "AddTruck">,
  BottomTabScreenProps<TabParamList>
>;

export type EditTruckProps = CompositeScreenProps<
  NativeStackScreenProps<StackParamList, "EditTruck">,
  BottomTabScreenProps<TabParamList>
>;
