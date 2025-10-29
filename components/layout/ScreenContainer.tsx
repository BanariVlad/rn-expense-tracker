import { ReactNode } from "react";
import { View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type ScreenContainerProperties = {
  children: ReactNode;
};

export function ScreenContainer({ children }: ScreenContainerProperties) {
  return (
    <SafeAreaView className="flex-1 bg-slate-950">
      <View className="flex-1 px-6 py-8">{children}</View>
    </SafeAreaView>
  );
}
