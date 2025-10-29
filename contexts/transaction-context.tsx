import {
  ReactNode,
  createContext,
  useCallback,
  useMemo,
  useState,
} from "react";

import {
  NewTransactionInput,
  Transaction,
  TransactionContextValue,
} from "@/types/transaction";

const TransactionContext = createContext<TransactionContextValue | undefined>(
  undefined
);

type TransactionProviderProperties = {
  children: ReactNode;
};

const defaultTransactions: Transaction[] = [
  {
    id: "txn-001",
    date: "2025-10-20",
    amount: 248.75,
    description: "Software subscription",
    location: "San Francisco",
    transactionType: "Debit",
    category: "Utility",
  },
  {
    id: "txn-002",
    date: "2025-10-22",
    amount: 89.5,
    description: "Team dinner",
    location: "New York",
    transactionType: "Debit",
    category: "Dining",
  },
  {
    id: "txn-003",
    date: "2025-10-24",
    amount: 540.0,
    description: "Client invoice settlement",
    location: "Chicago",
    transactionType: "Credit",
    category: "Utility",
  },
  {
    id: "txn-004",
    date: "2025-10-25",
    amount: 132.4,
    description: "Flight rebooking refund",
    location: "Remote",
    transactionType: "Refund",
    category: "Travel",
  },
];

function generateTransactionIdentifier(): string {
  const timestampPortion = Date.now().toString(36);

  const randomPortion = Math.random().toString(36).slice(2, 8);

  return `txn-${timestampPortion}${randomPortion}`;
}

export function TransactionProvider({
  children,
}: TransactionProviderProperties) {
  const [transactions, setTransactions] =
    useState<Transaction[]>(defaultTransactions);

  const addTransaction = useCallback(
    (transactionInput: NewTransactionInput): Transaction => {
      if (!transactionInput.transactionType || !transactionInput.category) {
        throw new Error("Transaction classification is required");
      }

      const amountValue = Number(transactionInput.amount);

      const transactionRecord: Transaction = {
        id: generateTransactionIdentifier(),
        date: transactionInput.date,
        amount: amountValue,
        description: transactionInput.description,
        location: transactionInput.location,
        transactionType: transactionInput.transactionType,
        category: transactionInput.category,
      };

      setTransactions((currentTransactions) => [
        transactionRecord,
        ...currentTransactions,
      ]);

      return transactionRecord;
    },
    []
  );

  const findTransactionById = useCallback(
    (transactionId: string): Transaction | undefined => {
      return transactions.find(
        (transactionItem) => transactionItem.id === transactionId
      );
    },
    [transactions]
  );

  const clearTransactions = useCallback(() => {
    setTransactions([]);
  }, []);

  const contextValue = useMemo<TransactionContextValue>(
    () => ({
      transactions,
      addTransaction,
      findTransactionById,
      clearTransactions,
    }),
    [transactions, addTransaction, findTransactionById, clearTransactions]
  );

  return (
    <TransactionContext.Provider value={contextValue}>
      {children}
    </TransactionContext.Provider>
  );
}

export { TransactionContext };
