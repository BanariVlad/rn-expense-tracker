import { ReactNode } from "react";

import { AuthProvider } from "@/contexts/auth-context";
import { TransactionProvider } from "@/contexts/transaction-context";

type AppProviderProperties = {
  children: ReactNode;
};

export function AppProvider({ children }: AppProviderProperties) {
  return (
    <AuthProvider>
      <TransactionProvider>{children}</TransactionProvider>
    </AuthProvider>
  );
}
