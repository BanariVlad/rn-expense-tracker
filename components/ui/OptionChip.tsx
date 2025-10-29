import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Pressable, Text } from "react-native";

type OptionChipProperties = {
  label: string;
  isActive: boolean;
  onPress: () => void;
  iconName?: keyof typeof MaterialCommunityIcons.glyphMap;
};

export function OptionChip({
  label,
  isActive,
  onPress,
  iconName,
}: OptionChipProperties) {
  const baseClasses =
    "flex-row items-center rounded-full border px-5 py-2.5 mr-3 mb-3";

  let containerClassName = `${baseClasses} border-slate-700 bg-slate-900/60`;

  let textClassName = "text-slate-300";

  let iconColor = "#cbd5f5";

  if (isActive) {
    containerClassName = `${baseClasses} border-emerald-500 bg-emerald-500/20`;

    textClassName = "text-emerald-200";

    iconColor = "#6ee7b7";
  }

  let iconElement = null;

  if (iconName) {
    iconElement = (
      <MaterialCommunityIcons
        name={iconName}
        size={18}
        color={iconColor}
        style={{ marginRight: 8 }}
      />
    );
  }

  return (
    <Pressable
      className={containerClassName}
      onPress={onPress}
      style={({ pressed }) => {
        if (pressed) {
          return { opacity: 0.8 };
        }

        return { opacity: 1 };
      }}
    >
      {iconElement}
      <Text className={`text-sm font-semibold ${textClassName}`}>{label}</Text>
    </Pressable>
  );
}
