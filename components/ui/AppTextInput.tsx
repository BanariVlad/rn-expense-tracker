import { MaterialCommunityIcons } from "@expo/vector-icons";
import {
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  View,
} from "react-native";

type AppTextInputProperties = TextInputProps & {
  label: string;
  iconName?: keyof typeof MaterialCommunityIcons.glyphMap;
};

export function AppTextInput({
  label,
  iconName,
  placeholder,
  value,
  onChangeText,
  secureTextEntry,
  autoCapitalize = "none",
  keyboardType = "default",
  ...restProperties
}: AppTextInputProperties) {
  let iconElement = null;

  if (iconName) {
    iconElement = (
      <MaterialCommunityIcons
        name={iconName}
        size={20}
        color="#9ca3af"
        style={{ marginRight: 12 }}
      />
    );
  }

  return (
    <View className="mb-5">
      <Text className="mb-2 pl-1 text-sm font-semibold uppercase tracking-wide text-slate-400">
        {label}
      </Text>
      <View className="h-14 flex-row items-center rounded-2xl border border-slate-800 bg-slate-900/70 px-5">
        {iconElement}
        <TextInput
          className="flex-1 py-0 text-base leading-[16px] text-slate-100"
          placeholder={placeholder}
          placeholderTextColor="#64748b"
          value={value}
          onChangeText={onChangeText}
          secureTextEntry={secureTextEntry}
          autoCapitalize={autoCapitalize}
          keyboardType={keyboardType}
          textAlignVertical="center"
          style={textInputStyles.field}
          {...restProperties}
        />
      </View>
    </View>
  );
}

const textInputStyles = StyleSheet.create({
  field: {
    paddingVertical: 0,
    includeFontPadding: false,
  },
});
