import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useMemo } from "react";
import { ScrollView, Text, View } from "react-native";

import { MaterialCommunityIcons } from "@expo/vector-icons";

import { ScreenContainer } from "@/components/layout/ScreenContainer";
import { TransactionDetailItem } from "@/components/transactions/TransactionDetailItem";
import { AppButton } from "@/components/ui/AppButton";
import { AppToolbar } from "@/components/ui/AppToolbar";
import { useAuth } from "@/hooks/use-auth";
import { useTransactions } from "@/hooks/use-transactions";
import { Transaction } from "@/types/transaction";
import { formatSignedAmount, formatTransactionDate } from "@/utils/formatters";

type TransactionIconPresentation = {
  iconName: keyof typeof MaterialCommunityIcons.glyphMap;
  backgroundClassName: string;
  color: string;
  label: string;
};

function resolveTransactionPresentation(
  transaction: Transaction
): TransactionIconPresentation {
  if (transaction.transactionType === "Credit") {
    return {
      iconName: "arrow-down-bold-circle",
      backgroundClassName: "bg-emerald-500/20 border-emerald-400/30",
      color: "#6ee7b7",
      label: "Money In",
    };
  }

  if (transaction.transactionType === "Debit") {
    return {
      iconName: "arrow-up-bold-circle",
      backgroundClassName: "bg-rose-500/20 border-rose-400/30",
      color: "#fb7185",
      label: "Money Out",
    };
  }

  return {
    iconName: "repeat-variant",
    backgroundClassName: "bg-sky-500/20 border-sky-400/30",
    color: "#7dd3fc",
    label: "Refund",
  };
}

export default function TransactionDetailScreen() {
  const router = useRouter();

  const { transactionId } = useLocalSearchParams<{
    transactionId?: string | string[];
  }>();

  const { authState } = useAuth();

  const { findTransactionById } = useTransactions();

  const resolvedTransactionId = useMemo(() => {
    if (typeof transactionId === "string") {
      return transactionId;
    }

    if (Array.isArray(transactionId) && transactionId.length > 0) {
      return transactionId[0];
    }

    return "";
  }, [transactionId]);

  const transactionRecord = useMemo(() => {
    if (resolvedTransactionId.length === 0) {
      return undefined;
    }

    return findTransactionById(resolvedTransactionId);
  }, [resolvedTransactionId, findTransactionById]);

  useEffect(() => {
    if (!authState.isAuthenticated) {
      router.replace("/");
    }
  }, [authState.isAuthenticated, router]);

  const handleBack = () => {
    router.back();
  };

  const handleNavigateHome = () => {
    router.replace("/dashboard");
  };

  if (!transactionRecord) {
    return (
      <ScreenContainer>
        <AppToolbar
          title="Transaction"
          leftIconName="arrow-left"
          onPressLeft={handleBack}
        />
        <View className="mt-16 items-center rounded-3xl border border-slate-900 bg-slate-900/40 px-6 py-12">
          <Text className="text-lg font-semibold text-slate-200">
            Transaction not found
          </Text>
          <Text className="mt-2 text-sm text-slate-500">
            It may have been removed. Return to the dashboard to review the
            latest data.
          </Text>
          <View className="mt-6 w-full">
            <AppButton
              label="Back to Dashboard"
              onPress={handleNavigateHome}
              iconName="view-dashboard"
            />
          </View>
        </View>
      </ScreenContainer>
    );
  }

  const formattedAmount = formatSignedAmount(
    transactionRecord.amount,
    transactionRecord.transactionType
  );

  const formattedDate = formatTransactionDate(transactionRecord.date);

  const presentation = resolveTransactionPresentation(transactionRecord);

  return (
    <ScreenContainer>
      <AppToolbar
        title="Transaction"
        leftIconName="arrow-left"
        onPressLeft={handleBack}
        rightIconName="view-dashboard"
        onPressRight={handleNavigateHome}
      />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 160 }}
      >
        <View className="mb-8 rounded-3xl border border-slate-900 bg-slate-900/50 px-6 py-8">
          <View className="mb-5 flex-row items-center justify-between">
            <View
              className={`h-14 w-14 items-center justify-center rounded-2xl border ${presentation.backgroundClassName}`}
            >
              <MaterialCommunityIcons
                name={presentation.iconName}
                size={26}
                color={presentation.color}
              />
            </View>
            <Text className="text-sm font-semibold uppercase tracking-[0.35em] text-slate-500">
              {presentation.label}
            </Text>
          </View>
          <Text className="text-4xl font-bold text-slate-100">
            {formattedAmount}
          </Text>
          <Text className="mt-2 text-sm font-semibold uppercase tracking-[0.3em] text-emerald-200">
            {transactionRecord.transactionType}
          </Text>
        </View>
        <TransactionDetailItem
          label="Description"
          value={transactionRecord.description}
          iconName="text"
        />
        <TransactionDetailItem
          label="Date"
          value={formattedDate}
          iconName="calendar"
        />
        <TransactionDetailItem
          label="Location"
          value={transactionRecord.location}
          iconName="map-marker"
        />
        <TransactionDetailItem
          label="Category"
          value={transactionRecord.category}
          iconName="tag"
        />
        <View className="mt-10">
          <AppButton
            label="Back to Dashboard"
            onPress={handleNavigateHome}
            iconName="view-dashboard"
            variant="secondary"
          />
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
