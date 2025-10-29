import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Text, View } from "react-native";

type TransactionDetailItemProperties = {
  label: string;
  value: string;
  iconName: keyof typeof MaterialCommunityIcons.glyphMap;
};

export function TransactionDetailItem({
  label,
  value,
  iconName,
}: TransactionDetailItemProperties) {
  return (
    <View className="mb-4 flex-row items-center rounded-3xl border border-slate-900 bg-slate-900/50 px-5 py-4">
      <View className="mr-4 h-12 w-12 items-center justify-center rounded-2xl border border-slate-800 bg-slate-950/40">
        <MaterialCommunityIcons name={iconName} size={22} color="#38bdf8" />
      </View>
      <View className="flex-1">
        <Text className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-500">
          {label}
        </Text>
        <Text className="mt-1 text-base font-semibold text-slate-100">
          {value}
        </Text>
      </View>
    </View>
  );
}
