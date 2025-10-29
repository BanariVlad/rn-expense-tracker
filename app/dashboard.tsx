import { useRouter } from "expo-router";
import { useEffect, useMemo } from "react";
import { FlatList, ListRenderItemInfo, Text, View } from "react-native";

import { MaterialCommunityIcons } from "@expo/vector-icons";

import { ScreenContainer } from "@/components/layout/ScreenContainer";
import { TransactionListItem } from "@/components/transactions/TransactionListItem";
import { AppButton } from "@/components/ui/AppButton";
import { AppToolbar } from "@/components/ui/AppToolbar";
import { useAuth } from "@/hooks/use-auth";
import { useTransactions } from "@/hooks/use-transactions";
import { Transaction } from "@/types/transaction";
import { formatCurrencyValue } from "@/utils/formatters";

type SummaryMetric = {
  label: string;
  value: string;
  iconName: keyof typeof MaterialCommunityIcons.glyphMap;
  iconBackgroundClassName: string;
  iconColor: string;
};

export default function DashboardScreen() {
  const router = useRouter();

  const { authState, signOut } = useAuth();

  const { transactions } = useTransactions();

  useEffect(() => {
    if (!authState.isAuthenticated) {
      router.replace("/");
    }
  }, [authState.isAuthenticated, router]);

  let totalCreditsAmount = 0;

  let totalDebitsAmount = 0;

  let totalRefundsAmount = 0;

  transactions.forEach((transactionItem) => {
    if (transactionItem.transactionType === "Credit") {
      totalCreditsAmount += transactionItem.amount;
    }

    if (transactionItem.transactionType === "Debit") {
      totalDebitsAmount += transactionItem.amount;
    }

    if (transactionItem.transactionType === "Refund") {
      totalRefundsAmount += transactionItem.amount;
    }
  });

  const netBalanceAmount =
    totalCreditsAmount + totalRefundsAmount - totalDebitsAmount;

  const summaryMetrics = useMemo<SummaryMetric[]>(() => {
    const collectedMetric: SummaryMetric = {
      label: "Collected",
      value: formatCurrencyValue(totalCreditsAmount + totalRefundsAmount),
      iconName: "arrow-down-bold-circle",
      iconBackgroundClassName: "bg-emerald-500/15 border-emerald-500/25",
      iconColor: "#6ee7b7",
    };

    const spentMetric: SummaryMetric = {
      label: "Spent",
      value: formatCurrencyValue(totalDebitsAmount),
      iconName: "arrow-up-bold-circle",
      iconBackgroundClassName: "bg-rose-500/15 border-rose-500/25",
      iconColor: "#fb7185",
    };

    const netMetric: SummaryMetric = {
      label: "Net",
      value: formatCurrencyValue(netBalanceAmount),
      iconName: "chart-line-variant",
      iconBackgroundClassName: "bg-sky-500/15 border-sky-500/25",
      iconColor: "#7dd3fc",
    };

    return [collectedMetric, spentMetric, netMetric];
  }, [
    netBalanceAmount,
    totalCreditsAmount,
    totalDebitsAmount,
    totalRefundsAmount,
  ]);

  const handleLogout = () => {
    signOut();

    router.replace("/");
  };

  const handleAddTransaction = () => {
    router.push("/transactions/add");
  };

  const renderTransactionItem = ({ item }: ListRenderItemInfo<Transaction>) => {
    const handlePress = () => {
      router.push(`/transactions/${item.id}`);
    };

    return <TransactionListItem transaction={item} onPress={handlePress} />;
  };

  const keyExtractor = (item: Transaction) => item.id;

  let emptyStateElement = null;

  if (transactions.length === 0) {
    emptyStateElement = (
      <View className="mt-16 items-center rounded-3xl border border-slate-900 bg-slate-900/40 px-6 py-12">
        <Text className="text-lg font-semibold text-slate-300">
          There are no transactions yet.
        </Text>
        <Text className="mt-2 text-sm text-slate-500">
          Tap add transaction to record your first movement.
        </Text>
      </View>
    );
  }

  return (
    <ScreenContainer>
      <AppToolbar
        title="Dashboard"
        rightIconName="logout"
        onPressRight={handleLogout}
      />
      <View className="mb-8 rounded-3xl border border-emerald-500/20 bg-emerald-500/10 px-5 py-6">
        <Text className="text-sm font-semibold uppercase tracking-[0.35em] text-emerald-200">
          Portfolio Snapshot
        </Text>
        <Text className="mt-3 text-3xl font-bold text-emerald-100">
          {formatCurrencyValue(netBalanceAmount)}
        </Text>
        <Text className="mt-2 text-sm font-medium text-emerald-200/80">
          {transactions.length} tracked transactions
        </Text>
        <View className="mt-6 flex-row justify-between">
          {summaryMetrics.map((metricItem) => {
            return (
              <View
                key={metricItem.label}
                className="w-[30%] rounded-2xl border border-slate-900 bg-slate-950/30 px-4 py-3"
              >
                <View
                  className={`mb-3 h-10 w-10 items-center justify-center rounded-xl border ${metricItem.iconBackgroundClassName}`}
                >
                  <MaterialCommunityIcons
                    name={metricItem.iconName}
                    size={20}
                    color={metricItem.iconColor}
                  />
                </View>
                <Text className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
                  {metricItem.label}
                </Text>
                <Text className="mt-2 text-sm font-bold text-slate-200">
                  {metricItem.value}
                </Text>
              </View>
            );
          })}
        </View>
      </View>
      <View className="mb-6 flex-row items-center justify-between">
        <Text className="text-xl font-semibold text-slate-100">
          Transactions
        </Text>
        <AppButton
          label="Add Transaction"
          onPress={handleAddTransaction}
          variant="secondary"
          iconName="plus"
        />
      </View>
      <FlatList
        data={transactions}
        renderItem={renderTransactionItem}
        keyExtractor={keyExtractor}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 160 }}
        ListEmptyComponent={emptyStateElement}
      />
    </ScreenContainer>
  );
}
