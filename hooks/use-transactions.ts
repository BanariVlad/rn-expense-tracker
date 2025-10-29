import { useContext } from "react";

import { TransactionContext } from "@/contexts/transaction-context";

export function useTransactions() {
  const contextValue = useContext(TransactionContext);

  if (!contextValue) {
    throw new Error(
      "useTransactions must be used within a TransactionProvider"
    );
  }

  return contextValue;
}
