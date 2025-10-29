import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Pressable, Text } from "react-native";

type AppButtonVariant = "primary" | "secondary" | "ghost";

type AppButtonProperties = {
  label: string;
  onPress: () => void;
  variant?: AppButtonVariant;
  iconName?: keyof typeof MaterialCommunityIcons.glyphMap;
  iconPosition?: "left" | "right";
  disabled?: boolean;
};

export function AppButton({
  label,
  onPress,
  variant = "primary",
  iconName,
  iconPosition = "left",
  disabled = false,
}: AppButtonProperties) {
  const baseClasses =
    "flex-row items-center justify-center rounded-2xl px-6 py-4";

  let backgroundClassName = "bg-emerald-500";

  let textColorClassName = "text-slate-950";

  let iconColor = "#0f172a";

  if (variant === "secondary") {
    backgroundClassName = "bg-slate-800";

    textColorClassName = "text-emerald-200";

    iconColor = "#a7f3d0";
  }

  if (variant === "ghost") {
    backgroundClassName = "bg-transparent";

    textColorClassName = "text-emerald-300";

    iconColor = "#6ee7b7";
  }

  let stateClassName = "";

  if (disabled) {
    backgroundClassName = "bg-slate-800";

    textColorClassName = "text-slate-500";

    iconColor = "#64748b";

    stateClassName = "opacity-60";
  }

  const buttonClassName = [baseClasses, backgroundClassName, stateClassName]
    .filter((classNameItem) => classNameItem.length > 0)
    .join(" ");

  let iconElement = null;

  if (iconName) {
    iconElement = (
      <MaterialCommunityIcons
        name={iconName}
        size={20}
        color={iconColor}
        style={
          iconPosition === "right" ? { marginLeft: 12 } : { marginRight: 12 }
        }
      />
    );
  }

  let content = (
    <Text className={`text-base font-semibold ${textColorClassName}`}>
      {label}
    </Text>
  );

  if (iconElement && iconPosition === "left") {
    content = (
      <>
        {iconElement}
        <Text className={`text-base font-semibold ${textColorClassName}`}>
          {label}
        </Text>
      </>
    );
  }

  if (iconElement && iconPosition === "right") {
    content = (
      <>
        <Text className={`text-base font-semibold ${textColorClassName}`}>
          {label}
        </Text>
        {iconElement}
      </>
    );
  }

  return (
    <Pressable
      className={buttonClassName}
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => {
        if (pressed) {
          return { opacity: 0.85 };
        }

        return { opacity: 1 };
      }}
    >
      {content}
    </Pressable>
  );
}
