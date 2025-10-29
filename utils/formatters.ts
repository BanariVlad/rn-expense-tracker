import { TransactionType } from "@/types/transaction";

export function formatTransactionDate(dateValue: string): string {
  const parsedDate = new Date(dateValue);

  if (Number.isNaN(parsedDate.getTime())) {
    return dateValue;
  }

  const monthValue = parsedDate.toLocaleString("en-US", { month: "short" });

  const dayValue = parsedDate.getDate().toString().padStart(2, "0");

  const yearValue = parsedDate.getFullYear();

  return `${monthValue} ${dayValue}, ${yearValue}`;
}

export function formatCurrencyValue(amountValue: number): string {
  const roundedValue = amountValue.toFixed(2);

  return `$${roundedValue}`;
}

export function formatSignedAmount(
  amountValue: number,
  transactionType: TransactionType
): string {
  const formattedAmount = formatCurrencyValue(amountValue);

  let prefix = "";

  if (transactionType === "Credit" || transactionType === "Refund") {
    prefix = "+";
  }

  if (transactionType === "Debit") {
    prefix = "-";
  }

  return `${prefix}${formattedAmount}`;
}
