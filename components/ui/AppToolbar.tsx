import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Pressable, Text, View } from "react-native";

type AppToolbarProperties = {
  title: string;
  leftIconName?: keyof typeof MaterialCommunityIcons.glyphMap;
  rightIconName?: keyof typeof MaterialCommunityIcons.glyphMap;
  onPressLeft?: () => void;
  onPressRight?: () => void;
};

export function AppToolbar({
  title,
  leftIconName,
  rightIconName,
  onPressLeft,
  onPressRight,
}: AppToolbarProperties) {
  const actionButtonClassName =
    "h-12 w-12 items-center justify-center rounded-full bg-slate-900/80 border border-slate-800";

  let leftActionElement: JSX.Element | null = null;

  if (leftIconName && onPressLeft) {
    leftActionElement = (
      <Pressable
        className={actionButtonClassName}
        onPress={onPressLeft}
        style={({ pressed }) => {
          if (pressed) {
            return { opacity: 0.75 };
          }

          return { opacity: 1 };
        }}
      >
        <MaterialCommunityIcons name={leftIconName} size={22} color="#cbd5f5" />
      </Pressable>
    );
  }

  if (!leftActionElement) {
    leftActionElement = <View className="h-12 w-12" />;
  }

  let rightActionElement: JSX.Element | null = null;

  if (rightIconName && onPressRight) {
    rightActionElement = (
      <Pressable
        className={actionButtonClassName}
        onPress={onPressRight}
        style={({ pressed }) => {
          if (pressed) {
            return { opacity: 0.75 };
          }

          return { opacity: 1 };
        }}
      >
        <MaterialCommunityIcons
          name={rightIconName}
          size={22}
          color="#34d399"
        />
      </Pressable>
    );
  }

  if (!rightActionElement) {
    rightActionElement = <View className="h-12 w-12" />;
  }

  return (
    <View className="mb-10 flex-row items-center justify-between">
      {leftActionElement}
      <Text className="text-lg font-semibold uppercase tracking-[0.3em] text-slate-100">
        {title}
      </Text>
      {rightActionElement}
    </View>
  );
}
