import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Pressable, Text, View } from "react-native";

import { Transaction } from "@/types/transaction";
import { formatSignedAmount, formatTransactionDate } from "@/utils/formatters";

type TransactionListItemProperties = {
  transaction: Transaction;
  onPress: () => void;
};

function resolveTransactionIcon(
  transactionType: Transaction["transactionType"]
): {
  iconName: keyof typeof MaterialCommunityIcons.glyphMap;
  iconBackgroundClassName: string;
  iconColor: string;
} {
  let iconName: keyof typeof MaterialCommunityIcons.glyphMap = "wallet";

  let iconBackgroundClassName = "bg-slate-900 border-slate-800";

  let iconColor = "#cbd5f5";

  if (transactionType === "Credit") {
    iconName = "arrow-down-bold-circle";

    iconBackgroundClassName = "bg-emerald-500/20 border-emerald-400/30";

    iconColor = "#6ee7b7";
  }

  if (transactionType === "Debit") {
    iconName = "arrow-up-bold-circle";

    iconBackgroundClassName = "bg-rose-500/20 border-rose-400/30";

    iconColor = "#fb7185";
  }

  if (transactionType === "Refund") {
    iconName = "repeat-variant";

    iconBackgroundClassName = "bg-sky-500/20 border-sky-400/30";

    iconColor = "#7dd3fc";
  }

  return { iconName, iconBackgroundClassName, iconColor };
}

export function TransactionListItem({
  transaction,
  onPress,
}: TransactionListItemProperties) {
  const formattedDate = formatTransactionDate(transaction.date);

  const formattedAmount = formatSignedAmount(
    transaction.amount,
    transaction.transactionType
  );

  const displayProperties = resolveTransactionIcon(transaction.transactionType);

  const containerClassName =
    "mb-4 rounded-3xl border border-slate-900 bg-slate-900/60 px-5 py-4";

  return (
    <Pressable
      className={containerClassName}
      onPress={onPress}
      style={({ pressed }) => {
        if (pressed) {
          return { opacity: 0.85 };
        }

        return { opacity: 1 };
      }}
    >
      <View className="flex-row items-center justify-between">
        <View className="flex-row items-center">
          <View
            className={`mr-4 h-12 w-12 items-center justify-center rounded-full border ${displayProperties.iconBackgroundClassName}`}
          >
            <MaterialCommunityIcons
              name={displayProperties.iconName}
              size={24}
              color={displayProperties.iconColor}
            />
          </View>
          <View>
            <Text className="text-base font-semibold text-slate-100">
              {transaction.description}
            </Text>
            <View className="mt-1 flex-row items-center">
              <Text className="mr-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
                {formattedDate}
              </Text>
              <Text className="text-xs font-semibold uppercase tracking-wide text-slate-600">
                {transaction.location}
              </Text>
            </View>
          </View>
        </View>
        <View className="items-end">
          <Text className="text-lg font-semibold text-emerald-300">
            {formattedAmount}
          </Text>
          <Text className="mt-1 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
            {transaction.category}
          </Text>
        </View>
      </View>
    </Pressable>
  );
}
