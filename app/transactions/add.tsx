import { useRouter } from "expo-router";
import { useEffect, useMemo, useState } from "react";
import { ScrollView, Text, View } from "react-native";

import { ScreenContainer } from "@/components/layout/ScreenContainer";
import { AppButton } from "@/components/ui/AppButton";
import { AppTextInput } from "@/components/ui/AppTextInput";
import { AppToolbar } from "@/components/ui/AppToolbar";
import { OptionChip } from "@/components/ui/OptionChip";
import { useAuth } from "@/hooks/use-auth";
import { useTransactions } from "@/hooks/use-transactions";
import {
  NewTransactionInput,
  TransactionCategory,
  TransactionType,
} from "@/types/transaction";

type TransactionOption = {
  label: string;
  value: TransactionType;
  iconName: keyof typeof transactionTypeIconMap;
};

const transactionTypeIconMap = {
  Credit: "arrow-down-bold-circle" as const,
  Debit: "arrow-up-bold-circle" as const,
  Refund: "repeat-variant" as const,
};

const transactionCategoryIconMap: Record<
  TransactionCategory,
  keyof typeof transactionTypeIconMap
> = {
  Shopping: "Credit",
  Travel: "Refund",
  Utility: "Debit",
  Dining: "Credit",
  Healthcare: "Refund",
  Education: "Credit",
};

function validateDateInput(dateValue: string): boolean {
  const trimmedValue = dateValue.trim();

  const pattern = /^\d{4}-\d{2}-\d{2}$/;

  if (!pattern.test(trimmedValue)) {
    return false;
  }

  const parsedDate = new Date(trimmedValue);

  return !Number.isNaN(parsedDate.getTime());
}

export default function AddTransactionScreen() {
  const router = useRouter();

  const { authState } = useAuth();

  const { addTransaction } = useTransactions();

  const [dateValue, setDateValue] = useState<string>("");

  const [amountValue, setAmountValue] = useState<string>("");

  const [descriptionValue, setDescriptionValue] = useState<string>("");

  const [locationValue, setLocationValue] = useState<string>("");

  const [transactionTypeValue, setTransactionTypeValue] =
    useState<TransactionType | null>(null);

  const [categoryValue, setCategoryValue] =
    useState<TransactionCategory | null>(null);

  const [validationErrors, setValidationErrors] = useState<string[]>([]);

  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  useEffect(() => {
    if (!authState.isAuthenticated) {
      router.replace("/");
    }
  }, [authState.isAuthenticated, router]);

  const transactionTypeOptions: TransactionOption[] = useMemo(() => {
    return [
      { label: "Credit", value: "Credit", iconName: "Credit" },
      { label: "Debit", value: "Debit", iconName: "Debit" },
      { label: "Refund", value: "Refund", iconName: "Refund" },
    ];
  }, []);

  const transactionCategoryOptions: TransactionCategory[] = useMemo(() => {
    return [
      "Shopping",
      "Travel",
      "Utility",
      "Dining",
      "Healthcare",
      "Education",
    ];
  }, []);

  const resetValidationErrors = () => {
    if (validationErrors.length > 0) {
      setValidationErrors([]);
    }
  };

  const handleSubmit = () => {
    if (isSubmitting) {
      return;
    }

    const nextValidationErrors: string[] = [];

    if (!validateDateInput(dateValue)) {
      nextValidationErrors.push(
        "Please provide a valid date in YYYY-MM-DD format"
      );
    }

    const parsedAmount = Number(amountValue);

    if (Number.isNaN(parsedAmount) || parsedAmount <= 0) {
      nextValidationErrors.push("Amount must be a positive number");
    }

    if (descriptionValue.trim().length === 0) {
      nextValidationErrors.push("Description is required");
    }

    if (locationValue.trim().length === 0) {
      nextValidationErrors.push("Location is required");
    }

    if (!transactionTypeValue) {
      nextValidationErrors.push("Select a transaction type");
    }

    if (!categoryValue) {
      nextValidationErrors.push("Select a category");
    }

    if (nextValidationErrors.length > 0) {
      setValidationErrors(nextValidationErrors);

      return;
    }

    setIsSubmitting(true);

    resetValidationErrors();

    const inputPayload: NewTransactionInput = {
      date: dateValue,
      amount: amountValue,
      description: descriptionValue,
      location: locationValue,
      transactionType: transactionTypeValue,
      category: categoryValue,
    };

    try {
      const createdTransaction = addTransaction(inputPayload);

      router.replace(`/transactions/${createdTransaction.id}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleBack = () => {
    router.back();
  };

  const transactionTypeChips = transactionTypeOptions.map((optionItem) => {
    const iconName = transactionTypeIconMap[optionItem.iconName];

    const handlePress = () => {
      if (transactionTypeValue === optionItem.value) {
        setTransactionTypeValue(null);

        return;
      }

      setTransactionTypeValue(optionItem.value);
    };

    return (
      <OptionChip
        key={optionItem.value}
        label={optionItem.label}
        iconName={iconName}
        isActive={transactionTypeValue === optionItem.value}
        onPress={handlePress}
      />
    );
  });

  const transactionCategoryChips = transactionCategoryOptions.map(
    (categoryItem) => {
      const iconKey = transactionCategoryIconMap[categoryItem];

      const iconName = transactionTypeIconMap[iconKey];

      const handlePress = () => {
        if (categoryValue === categoryItem) {
          setCategoryValue(null);

          return;
        }

        setCategoryValue(categoryItem);
      };

      return (
        <OptionChip
          key={categoryItem}
          label={categoryItem}
          iconName={iconName}
          isActive={categoryValue === categoryItem}
          onPress={handlePress}
        />
      );
    }
  );

  let validationFeedbackElement = null;

  if (validationErrors.length > 0) {
    validationFeedbackElement = (
      <View className="mb-6 rounded-2xl border border-rose-500/30 bg-rose-500/10 px-4 py-4">
        {validationErrors.map((errorMessage) => {
          return (
            <Text
              key={errorMessage}
              className="mb-1 text-sm font-semibold text-rose-200"
            >
              {errorMessage}
            </Text>
          );
        })}
      </View>
    );
  }

  let submitButtonLabel = "Add Transaction";

  if (isSubmitting) {
    submitButtonLabel = "Saving";
  }

  return (
    <ScreenContainer>
      <AppToolbar
        title="Add Transaction"
        leftIconName="arrow-left"
        onPressLeft={handleBack}
      />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 160 }}
      >
        <Text className="mb-6 text-base font-medium text-slate-400">
          Capture every detail about this financial movement for a sharper
          overview.
        </Text>
        {validationFeedbackElement}
        <AppTextInput
          label="Transaction Date"
          placeholder="YYYY-MM-DD"
          value={dateValue}
          onChangeText={(value) => {
            setDateValue(value);

            resetValidationErrors();
          }}
          iconName="calendar"
        />
        <AppTextInput
          label="Amount"
          placeholder="e.g. 125.50"
          value={amountValue}
          onChangeText={(value) => {
            setAmountValue(value);

            resetValidationErrors();
          }}
          keyboardType="decimal-pad"
          iconName="currency-usd"
        />
        <AppTextInput
          label="Description"
          placeholder="What is this transaction?"
          value={descriptionValue}
          onChangeText={(value) => {
            setDescriptionValue(value);

            resetValidationErrors();
          }}
          iconName="text"
        />
        <AppTextInput
          label="Location"
          placeholder="Where did it happen?"
          value={locationValue}
          onChangeText={(value) => {
            setLocationValue(value);

            resetValidationErrors();
          }}
          iconName="map-marker"
        />
        <View className="mb-6">
          <Text className="mb-3 pl-1 text-sm font-semibold uppercase tracking-wide text-slate-400">
            Transaction Type
          </Text>
          <View className="flex-row flex-wrap">{transactionTypeChips}</View>
        </View>
        <View className="mb-8">
          <Text className="mb-3 pl-1 text-sm font-semibold uppercase tracking-wide text-slate-400">
            Category
          </Text>
          <View className="flex-row flex-wrap">{transactionCategoryChips}</View>
        </View>
        <AppButton
          label={submitButtonLabel}
          onPress={handleSubmit}
          iconName="content-save"
          disabled={isSubmitting}
        />
      </ScrollView>
    </ScreenContainer>
  );
}
