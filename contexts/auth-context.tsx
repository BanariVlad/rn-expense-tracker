import {
  ReactNode,
  createContext,
  useCallback,
  useMemo,
  useState,
} from "react";

import { AuthContextValue, AuthCredentials, AuthState } from "@/types/auth";

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

const adminUsername = "admin";

const adminPassword = "admin";

type AuthProviderProperties = {
  children: ReactNode;
};

function createInitialAuthState(): AuthState {
  return {
    isAuthenticated: false,
    username: null,
  };
}

export function AuthProvider({ children }: AuthProviderProperties) {
  const [authState, setAuthState] = useState<AuthState>(
    createInitialAuthState()
  );

  const [authErrorMessage, setAuthErrorMessage] = useState<string>("");

  const signIn = useCallback(
    async (credentials: AuthCredentials): Promise<boolean> => {
      const providedUsername = credentials.username.trim().toLowerCase();

      const providedPassword = credentials.password.trim();

      const isUsernameValid = providedUsername === adminUsername;

      const isPasswordValid = providedPassword === adminPassword;

      if (isUsernameValid && isPasswordValid) {
        setAuthState({
          isAuthenticated: true,
          username: adminUsername,
        });

        setAuthErrorMessage("");

        return true;
      }

      setAuthState(createInitialAuthState());

      setAuthErrorMessage("Invalid username or password");

      return false;
    },
    []
  );

  const signOut = useCallback(() => {
    setAuthState(createInitialAuthState());

    setAuthErrorMessage("");
  }, []);

  const clearAuthError = useCallback(() => {
    setAuthErrorMessage("");
  }, []);

  const contextValue = useMemo<AuthContextValue>(
    () => ({
      authState,
      signIn,
      signOut,
      authErrorMessage,
      clearAuthError,
    }),
    [authState, signIn, signOut, authErrorMessage, clearAuthError]
  );

  return (
    <AuthContext.Provider value={contextValue}>{children}</AuthContext.Provider>
  );
}

export { AuthContext };
