export type TransactionType = "Credit" | "Debit" | "Refund";

export type TransactionCategory =
  | "Shopping"
  | "Travel"
  | "Utility"
  | "Dining"
  | "Healthcare"
  | "Education";

export type Transaction = {
  id: string;
  date: string;
  amount: number;
  description: string;
  location: string;
  transactionType: TransactionType;
  category: TransactionCategory;
};

export type NewTransactionInput = {
  date: string;
  amount: string;
  description: string;
  location: string;
  transactionType: TransactionType | null;
  category: TransactionCategory | null;
};

export type TransactionContextValue = {
  transactions: Transaction[];
  addTransaction: (transactionInput: NewTransactionInput) => Transaction;
  findTransactionById: (transactionId: string) => Transaction | undefined;
  clearTransactions: () => void;
};
